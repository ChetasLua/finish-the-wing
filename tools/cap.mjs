// node tools/cap.mjs <url-or-file> <out-prefix> [times csv | -] [w h dpr] : headless stills through CDP; window.__frame(t) draws one exact time
import {spawn} from 'node:child_process';import fs from 'node:fs';import path from 'node:path';import os from 'node:os';
const [,,url,out,times='-',W='1920',H='1080',DPR='1',evalJs='']=process.argv;
const prof=fs.mkdtempSync(path.join(process.env.CAP_TMP||os.tmpdir(),'ftw-'));
const CH=process.env.CHROME||{darwin:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',win32:'C:/Program Files/Google/Chrome/Application/chrome.exe'}[process.platform]||'google-chrome';
const ch=spawn(CH,['--headless=new','--remote-debugging-port=0','--user-data-dir='+prof,...(process.platform==='darwin'?['--use-angle=metal']:[]),'--enable-gpu','--ignore-gpu-blocklist','--mute-audio','--no-first-run','--allow-file-access-from-files','--ftw-capture','about:blank'],{stdio:['ignore','ignore','pipe']});
const kill=()=>{try{ch.kill('SIGKILL')}catch{}try{fs.rmSync(prof,{recursive:true,force:true})}catch{}};
const guard=setTimeout(()=>{console.error('timeout');kill();process.exit(2)},+(process.env.CAP_MS||110000));
let ws,id=0;const pend=new Map();
const ev=await new Promise((r,j)=>{let b='';ch.stderr.on('data',d=>{b+=d;const m=b.match(/ws:\/\/[^\s]+/);if(m)r(m[0])});ch.on('exit',()=>j(new Error('chrome exit '+b.slice(-400))))});
const port=new URL(ev).port,list=await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
ws=new WebSocket(list.find(x=>x.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id){const p=pend.get(d.id);pend.delete(d.id);d.error?p[1](new Error(JSON.stringify(d.error))):p[0](d.result)}
  else if(d.method==='Runtime.consoleAPICalled')console.log('[page]',...d.params.args.map(a=>a.value??a.description));else if(d.method==='Runtime.exceptionThrown')console.log('[throw]',d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text)};
const S=(method,params={})=>new Promise((r,j)=>{pend.set(++id,[r,j]);ws.send(JSON.stringify({id,method,params}))});
const J=async e=>{const r=await S('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true,userGesture:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||'eval');return r.result.value};
try{
  await S('Runtime.enable');await S('Page.enable');await S('Emulation.setDeviceMetricsOverride',{width:+W,height:+H,deviceScaleFactor:+DPR,mobile:false});
  await S('Page.navigate',{url:/^\w+:/.test(url)?url:'file://'+path.resolve(url.split('?')[0])+(url.includes('?')?'?'+url.split('?')[1]:'')});
  for(let i=0;;i++){await new Promise(r=>setTimeout(r,150));if(await J('!!window.__READY'))break;if(i>500)throw new Error('never ready')}
  if(evalJs)console.log('eval',JSON.stringify(await J(evalJs)));
  for(const t of times.split(',')){if(t!=='-')await J(`window.__frame(${t})`);
    const r=await S('Page.captureScreenshot',{format:'jpeg',quality:92});fs.writeFileSync(`${out}${t==='-'?'':'_'+(+t).toFixed(2).padStart(6,'0')}.jpg`,Buffer.from(r.data,'base64'))}
}catch(e){console.error('ERR',e.message);process.exitCode=1}finally{clearTimeout(guard);kill()}
process.exit();
