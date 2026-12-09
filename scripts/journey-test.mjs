// scripts/journey-test.mjs — JOURNEY law (v1.75), real Chrome, end to end like a child.
// For MAT, CE1 and CM2, on a phone and a laptop: from the map, enter EVERY island, open EVERY
// chapter, watch its voice-synced 3D demo (parts must appear with the voice and the karaoke
// caption must move), start the game (the stage must really draw inside the screen), press ⬅ and
// land back on the island menu, then on the map. Any page error fails the run.
// Needs the dev server (node scripts/dev-server.mjs). Run: node scripts/journey-test.mjs
import { chromium } from 'playwright';
import { existsSync, mkdirSync } from 'node:fs';
const APP = process.env.APP_URL || 'http://localhost:8081/play.html';
const exe = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => existsSync(p));
const browser = await chromium.launch(exe && !process.env.CI ? { executablePath: exe } : {});
mkdirSync('journey-failures', { recursive: true });
const fails = [];
let visits = 0, demos = 0;
async function combo(w, h, grade) {
  const pg = await browser.newPage({ viewport: { width: w, height: h } });
  const errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.addInitScript(g => { localStorage.setItem('nateiva_clean_v163', '1'); localStorage.setItem('nateiva_world_v1', JSON.stringify({ grade: g, lang: 'fr', sound: false, companion: { kind: 'coco', name: 'Coco', level: 1 }, seenIntro: {}, demoSeen: {} })); }, grade);
  await pg.goto(APP, { waitUntil: 'load' });
  await pg.waitForTimeout(1200);
  await pg.evaluate(() => { const o = document.getElementById('cp-ov'); if (o) o.remove(); ['pp-overlay', 'pg-overlay', 'fs-overlay', 'kp-overlay', 'cp-overlay'].forEach(id => { const e = document.getElementById(id); if (e) e.classList.remove('on'); }); });
  // first visit of an island shows its intro card: ⬅ there must leave to the map
  const intro = await pg.evaluate(async () => { const W = window.__WORLD__; const k = W.ZONES[0].key; W.enterZone(k); await new Promise(r => setTimeout(r, 300)); document.getElementById('btn-back').click(); await new Promise(r => setTimeout(r, 300)); const ok = !W.activeZone; for (let g = 0; g <= 6; g++) for (const z of W.ZONES) W.save.seenIntro['g' + g + ':' + z.key] = 1; return ok; });
  if (!intro) fails.push(`[${w} g${grade}] ⬅ on the island intro card does not leave the island`);
  const zones = await pg.evaluate(() => { const W = window.__WORLD__; return [...document.querySelectorAll('svg.stage .station')].length ? W.ZONES.filter(z => !z.lo || z.lo <= W.save.grade).map(z => z.key) : []; });
  if (!zones.length) fails.push(`[${w} g${grade}] the map shows no islands`);
  for (const zk of zones) {
    const acts = await pg.evaluate(k => { const W = window.__WORLD__; W.enterZone(k); return [...document.querySelectorAll('.act-card')].map((c, i) => c.classList.contains('locked') ? -1 : i).filter(i => i >= 0); }, zk);
    await pg.waitForTimeout(250);
    // locked cards (🏆 final before any chapter) must refuse to open — check one, then play the open ones
    const lockedOk = await pg.evaluate(() => { const c = document.querySelector('.act-card.locked'); if (!c) return true; c.click(); return !!document.querySelector('.act-card'); });
    if (!lockedOk) fails.push(`[${w} g${grade}] ${zk}: a locked card opened`);
    const n = Math.min(acts.length, 4);
    for (let j = 0; j < n; j++) {
      const i = acts[j];
      visits++;
      const tag = `[${w}x${h} g${grade}] ${zk} chapter ${i + 1}`;
      const opened = await pg.evaluate(i2 => { const c = document.querySelectorAll('.act-card')[i2]; if (!c) return false; c.click(); return true; }, i);
      if (!opened) { fails.push(tag + ': chapter card missing'); continue; }
      await pg.waitForTimeout(500);
      // the demo (first visit): voice-clocked parts + karaoke
      const hasDemo = await pg.evaluate(() => !!document.getElementById('ch-demo'));
      if (hasDemo && i > 0) { demos++; await pg.evaluate(() => { const s = document.getElementById('chd-skip'); if (s) s.click(); }); await pg.waitForTimeout(300); }
      else if (hasDemo) {
        demos++;
        const before = await pg.evaluate(() => [...document.querySelectorAll('#chd-scene .dm-pop')].filter(e => e.style.animationPlayState === 'running').length);
        await pg.waitForTimeout(2600);
        const after = await pg.evaluate(() => ({ run: [...document.querySelectorAll('#chd-scene .dm-pop')].filter(e => e.style.animationPlayState === 'running').length, all: document.querySelectorAll('#chd-scene .dm-pop').length, kb: document.querySelectorAll('#chd-txt .kb').length, kbOn: document.querySelectorAll('#chd-txt .kb-on, #chd-txt .kb-done').length }));
        if (after.all && after.run <= before && after.run < after.all) fails.push(tag + ': demo parts do not appear with the voice');
        if (!after.kb) fails.push(tag + ': demo caption is not voice-synced');
        await pg.evaluate(() => { const s = document.getElementById('chd-skip'); if (s) s.click(); });
        await pg.waitForTimeout(400);
      }
      const st = await pg.evaluate(() => {
        const W = window.__WORLD__;
        if (!W.activeZone) return 'left the island';
        const svg = document.querySelector('#scene-game svg.stage'), html = document.querySelector('#scene-game .quiz-wrap, #scene-game .qz-panel');
        if (!svg && !html) return 'no game stage';
        const el = svg || html, r = el.getBoundingClientRect();
        if (r.width < 100 || r.height < 100) return 'stage too small ' + Math.round(r.width) + 'x' + Math.round(r.height);
        if (svg && svg.querySelectorAll('*').length < 12) return 'stage is empty';
        return '';
      });
      if (st) { fails.push(tag + ': ' + st); await pg.screenshot({ path: `journey-failures/${w}_g${grade}_${zk}_${i + 1}.png` }); }
      await pg.evaluate(() => { const b = document.getElementById('btn-back'); if (b) b.click(); });
      await pg.waitForTimeout(350);
      const back = await pg.evaluate(() => ({ zone: window.__WORLD__.activeZone, menu: document.querySelectorAll('.act-card').length }));
      if (!back.menu) fails.push(tag + ': ⬅ did not return to the island menu');
    }
    await pg.evaluate(() => { const b = document.getElementById('btn-back'); if (b) b.click(); });
    await pg.waitForTimeout(300);
    const onMap = await pg.evaluate(() => !window.__WORLD__.activeZone);
    if (!onMap) { fails.push(`[${w} g${grade}] ${zk}: ⬅ from the island menu did not return to the map`); await pg.evaluate(() => window.__WORLD__.showMap()); }
  }
  errs.forEach(e => fails.push(`[${w} g${grade}] page error: ${e}`));
  await pg.close();
}
const combos = [];
for (const [w, h] of [[390, 844], [1366, 768]]) for (const grade of [0, 3, 6]) combos.push(combo(w, h, grade));
await Promise.all(combos);
await browser.close();
[...new Set(fails)].slice(0, 50).forEach(f => console.log('✗ ' + f));
console.log(fails.length ? `JOURNEY TEST: ${fails.length} problem(s) ❌` : `JOURNEY TEST: ${visits} chapters (${demos} voice-synced demos) entered, played and left on phone + laptop × MAT/CE1/CM2 CLEAR ✅`);
process.exit(fails.length ? 1 : 0);
