// NATEIVA WORLD — jsdom smoke: boot, open all 8 zones at MAT/CP/CM2, hunt JS errors.
import { JSDOM, VirtualConsole } from 'jsdom';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'play.html'), 'utf8');
const africaData = readFileSync(join(root, 'africa-data.js'), 'utf8');
const errs = [];
  // release guard: no unresolved merge markers may ever ship (a broken sw.js froze kids' phones on old versions once)
  {
    const fs2 = await import('node:fs');
    for (const f of ['play.html', 'public/play.html', 'sw.js', 'public/sw.js', 'index.html', 'arcade.html']) {
      try {
        const txt = fs2.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
        if (/^(<<<<<<<|=======$|>>>>>>>)/m.test(txt)) errs.push('MERGE MARKERS left in ' + f);
      } catch (e) {}
    }
    const sw1 = fs2.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
    const sw2 = fs2.readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
    const v1 = (sw1.match(/CACHE_NAME = '([^']+)'/) || [])[1], v2 = (sw2.match(/CACHE_NAME = '([^']+)'/) || [])[1];
    if (!v1 || v1 !== v2) errs.push('sw.js CACHE_NAME mismatch: ' + v1 + ' vs ' + v2);
    const page = fs2.readFileSync(new URL('../play.html', import.meta.url), 'utf8');
    const pub = fs2.readFileSync(new URL('../public/play.html', import.meta.url), 'utf8');
    const a1 = (page.match(/APP_VERSION = '([^']+)'/) || [])[1], a2 = (pub.match(/APP_VERSION = '([^']+)'/) || [])[1];
    if (!a1 || a1 !== a2) errs.push('APP_VERSION mismatch play.html vs public: ' + a1 + ' vs ' + a2);
  }
