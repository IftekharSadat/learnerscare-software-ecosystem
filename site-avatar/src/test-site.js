const {JSDOM}=require('jsdom');const fs=require('fs');
function mk(){const dom=new JSDOM('<body></body>',{runScripts:'outside-only',url:'https://learnerscare.com/'});dom.window.eval(fs.readFileSync(__dirname+'/../lc-site-avatar.js','utf8'));return dom.window.lcSite}
const T=JSON.parse(fs.readFileSync(__dirname+'/site_q.json','utf8'));let ok=0,bad=[];
for(const seq of T){const a=mk();let fail=0;for(const [q,exp] of seq){const r=a._decide(q);const got=r.id||(r.fb?'FB'+r.fb:(r.clarify?'CLR:'+r.clarify.options.map(o=>o.id).join('/'):'OUT'));const okk=exp.split('|').some(e=>e===got||(e==='CLR'&&got.startsWith('CLR'))||(e==='CLRhas'&&0));if(!okk){fail++;bad.push(seq.map(x=>x[0]).join(' > ')+'  @ "'+q+'" => '+got+' (want '+exp+')')}else if(r.id){a._state.last=r.id;const e=a._faq.filter(x=>x.id===r.id)[0];const p=e.e.filter(x=>x!=='price')[0];if(p)a._state.ctx=p;a._state.topic=e.t}}if(!fail)ok++}
console.log(ok+'/'+T.length+' sequences ok');bad.forEach(b=>console.log(b));process.exit(0)
