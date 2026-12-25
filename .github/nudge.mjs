/* Sends a small knock to the owner's own phone at the times they picked. The phone works out the words by itself.
   The private code comes from the repository secret PUSH. Nothing about it is printed here, because logs are public. */
import crypto from 'node:crypto';
import fs from 'node:fs';
export const unb=s=>Buffer.from(s,'base64url'),b=x=>Buffer.from(x).toString('base64url');
const fresh=()=>{const e=crypto.createECDH('prime256v1');e.generateKeys();return e};
const hk=(salt,ikm,info,n)=>Buffer.from(crypto.hkdfSync('sha256',ikm,salt,info,n));
/* RFC 8291: the message is locked for this one phone */
export const lock=(text,p256dh,auth,eph=fresh(),salt=crypto.randomBytes(16))=>{const as=eph.getPublicKey(),ua=unb(p256dh),ikm=hk(unb(auth),eph.computeSecret(ua),Buffer.concat([Buffer.from('WebPush: info\0'),ua,as]),32),key=hk(salt,ikm,Buffer.from('Content-Encoding: aes128gcm\0'),16),iv=hk(salt,ikm,Buffer.from('Content-Encoding: nonce\0'),12),c=crypto.createCipheriv('aes-128-gcm',key,iv),body=Buffer.concat([c.update(Buffer.concat([Buffer.from(text),Buffer.from([2])])),c.final(),c.getAuthTag()]),rs=Buffer.alloc(4);rs.writeUInt32BE(4096);return Buffer.concat([salt,rs,Buffer.from([as.length]),as,body])};
/* RFC 8292: a short-lived pass that proves the sender holds the phone's own key */
export const pass=(o,now=Date.now())=>{const x=unb(o.p),key=crypto.createPrivateKey({format:'jwk',key:{kty:'EC',crv:'P-256',d:o.d,x:b(x.subarray(1,33)),y:b(x.subarray(33,65))}}),h=b(JSON.stringify({typ:'JWT',alg:'ES256'})),c=b(JSON.stringify({aud:new URL(o.e).origin,exp:Math.floor(now/1000)+12*3600,sub:'https://abhialex-creator.github.io/one-percent/'})),s=crypto.sign('sha256',Buffer.from(h+'.'+c),{key,dsaEncoding:'ieee-p1363'});return`vapid t=${h}.${c}.${b(s)}, k=${o.p}`};
/* the last chosen time that has passed, if it was less than two hours ago */
export const due=(o,now=Date.now())=>{const l=new Date(now+o.z*6e4),m=l.getUTCHours()*60+l.getUTCMinutes();let best=null;for(const t of o.t||[]){const[h,n]=t.split(':').map(Number),ago=(m-h*60-n+1440)%1440;if(ago<120&&(!best||ago<best.ago))best={ago,t}}return best&&new Date(now+o.z*6e4-best.ago*6e4).toISOString().slice(0,10)+' '+best.t};
export const send=async(o,go=fetch)=>{const text=JSON.stringify({web_push:8030,notification:{title:'One Percent',body:'Open the app and see what is left today.',navigate:'https://abhialex-creator.github.io/one-percent/'},mutable:true}),r=await go(o.e,{method:'POST',headers:{TTL:'5400',Urgency:'high','Content-Encoding':'aes128gcm','Content-Type':'application/octet-stream',Authorization:pass(o)},body:lock(text,o.k,o.a)});return r.status};
const main=async()=>{const out=x=>process.env.GITHUB_OUTPUT&&fs.appendFileSync(process.env.GITHUB_OUTPUT,x+'\n'),F='state.json';if(!process.env.PUSH)return console.log('Reminders are not set up yet.');
 const id=crypto.createHash('sha256').update(process.env.PUSH.trim()).digest('hex').slice(0,16);let s={},o;try{s=JSON.parse(fs.readFileSync(F,'utf8'))}catch{}
 if(s.id==id&&s.dead)return console.log('Waiting for a new code.');
 try{o=JSON.parse(Buffer.from(process.env.PUSH.trim(),'base64').toString());if(!/^https:\/\//.test(o.e))throw 0}catch{console.log('The code in PUSH is not complete. Copy it again in the app.');fs.writeFileSync(F,JSON.stringify({id,dead:true}));out('changed=1');process.exitCode=1;return}
 const slot=s.id!=id?'hello':due(o);if(s.id==id&&(!slot||s.last==slot))return console.log('Nothing to send now.');
 const code=await send(o),ok=code==201||code==200;fs.writeFileSync(F,JSON.stringify({id,last:slot=='hello'?due(o)||slot:slot,dead:code==404||code==410}));out('changed=1');
 console.log(ok?'Sent.':'The phone service answered '+code+'.');if(!ok)process.exitCode=1};
if(process.argv[1]?.endsWith('nudge.mjs'))await main();
