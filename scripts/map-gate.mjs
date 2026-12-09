// scripts/map-gate.mjs — MAP law (v1.75), real Chrome. The world map on 12 screen shapes ×
// 3 classes × FR/EN:
//  · no HUD button, counter, title banner, class-progress pill, version tag, companion chip or
//    class dock overlaps another one, and none leaves the screen;
//  · EVERY class pill (and the country flag) is fully on screen and really tappable (not covered);
//  · no island label leaves the screen sideways or overlaps another island's label.
// Needs the dev server (node scripts/dev-server.mjs) or MAP_URL. Run: node scripts/map-gate.mjs
import { chromium } from 'playwright';
import { existsSync, mkdirSync } from 'node:fs';
const URL0 = process.env.MAP_URL || 'http://localhost:8081/play.html';
const SCREENS = [[250, 540], [300, 650], [360, 740], [390, 844], [412, 915], [420, 960], [860, 850], [768, 1024], [1024, 768], [844, 390], [1366, 657], [1920, 969]];
const exe = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => existsSync(p));
const browser = await chromium.launch(exe && !process.env.CI ? { executablePath: exe } : {});
mkdirSync('map-failures', { recursive: true });
const fails = [];
for (const [w, h] of SCREENS) for (const grade of [0, 3, 6]) for (const lang of ['fr', 'en']) {
  const pg = await browser.newPage({ viewport: { width: w, height: h } });
  await pg.addInitScript(([g, l]) => { localStorage.setItem('nateiva_clean_v163', '1'); localStorage.setItem('nateiva_world_v1', JSON.stringify({ grade: g, lang: l, sound: false, companion: { kind: 'coco', name: 'Coco', level: 1 }, seenIntro: {}, demoSeen: { __all: 1 }, onboarded: 1 })); }, [grade, lang]);
  await pg.goto(URL0, { waitUntil: 'load' });
  await pg.waitForTimeout(1300);
  await pg.evaluate(() => { document.querySelectorAll('#net-toast, .toast').forEach(e => e.remove()); const o = document.getElementById('cp-ov'); if (o) o.remove(); ['pp-overlay', 'pg-overlay', 'fs-overlay', 'kp-overlay', 'cp-overlay'].forEach(id => { const e = document.getElementById(id); if (e) e.classList.remove('on'); }); });
  await pg.waitForTimeout(300);
  const r = await pg.evaluate(() => {
    const out = [];
    const vis = el => { if (!el) return false; const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false; const b = el.getBoundingClientRect(); return b.width > 2 && b.height > 2; };
    const box = (name, el) => { const b = el.getBoundingClientRect(); return { name, x0: b.left, x1: b.right, y0: b.top, y1: b.bottom }; };
    const ui = [];
    document.querySelectorAll('#hud > *').forEach(el => { if (vis(el)) ui.push(box('hud:' + (el.id || el.className), el)); });
    ['ver-tag', 'grade-dock', 'companion-chip', 'mission-bar'].forEach(id => { const el = document.getElementById(id); if (vis(el) && !(el.parentNode && el.parentNode.id === 'hud')) ui.push(box(id, el)); });
    document.querySelectorAll('svg.stage [data-ui]').forEach(el => { const b = el.getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight) ui.push(box('map:' + el.getAttribute('data-ui'), el)); });
    ui.forEach(a => { if (a.x0 < -1 || a.x1 > innerWidth + 1 || a.y0 < -1 || a.y1 > innerHeight + 1) out.push(a.name + ' leaves the screen'); });
    for (let i = 0; i < ui.length; i++) for (let j = i + 1; j < ui.length; j++) {
      const A = ui[i], B = ui[j];
      if (A.x0 < B.x1 - 2 && B.x0 < A.x1 - 2 && A.y0 < B.y1 - 2 && B.y0 < A.y1 - 2) out.push(A.name + ' overlaps ' + B.name);
    }
    // every class pill fully on screen and tappable
    const pills = [...document.querySelectorAll('#grade-dock .gpill')];
    if (pills.length < 8) out.push('class dock shows ' + pills.length + ' pills, expected 8 (flag + 7 classes)');
    pills.forEach(p => {
      const b = p.getBoundingClientRect(), nm = p.textContent.trim().slice(0, 12);
      if (b.left < 0 || b.right > innerWidth || b.top < 0 || b.bottom > innerHeight) { out.push('class pill "' + nm + '" is not fully on screen'); return; }
      const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
      if (!hit || !p.contains(hit)) out.push('class pill "' + nm + '" is covered by ' + (hit ? (hit.id || hit.className || hit.tagName) : 'nothing'));
      if (b.width < 34 || b.height < 30) out.push('class pill "' + nm + '" too small to tap (' + Math.round(b.width) + '×' + Math.round(b.height) + ')');
    });
    // island labels: on screen sideways, never on another island's label
    const labels = [...document.querySelectorAll('svg.stage .station text')].filter(t => String(t.textContent).trim().length > 1).map(t => { const b = t.getBoundingClientRect(); return { t: t.textContent, st: t.closest('.station'), x0: b.left, x1: b.right, y0: b.top, y1: b.bottom }; }).filter(b => b.x1 - b.x0 > 1);
    labels.forEach(b => { if (b.x0 < -1 || b.x1 > innerWidth + 1) out.push('island label leaves the screen: "' + b.t.slice(0, 40) + '"'); });
    for (let i = 0; i < labels.length; i++) for (let j = i + 1; j < labels.length; j++) {
      const A = labels[i], B = labels[j];
      if (A.st === B.st) continue;
      if (A.x0 < B.x1 - 1 && B.x0 < A.x1 - 1 && A.y0 < B.y1 - 1 && B.y0 < A.y1 - 1) out.push('island labels overlap: "' + A.t.slice(0, 30) + '" / "' + B.t.slice(0, 30) + '"');
    }
    // labels readable: never smaller than 9 css px
    labels.forEach(b => { if (b.y1 - b.y0 < 9) out.push('island label too small to read: "' + b.t.slice(0, 30) + '" (' + (b.y1 - b.y0).toFixed(1) + 'px)'); });
    return [...new Set(out)];
  });
  if (r.length) { fails.push(`[${w}x${h} g${grade} ${lang}] ` + r.slice(0, 6).join(' | ') + (r.length > 6 ? ` (+${r.length - 6})` : '')); await pg.screenshot({ path: `map-failures/map_${w}x${h}_g${grade}_${lang}.png` }); }
  await pg.close();
}
await browser.close();
fails.slice(0, 60).forEach(f => console.log('✗ ' + f));
console.log(fails.length ? `MAP GATE: ${fails.length} screen/class/language combinations FAILED ❌` : `MAP GATE: ${SCREENS.length} screens × 3 classes × FR/EN CLEAR ✅`);
process.exit(fails.length ? 1 : 0);
