import { JSDOM, VirtualConsole } from 'jsdom';
import { readFileSync } from 'node:fs';
const root='/home/claude/nateiva-school-game/';
const html = readFileSync(root+'play.html','utf8');
const dom = new JSDOM(html,{url:'http://localhost:8081/play.html',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:new VirtualConsole()});
const w=dom.window;
w.Element.prototype.animate=function(){return{cancel(){},set onfinish(f){}}};
w.SVGElement.prototype.getBBox=()=>({x:0,y:0,width:20,height:20});
w.speechSynthesis={cancel(){},speak(){},getVoices:()=>[]};w.SpeechSynthesisUtterance=class{};
class FA{createOscillator(){return{connect(){},start(){},stop(){},frequency:{setValueAtTime(){},exponentialRampToValueAtTime(){}}}}createGain(){return{connect(){},gain:{setValueAtTime(){},exponentialRampToValueAtTime(){},linearRampToValueAtTime(){}}}}resume(){return Promise.resolve()}}
w.AudioContext=FA; w.fetch=()=>Promise.reject(1);
w.eval(readFileSync(root+'africa-data.js','utf8'));
w.eval([...w.document.querySelectorAll('script')].map(s=>s.textContent).join('\n'));
await new Promise(r=>setTimeout(r,60));
const W=w.__WORLD__; W.save.demoSeen={__all:1}; W.save.seenIntro={}; for(let g=0;g<=6;g++)for(const z of W.ZONES)W.save.seenIntro['g'+g+':'+z.key]=1;
for(const z of W.ZONES){ const seen={}; for(const g of [0,3,6]){ if(g<(z.lo||0)||g>(z.hi==null?6:z.hi))continue; W.save.grade=g; const m=W.ZONE_MENUS[z.key]?W.ZONE_MENUS[z.key](g):[{id:null}];
 for(const a of m){ W.enterZone(z.key,a.id||undefined); await new Promise(r=>setTimeout(r,40)); const t=w.document.getElementById('mission-text').textContent; const k=a.id; if(!seen[k]) seen[k]=[]; seen[k].push('g'+g+': '+t.slice(0,150)); W.showMap(); } }
 for(const k in seen) console.log(z.key+'/'+k+'\n   '+seen[k].join('\n   ')); }
process.exit(0);
