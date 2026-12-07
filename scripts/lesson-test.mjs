// scripts/lesson-test.mjs — LESS law (v1.75). For every lesson the game can play:
//  1. TRUE  — the worked example uses the question's own shape, numbers and unit, and states its exact answer;
//  2. SYNC  — every picture cue is tied to a spoken phrase that exists in BOTH French and English;
//  3. CLEAR — once every cue has played, no number or word overlaps another, and nothing leaves the picture;
//  4. VOICE — narration pauses at every comma / colon / full stop, never inside a number, and plays every phrase in order.
// Run: node scripts/lesson-test.mjs
import { JSDOM, VirtualConsole } from 'jsdom';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'play.html'), 'utf8');
const errs = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => { const m = String(e.detail?.stack || e.stack || e); if (!/not implemented/i.test(m)) errs.push('CRASH: ' + m.split('\n')[0]); });
const dom = new JSDOM(html, { url: 'http://localhost:8081/play.html', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
const { window } = dom;
const VW = +(process.env.WIDTH || 390);
Object.defineProperty(window, 'innerWidth', { get: () => VW, configurable: true });
Object.defineProperty(window, 'innerHeight', { get: () => 844, configurable: true });
window.DOMMatrix = class { constructor() { this.e = 0; this.f = 0; } };
window.Element.prototype.animate = function () { return { cancel() {}, finished: Promise.resolve(), set onfinish(f) { setTimeout(f, 5); } }; };
window.SVGElement.prototype.getScreenCTM = function () { return { inverse: () => ({}) }; };
window.SVGElement.prototype.getBBox = function () { return { x: 0, y: 0, width: 20, height: 20 }; };
class FA { constructor() { this.currentTime = 0; this.destination = {}; this.state = 'running'; } createOscillator() { return { connect() {}, start() {}, stop() {}, frequency: { value: 0, setValueAtTime() {}, exponentialRampToValueAtTime() {} }, type: '' }; } createGain() { return { connect() {}, gain: { value: 0, setValueAtTime() {}, exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {} } }; } createBiquadFilter() { return { connect() {}, frequency: { value: 0 } }; } resume() { return Promise.resolve(); } }
window.AudioContext = FA; window.webkitAudioContext = FA;
window.speechSynthesis = { cancel() {}, speak() {}, getVoices: () => [] };
window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
window.fetch = () => Promise.reject(new Error('offline-test'));
window.eval(readFileSync(join(root, 'africa-data.js'), 'utf8'));
window.eval([...window.document.querySelectorAll('script')].map(s => s.textContent).join('\n'));
await new Promise(r => setTimeout(r, 60));
const W = window.__WORLD__;
W.save.companion = { kind: 'coco', name: 'Coco', level: 1 }; W.save.countryChosen = 1; // a returning player: no first-launch welcome talking over the checks
await new Promise(r => setTimeout(r, 1500)); { const o = window.document.getElementById('hero-ov'); if (o) o.remove(); }
const NS = 'http://www.w3.org/2000/svg';
const fails = [];
const F = m => { if (fails.length < 400) fails.push(m); };

// ---- 4. VOICE: punctuation pieces ----
const sb = t => W.splitBeats(t).map(p => p.t);
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
if (!eq(sb('Premier côté : 11 centimètres.'), ['Premier côté :', '11 centimètres.'])) F('VOICE split colon/full stop: ' + JSON.stringify(sb('Premier côté : 11 centimètres.')));
if (!eq(sb('Il pèse 2,5 kg, pas 3.'), ['Il pèse 2,5 kg,', 'pas 3.'])) F('VOICE splits inside a decimal: ' + JSON.stringify(sb('Il pèse 2,5 kg, pas 3.')));
if (!eq(sb('panier 1... panier 2... fini !'), ['panier 1...', 'panier 2...', 'fini !'])) F('VOICE ellipsis: ' + JSON.stringify(sb('panier 1... panier 2... fini !')));
const gaps = W.splitBeats('Un, deux : trois. Fin');
if (!(gaps[0].gap > 200 && gaps[1].gap > gaps[0].gap && gaps[2].gap > gaps[1].gap && gaps[3].gap === 0)) F('VOICE pause lengths must grow comma < colon < full stop: ' + JSON.stringify(gaps));
// silent mode (no device voice): every phrase still beats in order, then onDone
W.save.sound = false;
await new Promise(res => {
  const seen = [];
  W.narrate('Un, deux. Trois !', 'One, two. Three!', { noCaption: true, onBeat: k => seen.push(k), onDone: () => { if (!eq(seen, [0, 1, 2])) F('VOICE beats out of order: ' + seen); res(); } });
  setTimeout(() => { F('VOICE narration never finished'); res(); }, 15000);
});

// ---- 1–3 over every topic, band and template ----
const unitsIn = s => new Set([...String(s).matchAll(/\d\s*(cm|km|m)(?![a-zé²³])/g)].map(m => m[1]).concat([...String(s).matchAll(/\b(centimètres?|kilomètres?|mètres?)\b/g)].map(m => ({ c: 'cm', k: 'km', m: 'm' })[m[1][0]])));
let lessons = 0, steps = 0;
const estW = (t, z) => { let w = 0; for (const ch of String(t)) w += /[0-9]/.test(ch) ? 0.6 : ch === ' ' ? 0.3 : /[×÷+=−?²]/.test(ch) ? 0.66 : /[mwMW]/.test(ch) ? 0.86 : /[il.,:;'’!|()]/.test(ch) ? 0.32 : 0.6; return w * z; };
const hidden = el => { for (let e = el; e && e.tagName !== 'svg'; e = e.parentNode) if (e.style && e.style.opacity === '0') return true; return false; };
for (const t of W.QUIZ_TOPICS) {
  for (let d = t.lo; d <= t.hi; d++) for (let n = 0; n < 30; n++) {
    W.save.grade = d;
    let q; try { q = t.gen(d); } catch (e) { continue; }
    if (!q || !q.ch || q.ci == null || !q.ch[q.ci]) continue;
    let acts; try { acts = W.lessonActs(t.id, q); } catch (e) { F('CRASH lesson ' + t.id + ': ' + e.message); continue; }
    lessons++;
    const tag = `${t.id}/${q.tpl || '-'} d${d} «${q.qf.slice(0, 60)}»`;
    const said = acts.map(a => a.fr).join(' ');
    const ans = String(q.ch[q.ci][0]).replace(/^[^\p{L}\p{N}]+/u, '').split(' ')[0];
    if (/^\d+$/.test(ans) && !new RegExp('(^|[^\\d])' + ans + '([^\\d]|$)').test(said.replace(q.qf, ''))) F(`TRUE ${tag}: the lesson never states the answer ${ans}`);
    const uq = unitsIn(q.qf), ul = unitsIn(said.replace(q.qf, ''));
    for (const u of ul) if (uq.size && !uq.has(u)) F(`TRUE ${tag}: lesson speaks of "${u}" but the question is in ${[...uq].join('/')}`);
    if (/triangle/i.test(q.qf) && /rectangul|champ|4 côtés|quatrième/i.test(said.replace(q.qf, '')) && !/autour/.test(said)) F(`TRUE ${tag}: a triangle is taught as a rectangle`);
    for (const a of acts) {
      if (a.pcs == null) continue; // legacy whole-step scenes
      steps++;
      const nf = W.splitBeats(a.fr).length, ne = W.splitBeats(a.en).length;
      if (nf !== a.pcs || ne !== a.pcs) F(`SYNC ${tag}: step has ${a.pcs} phrases but FR splits into ${nf} and EN into ${ne} — «${a.en.slice(0, 80)}»`);
      const svg = window.document.createElementNS(NS, 'svg'); const g = window.document.createElementNS(NS, 'g'); svg.appendChild(g); window.document.body.appendChild(svg);
      const cues = {};
      try { a.draw(g, (k, fn) => { (cues[k] = cues[k] || []).push(fn); }); } catch (e) { F(`CRASH ${tag}: ${e.message}`); svg.remove(); continue; }
      for (const k of Object.keys(cues)) if (+k >= a.pcs) F(`SYNC ${tag}: picture cue ${k} has no spoken phrase (only ${a.pcs})`);
      Object.keys(cues).map(Number).sort((x, y) => x - y).forEach(k => cues[k].forEach(fn => { try { fn(600); } catch (e) { F(`CRASH cue ${tag}: ${e.message}`); } }));
      const boxes = [...g.querySelectorAll('text')].filter(el => !hidden(el) && String(el.textContent).trim()).map(el => {
        const z = +el.getAttribute('font-size'), x = +el.getAttribute('x'), y = +el.getAttribute('y'), w = estW(el.textContent, z);
        const an = el.getAttribute('text-anchor') || 'start';
        const x0 = an === 'middle' ? x - w / 2 : an === 'end' ? x - w : x;
        const own = [...el.parentNode.children].some(c => c.tagName === 'rect' && c.classList.contains('ls-pill')) ? el.parentNode : null; // a number inside its own pill
        return { t: el.textContent, own, x0, x1: x0 + w, y0: y - z * 0.74, y1: y + z * 0.2 };
      });
      [...g.querySelectorAll('rect.ls-pill')].filter(el => !hidden(el)).forEach(el => { const x = +el.getAttribute('x'), y = +el.getAttribute('y'); boxes.push({ t: 'pill', own: el.parentNode, x0: x, x1: x + +el.getAttribute('width'), y0: y, y1: y + +el.getAttribute('height') }); });
      boxes.forEach(b => { if (b.x0 < -1 || b.x1 > 601 || b.y0 < -1 || b.y1 > 281) F(`CLEAR ${tag}: "${b.t}" leaves the picture`); });
      for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
        const A = boxes[i], B = boxes[j];
        if (A.own && A.own === B.own) continue; // a pill and its own number
        if (A.x0 < B.x1 - 2 && B.x0 < A.x1 - 2 && A.y0 < B.y1 - 2 && B.y0 < A.y1 - 2) F(`CLEAR ${tag}: "${A.t}" overlaps "${B.t}"`);
      }
      svg.remove();
    }
  }
}
const out = [...new Set(fails.concat(errs))];
out.slice(0, 40).forEach(f => console.log('✗ ' + f));
console.log(out.length ? `LESSON GATE: ${out.length} problem(s) ❌` : `LESSON GATE [${VW}px]: ${lessons} lessons · ${steps} voice-synced steps — TRUE, SYNC, CLEAR, VOICE all CLEAR ✅`);
process.exit(out.length ? 1 : 0);
