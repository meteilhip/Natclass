// scripts/curriculum-gate.mjs — CURR law (v1.74): every supported country shows its own class
// names, and every local class can reach the core maths topics its official curriculum sets for
// that year. Sources for each expectation are listed in docs/CURRICULA.md.
// Run: node scripts/curriculum-gate.mjs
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
Object.defineProperty(window, 'innerWidth', { get: () => 390, configurable: true });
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

// [country, local class, game band d, maths topics that class must be able to reach]
// Topic ids: addition, soustraction, tables, division, perimetre, aire, fractions, decimaux,
// pourcentages, proportion, volume, equations (QUIZ_TOPICS in play.html).
const EXPECT = [
  ['FR', 'CP', 2, ['addition', 'soustraction']],
  ['FR', 'CE1', 3, ['soustraction', 'tables']],                 // tables 2–5 memorised in CE1
  ['FR', 'CE2', 4, ['tables', 'division', 'perimetre', 'fractions']],
  ['FR', 'CM1', 5, ['fractions', 'decimaux', 'aire']],
  ['FR', 'CM2', 6, ['decimaux', 'proportion', 'pourcentages', 'volume']],
  ['US', 'K', 1, ['addition']],
  ['US', 'Gr.1', 2, ['addition', 'soustraction']],             // 1.OA add/subtract within 20
  ['US', 'Gr.2', 3, ['soustraction']],                         // 2.NBT within 1000
  ['US', 'Gr.3', 4, ['tables', 'division', 'perimetre', 'aire', 'fractions']], // 3.OA.7, 3.MD.7–8, 3.NF
  ['US', 'Gr.4', 5, ['fractions', 'decimaux', 'aire']],        // 4.NF incl. decimal notation
  ['US', 'Gr.5–6', 6, ['volume', 'decimaux', 'pourcentages', 'proportion', 'equations']], // 5.MD, 6.RP, 6.EE
  ['ON', 'Gr.4', 5, ['tables', 'decimaux', 'fractions']],      // facts to 10×10 by Grade 4
  ['ON', 'Gr.5–6', 6, ['tables', 'pourcentages', 'decimaux']], // facts to 12×12 by Grade 5
  ['QC', '3e', 4, ['tables', 'division', 'fractions']],         // 2e cycle
  ['QC', '5e–6e', 6, ['decimaux', 'pourcentages', 'volume']],   // 3e cycle
  ['IT', '2ª', 3, ['tables']],                                  // tabelline in classe seconda
  ['IT', '3ª', 4, ['tables', 'division', 'fractions']],
  ['IT', '5ª', 6, ['decimaux', 'pourcentages', 'fractions']],   // INVALSI grade 5 scope
  ['ES', '2º', 3, ['tables']],                                  // tables of 2, 5, 10
  ['ES', '3º', 4, ['tables', 'division', 'fractions']],         // construction and memorising of tables
  ['ES', '4º', 5, ['decimaux', 'fractions']],                   // decimals, proper fractions ≤ 12
  ['ES', '5º–6º', 6, ['pourcentages', 'proportion', 'decimaux']],
  ['BE', 'P2', 3, ['tables']],
  ['BE', 'P5–P6', 6, ['decimaux', 'pourcentages', 'volume']],
  ['CH', '4H', 3, ['tables']],
  ['CH', '7H–8H', 6, ['decimaux', 'pourcentages', 'volume']],
  // v1.78 — French- and English-speaking Africa and Europe
  ['CI', 'CP2', 2, ['addition', 'soustraction']],
  ['CI', 'CE1', 3, ['tables']],
  ['CI', 'CM2', 6, ['decimaux', 'pourcentages', 'proportion']],      // CEPE scope
  ['SN', 'CI', 1, ['addition']],
  ['CD', '3e', 3, ['tables']],
  ['CD', '5e', 5, ['fractions', 'decimaux']],
  ['CD', '6e', 6, ['pourcentages', 'volume']],                       // ENAFEP scope
  ['NG', 'Pry 2', 2, ['addition', 'soustraction']],
  ['NG', 'Pry 4', 4, ['tables', 'division']],
  ['NG', 'Pry 6', 6, ['pourcentages', 'decimaux']],
  ['GH', 'B3', 3, ['tables']],
  ['KE', 'Gr.4', 4, ['tables', 'division', 'fractions']],
  ['KE', 'Gr.6', 6, ['decimaux', 'pourcentages']],                   // KPSEA scope
  ['ZA', 'Gr.6–7', 6, ['decimaux', 'pourcentages', 'volume']],
  ['GB', 'Y3', 4, ['tables', 'division', 'perimetre', 'fractions']], // NC Year 3: 3, 4, 8 tables, perimeter
  ['GB', 'Y4', 5, ['decimaux', 'aire', 'fractions']],                // NC Year 4: decimals, area by counting squares
  ['GB', 'Y5–6', 6, ['pourcentages', 'volume', 'proportion']],
  ['IE', '5th–6th', 6, ['decimaux', 'pourcentages']],
  ['LU', 'C3.2', 4, ['tables', 'division']],
  ['MT', 'Yr5–6', 6, ['decimaux', 'pourcentages']]
];
const fails = [];
const reach = (d, id) => W.QUIZ_TOPICS.some(t => t.id === id && d >= t.lo && d <= t.hi);
for (const k of W.COUNTRY_ORDER) {
  const c = W.COUNTRIES[k];
  W.save.country = k; W.applyCountry();
  const codes = W.GRADES.map(g => g.code);
  if (k !== 'CM') {
    if (!c.cls || c.cls.length !== 7) fails.push(k + ': needs 7 class bands');
    codes.forEach((cd, i) => { if (cd !== c.cls[i][0]) fails.push(k + ': band ' + i + ' shows ' + cd); if (cd.length > 7) fails.push(k + ': class code too long for a pill: ' + cd); });
  }
  if (new Set(codes).size !== 7) fails.push(k + ': duplicate class names');
  if (!W.examName()) fails.push(k + ': no end-of-primary exam name');
  // "Mon pays" must speak about the chosen country, never Cameroon for a European/American child
  const t = W.QUIZ_TOPICS.find(x => x.id === 'pays_sil');
  for (let n = 0; n < 20; n++) {
    const q = t.gen(1); const txt = q.qf + ' ' + q.ch.map(x => x[0]).join(' ');
    if (k !== 'CM' && /Cameroun|Yaoundé/.test(txt)) fails.push(k + ': "Mon pays" asks about Cameroon');
    if (q.ci == null || !q.ch[q.ci]) fails.push(k + ': "Mon pays" has no right answer');
  }
}
for (const [k, local, d, topics] of EXPECT) {
  W.save.country = k; W.applyCountry();
  if (W.GRADES[d].code !== local) fails.push(`${k} ${local}: mapped band ${d} shows ${W.GRADES[d].code}`);
  for (const id of topics) if (!reach(d, id)) fails.push(`${k} ${local}: cannot reach "${id}" (taught that year)`);
}
// the earlier band of fractions/area must use the gentle first-step questions, with a valid answer
for (const id of ['fractions', 'aire']) {
  const t = W.QUIZ_TOPICS.find(x => x.id === id);
  for (let n = 0; n < 40; n++) {
    const q = t.gen(4);
    if (!/frac_unit|frac_cmp|aire_count/.test(q.tpl || '')) fails.push(id + ' at band 4 is not a first-step question: ' + q.tpl);
    if (q.ci == null || !q.ch[q.ci]) fails.push(id + ' at band 4 has no right answer');
  }
}
W.save.country = 'CM'; W.applyCountry();
const out = [...new Set(fails.concat(errs))];
out.slice(0, 40).forEach(f => console.log('✗ ' + f));
console.log(out.length ? `CURRICULUM GATE: ${out.length} problem(s) ❌` : `CURRICULUM GATE: ${W.COUNTRY_ORDER.length} countries · ${EXPECT.length} class checks CLEAR ✅`);
process.exit(out.length ? 1 : 0);
