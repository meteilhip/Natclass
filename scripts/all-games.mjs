// ALL-GAMES GATE (v1.73): every screen shape × every class (MAT→CM2) × every activity.
// Laws per activity:
//   VIS   — every interactive box and every piece of writing lies fully on screen
//   BAND  — nothing sits under the reserved HUD/caption band
//   OVER  — no two pieces of writing overprint each other
//   FLOW  — completing an activity never restarts it (next chapter ≠ current, freeze after cheer)
//   CRASH — no JS error while building
// Usage: SCREEN=fold node scripts/all-games.mjs   (no SCREEN = run every screen in parallel)
import { JSDOM, VirtualConsole } from 'jsdom';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const SCREENS = {
  tiny: [250, 540], phone360: [360, 740], phone390: [390, 844], phone412: [412, 915], fold: [860, 850],
  tabletP: [768, 1024], tabletL: [1024, 768], phoneL: [844, 390], laptop: [1366, 657], desktop: [1920, 969]
};
const SCREEN = process.env.SCREEN;
if (!SCREEN) {
  const names = Object.keys(SCREENS);
  let fails = 0, done = 0;
  const outs = {};
  await Promise.all(names.map(n => new Promise(res => {
    const ch = spawn(process.execPath, [fileURLToPath(import.meta.url)], { env: { ...process.env, SCREEN: n } });
    let o = ''; ch.stdout.on('data', d => o += d); ch.stderr.on('data', d => o += d);
    ch.on('close', code => { outs[n] = o; if (code) fails++; done++; res(); });
  })));
  for (const n of names) process.stdout.write(outs[n]);
  console.log(fails ? `ALL-GAMES GATE: ${fails}/${names.length} screens FAILED` : `ALL-GAMES GATE: ALL ${names.length} SCREENS CLEAR ✅`);
  process.exit(fails ? 1 : 0);
}
const [SW_, SH_] = SCREENS[SCREEN];
const html = readFileSync(join(root, 'play.html'), 'utf8');
const errs = [];
const vc = new VirtualConsole();
let curTag = 'boot';
vc.on('jsdomError', e => { const m = String(e.detail?.stack || e.stack || e); if (!/not implemented/i.test(m)) errs.push('CRASH ' + curTag + ': ' + m.split('\n').slice(0, 2).join(' | ')); });
const dom = new JSDOM(html, { url: 'http://localhost:8081/play.html', runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
const { window } = dom;
Object.defineProperty(window, 'innerWidth', { get: () => SW_, configurable: true });
Object.defineProperty(window, 'innerHeight', { get: () => SH_, configurable: true });
window.DOMMatrix = class { constructor() { this.e = 0; this.f = 0; } };
window.Element.prototype.animate = function () { return { cancel() {}, finished: Promise.resolve(), set onfinish(f) { setTimeout(f, 5); } }; };
window.SVGElement.prototype.getScreenCTM = function () { return { inverse: () => ({}) }; };
window.SVGElement.prototype.getBBox = function () { return { x: 0, y: 0, width: 20, height: 20 }; };
if (!window.SVGSVGElement.prototype.createSVGPoint) window.SVGSVGElement.prototype.createSVGPoint = function () { return { x: 0, y: 0, matrixTransform: () => ({ x: 0, y: 0 }) }; };
class FA { constructor() { this.currentTime = 0; this.destination = {}; this.state = 'running'; } createOscillator() { return { connect: () => {}, start: () => {}, stop: () => {}, frequency: { value: 0, setValueAtTime() {}, exponentialRampToValueAtTime() {} }, type: '' }; } createGain() { return { connect: () => {}, gain: { value: 0, setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {}, linearRampToValueAtTime: () => {} } }; } createBiquadFilter() { return { connect() {}, frequency: { value: 0 } }; } resume() { return Promise.resolve(); } }
window.AudioContext = FA; window.webkitAudioContext = FA;
window.speechSynthesis = { cancel: () => {}, speak: () => {}, getVoices: () => [] };
window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
window.SpeechRecognition = class { start() { setTimeout(() => { this.onerror && this.onerror({ error: 'not-allowed' }); this.onend && this.onend(); }, 25); } abort() {} };
window.fetch = () => Promise.reject(new Error('offline-test'));
window.onerror = (m, s, l) => errs.push('CRASH ' + curTag + ': ' + m + ' @' + l);
window.eval(readFileSync(join(root, 'africa-data.js'), 'utf8'));
window.eval([...window.document.querySelectorAll('script')].map(s => s.textContent).join('\n'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
await sleep(60);
const W = window.__WORLD__;
const d = window.document;
W.save.seenIntro = {}; W.save.demoSeen = { __all: 1 };
for (let g = 0; g <= 6; g++) for (const z of W.ZONES) W.save.seenIntro['g' + g + ':' + z.key] = 1;
W.save.companion = W.save.companion || { kind: 'blob', name: 'Gloup', level: 1 };

// ---- tiny 2D affine engine for SVG transform chains ----
const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
function parseT(t) {
  let m = [1, 0, 0, 1, 0, 0];
  const re = /(translate|scale|rotate|matrix)\(([^)]*)\)/g; let r;
  while ((r = re.exec(t || ''))) {
    const v = r[2].split(/[\s,]+/).filter(Boolean).map(Number);
    if (r[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0] || 0, v[1] || 0]);
    else if (r[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
    else if (r[1] === 'matrix') m = mul(m, v);
    else if (r[1] === 'rotate') { const a = (v[0] || 0) * Math.PI / 180, cx = v[1] || 0, cy = v[2] || 0; m = mul(m, [1, 0, 0, 1, cx, cy]); m = mul(m, [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]); m = mul(m, [1, 0, 0, 1, -cx, -cy]); }
  }
  return m;
}
function ctm(el, svg) {
  const chain = []; for (let n = el; n && n !== svg; n = n.parentNode) chain.push(n);
  let m = [1, 0, 0, 1, 0, 0];
  for (let i = chain.length - 1; i >= 0; i--) m = mul(m, parseT(chain[i].getAttribute && chain[i].getAttribute('transform')));
  return m;
}
const ap = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
function hidden(el, svg) {
  for (let n = el; n && n !== svg; n = n.parentNode) {
    if (!n.getAttribute) continue;
    const op = n.getAttribute('opacity'); if (op !== null && parseFloat(op) < 0.05) return true;
    const st = n.getAttribute('style') || ''; if (/display\s*:\s*none|visibility\s*:\s*hidden|opacity\s*:\s*0(\.0+)?(;|$)/.test(st)) return true;
    if (n.getAttribute('display') === 'none' || n.getAttribute('visibility') === 'hidden') return true;
  }
  return false;
}
const emojiRe = /\p{Extended_Pictographic}/u;
function textBox(el, svg) {
  const txt = (el.textContent || '').trim(); if (!txt) return null;
  let fs = 0; for (let n = el; n && n !== svg && !fs; n = n.parentNode) fs = parseFloat(n.getAttribute && n.getAttribute('font-size')) || 0;
  fs = fs || 16;
  const x = parseFloat((el.getAttribute('x') || '0').split(/[\s,]+/)[0]) || 0, y = parseFloat((el.getAttribute('y') || '0').split(/[\s,]+/)[0]) || 0;
  let anc = el.getAttribute('text-anchor'); for (let n = el.parentNode; !anc && n && n !== svg; n = n.parentNode) anc = n.getAttribute && n.getAttribute('text-anchor');
  const len = [...txt].reduce((a, ch) => a + (emojiRe.test(ch) ? 1.15 : /[A-Z0-9MW]/.test(ch) ? 0.64 : 0.54), 0);
  const w = len * fs, h = fs;
  const x0 = anc === 'middle' ? x - w / 2 : anc === 'end' ? x - w : x;
  const m = ctm(el, svg);
  const p1 = ap(m, x0, y - h * 0.8), p2 = ap(m, x0 + w, y + h * 0.2);
  return { l: Math.min(p1[0], p2[0]), r: Math.max(p1[0], p2[0]), t: Math.min(p1[1], p2[1]), b: Math.max(p1[1], p2[1]), txt, fs: fs * Math.abs(m[3]) };
}
function shapeBox(el, svg) {
  const m = ctm(el, svg);
  const pts = [];
  const kids = el.tagName === 'g' ? [...el.children] : [el];
  for (const ch of kids) {
    const mm = el.tagName === 'g' ? mul(m, parseT(ch.getAttribute('transform'))) : m;
    const A = k => parseFloat(ch.getAttribute(k) || 0);
    if (ch.tagName === 'rect') { pts.push(ap(mm, A('x'), A('y')), ap(mm, A('x') + A('width'), A('y') + A('height'))); }
    else if (ch.tagName === 'circle') { pts.push(ap(mm, A('cx') - A('r'), A('cy') - A('r')), ap(mm, A('cx') + A('r'), A('cy') + A('r'))); }
    else if (ch.tagName === 'ellipse') { pts.push(ap(mm, A('cx') - A('rx'), A('cy') - A('ry')), ap(mm, A('cx') + A('rx'), A('cy') + A('ry'))); }
  }
  if (!pts.length) return null;
  return { l: Math.min(...pts.map(p => p[0])), r: Math.max(...pts.map(p => p[0])), t: Math.min(...pts.map(p => p[1])), b: Math.max(...pts.map(p => p[1])) };
}
function checkStage(tag) {
  const svg = d.querySelector('#scene-game svg.stage'); if (!svg) return;
  try { W.clampBand && W.clampBand(); } catch (e) {}
  const vb = (svg.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number);
  if (vb.length !== 4) return;
  const [vx, vy, vw, vh] = vb;
  const sc = SW_ / vw;
  const bandBot = vy + (W.Frame.m.top || 0) / sc;          // stage y where the HUD/caption band ends
  const L = vx + 2, R = vx + vw - 2, B = vy + vh - 2;
  let vis = 0, band = 0, ex1 = '', ex2 = '';
  const boxes = [];
  svg.querySelectorAll('text').forEach(el => {
    if (hidden(el, svg)) return;
    const bx = textBox(el, svg); if (!bx) return;
    if (bx.fs < 1) return;
    boxes.push(bx);
    const slack = bx.fs * 0.25;
    if (bx.l < L - slack || bx.r > R + slack || bx.b > B + slack) { vis++; if (!ex1) ex1 = '"' + bx.txt.slice(0, 22) + '" ' + Math.round(bx.l) + '..' + Math.round(bx.r) + ' y' + Math.round(bx.t) + '..' + Math.round(bx.b); }
    else if (bx.t < bandBot - slack && bx.b > vy) { band++; if (!ex2) ex2 = '"' + bx.txt.slice(0, 22) + '" top ' + Math.round(bx.t) + ' < band ' + Math.round(bandBot); }
  });
  svg.querySelectorAll('[class~="grab"]').forEach(el => {
    if (hidden(el, svg)) return;
    const bx = shapeBox(el, svg); if (!bx) return;
    const w = bx.r - bx.l, h = bx.b - bx.t; if (w < 4 || h < 4) return;
    if (w > vw * 0.9 && h > vh * 0.6) return; // full-screen hit catchers
    if (bx.l < L - 10 || bx.r > R + 10 || bx.b > B + 10) { vis++; if (!ex1) ex1 = 'grab ' + Math.round(bx.l) + '..' + Math.round(bx.r) + ' y' + Math.round(bx.t) + '..' + Math.round(bx.b); }
    else if (bx.t < bandBot - 10) { band++; if (!ex2) ex2 = 'grab top ' + Math.round(bx.t) + ' < band ' + Math.round(bandBot); }
  });
  // BOX: outlined UI boxes (cards, pills, panels) must be fully on screen too
  let bx9 = 0, exB = '';
  svg.querySelectorAll('rect').forEach(el => {
    if (hidden(el, svg)) return;
    const st = el.getAttribute('stroke'), fl = el.getAttribute('fill');
    if (!st || st === 'none' || !fl || fl === 'none' || /rgba\([^)]*,\s*0(\.0+)?\)/.test(fl)) return;
    if (parseFloat(el.getAttribute('x') || 0) < -1500) return; // bled background
    for (let n = el.parentNode; n && n !== svg; n = n.parentNode) if (n.getAttribute && (n.getAttribute('clip-path') || n.tagName === 'clipPath' || n.tagName === 'defs')) return; // clipped art is cut on purpose
    const bx = shapeBox(el, svg); if (!bx) return;
    const w = bx.r - bx.l, h = bx.b - bx.t; if (w < 20 || h < 16 || w > vw * 0.95) return;
    if (bx.l < L - 6 || bx.r > R + 6) { bx9++; if (!exB) exB = 'box ' + Math.round(bx.l) + '..' + Math.round(bx.r) + ' (screen ' + Math.round(L) + '..' + Math.round(R) + ') y' + Math.round(bx.t); }
  });
  if (bx9) errs.push('BOX ' + tag + ': ' + bx9 + ' box(es) cut by the screen edge (' + exB + ')');
  if (vis) errs.push('VIS ' + tag + ': ' + vis + ' off-screen (' + ex1 + ')');
  if (band) errs.push('BAND ' + tag + ': ' + band + ' under the HUD band (' + ex2 + ')');
  // OVER: two pieces of writing must not overprint
  let ov = 0, ex3 = '';
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j];
    if (a.txt === b.txt && Math.abs(a.l - b.l) < 2 && Math.abs(a.t - b.t) < 2) continue; // outline duplicate
    const ix = Math.min(a.r, b.r) - Math.max(a.l, b.l), iy = Math.min(a.b, b.b) - Math.max(a.t, b.t);
    if (ix <= 0 || iy <= 0) continue;
    const small = Math.min((a.r - a.l) * (a.b - a.t), (b.r - b.l) * (b.b - b.t));
    if (ix * iy > 0.3 * small) { ov++; if (!ex3) ex3 = '"' + a.txt.slice(0, 16) + '" × "' + b.txt.slice(0, 16) + '"'; }
  }
  if (ov) errs.push('OVER ' + tag + ': ' + ov + ' overprints (' + ex3 + ')');
}
const SINGLE = ['theatre', 'griot', 'themes', 'market'];
const dupMap = {};
const DEMO_OK = new Set(['create/code', 'create/cartoon', 'marche/*']); // these already had act-true demos
let nActs = 0;
for (let grade = 0; grade <= 6; grade++) {
  W.save.grade = grade;
  for (const z of W.ZONES) {
    if (grade < (z.lo || 0) || grade > (z.hi == null ? 6 : z.hi)) continue;
    const menu = W.ZONE_MENUS[z.key] ? W.ZONE_MENUS[z.key](grade) : null;
    const acts = menu && menu.length ? menu.map(a => a.id) : [null];
    for (const act of acts) {
      nActs++;
      curTag = z.key + '/' + (act || '-') + '@g' + grade;
      const before = errs.length;
      try { W.enterZone(z.key, act || undefined); } catch (e) { errs.push('CRASH ' + curTag + ': ' + (e.message || e)); }
      await sleep(['arena', 'farm', 'langs', 'codecart'].includes(z.key) ? 650 : 45);
      try { checkStage(curTag); } catch (e) { errs.push('CHECKER ' + curTag + ': ' + e.message); }
      if (z.key === 'langs') { // drive LEARN → DUEL and check the duel screen too
        try {
          const grabs = [...d.querySelectorAll('#scene-game svg.stage g.grab')];
          grabs.slice(0, -1).forEach(g9 => g9.dispatchEvent(new window.Event('pointerdown')));
          grabs[grabs.length - 1].dispatchEvent(new window.Event('pointerdown'));
          await sleep(2700);
          checkStage(curTag + '/duel');
          if (!/🦓/.test(d.querySelector('#scene-game svg.stage').textContent)) errs.push('FLOWX ' + curTag + ': duel did not open after learning 5 cards');
        } catch (e) { errs.push('LANGS-DRIVE ' + curTag + ': ' + e.message); }
      }
      // DUP: two activities of one island at one class must never be the same game
      try {
        const mt = (d.getElementById('mission-text').textContent || '').replace(/\d+/g, '#').trim();
        const kz = z.key + '@g' + grade;
        if (mt && !/^marche$/.test(z.key) && act !== 'all') { dupMap[kz] = dupMap[kz] || {}; if (dupMap[kz][mt] && dupMap[kz][mt] !== act) errs.push('DUP ' + kz + ': "' + act + '" is the same game as "' + dupMap[kz][mt] + '"'); else dupMap[kz][mt] = act; }
      } catch (e) {}
      // DEMO: each activity's worked example must be its own (not the island's generic one) and must render
      try {
        if (act && W.getChapterDemoSteps) {
          const st = W.getChapterDemoSteps(z, act);
          const own = W.__demoSpecOwn ? W.__demoSpecOwn() : (window.__demoSpec && window.__demoSpec.k === z.key + '/' + act);
          if (!own && !DEMO_OK.has(z.key + '/' + act) && !DEMO_OK.has(z.key + '/*')) errs.push('DEMO ' + curTag + ': no activity-specific demo (falls back to the island demo)');
          if (own) { const sv = d.createElementNS('http://www.w3.org/2000/svg', 'svg'); for (let k = 0; k < st.length; k++) { window.__demoSpec.spec.scene(sv, k); if (sv.childNodes.length < 3) errs.push('DEMO ' + curTag + ': step ' + (k + 1) + ' scene empty'); sv.innerHTML = ''; } }
        }
      } catch (e) { errs.push('DEMO-CRASH ' + curTag + ': ' + e.message); }
      // FLOW: finish the activity — it must complete once, never restart, and point to a DIFFERENT chapter
      try {
        if (W.activeZone === z.key) {
          W.Rounds.zone = z.key;
          const cur = W.ZoneAct.cur;
          W.zoneComplete();
          const cheer = d.getElementById('cheer-card');
          if (!cheer.classList.contains('on')) errs.push('FLOW ' + curTag + ': no cheer card after completion');
          if (W.Rounds.gem() !== true) errs.push('FLOW ' + curTag + ': game can still spawn rounds after completion');
          const nx = W.zoneComplete._next;
          if (nx && nx.act === cur && nx.key === z.key) errs.push('FLOW ' + curTag + ': next chapter is the SAME activity (restart)');
          if (!d.body.classList.contains('cheering')) errs.push('FLOW ' + curTag + ': scene not frozen under cheer');
          cheer.classList.remove('on');
        }
      } catch (e) { errs.push('FLOW-CRASH ' + curTag + ': ' + e.message); }
      try { W.Mastery && W.save.mastery && (W.save.mastery = {}); } catch (e) {}
      try { W.showMap(); } catch (e) { errs.push('CRASH showMap after ' + curTag + ': ' + e.message); }
      await sleep(8);
    }
  }
}
const uniq = [...new Set(errs)];
const head = `[${SCREEN} ${SW_}x${SH_}] ${nActs} activities`;
if (uniq.length) { console.log(head + ': ' + uniq.length + ' issues'); uniq.slice(0, +(process.env.MAXSHOW || 60)).forEach(e => console.log('  ✗ ' + e)); if (uniq.length > (+(process.env.MAXSHOW || 60))) console.log('  … +' + (uniq.length - (+(process.env.MAXSHOW || 60))) + ' more'); }
else console.log(head + ': ALL CLEAR ✅');
process.exit(uniq.length ? 1 : 0);
