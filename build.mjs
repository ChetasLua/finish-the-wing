// node build.mjs : one self-contained file. Pictures are all code; only the score and foley are audio data.
import fs from 'node:fs';const r=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8');
const js=['core','dyn','rig','gl','sets','shots','main'].map(f=>`// ===== ${f}.js =====\n`+r(`src/${f}.js`)).join('\n');
const a=new URL('audio/mix.m4a',import.meta.url),au=fs.existsSync(a)?fs.readFileSync(a).toString('base64'):'';
const html=r('src/page.html').replace('/*JS*/',()=>js).replace('/*AUDIO*/',()=>au);
fs.writeFileSync(new URL('dist/finish-the-wing.html',import.meta.url),html);console.log((html.length/1024).toFixed(0)+' KB, code '+(js.length/1024).toFixed(0)+' KB');
