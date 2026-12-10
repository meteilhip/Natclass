// Plays the v1.73 games end-to-end in jsdom: Word Arena (3 acts), Kofi's Fields (3), Code-Cartoon (3), Languages (3).
// Win path → zoneComplete; loss path → rematch card; FR + EN; every class band. Fails on any JS error.
import { JSDOM, VirtualConsole } from 'jsdom';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errs = []; let tag = 'boot';
const vc = new VirtualConsole(); vc.on('jsdomError', e => { const m = String(e.detail?.stack || e.stack || e); if (!/not implemented/i.test(m)) errs.push(tag + ': ' + m.split('\n').slice(0, 2).join(' | ')); });
const dom = new JSDOM(readFileSync(join(root, 'play.html'), 'utf8'), { url: 'http://localhost:8081/play.html', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
const w = dom.window;
Object.defineProperty(w, 'innerWidth', { get: () => 390 }); Object.defineProperty(w, 'innerHeight', { get: () => 844 });
w.Element.prototype.animate = function () { return { cancel() {}, set onfinish(f) { setTimeout(f, 5); } }; };
w.SVGElement.prototype.getBBox = () => ({ x: 0, y: 0, width: 20, height: 20 });
w.SVGElement.prototype.getScreenCTM = function () { return { inverse: () => ({}) }; };
if (!w.SVGSVGElement.prototype.createSVGPoint) w.SVGSVGElement.prototype.createSVGPoint = function () { return { x: 0, y: 0, matrixTransform: () => ({ x: 0, y: 0 }) }; };
w.speechSynthesis = { cancel() {}, speak() {}, getVoices: () => [] }; w.SpeechSynthesisUtterance = class {};
class FA { createOscillator() { return { connect() {}, start() {}, stop() {}, frequency: { setValueAtTime() {}, exponentialRampToValueAtTime() {} } }; } createGain() { return { connect() {}, gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {} } }; } resume() { return Promise.resolve(); } }
w.AudioContext = FA; w.fetch = () => Promise.reject(new Error('offline'));
w.onerror = (m, s, l) => errs.push(tag + ': onerror ' + m + ' @' + l);
const _st = w.setTimeout.bind(w); w.setTimeout = (f, ms, ...a) => _st(f, Math.max(0, (ms || 0) / 10), ...a);
w.eval(readFileSync(join(root, 'africa-data.js'), 'utf8'));
w.eval([...w.document.querySelectorAll('script')].map(s => s.textContent).join('\n'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
await sleep(60);
const W = w.__WORLD__, d = w.document;
w.__thinkScale = 0.02; // robots think in real time; the test compresses it (the child-facing floor is 13–20 s)
W.save.demoSeen = { __all: 1 }; W.save.seenIntro = {}; for (let g = 0; g <= 6; g++) for (const z of W.ZONES) W.save.seenIntro['g' + g + ':' + z.key] = 1;
const stage = () => d.querySelector('#scene-game svg.stage');
const cheer = () => d.getElementById('cheer-card').classList.contains('on');
const fire = el => el.dispatchEvent(new w.Event('pointerdown', { bubbles: true }));
async function waitFor(fn, ms = 20000) { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (fn()) return true; await sleep(60); } return false; }
let played = 0;
const PLAN = [['fr', 0], ['en', 3], ['fr', 6], ['en', 1], ['fr', 5]];
for (const [lang, grade] of PLAN) {
  W.save.lang = lang; W.save.grade = grade;
  const acts = z => (W.ZONE_MENUS[z](grade) || []).map(a => a.id);
  // ---------- ARENA ----------
  for (const act of acts('arena')) {
    tag = `arena/${act}@g${grade}/${lang}`; W.showMap(); W.save.arenaTier = 1; W.enterZone('arena', act); played++;
    let guard = 0;
    while (!cheer() && guard++ < (/defs/.test(act) ? 160 : 40)) {
      await sleep(260);
      const sv = stage(); if (!sv) { errs.push(tag + ': no stage'); break; }
      const before = W.Rounds.idx;
      const grabs = [...sv.querySelectorAll('g.grab')].filter(g => !g.__locked);
      const body9 = [...sv.querySelectorAll('g')].find(g => g.__bxs), board9 = [...sv.querySelectorAll('g')].find(g => g.__ans);
      if (/gram/.test(act) && body9) { const tg = body9.__bxs[body9.__basket]; const card = grabs.find(g => g.__drop); if (card) card.__drop(tg.x, tg.y); }
      else if (/defs/.test(act) && board9) { if (board9.__mine || /VOLE|STEAL/.test(sv.textContent)) { const tile = grabs.find(g => g.__val === board9.__ans); if (tile) fire(tile); } }
      else if (/gram/.test(act)) { for (const g of grabs) { if (!g.__drop) continue; for (const tx of [155, 425, 695, 410, 750, 1090]) for (const ty of [690, 745, 1240, 560]) { if (W.Rounds.idx > before) break; try { g.__drop(tx, ty); } catch (e) {} } if (W.Rounds.idx > before) break; } }
      else for (const g of grabs) { fire(g); await sleep(15); if (W.Rounds.idx > before || cheer()) break; }
    }
    if (!cheer()) errs.push(tag + ': could not win the match (no completion)');
    d.getElementById('cheer-card').classList.remove('on');
  }
  // ARENA loss → rematch card appears
  { tag = `arena/loss@g${grade}/${lang}`; W.showMap(); W.save.arenaTier = 5; W.enterZone('arena', acts('arena')[0]);
    // v1.85: Kiko never answers for the child — a slow child still picks the word after Kiko pulls, round after round
    const ok = await waitFor(() => { const sv = stage(); if (sv && /avant toi|found it first/i.test(d.getElementById('live-caption').textContent)) [...sv.querySelectorAll('g.grab')].filter(g => !g.__locked).forEach(fire); return sv && /REVANCHE|REMATCH/.test(sv.textContent); }, 200000);
    if (!ok) errs.push(tag + ': no rematch card when Kiko wins'); else { const rb = [...stage().querySelectorAll('g.grab')].find(g => /REVANCHE|REMATCH/.test(g.textContent)); fire(rb); await sleep(200); if (/REVANCHE|REMATCH/.test(stage().textContent)) errs.push(tag + ': rematch did not restart'); } }
  // ---------- FARM ----------
  for (const act of acts('farm')) {
    tag = `farm/${act}@g${grade}/${lang}`; W.showMap(); W.save.farmTier = 1; W.enterZone('farm', act); played++;
    for (let season = 0; season < 3; season++) {
      await sleep(120);
      const sv = stage();
      const tray = [...sv.querySelectorAll('g.grab')].filter(g => g.__drop);
      const corn = tray[0], dog = tray.find(g => /🐕/.test(g.textContent));
      const cells = [...sv.querySelectorAll('g > rect[rx="14"]')].map(r => { const m = /translate\(([-\d.]+),([-\d.]+)\)/.exec(r.parentNode.getAttribute('transform')); return m ? { x: +m[1], y: +m[2], f: (r.parentNode.textContent.match(/☀/g) || []).length } : null; }).filter(Boolean).sort((a, b) => b.f - a.f);
      let placed = 0;
      for (const c of cells) { if (placed >= 4) break; if (corn.__drop(c.x, c.y)) placed++; }
      if (dog && cells[4]) dog.__drop(cells[4].x, cells[4].y);
      const hb = [...sv.querySelectorAll('g.grab')].find(g => /RÉCOLTER|HARVEST/.test(g.textContent));
      if (!hb) { errs.push(tag + ': no harvest button'); break; }
      fire(hb);
      await waitFor(() => cheer() || /REVANCHE|REMATCH/.test(stage() ? stage().textContent : '') || /Saison (\d)|Season (\d)/.test(stage().textContent) && (stage().textContent.match(/(Saison|Season) (\d)/) || [])[2] > season + 1, 8000);
    }
    const ok = await waitFor(() => cheer() || /REVANCHE|REMATCH/.test(stage() ? stage().textContent : ''), 12000);
    if (!ok) errs.push(tag + ': match did not end (no cheer, no rematch)');
    d.getElementById('cheer-card').classList.remove('on');
  }
  // ---------- CODE-CARTOON ----------
  if (grade >= 1) for (const act of acts('codecart')) {
    tag = `codecart/${act}@g${grade}/${lang}`; W.showMap(); W.enterZone('codecart', act); played++; await sleep(100);
    const inp = d.querySelector('.cc-in'), add = [...d.querySelectorAll('.cc-btn')].find(b => /Ajouter|Add/.test(b.textContent));
    const chip = txt => [...d.querySelectorAll('.cc-chip')].find(c => c.textContent === txt);
    const typeL = async ls => { for (const l of ls) { const c = chip(l); if (c) c.click(); else { inp.value = l; add.click(); } await sleep(10); } };
    const EN = lang === 'en';
    if (/draw/.test(act)) { if (!/0$/.test(act)) { inp.value = EN ? 'blah 2' : 'avanc 2'; add.click(); await sleep(20); if (!/avance|Je ne connais|don’t know/.test(d.querySelector('.cc-lines').textContent)) errs.push(tag + ': no friendly help on a wrong line'); [...d.querySelectorAll('.cc-x')].forEach(x => x.click()); } await typeL(EN ? ['background blue', 'sun'] : ['fond bleu', 'soleil']); await sleep(200); if (W.Rounds.idx < 1) errs.push(tag + ': target picture not recognised'); }
    if (/anim/.test(act)) { await typeL(EN ? ['move 2', 'move 2'] : ['avance 2', 'avance 2']); d.querySelector('.cc-play').click(); await waitFor(() => W.Rounds.idx >= 1, 9000); if (W.Rounds.idx < 1) errs.push(tag + ': level 1 program did not catch the star'); }
    if (act === 'film') { await typeL(EN ? ['hero monkey', 'move 2', 'jump', 'say Hello!', 'repeat 2 jump', 'spin'] : ['héros singe', 'avance 2', 'saute', 'dis Bonjour !', 'répète 2 saute', 'tourne']); d.querySelector('.cc-play').click(); await waitFor(() => W.Rounds.idx >= 1, 15000); if (W.Rounds.idx < 1) errs.push(tag + ': film was not accepted'); }
  }
  // ---------- LANGUAGES ----------
  for (const act of acts('langs')) {
    tag = `langs/${act}@g${grade}/${lang}`; W.showMap(); W.save['langTier_' + act.replace(/2$/, '')] = 1; W.enterZone('langs', act); played++; await sleep(150);
    const g0 = [...stage().querySelectorAll('g.grab')]; g0.slice(0, -1).forEach(fire); fire(g0[g0.length - 1]);
    await sleep(400);
    let guard = 0;
    while (!cheer() && guard++ < 40) { const before = W.Rounds.idx; const opts = [...stage().querySelectorAll('g.grab')].filter(g => g.__it && !g.__locked); for (const g of opts) { fire(g); await sleep(10); if (W.Rounds.idx > before) break; } await sleep(320); }
    if (!cheer()) errs.push(tag + ': passport duel not completable');
    d.getElementById('cheer-card').classList.remove('on');
  }
}
console.log(errs.length ? 'NEW-GAMES TEST: ' + errs.length + ' issues\n' + [...new Set(errs)].slice(0, 40).map(e => '  ✗ ' + e).join('\n') : 'NEW-GAMES TEST: ALL CLEAR ✅ (' + played + ' plays, FR+EN, MAT/SIL/CE1/CM1/CM2)');
process.exit(errs.length ? 1 : 0);
