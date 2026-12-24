/* One Percent, on its own: everything you enter stays in this phone's storage */
(()=>{
/* a look-only copy: sample numbers, a sample day, its own storage */
const R=Date,off=new R('2027-05-14T20:10:00+05:30').getTime()-R.now();window.Date=class extends R{constructor(...a){a.length?super(...a):super(R.now()+off)}static now(){return R.now()+off}};
const DEMO={"data/users/me/settings":{"dayEnd":6,"plan":"nt","body":{"goal":68,"mile":70,"kcal":1800,"prot":140,"steps":10000,"diet":"nonveg","from":"2027-01-01"},"money":{"pay":50000,"live":12000,"sip":8000,"sipDay":5,"target":300000,"acc":{"bills":"Bank A","spend":"Bank B","save":"Bank C","spare":"Bank D"},"bills":"Rent | 9000\nSend to parents | 7000\nPhone and Wi-Fi | 2000"}},"data/users/me/lists/days/2027-01-01":{"ticks":{"gym":true,"food":true,"quiet":true,"news":true,"steps":true}},"data/users/me/lists/days/2027-01-02":{"ticks":{"steps":true,"news":true,"quiet":true,"gym":true,"better":true,"money":true,"food":true}},"data/users/me/lists/days/2027-01-03":{"ticks":{"quiet":true,"gym":true,"money":true,"food":true,"news":true}},"data/users/me/lists/days/2027-01-04":{"ticks":{"gym":true,"better":true,"news":true,"quiet":true,"steps":true,"money":true,"food":true}},"data/users/me/lists/days/2027-01-05":{"ticks":{"quiet":true,"news":true,"gym":true,"steps":true,"better":true,"money":true}},"data/users/me/lists/days/2027-01-06":{"ticks":{"quiet":true,"news":true,"steps":true}},"data/users/me/lists/days/2027-01-07":{"ticks":{"money":true,"better":true,"gym":true}},"data/users/me/lists/days/2027-01-08":{"ticks":{"news":true,"money":true,"gym":true,"steps":true,"quiet":true,"food":true,"better":true}},"data/users/me/lists/days/2027-01-09":{"ticks":{"food":true,"better":true,"news":true,"money":true,"gym":true,"steps":true}},"data/users/me/lists/days/2027-01-10":{"ticks":{"steps":true,"money":true,"gym":true,"news":true}},"data/users/me/lists/days/2027-01-11":{"ticks":{"quiet":true,"news":true,"steps":true,"food":true,"gym":true,"better":true}},"data/users/me/lists/days/2027-01-12":{"ticks":{"news":true,"quiet":true,"better":true,"food":true,"money":true,"gym":true}},"data/users/me/lists/days/2027-01-13":{"ticks":{"food":true,"money":true,"quiet":true,"news":true,"steps":true,"gym":true,"better":true}},"data/users/me/lists/days/2027-01-14":{"ticks":{"news":true,"food":true,"money":true,"better":true,"quiet":true}},"data/users/me/lists/days/2027-01-15":{"ticks":{"steps":true,"food":true,"quiet":true,"news":true,"money":true,"gym":true,"better":true}},"data/users/me/lists/days/2027-01-16":{"ticks":{"better":true,"food":true,"steps":true,"quiet":true,"gym":true,"news":true}},"data/users/me/lists/days/2027-01-17":{"ticks":{"news":true,"quiet":true,"food":true,"better":true,"money":true,"gym":true,"steps":true}},"data/users/me/lists/days/2027-01-18":{"ticks":{"food":true,"money":true,"better":true,"quiet":true,"news":true,"gym":true}},"data/users/me/lists/days/2027-01-19":{"ticks":{"news":true,"steps":true,"gym":true,"food":true,"better":true}},"data/users/me/lists/days/2027-01-20":{"ticks":{"better":true,"food":true,"steps":true,"money":true,"quiet":true,"news":true}},"data/users/me/lists/days/2027-01-21":{"ticks":{"gym":true,"money":true,"better":true,"news":true,"quiet":true,"food":true,"steps":true}},"data/users/me/lists/days/2027-01-22":{"ticks":{"steps":true,"quiet":true,"gym":true,"food":true,"money":true,"news":true}},"data/users/me/lists/days/2027-01-23":{"ticks":{"gym":true,"better":true,"news":true,"quiet":true,"money":true}},"data/users/me/lists/days/2027-01-24":{"ticks":{"food":true,"money":true,"better":true}},"data/users/me/lists/days/2027-01-25":{"ticks":{"quiet":true,"food":true,"better":true,"money":true,"news":true}},"data/users/me/lists/days/2027-01-26":{"ticks":{"gym":true,"food":true,"money":true,"quiet":true,"news":true,"better":true,"steps":true}},"data/users/me/lists/days/2027-01-27":{"ticks":{"news":true,"gym":true,"money":true,"quiet":true,"better":true,"food":true,"steps":true}},"data/users/me/lists/days/2027-01-28":{"ticks":{"news":true,"food":true,"gym":true,"steps":true,"money":true,"better":true}},"data/users/me/lists/days/2027-01-29":{"ticks":{"quiet":true,"money":true,"food":true,"news":true}},"data/users/me/lists/days/2027-01-30":{"ticks":{"food":true,"steps":true,"quiet":true,"gym":true}},"data/users/me/lists/days/2027-01-31":{"ticks":{"better":true,"steps":true,"money":true,"food":true,"news":true,"quiet":true,"gym":true}},"data/users/me/lists/days/2027-02-01":{"ticks":{"news":true,"steps":true,"gym":true,"quiet":true,"better":true,"money":true}},"data/users/me/lists/days/2027-02-02":{"ticks":{"better":true,"steps":true,"news":true,"money":true,"quiet":true,"gym":true,"food":true}},"data/users/me/lists/days/2027-02-03":{"ticks":{"news":true,"money":true,"steps":true}},"data/users/me/lists/days/2027-02-04":{"ticks":{"news":true,"gym":true,"better":true,"food":true,"steps":true,"quiet":true}},"data/users/me/lists/days/2027-02-05":{"ticks":{"news":true,"food":true,"steps":true,"quiet":true,"better":true,"gym":true}},"data/users/me/lists/days/2027-02-06":{"ticks":{"steps":true,"gym":true,"news":true,"money":true}},"data/users/me/lists/days/2027-02-07":{"ticks":{"money":true,"better":true,"steps":true,"news":true}},"data/users/me/lists/days/2027-02-08":{"ticks":{"gym":true,"quiet":true,"money":true,"food":true,"better":true,"news":true,"steps":true}},"data/users/me/lists/days/2027-02-09":{"ticks":{"news":true,"money":true,"quiet":true,"food":true}},"data/users/me/lists/days/2027-02-10":{"ticks":{"money":true,"better":true,"quiet":true,"news":true,"gym":true}},"data/users/me/lists/days/2027-02-11":{"ticks":{"food":true,"gym":true,"money":true,"steps":true,"quiet":true,"better":true}},"data/users/me/lists/days/2027-02-12":{"ticks":{"food":true,"better":true,"quiet":true,"gym":true}},"data/users/me/lists/days/2027-02-13":{"ticks":{"gym":true,"quiet":true,"money":true,"food":true,"steps":true,"better":true,"news":true}},"data/users/me/lists/days/2027-02-14":{"ticks":{"gym":true,"news":true,"better":true,"money":true,"quiet":true}},"data/users/me/lists/days/2027-02-15":{"ticks":{"money":true,"better":true,"quiet":true,"gym":true,"food":true,"news":true,"steps":true}},"data/users/me/lists/days/2027-02-16":{"ticks":{"steps":true,"gym":true,"money":true,"better":true,"news":true,"food":true,"quiet":true}},"data/users/me/lists/days/2027-02-17":{"ticks":{"food":true,"gym":true,"quiet":true}},"data/users/me/lists/days/2027-02-18":{"ticks":{"food":true,"better":true,"news":true,"money":true,"steps":true}},"data/users/me/lists/days/2027-02-19":{"ticks":{"news":true,"gym":true,"money":true,"quiet":true,"better":true,"food":true,"steps":true}},"data/users/me/lists/days/2027-02-20":{"ticks":{"gym":true,"money":true,"food":true,"quiet":true,"steps":true,"news":true,"better":true}},"data/users/me/lists/days/2027-02-21":{"ticks":{"news":true,"money":true,"food":true}},"data/users/me/lists/days/2027-02-22":{"ticks":{"news":true,"quiet":true,"gym":true,"money":true,"food":true,"better":true,"steps":true}},"data/users/me/lists/days/2027-02-23":{"ticks":{"food":true,"news":true,"quiet":true}},"data/users/me/lists/days/2027-02-24":{"ticks":{"food":true,"steps":true,"news":true,"gym":true,"better":true,"money":true,"quiet":true}},"data/users/me/lists/days/2027-02-25":{"ticks":{"news":true,"food":true,"money":true}},"data/users/me/lists/days/2027-02-26":{"ticks":{"better":true,"news":true,"steps":true,"gym":true,"food":true,"quiet":true}},"data/users/me/lists/days/2027-02-27":{"ticks":{"quiet":true,"food":true,"better":true,"steps":true,"money":true}},"data/users/me/lists/days/2027-02-28":{"ticks":{"food":true,"quiet":true,"gym":true,"steps":true,"better":true,"money":true}},"data/users/me/lists/days/2027-03-01":{"ticks":{"gym":true,"steps":true,"money":true,"food":true,"quiet":true}},"data/users/me/lists/days/2027-03-02":{"ticks":{"food":true,"money":true,"gym":true,"news":true,"quiet":true,"better":true,"steps":true}},"data/users/me/lists/days/2027-03-03":{"ticks":{"food":true,"gym":true,"steps":true,"news":true,"quiet":true}},"data/users/me/lists/days/2027-03-04":{"ticks":{"quiet":true,"steps":true,"news":true,"food":true,"gym":true}},"data/users/me/lists/days/2027-03-05":{"ticks":{"food":true,"steps":true,"news":true,"better":true,"money":true,"quiet":true,"gym":true}},"data/users/me/lists/days/2027-03-06":{"ticks":{"quiet":true,"money":true,"steps":true,"news":true,"better":true,"food":true}},"data/users/me/lists/days/2027-03-07":{"ticks":{"money":true,"gym":true,"food":true,"steps":true,"better":true,"quiet":true}},"data/users/me/lists/days/2027-03-08":{"ticks":{"news":true,"money":true,"food":true}},"data/users/me/lists/days/2027-03-09":{"ticks":{"quiet":true,"steps":true,"money":true,"gym":true,"food":true}},"data/users/me/lists/days/2027-03-10":{"ticks":{"steps":true,"quiet":true,"better":true,"money":true,"news":true,"food":true,"gym":true}},"data/users/me/lists/days/2027-03-11":{"ticks":{"money":true,"quiet":true,"food":true,"better":true,"gym":true,"steps":true}},"data/users/me/lists/days/2027-03-12":{"ticks":{"news":true,"gym":true,"quiet":true,"better":true,"money":true,"steps":true}},"data/users/me/lists/days/2027-03-13":{"ticks":{"quiet":true,"gym":true,"better":true,"steps":true,"food":true,"news":true}},"data/users/me/lists/days/2027-03-14":{"ticks":{"money":true,"gym":true,"steps":true}},"data/users/me/lists/days/2027-03-15":{"ticks":{"news":true,"better":true,"gym":true,"steps":true}},"data/users/me/lists/days/2027-03-16":{"ticks":{"money":true,"quiet":true,"steps":true,"better":true,"food":true}},"data/users/me/lists/days/2027-03-17":{"ticks":{"better":true,"news":true,"money":true,"gym":true,"steps":true,"food":true,"quiet":true}},"data/users/me/lists/days/2027-03-18":{"ticks":{"quiet":true,"better":true,"food":true,"news":true}},"data/users/me/lists/days/2027-03-19":{"ticks":{"money":true,"food":true,"news":true}},"data/users/me/lists/days/2027-03-20":{"ticks":{"better":true,"gym":true,"money":true,"steps":true,"quiet":true,"food":true}},"data/users/me/lists/days/2027-03-21":{"ticks":{"steps":true,"quiet":true,"gym":true,"better":true,"food":true}},"data/users/me/lists/days/2027-03-22":{"ticks":{"food":true,"gym":true,"quiet":true,"news":true,"steps":true,"better":true}},"data/users/me/lists/days/2027-03-23":{"ticks":{"better":true,"steps":true,"news":true}},"data/users/me/lists/days/2027-03-24":{"ticks":{"better":true,"steps":true,"quiet":true,"food":true,"news":true,"money":true}},"data/users/me/lists/days/2027-03-25":{"ticks":{"food":true,"quiet":true,"steps":true,"news":true,"gym":true,"money":true}},"data/users/me/lists/days/2027-03-26":{"ticks":{"quiet":true,"steps":true,"gym":true,"better":true,"money":true,"food":true}},"data/users/me/lists/days/2027-03-27":{"ticks":{"food":true,"quiet":true,"money":true,"steps":true,"news":true}},"data/users/me/lists/days/2027-03-28":{"ticks":{"gym":true,"news":true,"quiet":true,"better":true,"money":true,"food":true}},"data/users/me/lists/days/2027-03-29":{"ticks":{"food":true,"news":true,"quiet":true,"money":true,"better":true,"gym":true,"steps":true}},"data/users/me/lists/days/2027-03-30":{"ticks":{"quiet":true,"news":true,"better":true,"gym":true,"steps":true,"food":true}},"data/users/me/lists/days/2027-03-31":{"ticks":{"better":true,"food":true,"gym":true,"steps":true,"money":true}},"data/users/me/lists/days/2027-04-01":{"ticks":{"quiet":true,"better":true,"news":true,"food":true,"steps":true,"money":true,"gym":true}},"data/users/me/lists/days/2027-04-02":{"ticks":{"quiet":true,"money":true,"better":true,"gym":true,"steps":true,"food":true}},"data/users/me/lists/days/2027-04-03":{"ticks":{"food":true,"money":true,"news":true,"quiet":true,"steps":true,"better":true,"gym":true}},"data/users/me/lists/days/2027-04-04":{"ticks":{"steps":true,"quiet":true,"food":true,"better":true}},"data/users/me/lists/days/2027-04-05":{"ticks":{"news":true,"quiet":true,"money":true}},"data/users/me/lists/days/2027-04-06":{"ticks":{"better":true,"money":true,"food":true,"steps":true,"quiet":true,"gym":true,"news":true}},"data/users/me/lists/days/2027-04-07":{"ticks":{"gym":true,"better":true,"food":true,"news":true,"money":true,"quiet":true}},"data/users/me/lists/days/2027-04-08":{"ticks":{"better":true,"steps":true,"quiet":true,"gym":true}},"data/users/me/lists/days/2027-04-09":{"ticks":{"news":true,"gym":true,"steps":true,"money":true,"food":true,"better":true,"quiet":true}},"data/users/me/lists/days/2027-04-10":{"ticks":{"food":true,"quiet":true,"money":true,"steps":true,"news":true,"better":true,"gym":true}},"data/users/me/lists/days/2027-04-11":{"ticks":{"steps":true,"better":true,"news":true,"money":true}},"data/users/me/lists/days/2027-04-12":{"ticks":{"food":true,"money":true,"quiet":true,"gym":true}},"data/users/me/lists/days/2027-04-13":{"ticks":{"quiet":true,"food":true,"money":true,"steps":true,"gym":true,"news":true}},"data/users/me/lists/days/2027-04-14":{"ticks":{"food":true,"steps":true,"money":true}},"data/users/me/lists/days/2027-04-15":{"ticks":{"gym":true,"quiet":true,"news":true,"better":true,"food":true,"money":true}},"data/users/me/lists/days/2027-04-16":{"ticks":{"gym":true,"news":true,"better":true,"steps":true,"quiet":true}},"data/users/me/lists/days/2027-04-17":{"ticks":{"gym":true,"food":true,"better":true,"news":true,"quiet":true}},"data/users/me/lists/days/2027-04-18":{"ticks":{"quiet":true,"food":true,"better":true,"news":true,"gym":true,"money":true,"steps":true}},"data/users/me/lists/days/2027-04-19":{"ticks":{"food":true,"steps":true,"quiet":true,"better":true,"news":true}},"data/users/me/lists/days/2027-04-20":{"ticks":{"money":true,"steps":true,"food":true,"quiet":true,"news":true}},"data/users/me/lists/days/2027-04-21":{"ticks":{"better":true,"steps":true,"money":true,"news":true,"quiet":true,"gym":true,"food":true}},"data/users/me/lists/days/2027-04-22":{"ticks":{"steps":true,"food":true,"money":true,"quiet":true,"gym":true,"better":true,"news":true}},"data/users/me/lists/days/2027-04-23":{"ticks":{"better":true,"gym":true,"money":true,"steps":true,"news":true,"food":true}},"data/users/me/lists/days/2027-04-24":{"ticks":{"money":true,"steps":true,"food":true,"quiet":true,"better":true,"gym":true}},"data/users/me/lists/days/2027-04-25":{"ticks":{"news":true,"gym":true,"quiet":true}},"data/users/me/lists/days/2027-04-26":{"ticks":{"better":true,"food":true,"money":true,"gym":true,"steps":true,"news":true,"quiet":true}},"data/users/me/lists/days/2027-04-27":{"ticks":{"news":true,"gym":true,"better":true,"food":true,"money":true,"steps":true,"quiet":true}},"data/users/me/lists/days/2027-04-28":{"ticks":{"steps":true,"better":true,"money":true,"food":true,"news":true,"quiet":true}},"data/users/me/lists/days/2027-04-29":{"ticks":{"food":true,"news":true,"money":true,"quiet":true,"better":true,"steps":true}},"data/users/me/lists/days/2027-04-30":{"ticks":{"gym":true,"news":true,"food":true,"money":true,"better":true,"steps":true,"quiet":true}},"data/users/me/lists/days/2027-05-01":{"ticks":{"gym":true,"news":true,"money":true,"better":true,"quiet":true}},"data/users/me/lists/days/2027-05-02":{"ticks":{"steps":true,"news":true,"quiet":true,"money":true,"better":true,"gym":true,"food":true}},"data/users/me/lists/days/2027-05-03":{"ticks":{"quiet":true,"better":true,"food":true,"news":true,"gym":true,"money":true}},"data/users/me/lists/days/2027-05-04":{"ticks":{"steps":true,"money":true,"quiet":true,"food":true,"gym":true}},"data/users/me/lists/days/2027-05-05":{"ticks":{"gym":true,"better":true,"news":true,"money":true,"quiet":true}},"data/users/me/lists/days/2027-05-06":{"ticks":{"gym":true,"food":true,"better":true,"news":true,"money":true,"steps":true}},"data/users/me/lists/days/2027-05-07":{"ticks":{"gym":true,"quiet":true,"food":true,"news":true,"steps":true,"money":true,"better":true}},"data/users/me/lists/days/2027-05-08":{"ticks":{"food":true,"news":true,"money":true,"better":true,"quiet":true,"steps":true,"gym":true}},"data/users/me/lists/days/2027-05-09":{"ticks":{"gym":true,"news":true,"quiet":true,"food":true,"better":true,"steps":true,"money":true}},"data/users/me/lists/days/2027-05-10":{"ticks":{"gym":true,"news":true,"quiet":true,"steps":true,"better":true,"money":true,"food":true}},"data/users/me/lists/days/2027-05-11":{"ticks":{"quiet":true,"money":true,"steps":true,"gym":true,"food":true,"news":true,"better":true}},"data/users/me/lists/days/2027-05-12":{"ticks":{"quiet":true,"news":true,"steps":true,"food":true,"gym":true,"better":true,"money":true}},"data/users/me/lists/days/2027-05-13":{"ticks":{"news":true,"gym":true,"money":true,"better":true}},"data/users/me/lists/money/sal-2027-01-save":{"amt":12000,"date":"2027-01-01","fund":"Savings in Bank C","kind":"Savings"},"data/users/me/lists/money/sal-2027-01-sip":{"amt":8000,"date":"2027-01-05","fund":"Mutual fund SIP","kind":"SIP"},"data/users/me/lists/months/2027-01":{"focus":"Sample","sal":{"save":true,"spend":true,"sip":true,"b-rent":true,"b-send-to-parents":true,"b-phone-and-wi-fi":true}},"data/users/me/lists/money/sal-2027-02-save":{"amt":12000,"date":"2027-02-01","fund":"Savings in Bank C","kind":"Savings"},"data/users/me/lists/money/sal-2027-02-sip":{"amt":8000,"date":"2027-02-05","fund":"Mutual fund SIP","kind":"SIP"},"data/users/me/lists/months/2027-02":{"focus":"Sample","sal":{"save":true,"spend":true,"sip":true,"b-rent":true,"b-send-to-parents":true,"b-phone-and-wi-fi":true}},"data/users/me/lists/money/sal-2027-03-save":{"amt":6000,"date":"2027-03-01","fund":"Savings in Bank C","kind":"Savings"},"data/users/me/lists/money/sal-2027-03-sip":{"amt":8000,"date":"2027-03-05","fund":"Mutual fund SIP","kind":"SIP"},"data/users/me/lists/months/2027-03":{"focus":"Sample","sal":{"save":true,"spend":true,"sip":true,"b-rent":true,"b-send-to-parents":true,"b-phone-and-wi-fi":true}},"data/users/me/lists/money/sal-2027-04-save":{"amt":12000,"date":"2027-04-01","fund":"Savings in Bank C","kind":"Savings"},"data/users/me/lists/money/sal-2027-04-sip":{"amt":8000,"date":"2027-04-05","fund":"Mutual fund SIP","kind":"SIP"},"data/users/me/lists/months/2027-04":{"focus":"Sample","sal":{"save":true,"spend":true,"sip":true,"b-rent":true,"b-send-to-parents":true,"b-phone-and-wi-fi":true}},"data/users/me/lists/money/sal-2027-05-save":{"amt":12000,"date":"2027-05-01","fund":"Savings in Bank C","kind":"Savings"},"data/users/me/lists/money/sal-2027-05-sip":{"amt":8000,"date":"2027-05-05","fund":"Mutual fund SIP","kind":"SIP"},"data/users/me/lists/months/2027-05":{"focus":"Sample","sal":{"save":true,"sip":true,"b-rent":true}},"data/users/me/lists/days/2027-05-14":{"ticks":{"quiet":true,"gym":true,"better":true,"money":true},"steps":6240,"eat":[{"n":"Egg bhurji with roti","k":519,"p":37,"s":0},{"n":"Whey and a banana","k":225,"p":25,"s":1}],"top":["Test the reply agent on 10 old tickets","",""],"tasks":[{"t":"Pay the phone bill","d":false},{"t":"Call home","d":true}],"mood":72},"data/users/me/seeded":{"at":1}};
const KEY='one-percent-look-1',U='data/users/me';
let D={};try{D=JSON.parse(localStorage.getItem(KEY)||'null')||DEMO}catch{}
/* a starting focus, goals and one thing to learn for each month; the money goals come from the person's own numbers */
const YEAR=`Show up every day. Never miss twice.|Prompting and Claude Skills|Set up an automatic transfer to savings for salary day;20 days with half the ticks or more;Choose the one agent I will own
Protect the routine on busy weeks|Connectors and scheduled tasks|Agent version 1 running on real work;Every Sunday review done
Close the first quarter strong|Testing an agent on old work|$3 put away by 31 March;Write a one-page quarter review
Get stronger: beat every main lift from January|GitHub basics: commits, branches, pull requests|Put one project on GitHub;No missed workout week
Build one small tool from start to finish|Claude Code|Ship the tool and show it to someone
Halfway check: fix the weakest tick|Reading data with sheets and simple SQL|$6 put away by 30 June;Halfway review: keep, stop, start
Restart strong for the second half|Python basics|Finish one beginner course;Automate one boring task
Go deeper, not wider|Dashboards and telling a story with numbers|One dashboard my team really uses
Share what I know|Presenting and writing clearly|$9 put away by 30 September;Teach one thing to the team
Cut what wastes time|Agents that check other agents|Drop one habit that costs an hour a day
Finish the money goal early if I can|Product thinking: the problem behind the request|Check the money goal: one month left
Close the year and plan the next|My year in review|$12 put away by 31 December;Write the year in review;Set the 2028 plan`.split('\n');
const plan=()=>{const st=D[U+'/settings'];if(!st||D[U+'/seeded'])return;D[U+'/seeded']={at:Date.now()};const m=st.money||{},per=(+m.pay||0)-(+m.live||0)-String(m.bills||'').split('\n').reduce((a,l)=>a+(+(l.split('|')[1]||'').replace(/[^\d.]/g,'')||0),0);
 YEAR.forEach((l,i)=>{const k=U+'/lists/months/2027-'+String(i+1).padStart(2,'0'),[focus,learn,g]=l.split('|');if(!D[k]?.focus)D[k]={...D[k],focus,learn,goals:g.split(';').filter(t=>per>0||t[0]!='$').map(t=>({t:t.replace(/^\$(\d+)/,(_,n)=>'₹'+(per*n).toLocaleString('en-IN')),d:false}))}});try{localStorage.setItem(KEY,JSON.stringify(D))}catch{}};
const subs=new Set(),cl=x=>x===undefined?x:JSON.parse(JSON.stringify(x)),isO=o=>o&&typeof o=='object'&&!Array.isArray(o);
const merge=(a,b)=>{const o={...a};for(const k in b)o[k]=isO(b[k])&&isO(o[k])?merge(o[k],b[k]):b[k];return o};
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch{throw{code:'quota_exceeded'}}setTimeout(()=>subs.forEach(f=>f()),0)};
const NEWS={};plan();
const at=p=>p.startsWith('news/')?NEWS[p.slice(5)]:D[p];
const snap=p=>({id:p.split('/').pop(),exists:at(p)!==undefined,data:()=>cl(at(p)),metadata:{fromCache:false}});
const listen=f=>{subs.add(f);setTimeout(f,0);return()=>subs.delete(f)};
const doc=p=>({set:async d=>{D[p]=cl(d);keep()},update:async d=>{D[p]=merge(D[p]||{},cl(d));keep()},delete:async()=>{delete D[p];keep()},onSnapshot:n=>listen(()=>n(snap(p)))});
const collection=c=>{const o={limit:()=>o,orderBy:()=>o,onSnapshot:n=>listen(()=>n({docs:(c=='news'?Object.keys(NEWS).map(k=>'news/'+k):Object.keys(D).filter(k=>k.startsWith(c+'/')&&!k.slice(c.length+1).includes('/'))).map(snap),metadata:{fromCache:false}}))};return o};
const getNews=()=>fetch('../news.json').then(r=>r.json()).then(l=>{for(const b of l)if(b?.date)NEWS[b.date]=b;subs.forEach(f=>f())}).catch(()=>{});
getNews();document.addEventListener('visibilitychange',()=>{if(!document.hidden)getNews()});

/* saving and loading a copy */
const save=async({filename,data})=>{const f=new File([data],filename,{type:'application/json'});
 if(navigator.canShare?.({files:[f]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[f]})}catch(e){throw{code:e?.name=='AbortError'?'cancelled':'failed'}}}
 else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}};
