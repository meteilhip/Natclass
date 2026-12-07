import { JSDOM, VirtualConsole } from 'jsdom';
import { readFileSync } from 'node:fs';
const root='/home/claude/nateiva-school-game/';
const html = readFileSync(root+'play.html','utf8');
const vc = new VirtualConsole();
const dom = new JSDOM(html,{url:'http://localhost:8081/play.html',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window;
w.Element.prototype.animate=function(){return{cancel(){},set onfinish(f){}}};
w.speechSynthesis={cancel(){},speak(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=class{};
class FA{createOscillator(){return{connect(){},start(){},stop(){},frequency:{}}}createGain(){return{connect(){},gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}}}}resume(){return Promise.resolve()}}
w.AudioContext=FA;
w.eval(readFileSync(root+'africa-data.js','utf8'));
w.eval([...w.document.querySelectorAll('script')].map(s=>s.textContent).join('\n'));
await new Promise(r=>setTimeout(r,60));
const W=w.__WORLD__;
const out={};
for(const z of W.ZONES){ const s=new Set(); for(let d=0;d<=6;d++){ W.save.grade=d; const m=W.ZONE_MENUS&&W.ZONE_MENUS[z.key]?W.ZONE_MENUS[z.key](d):null; (m||[{id:'(none)'}]).forEach(a=>s.add(a.id)); } out[z.key]=[...s].join(','); }
console.log(out); console.log('exposed:',Object.keys(W).filter(k=>/demo|Demo|ZONE|Rounds|zoneComplete|enterZone|showMap|mkStage|say|mission/.test(k)).join(' '));
process.exit(0);