const vc = new VirtualConsole();
vc.on('jsdomError', e => { const m = String(e.detail?.stack || e.stack || e); if (!/not implemented/i.test(m)) errs.push(m.split('\n').slice(0, 3).join(' | ')); });
const dom = new JSDOM(html, { url: 'http://localhost:8081/play.html', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
const { window } = dom;
const PORTRAIT = !!process.env.PORTRAIT;
const PW = process.env.PORTRAIT === '390' ? 390 : process.env.PORTRAIT === '250' ? 250 : 412;
const PH = process.env.PORTRAIT === '390' ? 844 : process.env.PORTRAIT === '250' ? 540 : 915;
// the TRUE visible x-band on this screen (mkStage: preserveAspectRatio slice, sc = max(w/850, h/1500));
// centers may sit 23px into the crop (big tap targets stay half-visible) — same slack the 412x915 law used.
const SC_P = Math.max(PW / 850, PH / 1500);
const CROP_X = Math.max(0, (850 - PW / SC_P) / 2);
const BAND_LO = Math.round(CROP_X - 23), BAND_HI = Math.round(850 - CROP_X + 23);
if (PORTRAIT) {
  Object.defineProperty(window, 'innerWidth', { get: () => PW, configurable: true });
  Object.defineProperty(window, 'innerHeight', { get: () => PH, configurable: true });
}
// --- stubs for APIs jsdom lacks ---
window.DOMMatrix = class { constructor() { this.e = 0; this.f = 0; } };
const fakeAnim = { cancel() {}, finished: Promise.resolve(), set onfinish(f) { setTimeout(f, 5); }, animate: null };
window.Element.prototype.animate = function () { return { cancel() {}, set onfinish(f) { setTimeout(f, 5); } }; };
window.SVGElement.prototype.getScreenCTM = function () { return { inverse: () => ({}) }; };
window.SVGElement.prototype.getBBox = function () { return { x: 0, y: 0, width: 20, height: 20 }; };
if (!window.SVGSVGElement.prototype.createSVGPoint) window.SVGSVGElement.prototype.createSVGPoint = function () { return { x: 0, y: 0, matrixTransform: () => ({ x: 0, y: 0 }) }; };
class FA { constructor() { this.currentTime = 0; this.destination = {}; this.state = 'running'; } createOscillator() { return { connect: () => {}, start: () => {}, stop: () => {}, frequency: { value: 0 }, type: '' }; } createGain() { return { connect: () => {}, gain: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} } }; } resume() { return Promise.resolve(); } }
window.AudioContext = FA; window.webkitAudioContext = FA;
window.speechSynthesis = { cancel: () => {}, speak: () => {}, getVoices: () => [] };
window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
// mic that always fails: proves the never-block listen-mode fallback
window.SpeechRecognition = class { start() { setTimeout(() => { this.onerror && this.onerror({ error: 'not-allowed' }); this.onend && this.onend(); }, 25); } abort() {} };
window.onerror = (m, s, l) => errs.push('onerror: ' + m + ' @' + l);
try {
  window.eval(africaData);
  window.eval([...window.document.querySelectorAll('script')].map(s => s.textContent).join('\n'));
} catch (e) { errs.push('BOOT: ' + (e.stack || e.message).split('\n').slice(0, 4).join(' | ')); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
const d = window.document;
(async () => {
  await sleep(50);
  const W = window.__WORLD__;
  // seed intro cutscenes as seen (they are tested explicitly below), so crawls aren't blocked
  W.save.seenIntro = {}; W.save.demoSeen = { __all: 1 };
  for (let g2 = 0; g2 <= 6; g2++) for (const z of W.ZONES) W.save.seenIntro['g' + g2 + ':' + z.key] = 1;
  {
    // INTRO CUTSCENE: first visit shows a skippable cutscene; skipping builds the zone
    W.save.grade = 2;
    delete W.save.seenIntro['g2:orchard'];
    W.enterZone('orchard'); await sleep(100);
    const sg = d.getElementById('scene-game');
    if (!/C\u2019EST PARTI|PARTI|LET/.test(sg.textContent)) errs.push('intro: cutscene missing on first visit');
    const skipBtn = [...sg.querySelectorAll('g.grab')].find(g2 => /PARTI|LET/.test(g2.textContent));
    if (!skipBtn) errs.push('intro: skip button missing');
    else { skipBtn.dispatchEvent(new window.Event('pointerdown')); await sleep(120); if (!sg.querySelector('.act-menu') && !sg.querySelector('svg')) errs.push('intro: zone did not build after skip'); }
    if (/PARTI ! \u25B6/.test(sg.textContent) && !sg.querySelector('.act-menu')) errs.push('intro: cutscene did not clear');
    W.showMap(); await sleep(40);
  }
  if (!W) { console.log('FATAL: world did not boot'); errs.forEach(e => console.log(' ✗ ' + e)); process.exit(1); }
  if (!d.querySelector('#scene-map svg')) errs.push('MAP: no svg built');
  {
    // per-class island sets: station count must equal the class's visible zones, and MAT must see FEWER islands than CM2
    const visCount = g2 => W.ZONES.filter(z => g2 >= (z.lo || 0) && g2 <= (z.hi == null ? 6 : z.hi)).length;
    const gradeD = W.save.grade;
    const got = d.querySelectorAll('#scene-map .station').length;
    if (got !== visCount(gradeD)) errs.push('MAP: expected ' + visCount(gradeD) + ' stations at g' + gradeD + ', got ' + got);
    if (!(visCount(0) < visCount(6))) errs.push('MAP: MAT does not get a smaller island set than CM2');
    W.save.grade = 6; W.showMap(); await sleep(60);
    const got6 = d.querySelectorAll('#scene-map .station').length;
    if (got6 !== visCount(6)) errs.push('MAP: expected ' + visCount(6) + ' stations at g6, got ' + got6);
    W.save.grade = gradeD; W.showMap(); await sleep(60);
  }
  // visible-band detector: interactive controls must sit inside the slice-cropped band
  // (390px phone shows only x 78..772 of the 850-wide portrait stage)
  function bandCheck(svg, tag) {
    if (!svg) return;
    try { W.clampBand && W.clampBand(); } catch (e) {} // the game's own self-healing guard runs first — the law then verifies the healed scene
    const acc = (el, idx) => {
      let v = 0, n2 = el;
      while (n2 && n2 !== svg) {
        const m3 = /translate\(\s*(-?[\d.]+)[ ,]*(-?[\d.]+)?/.exec((n2.getAttribute && n2.getAttribute('transform')) || '');
        if (m3) v += parseFloat(m3[idx]) || 0;
        n2 = n2.parentNode;
      }
      return v;
    };
    let bb = 0, bbEx = '';
    svg.querySelectorAll('[class~="grab"]').forEach(el => {
      const hasOwn = /translate/.test((el.getAttribute('transform') || ''));
      if (PORTRAIT) {
        const cxA = parseFloat(el.getAttribute('cx') || el.getAttribute('x') || '0') || 0;
        if (!hasOwn && !cxA && el.tagName !== 'g') return;
        const x = acc(el, 1) + (hasOwn ? 0 : cxA);
        // EDGE LAW: a button's whole box must be on screen, not just its center —
        // the +10/−1 frog buttons were half cut off on a real phone.
        let lo9 = 0, hi9 = 0;
        for (const ch of el.children || []) {
          if (ch.tagName === 'rect' && ch.hasAttribute('width')) { const rx = parseFloat(ch.getAttribute('x') || 0), rw = parseFloat(ch.getAttribute('width') || 0); lo9 = Math.min(lo9, rx); hi9 = Math.max(hi9, rx + rw); }
          else if (ch.tagName === 'ellipse') { const rcx = parseFloat(ch.getAttribute('cx') || 0), rr = parseFloat(ch.getAttribute('rx') || 0); lo9 = Math.min(lo9, rcx - rr); hi9 = Math.max(hi9, rcx + rr); }
          else if (ch.tagName === 'circle') { const rcx = parseFloat(ch.getAttribute('cx') || 0), rr = parseFloat(ch.getAttribute('r') || 0); lo9 = Math.min(lo9, rcx - rr); hi9 = Math.max(hi9, rcx + rr); }
        }
        if (hi9 > lo9) { // shaped element: its box is the truth (clip-offset groups make the raw center meaningless)
          const left9 = x + lo9, right9 = x + hi9;
          const trueLo = BAND_LO + 23, trueHi = BAND_HI - 23; // the real crop line (center slack removed)
          if (left9 < trueLo - 8 || right9 > trueHi + 8) { bb++; if (!bbEx) bbEx = (el.tagName || '?') + ' edges ' + Math.round(left9) + '..' + Math.round(right9); }
        } else if (x < BAND_LO || x > BAND_HI) { bb++; if (!bbEx) bbEx = (el.tagName || '?') + ' x=' + Math.round(x); }
      } else {
        // DESKTOP LANDSCAPE LAW: a 1919x998 screen crops the 1500x850 stage below y~780 — nothing tappable may start below it
        const cyA = parseFloat(el.getAttribute('cy') || el.getAttribute('y') || '0') || 0;
        if (!hasOwn && !cyA && el.tagName !== 'g') return;
        const y = acc(el, 2) + (hasOwn ? 0 : cyA);
        if (y > 782) { bb++; if (!bbEx) bbEx = (el.tagName || '?') + ' y=' + Math.round(y); }
      }
    });
    if (bb) errs.push(tag + (PORTRAIT ? ' [BAND]: ' : ' [LANDY]: ') + bb + ' interactive el outside the visible screen (' + bbEx + ')');
  }
  for (const grade of [0, 2, 6]) {
    W.save.grade = grade;
    for (const z of W.ZONES) {
      const before = errs.length;
      try { W.enterZone(z.key); } catch (e) { errs.push(z.key + '@g' + grade + ' ENTER CRASH: ' + (e.stack || e.message).split('\n')[0]); }
      await sleep(80);
      const door0 = d.querySelector('#scene-game .act-card');
      if (door0) { door0.click(); await sleep(110); }
      await sleep(40);
      const svg = d.querySelector('#scene-game svg');
      const quizHtml = d.querySelector('#scene-game .quiz-wrap');
      if (z.key === 'academy' || z.key === 'mathlab' || z.key === 'griot' || z.key === 'themes') { if (!quizHtml || !quizHtml.textContent.trim()) errs.push(z.key + '@g' + grade + ': quiz UI empty'); }
      else if (!svg || svg.childNodes.length < 3) errs.push(z.key + '@g' + grade + ': stage looks empty');
      // off-canvas detector: no element may sit beyond the stage width (depth <= 2)
      if (svg) {
        const stW = PORTRAIT ? 850 : 1500;
        let bad = 0, badEx = '';
        [...svg.children].forEach(c1 => {
          [c1, ...c1.children].forEach(el => {
            const m2 = /translate\(\s*(-?[\d.]+)/.exec(el.getAttribute && (el.getAttribute('transform') || '') || '');
            if (m2) { const x = parseFloat(m2[1]); if (x > stW + 140) { bad++; if (!badEx) badEx = (el.tagName || '?') + ' x=' + x; } }
          });
        });
        if (bad) errs.push(z.key + '@g' + grade + (PORTRAIT ? ' [PORTRAIT]' : '') + ': ' + bad + ' off-canvas (' + badEx + ')');
        bandCheck(svg, z.key + '@g' + grade);
      }
      const mt = d.getElementById('mission-text').textContent;
      if (z.key !== 'theatre' && !mt) errs.push(z.key + '@g' + grade + ': no mission set');
      if (errs.length > before) errs.slice(before).forEach(e => console.log(' ✗ ' + e));
      try { W.showMap(); } catch (e) { errs.push('showMap crash after ' + z.key + ': ' + e.message); }
      await sleep(30);
    }
  }
  // fuzz every quiz generator at every grade — shape + crash check
  const QT = W.QUIZ_TOPICS;
  for (let g = 0; g <= 6; g++) {
    W.save.grade = g;
    for (const t of QT.filter(t => g >= t.lo && g <= t.hi)) {
      for (let k = 0; k < 25; k++) {
        try {
          const q = t.gen(g);
          if (!q || !Array.isArray(q.ch) || q.ch.length < 2) { errs.push('quiz ' + t.id + '@g' + g + ': bad choices'); break; }
          if (!(q.ci >= 0 && q.ci < q.ch.length)) { errs.push('quiz ' + t.id + '@g' + g + ': ci out of range (' + q.ci + ')'); break; }
          if (!Array.isArray(q.sf) || !q.sf.length || !Array.isArray(q.se) || !q.se.length) { errs.push('quiz ' + t.id + '@g' + g + ': missing steps'); break; }
          if (q.ch.some(c => !c[0] || !c[1])) { errs.push('quiz ' + t.id + '@g' + g + ': empty choice label'); break; }
          const labels = q.ch.map(c => c[0]);
          if (new Set(labels).size !== labels.length) { errs.push('quiz ' + t.id + '@g' + g + ': duplicate choices ' + labels.join('/')); break; }
        } catch (e) { errs.push('quiz ' + t.id + '@g' + g + ' GEN CRASH: ' + (e.stack || e.message).split('\n')[0]); break; }
      }
    }
  }
  // differentiation checks: paint fractions at CM, garden organ round at CE1+
  W.save.grade = 6; W.enterZone('paint', 'fraction'); await sleep(150);
  if (!/\d\/\d/.test(d.getElementById('mission-text').textContent)) errs.push('paint@g6: no fraction task (' + d.getElementById('mission-text').textContent + ')');
  W.showMap(); await sleep(30);
  for (const g of [3, 6]) {
    W.save.grade = g; W.enterZone('garden', 'organs'); await sleep(120);
    try { window.__GARDEN_TEST__.partRound(); await sleep(80); const mt = d.getElementById('mission-text').textContent; if (!/[Tt]ouche|[Tt]ap/.test(mt)) errs.push('garden@g' + g + ': organ round has no tap mission'); } catch (e) { errs.push('garden partRound@g' + g + ' CRASH: ' + e.message); }
    W.showMap(); await sleep(30);
  }
  // differentiation proof: distinct missions across grades per zone
  const diffReport = [];
  for (const z of W.ZONES) {
    const seen = new Set();
    for (const g of [0, 3, 6]) { W.save.grade = g; try { W.enterZone(z.key); } catch (e) {} await sleep(90); const dd2 = d.querySelector('#scene-game .act-card'); if (dd2) { dd2.click(); await sleep(90); } seen.add(d.getElementById('mission-text').textContent.slice(0, 60)); try { W.showMap(); } catch (e) {} await sleep(20); }
    diffReport.push(z.key + ':' + seen.size);
  }
  console.log('MISSION VARIETY (zone:distinct across MAT/CE1/CM2):', diffReport.join(' '));
  // DOOR DIFFERENTIATION LAW: on curriculum islands the chapter set itself must change
  // between MAT (g0) and CM2 (g6) — baby doors retire, upper-class doors appear
  for (const zk of ['orchard', 'bubbles', 'paint', 'splash', 'garden', 'safari', 'chess', 'words', 'builder', 'river', 'puzzle', 'create', 'music', 'seek', 'pets', 'marche']) {
    const mFn = W.ZONE_MENUS[zk];
    if (!mFn) { errs.push('doors: no menu for ' + zk); continue; }
    const ids0 = mFn(0).map(a => a.id).sort().join(','), ids6 = mFn(6).map(a => a.id).sort().join(',');
    if (ids0 === ids6) errs.push('doors ' + zk + ': SAME door set at MAT and CM2 (' + ids0 + ')');
    if (mFn(0).length < 1 || mFn(6).length < 2) errs.push('doors ' + zk + ': not enough doors (g0 ' + mFn(0).length + ', g6 ' + mFn(6).length + ')');
  }
  // every activity door opens and builds a stage (pre-master everything so all chapters are unlocked for the crawl)
  const MENUZ = ['orchard', 'bubbles', 'paint', 'splash', 'garden', 'safari', 'chess', 'words', 'builder', 'music', 'pets', 'puzzle', 'parrot', 'mathlab', 'river', 'seek', 'create', 'academy', 'marche'];
  for (const g of [0, 6]) { W.save.grade = g; for (const z of W.ZONES) for (const a of W.Mastery.zoneActs(z.key)) W.Mastery.mark(z.key, a.id); }
  for (const zk of MENUZ) {
    for (const g of [0, 6]) {
      W.save.grade = g;
      W.enterZone(zk); await sleep(90);
      const doors = [...d.querySelectorAll('#scene-game .act-card')];
      for (let di = 0; di < doors.length; di++) {
        W.enterZone(zk); await sleep(70);
        const ds2 = [...d.querySelectorAll('#scene-game .act-card')];
        if (!ds2[di]) break;
        ds2[di].click(); await sleep(110);
        const stg = d.querySelector('#scene-game svg') || d.querySelector('#scene-game .quiz-wrap');
        if (!stg) errs.push(zk + ' door' + di + '@g' + g + ': no stage after pick');
        bandCheck(d.querySelector('#scene-game svg'), zk + ' door' + di + '@g' + g);
      }
      W.showMap(); await sleep(30);
    }
  }
  // EXAM simulation: 10 questions, varied answers, results sheet with score
  for (const g of [1, 6]) {
    W.save.grade = g;
    W.enterZone('academy', 'revision'); await sleep(150);
    try {
      W.Academy._exam();
      await sleep(150);
      const seenQs = new Set();
      for (let k = 0; k < 10; k++) {
        const btns = [...d.querySelectorAll('.qz-a:not(:disabled)')];
        if (!btns.length) { errs.push('exam@g' + g + ': no answers at Q' + (k + 1)); break; }
        const qTxt = d.querySelector('.qz-q') ? d.querySelector('.qz-q').textContent : '';
        seenQs.add(qTxt);
        btns[k % btns.length].click();
        await sleep(60);
        // v1.71 MISS LAW: a wrong answer no longer reveals + unlocks "next" —
        // the child must choose; the driver takes Passer, like a child would.
        const mrSkip = d.querySelector('.qz-missrow .qm-skip');
        if (mrSkip) { mrSkip.click(); await sleep(60); }
        const nx = d.querySelector('.qz-next.on');
        if (!nx) { errs.push('exam@g' + g + ': next missing at Q' + (k + 1)); break; }
        nx.click();
        await sleep(90);
      }
      const sc = d.querySelector('.qz-score');
      if (!sc || !/\/ 10/.test(sc.textContent)) errs.push('exam@g' + g + ': no /10 results sheet');
      if (!((W.save.examLog || {})[g] || []).length) errs.push('exam@g' + g + ': trial not logged in examLog');
      if (seenQs.size < (g <= 2 ? 7 : 8)) errs.push('exam@g' + g + ': questions repeat too much (' + seenQs.size + '/10 unique)');
    } catch (e) { errs.push('exam@g' + g + ' CRASH: ' + (e.stack || e.message).split('\n')[0]); }
    W.showMap(); await sleep(40);
  }
  // step through every Math Lab lesson at its grades — catch run() crashes
  for (const L of W.ML_LESSONS) {
    for (const g of [L.lo, L.hi]) {
      W.save.grade = g;
      try {
        const sv = d.createElementNS('http://www.w3.org/2000/svg', 'svg');
        const steps = L.make(sv, g);
        if (!Array.isArray(steps) || steps.length < 3) { errs.push('mathlab ' + L.id + ': too few steps'); continue; }
        steps.forEach((st2, i) => { if (!st2.f || !st2.e) errs.push('mathlab ' + L.id + ' step' + i + ': missing text'); try { st2.run(); } catch (e) { errs.push('mathlab ' + L.id + ' step' + i + ' RUN CRASH: ' + e.message); } });
      } catch (e) { errs.push('mathlab ' + L.id + ' MAKE CRASH: ' + e.message); }
    }
  }
  // griot stories shape check
  for (const st2 of W.GRIOT_STORIES) {
    if (!st2.panels || st2.panels.length < 2) errs.push('griot ' + st2.id + ': too few panels');
    if (!st2.qs || st2.qs.length !== 3) errs.push('griot ' + st2.id + ': needs 3 questions');
    (st2.qs || []).forEach((q, i) => {
      if (!(q.ci >= 0 && q.ci < q.ch.length)) errs.push('griot ' + st2.id + ' q' + i + ': ci out of range');
      if (q.ch.some(c => !c[0] || !c[1])) errs.push('griot ' + st2.id + ' q' + i + ': empty choice');
      if (!q.sf || !q.sf.length || !q.se || !q.se.length) errs.push('griot ' + st2.id + ' q' + i + ': missing steps');
    });
  }
  // ---- CHAPTER LOCKS: with a fresh save, chapter 2 must refuse until chapter 1 is mastered ----
  {
    W.save.acts = {}; W.save.grade = 6;
    W.enterZone('orchard'); await sleep(90);
    let cards = [...d.querySelectorAll('#scene-game .act-card')];
    if (cards.length < 3) errs.push('chapters: orchard@g6 expected several chapters, got ' + cards.length);
    if (!cards.some(c => c.classList.contains('locked'))) errs.push('chapters: no locked chapter on fresh save');
    if (!cards[cards.length - 1] || !cards[cards.length - 1].textContent.includes('FINAL')) errs.push('chapters: Grand Défi card missing/last');
    const locked = cards.find(c => c.classList.contains('locked'));
    if (locked) { locked.click(); await sleep(80); if (!d.querySelector('#scene-game .act-menu')) errs.push('chapters: locked chapter opened anyway'); }
    cards[0].click(); await sleep(110);
    if (!d.querySelector('#scene-game svg')) errs.push('chapters: chapter 1 did not open on fresh save');
    W.showMap(); await sleep(30);
    // GRAND DÉFI: master the regular chapters, then the final must run as a 5-question themed quiz to the crown
    for (const a of W.Mastery.zoneActs('orchard')) if (a.id !== '_final') W.Mastery.mark('orchard', a.id);
    W.enterZone('orchard', '_final'); await sleep(120);
    let okGD = true;
    const PD = el => el.dispatchEvent(new d.defaultView.Event('pointerdown', { bubbles: true, cancelable: true }));
    for (let k = 0; k < 8 && okGD; k++) {
      await sleep(60);
      if (d.getElementById('cheer-card').classList.contains('on')) break;
      const ans = [...d.querySelectorAll('#scene-game .qz-a')];
      if (ans.length) {
        (ans.find(b => b.getAttribute('data-k') === '1') || ans[0]).click(); await sleep(60);
        const nx = d.querySelector('#scene-game .qz-next.on');
        if (!nx) { errs.push('granddefi: next missing at Q' + (k + 1)); okGD = false; break; }
        nx.click(); await sleep(90);
      } else {
        // SVG format (balloon race / treasure): tap the element marked data-k='1'; it advances itself
        const sv = [...d.querySelectorAll('#scene-game svg [data-k]')].filter(el => el.getAttribute('data-k') === '1' && el.isConnected);
        if (!sv.length) { errs.push('granddefi: no answers at Q' + (k + 1)); okGD = false; break; }
        PD(sv[0]);
        await sleep(1700);
      }
    }
    if (okGD) await sleep(2600);
    if (okGD && !W.Mastery.has('orchard', '_final')) errs.push('granddefi: final not marked mastered after completion');
    if (okGD && !W.Mastery.zoneDone('orchard')) errs.push('granddefi: zone not crowned after final');
    d.getElementById('cheer-card').classList.remove('on');
    W.save.acts = {}; W.showMap(); await sleep(30);
  }
  // ---- PER-BAND FINALS: MAT gets the spoken treasure hunt, CP-CE2 the balloon race, CM the boss (tested above)
  {
    for (const a of W.Mastery.zoneActs('orchard')) if (a.id !== '_final') { W.save.grade = 0; W.Mastery.mark('orchard', a.id); W.save.grade = 3; W.Mastery.mark('orchard', a.id); }
    W.save.grade = 0; W.enterZone('orchard', '_final'); await sleep(160);
    if (!d.querySelector('#scene-game .chest-lid')) errs.push('finals: MAT final is not the treasure hunt');
    W.showMap(); await sleep(30);
    W.save.grade = 3; W.enterZone('orchard', '_final'); await sleep(260);
    if (![...d.querySelectorAll('#scene-game [data-k]')].length) errs.push('finals: CE1 final has no balloons');
    W.showMap(); await sleep(30);
    W.save.acts = {};
  }
  // ---- NATEIVA MARKET: roll the dice, answer a stall question, buy it, coins update ----
  {
    W.save.grade = 2;
    W.enterZone('market'); await sleep(140);
    const dice = d.getElementById('mk-dice');
    if (!dice) errs.push('market: dice button missing');
    else {
      let bought = false, coinsMoved = false;
      for (let turn2 = 0; turn2 < 12 && !bought; turn2++) {
        dice.dispatchEvent(new window.Event('pointerdown'));
        await sleep(1200 + 6 * 300 + 700); // roll anim + max moves + resolve
        const modal = [...d.querySelectorAll('#scene-game .qz-a')];
        if (modal.length) {
          (modal.find(b => b.getAttribute('data-k') === '1') || modal[0]).click();
          await sleep(1100);
          const buy = [...d.querySelectorAll('#scene-game .qz-next')].find(b => /ACHETER|BUY/.test(b.textContent));
          if (buy) { buy.click(); bought = true; await sleep(300); }
        }
        await sleep(2300 + 1300 + 2200); // robot turn
      }
      const hud = d.querySelector('#scene-game svg') && d.querySelector('#scene-game svg').textContent;
      if (hud && !/¢/.test(hud)) errs.push('market: coin HUD missing');
      if (!bought) errs.push('market: could not buy a stall in 12 turns (modal/buy flow broken?)');
    }
    W.showMap(); await sleep(40);
  }
  // ---- PREREQUISITES: division demands practised tables; practising clears the gap ----
  {
    W.save.topicStats = {};
    const gap = W.prereqGap('division');
    if (!gap || gap.id !== 'compter') errs.push('prereq: fresh child division gap should be the deepest foundation (compter), got ' + (gap && gap.id));
    W.save.topicStats = { compter: [5, 6], addition: [4, 5] };
    const gap2 = W.prereqGap('division');
    if (!gap2 || gap2.id !== 'tables') errs.push('prereq: with addition practised, division gap should be tables, got ' + (gap2 && gap2.id));
    W.save.topicStats = { compter: [5, 6], addition: [4, 5], tables: [3, 4] };
    if (W.prereqGap('division')) errs.push('prereq: division should be ready once tables practised');
    W.save.topicStats = {};
  }
  // ---- MIC NEVER BLOCKS: 2 failed mic attempts must open listen-mode and let the chapter complete ----
  {
    W.save.grade = 2;
    W.enterZone('parrot', 'repete'); await sleep(140);
    const mic = d.querySelector('#scene-game svg [data-mic]');
    if (!mic) errs.push('mic: repete did not render a mic');
    else {
      const PD9 = el => el.dispatchEvent(new d.defaultView.Event('pointerdown', { bubbles: true, cancelable: true }));
      PD9(mic); await sleep(350);
      const mic2 = d.querySelector('#scene-game svg [data-mic]');
      if (mic2) { PD9(mic2); await sleep(500); }
      const cards = [...d.querySelectorAll('#scene-game svg [data-k]')];
      if (!cards.length) errs.push('mic: listen-mode fallback did NOT appear after 2 mic failures');
      else {
        const good9 = cards.find(c9 => c9.getAttribute('data-k') === '1');
        if (!good9) errs.push('mic: fallback has no correct card');
        else { PD9(good9); await sleep(120); }
      }
    }
    W.showMap(); await sleep(80);
  }
  // ---- PARENT SPACE: time limits logic ----
  {
    const P = W.Parent;
    W.save.pLimits = {}; W.save.playLog = {}; W.save.pBonus = {};
    if (!P.allowed().ok) errs.push('parent: no limits should mean allowed');
    W.save.playLog[P.todayKey()] = 31;
    W.save.pLimits = { daily: 30 };
    if (P.allowed().ok) errs.push('parent: daily limit exceeded should block');
    W.save.pBonus[P.todayKey()] = 15;
    if (!P.allowed().ok) errs.push('parent: bonus minutes should unblock');
    W.save.pLimits = { days: [(new Date().getDay() + 1) % 7] };
    if (P.allowed().ok) errs.push('parent: disallowed day should block');
    W.save.pLimits = {}; W.save.playLog = {}; W.save.pBonus = {};
    try { P.panel(); if (!d.getElementById('pp-overlay').classList.contains('on')) errs.push('parent: panel did not open'); d.getElementById('pp-exit').click(); } catch (e) { errs.push('parent: panel CRASH ' + e.message); }
    // ---- PLAYTIME CONTROL (v1.70): spec presets, 5-min warning, companion break screen, once-a-day PIN extension ----
    W.save.companion = { kind: 'momo', name: 'Banjo', level: 2 };
    W.save.pLimits = { daily: 30 }; W.save.playLog = {}; W.save.pBonus = {}; delete W.save.pExtDay;
    try { P.panel(); } catch (e) { errs.push('playtime: panel CRASH ' + e.message); }
    const dvals = [...d.querySelectorAll('#pp-daily option')].map(o => o.value);
    if (JSON.stringify(dvals) !== JSON.stringify(['0', '15', '30', '45', '60', '90', '120'])) errs.push('playtime: daily presets wrong: ' + dvals.join(','));
    if (d.getElementById('pp-exit')) d.getElementById('pp-exit').click();
    W.save.playLog[P.todayKey()] = 24; P._warnKey = null;
    P.tick(); // -> 25 played, exactly 5 left: the gentle warning must fire (toast shown + spoken)
    if (!d.getElementById('net-toast')) errs.push('playtime: 5-minute warning toast missing');
    const wk9 = P._warnKey;
    if (!wk9) errs.push('playtime: warning key not armed');
    P.tick(); // -> 26 played, 4 left: no second warning
    if (P._warnKey !== wk9) errs.push('playtime: warning fired twice');
    W.save.playLog[P.todayKey()] = 30;
    P.timeUp(P.allowed().why || 'test');
    const tg = d.getElementById('tg-overlay');
    if (!tg.classList.contains('on')) errs.push('playtime: break screen did not open');
    if (!tg.querySelector('#tg-buddy svg')) errs.push('playtime: break screen has no companion art');
    if (!/Banjo/.test(tg.textContent)) errs.push('playtime: break screen does not name the companion');
    if (!/demain|tomorrow/.test(tg.textContent)) errs.push('playtime: break screen missing when-play-returns line');
    tg.querySelector('#tg-parent').click(); // no PIN yet in this fresh world: gate offers PIN creation, then the callback
    const pinIn = d.getElementById('pg-new');
    if (pinIn) { pinIn.value = '1234'; d.getElementById('pg-nok').click(); }
    const b15 = [...tg.querySelectorAll('button')].find(b => /\+15/.test(b.textContent));
    if (!b15) errs.push('playtime: +15 extension not offered after the parent gate');
    else {
      b15.click();
      if (W.save.pExtDay !== P.todayKey()) errs.push('playtime: extension day not recorded');
      if ((W.save.pBonus[P.todayKey()] || 0) !== 15) errs.push('playtime: extension minutes not added');
      if (tg.classList.contains('on')) errs.push('playtime: break screen did not close after extension');
      W.save.playLog[P.todayKey()] = 45; // extended limit reached again the same day
      P.timeUp('test');
      tg.querySelector('#tg-parent').click(); // PIN now exists: keypad path — type 1-2-3-4
      for (const k9 of ['1', '2', '3', '4']) { const kb = d.querySelector('[data-pg="' + k9 + '"]'); if (kb) kb.click(); }
      const b15b = [...tg.querySelectorAll('button')].find(b => /\+15/.test(b.textContent));
      if (b15b) errs.push('playtime: +15 offered a second time the same day');
      if (!/déjà utilisée|already used/.test(tg.textContent)) errs.push('playtime: extension-used note missing');
      tg.classList.remove('on');
    }
    W.save.pLimits = {}; W.save.playLog = {}; W.save.pBonus = {}; delete W.save.pExtDay;
  }
  // ---- SAGE Q&A: every sample question + country lookups must answer ----
  {
    const QS = ['pourquoi il pleut', 'why does the sun shine', 'que mange le lion', 'comment poussent les plantes',
      'pourquoi le bateau flotte', "c'est quoi une fraction", 'pourquoi on dort', 'capitale du cameroun',
      'nigeria', 'kenya', 'pourquoi le ciel est bleu', 'what is a syllable', 'multiplication', 'kilimandjaro'];
    for (const q of QS) {
      const a = W.sageAnswer(q);
      if (!a) { errs.push('sage: no answer for "' + q + '"'); continue; }
      if (!a.a || !a.a[0] || !a.a[1] || a.a[0].length < 20) errs.push('sage "' + q + '": bad answer shape');
      if (a.z && !W.ZONES.find(z => z.key === a.z)) errs.push('sage "' + q + '": unknown zone ' + a.z);
    }
    const cm = W.sageAnswer('capitale du cameroun');
    if (!cm || !/Yaound/.test(cm.a[0])) errs.push('sage: cameroun capital wrong: ' + (cm && cm.a[0]));
    if (W.sageAnswer('xyzqwk blorp')) errs.push('sage: answered gibberish');
    // the search panel renders the sage card + chips without crashing
    try { W.renderSearch(''); W.renderSearch('pourquoi il pleut ?'); } catch (e) { errs.push('sage render CRASH: ' + e.message); }
  }
  // ---- MASTERY: complete every activity -> 21 crowns -> next-class button -> grade switch ----
  {
    W.save.grade = 1;
    const M = W.Mastery;
    if (typeof W.Rounds.ramp !== 'function' || W.Rounds.ramp.call({ idx: 4 }) !== 2) errs.push('mastery: Rounds.ramp broken');
    W.save.acts = {};
    if (M.classCount() !== 0) errs.push('mastery: expected 0 crowns after reset, got ' + M.classCount());
    for (const z of W.ZONES) for (const a of M.zoneActs(z.key)) M.mark(z.key, a.id);
    if (!M.classDone()) errs.push('mastery: classDone false after marking all (' + M.classCount() + '/' + W.ZONES.length + ')');
    W.save.grade = 0; // marks were for g1: crowns must be per-class
    if (M.classCount() !== 0) errs.push('mastery: crowns leaked across grades (' + M.classCount() + ' at g0)');
    W.save.grade = 1;
    W.showMap(); await sleep(60);
    const mapTxt = d.getElementById('scene-map').textContent;
    if (!/TERMIN|COMPLETE|Passe en|Move up/.test(mapTxt)) errs.push('mastery: class-complete banner missing on map');
    const g0 = W.save.grade;
    W.nextClass(); await sleep(60);
    if (W.save.grade !== g0 + 1) errs.push('mastery: nextClass did not advance grade');
    W.save.acts = {}; W.save.grade = 0; // clean state for theatre step
  }
  // ---- FROG GATE (V1.79, retest item 1): PLAY frog problems to completion.
  // v1.78's gate never played the frog: ~1 problem in 4 at CM1/CM2 was
  // unwinnable (answer past the line's last tick, +1 dead at the end, no
  // win could fire). This gate draws problems at CP/CE1/CM1/CM2, asserts
  // the winnability invariant (start AND answer inside the line, position
  // label names the target), then hops greedily and requires the landing
  // fanfare for EVERY problem.
  {
    W.save.seenIntro = W.save.seenIntro || {}; for (let g9 = 0; g9 <= 6; g9++) for (const z9 of W.ZONES) W.save.seenIntro['g' + g9 + ':' + z9.key] = 1;
    W.save.demoSeen = { __all: 1 };
    if (!W.save.companion) W.save.companion = { kind: 'leo', name: 'Gate', level: 1 };
    const readFrog9 = () => {
      const svg = d.querySelector('#scene-game svg'); if (!svg) return null;
      const texts = [...svg.querySelectorAll('text')].map(t => t.textContent);
      const prob = texts.find(t => /= \?/.test(t)) || null;
      if (!prob) return null;
      const m9 = prob.match(/(\d+)\s*([+−-])\s*(\d+)/); if (!m9) return null;
      const posT = texts.find(t => /Tu es sur|You are on/.test(t)) || '';
      const pm = posT.match(/(\d+)\s*\/\s*(\d+)/);
      const ticks = texts.filter(t => /^\d+$/.test(t)).map(Number);
      return { prob, a: +m9[1], target: m9[2] === '+' ? +m9[1] + +m9[3] : +m9[1] - +m9[3], pos: pm ? +pm[1] : null, posTarget: pm ? +pm[2] : null, lo: ticks.length ? Math.min(...ticks) : null, hi: ticks.length ? Math.max(...ticks) : null };
    };
    const hopBtn9 = lbl => {
      const svg = d.querySelector('#scene-game svg'); if (!svg) return null;
      return [...svg.querySelectorAll('g.grab')].find(g9 => { const t9 = g9.querySelector('text'); return t9 && t9.textContent === lbl; }) || null;
    };
    for (const g9 of [2, 3, 5, 6]) {
      W.save.grade = g9; W.save.progress = {};
      W.enterZone('orchard', 'ligne'); await sleep(250);
      let done9 = 0, rounds9 = 0;
      while (done9 < 4 && rounds9++ < 8) {
        let st = null;
        for (let w9 = 0; w9 < 40 && !st; w9++) { st = readFrog9(); if (!st) await sleep(150); }
        if (!st) { errs.push('frog g' + g9 + ': no problem on screen'); break; }
        if (st.lo === null || st.a < st.lo || st.a > st.hi) errs.push('frog g' + g9 + ': start ' + st.a + ' outside line ' + st.lo + '..' + st.hi + ' (' + st.prob + ')');
        if (st.target < st.lo || st.target > st.hi) errs.push('frog g' + g9 + ': UNWINNABLE — answer ' + st.target + ' outside line ' + st.lo + '..' + st.hi + ' (' + st.prob + ')');
        if (st.posTarget !== st.target) errs.push('frog g' + g9 + ': position label does not name the target (' + st.prob + ', label target=' + st.posTarget + ')');
        let landed = false;
        for (let h9 = 0; h9 < 80 && !landed; h9++) {
          const cap9 = (d.getElementById('live-caption') || {}).textContent || '';
          const cur9 = readFrog9();
          if (/ATTERRISSAGE|LANDING/.test(cap9) || !cur9 || cur9.prob !== st.prob) { landed = true; break; }
          if (cur9.pos === null) { await sleep(60); continue; }
          const dl9 = st.target - cur9.pos;
          if (dl9 === 0) { await sleep(120); continue; }
          const lbl9 = Math.abs(dl9) >= 10 ? (dl9 > 0 ? '+10' : '−10') : (dl9 > 0 ? '+1' : '−1');
          const b9 = hopBtn9(lbl9);
          if (!b9) { errs.push('frog g' + g9 + ': hop button ' + lbl9 + ' missing (' + st.prob + ')'); break; }
          b9.dispatchEvent(new d.defaultView.Event('pointerdown', { bubbles: true }));
          await sleep(60);
        }
        if (landed) done9++; else errs.push('frog g' + g9 + ': problem never landed — frog stuck (' + st.prob + ')');
        for (let w9 = 0; w9 < 30; w9++) { const nx9 = readFrog9(); if (!nx9 || nx9.prob !== st.prob) break; await sleep(150); }
      }
      if (done9 < 4) errs.push('frog g' + g9 + ': only ' + done9 + '/4 problems played to a landing');
      try { W.showMap(); } catch (e) {}
      await sleep(120);
    }
  }
  // theatre needs longer (timed narration) — let timers run briefly at g0
  W.save.grade = 0; W.enterZone('theatre'); await sleep(400);
  console.log(errs.length ? `WORLD SMOKE${PORTRAIT ? ` [PORTRAIT ${PW}x${PH}]` : ''}: ${errs.length} issues` : 'WORLD SMOKE' + (PORTRAIT ? ` [PORTRAIT ${PW}x${PH}]` : ' [LANDSCAPE]') + ': ALL CLEAR ✅ (' + W.ZONES.length + ' zones × 3 grades)');
  errs.forEach(e => console.log(' ✗ ' + e.slice(0, 220)));
  process.exit(errs.length ? 1 : 0);
})();