const apply=t=>{const i=t.indexOf('{'),o=JSON.parse(t.slice(i,t.lastIndexOf('}')+1));if(!isO(o)||!isO(o.settings))throw 0;try{localStorage.setItem(KEY+'-before',JSON.stringify(D))}catch{}
 D[U+'/settings']=o.settings;for(const c of ['days','months','money','weeks','events'])for(const k in o[c]||{})if(/^[\w-]+$/.test(k)&&isO(o[c][k]))D[U+'/lists/'+c+'/'+k]=o[c][k];plan();keep()};
const pick=()=>new Promise((ok,no)=>{const i=document.createElement('input');i.type='file';i.accept='.json,.txt,application/json,text/plain';i.style.display='none';document.body.append(i);i.onchange=async()=>{try{apply(await i.files[0].text());ok()}catch{no()}finally{i.remove()}};i.oncancel=()=>i.remove();i.click()});
const askCopy=(h,last)=>sheet(h+'<textarea rows="4" aria-label="Paste your copy here" placeholder="Hold here, then tap Paste" hidden></textarea><p class="mute" role="status"></p>',[['Paste my copy',true,async(w,c)=>{const b=c.querySelector('textarea'),m=c.querySelector('[role=status]');let t=b.value.trim();if(!t&&b.hidden)try{t=(await navigator.clipboard.readText()).trim()}catch{}
 if(t)try{apply(t);return location.reload()}catch{{const half=/^[`\sa-z]*\{\s*"settings"/.test(t);m.textContent=half?'The end of the text is missing. Copy the whole box again, then paste it here.':'That is not a One Percent copy. Copy the box from the Claude chat, then paste it here.';b.value=''}}else m.textContent='Hold inside the box and tap Paste. Then tap Load it.';b.hidden=false;b.focus();w.querySelector('.main').textContent='Load it'}],
 ['Choose a file',false,(w,c)=>pick().then(()=>location.reload()).catch(()=>c.querySelector('[role=status]').textContent='That file is not a One Percent copy.')],[last,false,w=>w.remove()]]);

/* food you can type: kcal and protein for one piece, bowl, glass or plate, and its rough weight in grams. Estimates only. */
const F=`roti,rotis,chapati,chapatis,phulka|roti|100|3|40
aloo paratha,aloo parathas|aloo paratha|300|6|120
paratha,parathas|paratha|230|5|80
parotta,porotta|parotta|300|6|100
naan,naans|naan|290|9|90
poori,puri,pooris,puris|poori|120|2|30
masala dosa,masala dosas|masala dosa|330|7|180
dosa,dosas|dosa|160|4|90
idli,idlis,idly,idlies|idli|60|2|40
medu vada,vada,vadas|vada|140|4|50
vada pav|vada pav|300|7|140
pav bhaji|pav bhaji, plate|400|10|300
uttapam|uttapam|220|6|140
upma|upma, bowl|250|6|200
poha|poha, bowl|270|5|200
pongal|pongal, bowl|320|9|220
appam,appams|appam|120|2|60
puttu|puttu|250|5|150
curd rice|curd rice, bowl|280|8|250
lemon rice|lemon rice, bowl|330|6|220
fried rice|fried rice, plate|400|9|280
chicken biryani,biryani,biriyani,chicken biriyani|chicken biryani, plate|550|28|350
mutton biryani,mutton biriyani|mutton biryani, plate|620|30|350
veg biryani,veg biriyani,vegetable biryani|veg biryani, plate|420|9|320
pulao,pulav|pulao, bowl|300|6|220
khichdi|khichdi, bowl|290|9|250
rice,white rice,brown rice|rice, cup cooked|205|4|160
dal,daal,dhal,lentils|dal, bowl|180|10|200
sambar,sambhar|sambar, bowl|130|6|200
rasam|rasam, bowl|50|2|200
rajma|rajma, bowl|230|13|200
chole,chana,chickpeas,chana masala|chole, bowl|270|12|200
sprouts|sprouts, bowl|120|9|120
paneer butter masala,shahi paneer|paneer butter masala, bowl|400|14|200
palak paneer|palak paneer, bowl|300|15|200
paneer|paneer, 100 g|290|18|100
tofu|tofu, 100 g|145|15|100
soya chunks,soya,soy chunks,meal maker|soya chunks, 50 g dry|172|26|50
soya curry|soya curry, bowl|250|24|200
butter chicken|butter chicken, bowl|450|28|220
chicken curry,chicken gravy|chicken curry, bowl|300|28|220
chicken breast,grilled chicken|chicken breast, 100 g|165|31|100
chicken 65,chicken fry|chicken 65, plate|350|28|150
tandoori chicken|tandoori chicken, piece|200|25|110
chicken|chicken, 100 g|190|27|100
fish curry|fish curry, bowl|250|24|220
fried fish,fish fry|fried fish, piece|200|20|100
fish|fish, 100 g|140|24|100
prawns,prawn|prawns, 100 g|100|20|100
mutton curry,mutton|mutton curry, bowl|380|28|220
beef curry,beef fry,beef|beef curry, bowl|320|28|200
egg whites,egg white|egg white|17|3.6|33
egg curry|egg curry, 2 eggs|240|14|220
egg bhurji|egg bhurji, 2 eggs|200|13|130
omelette,omelet,omelettes|omelette, 2 eggs|180|13|120
boiled eggs,boiled egg,eggs,egg|egg|72|6.3|50
curd,yogurt,dahi,yoghurt|curd, bowl|120|7|200
raita|raita, bowl|80|4|150
buttermilk,chaas|buttermilk, glass|40|2|200
lassi|lassi, glass|180|6|250
milk|milk, glass|150|8|250
whey,protein shake,scoop of whey,protein powder|whey, scoop|120|24|32
protein bar|protein bar|200|20|60
green tea,black tea|green tea|2|0|200
black coffee|black coffee|5|0|200
tea,chai|tea with milk|60|1.5|150
coffee|coffee with milk|70|2|150
banana,bananas|banana|105|1.3|118
apple,apples|apple|95|0.5|180
orange,oranges|orange|65|1|140
mango,mangoes|mango|150|1.5|200
guava,guavas|guava|55|2|80
papaya|papaya, bowl|60|1|140
watermelon|watermelon, bowl|45|1|150
grapes|grapes, bowl|100|1|150
dates,date|date|23|0.2|8
almonds,almond,badam|almond|7|0.25|1.2
cashews,cashew,kaju|cashew|9|0.3|1.6
walnuts,walnut|walnut half|13|0.3|2
peanut butter|peanut butter, spoon|95|4|16
peanuts,groundnuts|peanuts, handful|170|7|30
bread,toast,brown bread,slices of bread|bread, slice|75|2.7|30
butter|butter, spoon|35|0|5
ghee|ghee, spoon|45|0|5
cheese|cheese, slice|65|4|20
oats,oatmeal|oats, 40 g dry|155|5|40
cornflakes,cereal,muesli|cereal with milk, bowl|230|8|250
chicken sandwich|chicken sandwich|350|22|180
sandwich,sandwiches|veg sandwich|250|8|150
burger,burgers|burger|400|18|180
pizza|pizza, slice|270|11|110
fries,french fries|fries, medium|340|4|115
momos,momo|momo|45|2|25
noodles,chowmein|noodles, plate|400|9|280
maggi|Maggi, pack|310|7|70
pasta|pasta, plate|400|13|280
shawarma,roll,kathi roll|chicken roll|450|25|230
kebab,kebabs|kebab, piece|90|7|40
samosa,samosas|samosa|260|4|100
pakora,pakoras,bajji|pakora|75|2|25
dhokla|dhokla, piece|80|3|50
pani puri,golgappa|pani puri, 6 pieces|180|3|150
bhel,bhel puri|bhel, plate|250|6|150
chips|chips, small pack|160|2|30
biscuits,biscuit,cookies,cookie|biscuit|45|0.6|9
cake|cake, slice|350|5|100
ice cream|ice cream, scoop|140|2.5|66
chocolate|chocolate bar|240|3|45
gulab jamun|gulab jamun|150|2|50
jalebi|jalebi|150|1|50
ladoo,laddu,ladoos|ladoo|185|3|40
kheer,payasam|kheer, bowl|250|7|180
coke,pepsi,soft drink,soda|soft drink, can|140|0|330
juice|juice, glass|110|1|250
coconut water|coconut water, glass|45|1.7|250
beer|beer, 330 ml|145|1|330
salad|salad, bowl|50|2|150
soup|soup, bowl|90|3|250
aloo sabzi,aloo|aloo sabzi, bowl|180|4|180
sabzi,sabji,vegetables,veggies,veg curry,vegetable curry|vegetable sabzi, bowl|130|4|180
chutney|chutney, spoon|30|1|20
papad|papad|45|3|13`.split('\n').map(l=>{const[a,n,k,p,g]=l.split('|');return{a:a.split(','),n,k:+k,p:+p,g:+g}});
const NAMES=F.flatMap(f=>f.a.map(a=>[a,f])).sort((x,y)=>y[0].length-x[0].length);
const WN={a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,half:.5,couple:2,few:3,dozen:12,twelve:12,fifteen:15,twenty:20};
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const food=q=>{let s=' '+q.toLowerCase().replace(/1\s*\/\s*2|½/g,'half').replace(/(\d),(\d{3})/g,'$1$2').replace(/half a(n)?\b/g,'half').replace(/a couple of/g,'couple').replace(/[^\w.%&+,\s]/g,' ').replace(/\s+/g,' ')+' ',hit=[];
 for(const[a,f]of NAMES){const re=new RegExp('(?:(\\d+(?:\\.\\d+)?|'+Object.keys(WN).join('|')+')\\s*(kg|kilos?|grams?|gms?|g|ml|l|litres?|liters?)?\\s*(?:(?:big|small|medium|large|full|plates?|bowls?|cups?|glass(?:es)?|pieces?|slices?|scoops?|spoons?|tbsp|packs?|packets?|servings?|boiled|fried|plain|of|more)\\s+)*)?\\b'+esc(a)+'\\b');let m;
  while((m=re.exec(s))){const n=m[1]?WN[m[1]]??+m[1]:1,u=m[2]||'',g=/^k/.test(u)?n*1000:/^(l|lit)/.test(u)?n*1000:u?n:0,x=Math.min(40,g?g/f.g:n);hit.push({i:m.index,n:g?`${Math.round(g)} ${/l/.test(u)?'ml':'g'} ${f.n.split(',')[0]}`:x==1?f.n:`${x} x ${f.n}`,k:Math.round(f.k*x),p:Math.round(f.p*x)});s=s.slice(0,m.index)+' '.repeat(m[0].length)+s.slice(m.index+m[0].length)}}
 return hit.sort((x,y)=>x.i-y.i).map(({n,k,p})=>({n,k,p}))};
const talk=(now,q)=>{const s=' '+q.toLowerCase().replace(/(\d),(\d{3})/g,'$1$2').replace(/[’]/g,"'")+' ',r={reply:'',eat:[],steps:null,water:null,weight:null,tick:[],task:[]},left=Math.max(0,now.targets.protein-now.eaten.protein),kl=now.targets.kcal-now.eaten.kcal;let m;
 if(/chest (pain|is tight|feels tight|hurts)|tight chest|pain in (my|the) chest|can't breathe|cannot breathe/.test(s)){r.reply='That can be serious. Call 112 or get to a hospital now, and tell someone near you.';return r}
 if(/\b(pain|dizzy|dizziness|faint\w*|fever|vomit\w*)\b/.test(s)){r.reply='That matters more than any tick today. Rest, drink water, and please see a doctor, soon if it is strong or does not pass.';return r}
 if((m=/^\s*(?:please )?(?:add (?:a )?(?:task|to ?do)|remind me(?: to)?|task|to ?do)\b[:\s,-]*(?:to )?(.+?)\s*$/i.exec(q))){r.task=[m[1][0].toUpperCase()+m[1].slice(1)];r.reply='Added to today.';return r}
 const ask=!/^\s*(did|do|could|is|are)(n't| not)\b/.test(s)&&(/\?\s*$/.test(s)||/^\s*(what|how|when|which|where|who|why|can|could|should|is|are|do|did|tell|show)\b/.test(s));
 if(ask){const nx=now.mealsPlanned.find(x=>!x.eaten),un=now.ticks.filter(x=>!x.done);
  if(/protein|calorie|kcal|eaten/.test(s))r.reply=`You have eaten ${now.eaten.kcal} kcal and ${now.eaten.protein} g protein. ${left?left+' g protein':'No protein'} and ${Math.max(0,kl)} kcal to go.`;
  else if(/eat|meal|lunch|dinner|breakfast|food|snack/.test(s))r.reply=nx?`Next is ${nx.what}, ${nx.when}. About ${nx.kcal} kcal and ${nx.protein} g protein.`:'All four meals are done. If you are still hungry, curd, fruit or a boiled egg is a good choice.';
  else if(/step|walk/.test(s))r.reply=`${now.steps.toLocaleString('en-IN')} of ${now.targets.steps.toLocaleString('en-IN')} steps so far.`;
  else if(/workout|gym|train/.test(s))r.reply=now.workout=='Rest'?'Today is a rest day. A walk or a stretch counts.':`Today is ${now.workout}. The list is in Health.`;
  else if(/bible|read|chapter/.test(s))r.reply=`Today's reading is ${now.bible||'open. Pick any passage'}.`;
  else if(/task|do next|next|left|pending|remaining|today/.test(s)){const t=now.tasks.filter(x=>!x.d).map(x=>x.t);r.reply=(un.length?`Still open: ${un.map(x=>x.name).join(', ')}.`:'Every tick is done.')+(t.length?` Tasks: ${t.join(', ')}.`:'')}
  else r.reply='I can answer about your food, steps, workout, reading and what is left today. For anything bigger, ask in the Claude app.';return r}
 if(/\b(will|going to|gonna|plan to|want to|tomorrow|later)\b/.test(s)){r.reply='Sounds like a plan, so I have not logged it yet. Tell me when it is done, or start with "remind me to" to make it a task.';return r}
 const no=/\b(didn't|did not|haven't|have not|skipped|missed|couldn't|not)\b/.test(s);let f=s;
 if((m=/(\d+(?:\.\d+)?)\s*(k)?\s*(?:steps|step)\b/.exec(f))){r.steps=Math.round(+m[1]*(m[2]?1000:1));f=f.replace(m[0],' ')}
 if((m=/(\d+(?:\.\d+)?|a|an|one|two|three|four|five|six|seven|eight|half)?\s*(?:more )?(glass(?:es)?|cups?|bottles?|litres?|liters?|l|ml)\s*(?:of )?water\b/.exec(f))){const n=m[1]?WN[m[1]]??+m[1]:1,w=/^l/.test(m[2])?n*4:/^ml/.test(m[2])?n/250:/^b/.test(m[2])?n*4:n;r.water=Math.min(20,Math.round((now.water||0)+w));f=f.replace(m[0],' ')}else if(/\b(drank|had|drink)\b.*\bwater\b/.test(f)&&!/coconut/.test(f)){r.water=(now.water||0)+1;f=f.replace(/\bwater\b/,' ')}
 if((m=/(\d{2,3}(?:\.\d+)?)\s*(?:kg|kgs|kilos?)\b/.exec(f))&&(/\b(weigh\w*|weight|scale|i am|i'm|im)\b/.test(f)||!f.replace(m[0],'').trim())){r.weight=+m[1];f=f.replace(m[0],' ')}
 if(!no){r.eat=food(f);const T={quiet:/\b(bible|quiet time|devotion\w*|prayed|prayer)\b/,gym:/\b(gym|workout|worked out|work out|trained|exercised?|training)\b/,news:/\b(news)\b/,better:/(1 ?%|one percent)/,money:/\b(no impulse|didn't spend|no spending)\b/};for(const t of now.ticks)if(!t.done&&(T[t.id]?.test(s)||s.includes(t.name.toLowerCase())))r.tick.push(t.id)}
 if(no&&/\b(spend|spent)\b/.test(s)&&now.ticks.some(t=>t.id=='money'&&!t.done))r.tick.push('money');
 const any=r.eat.length||r.steps!=null||r.water!=null||r.weight||r.tick.length;
 if(!any)r.reply=no?'Okay, nothing logged. Tomorrow is a fresh start.':'I did not catch that. Try "2 eggs and 2 rotis", "8,000 steps", "3 glasses of water", "78.4 kg", "gym done" or "remind me to call the bank".';
 else if(r.eat.length){const p=r.eat.reduce((a,x)=>a+x.p,0);r.reply=left-p>0?`Logged. ${left-p} g protein to go.`:'Logged. That is your protein for today.'}
 else r.reply='Logged. Nice work.';return r};
const sample={json:async()=>{throw 0},limits:async()=>({webSearch:false})};
window.LOCAL={talk:async(n,q)=>talk(n,q),food:async q=>{const f=food(q);if(!f.length)throw{code:'nofood'};return f},ask:()=>askCopy('<h2>Load a copy</h2><p>This replaces your settings here and adds the saved days.</p>','Cancel'),empty:()=>!Object.keys(D).length};
window.claude={use:async n=>({db:{doc,collection},user:{id:async()=>'me'},sample,downloads:{save}}[n]??null)};
navigator.storage?.persist?.().catch(()=>{});


/* how to put it on the home screen, and the first open */
const app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,phone=matchMedia('(pointer:coarse)').matches,ios=/iPhone|iPad|iPod/.test(navigator.userAgent);
const sheet=(h,btns)=>{const w=document.createElement('div');w.id='hello';const c=document.createElement('div');c.className='card';c.setAttribute('role','dialog');c.innerHTML=h;const r=document.createElement('div');r.className='row';for(const[t,main,f]of btns){const b=document.createElement('button');b.type='button';b.textContent=t;if(main)b.className='main';b.onclick=()=>f(w,c);r.append(b)}c.append(r);w.append(c);document.body.append(w)};
})();
