// scripts/hero-test.mjs — HERO + SAVE laws (v1.76), real Chrome.
// HERO: a brand-new player picks the COUNTRY first, then designs a HERO (a figure, not only
// animals): country presets, skin/hair/outfit/colours, cape, cap WITH THE NAME, flag, prop; the
// hero appears in the game; it can be changed any time; nothing overflows on 250px → desktop.
// COUNTRY: changing country keeps each country's progress — switch away, switch back, all there.
// SAVE: "Ma sauvegarde" downloads a save file and opens it on a wiped device; the cloud save code
// restores progress on another device.
// Needs the dev server (node scripts/dev-server.mjs). Run: node scripts/hero-test.mjs
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { existsSync, rmSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP = process.env.APP_URL || 'http://localhost:8081/play.html';
const PORT = 8098, DB = '/tmp/natclass-hero-test.db';
try { rmSync(DB); } catch (e) {}
const srv = spawn(process.execPath, [join(root, 'ops/ovh-school-game/sync/server.js')], { env: { ...process.env, PORT: String(PORT), DB_PATH: DB } });
process.on('exit', () => { try { srv.kill(); } catch (e) {} });
process.on('uncaughtException', e => { console.error(e); try { srv.kill(); } catch (x) {} process.exit(1); });
srv.stderr.on('data', d => { if (!/ExperimentalWarning|trace-warnings/.test(String(d))) console.log('SERVER: ' + String(d).trim()); });
for (let i = 0; i < 50; i++) { try { const h = await fetch(`http://localhost:${PORT}/healthz`); if (h.ok) break; } catch (e) {} await new Promise(r => setTimeout(r, 200)); }
const SYNC_URL = `http://localhost:${PORT}`;
const exe = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => existsSync(p));
const browser = await chromium.launch(exe && !process.env.CI ? { executablePath: exe } : {});
const fails = [];
const F = m => fails.push(m);
const overflow = (pg, sel, tag) => pg.evaluate(([s, t]) => { const c = document.querySelector(s); if (!c) return t + ': missing'; const r = c.getBoundingClientRect(); if (r.left < -1 || r.right > innerWidth + 1) return t + ': wider than the screen'; const bad = [...c.querySelectorAll('*')].filter(e => { if (e.closest('.hero-tabs')) return false; const b = e.getBoundingClientRect(); return b.width && (b.right > r.right + 1 || b.left < r.left - 1); }).map(e => e.className || e.tagName); return bad.length ? t + ': overflow ' + [...new Set(bad)].slice(0, 3).join(',') : ''; }, [sel, tag]);
for (const [w, h] of [[250, 540], [390, 844], [1366, 768]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, acceptDownloads: true });
  const pg = await ctx.newPage();
  const errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.addInitScript(u => { if (!sessionStorage.getItem('booted')) { localStorage.clear(); sessionStorage.setItem('booted', '1'); } localStorage.setItem('nateiva_sync_url', u); }, SYNC_URL);
  await pg.goto(APP, { waitUntil: 'load' });
  await pg.waitForTimeout(2600);
  const tag = `[${w}x${h}]`;
  // 1. first launch: country first
  const step1 = await pg.evaluate(() => { const o = document.getElementById('hero-ov'); return o ? o.textContent : ''; });
  if (!/Choisis ton pays|Choose your country/.test(step1)) F(tag + ' first launch does not start with the country');
  const o1 = await overflow(pg, '#hero-card', tag + ' country step'); if (o1) F(o1);
  await pg.evaluate(() => document.querySelector('#hero-ov [data-cty=FR]').click());
  await pg.waitForTimeout(700);
  // 2. hero designer with France's own heroes
  const ed = await pg.evaluate(() => ({ step: (document.querySelector('.hero-step') || {}).textContent, presets: [...document.querySelectorAll('.hero-p span')].map(s => s.textContent), tabs: document.querySelectorAll('.hero-t').length, country: window.__WORLD__.save.country }));
  if (!/2/.test(ed.step || '')) F(tag + ' the hero designer is not step 2');
  if (ed.country !== 'FR') F(tag + ' the chosen country was not saved');
  if (!ed.presets.some(p => /Marinière|Cycliste/.test(p))) F(tag + ' France has no country heroes: ' + ed.presets.join(', '));
  if (!ed.presets.some(p => /Super-héros/.test(p))) F(tag + ' no superhero preset');
  if (ed.tabs < 9) F(tag + ' the designer misses customisation tabs (' + ed.tabs + ')');
  const o2 = await overflow(pg, '#hero-card', tag + ' designer'); if (o2) F(o2);
  // pick the superhero, change skin, hair, cap, flag; type the name
  await pg.evaluate(() => { [...document.querySelectorAll('.hero-p')].find(b => /Super-héros/.test(b.textContent)).click(); });
  const clickTab = i => pg.evaluate(k => document.querySelectorAll('.hero-t')[k].click(), i);
  await clickTab(1); await pg.evaluate(() => document.querySelectorAll('.hero-c')[4].click());
  await clickTab(2); await pg.evaluate(() => { [...document.querySelectorAll('.hero-o')].find(b => /Tresses|Braids/.test(b.textContent)).click(); });
  await clickTab(5); await pg.evaluate(() => { [...document.querySelectorAll('.hero-o')].find(b => /Casquette|Cap/.test(b.textContent)).click(); });
  await clickTab(6); await pg.evaluate(() => { [...document.querySelectorAll('.hero-o')].find(b => /main|hand/.test(b.textContent)).click(); });
  await clickTab(8); await pg.fill('.hero-body input', 'Léa');
  const pv = await pg.evaluate(() => [...document.querySelectorAll('.hero-pv text')].map(t => t.textContent));
  if (!pv.includes('Léa')) F(tag + ' the name is not printed on the hero: ' + pv.join(','));
  await pg.evaluate(() => [...document.querySelectorAll('#hero-card .rc-btn')].find(b => /C’est mon héros|my hero/.test(b.textContent)).click());
  await pg.waitForTimeout(900);
  const saved = await pg.evaluate(() => { const s = window.__WORLD__.save; return { hero: s.hero, comp: s.companion, chip: document.getElementById('companion-name') ? document.getElementById('companion-name').textContent : '', mapHero: [...document.querySelectorAll('svg.stage text')].some(t => t.textContent === 'Léa') }; });
  if (!saved.hero || saved.hero.name !== 'Léa' || saved.hero.hat !== 'cap' || saved.hero.hair !== 'braids' || saved.hero.flag !== 'hand') F(tag + ' the hero was not saved as designed: ' + JSON.stringify(saved.hero));
  if (!saved.comp || saved.comp.kind !== 'hero') F(tag + ' the hero is not the companion');
  if (saved.chip !== 'Léa') F(tag + ' the companion chip does not show the hero');
  if (!saved.mapHero) F(tag + ' the hero (with the name on the cap) is not on the map');
  // 3. change the hero any time (⋯ → Mon héros)
  await pg.evaluate(() => window.__WORLD__.heroEditor());
  await pg.waitForTimeout(300);
  await clickTab(5); await pg.evaluate(() => { [...document.querySelectorAll('.hero-o')].find(b => /Bandeau|Headband/.test(b.textContent)).click(); });
  await pg.evaluate(() => [...document.querySelectorAll('#hero-card .rc-btn')].find(b => /C’est mon héros|my hero/.test(b.textContent)).click());
  await pg.waitForTimeout(400);
  const hat2 = await pg.evaluate(() => window.__WORLD__.save.hero.hat);
  if (hat2 !== 'band') F(tag + ' changing the hero later did not save');
  // 4. country switching keeps progress per country
  await pg.evaluate(() => { const s = window.__WORLD__.save; s.stars = { bubbles: 3, orchard: 2 }; s.acts = { 'bubbles:x': 1 }; });
  await pg.evaluate(() => { window.__WORLD__.switchCountry('US'); });
  await pg.reload({ waitUntil: 'load' }); await pg.waitForTimeout(1500);
  const us = await pg.evaluate(() => { const W = window.__WORLD__; return { c: W.save.country, stars: W.save.stars, cls: W.GRADES.map(g => g.code).join(','), hero: W.save.hero && W.save.hero.name }; });
  if (us.c !== 'US' || Object.keys(us.stars || {}).length) F(tag + ' a new country should start fresh: ' + JSON.stringify(us));
  if (!/Gr\.1/.test(us.cls)) F(tag + ' US class names not shown after switching');
  if (us.hero !== 'Léa') F(tag + ' the hero should stay the same in every country');
  await pg.evaluate(() => { window.__WORLD__.save.stars = { river: 1 }; window.__WORLD__.switchCountry('FR'); });
  await pg.reload({ waitUntil: 'load' }); await pg.waitForTimeout(1500);
  const fr = await pg.evaluate(() => ({ c: window.__WORLD__.save.country, stars: window.__WORLD__.save.stars }));
  if (fr.c !== 'FR' || (fr.stars || {}).bubbles !== 3 || (fr.stars || {}).orchard !== 2) F(tag + ' coming back to France did not restore its progress: ' + JSON.stringify(fr));
  // 5. save: download a file, wipe the device, open the file → progress back
  if (w === 390) {
    await pg.evaluate(() => window.__WORLD__.openSavePanel());
    await pg.waitForTimeout(300);
    const o3 = await overflow(pg, '#race-card', tag + ' save panel'); if (o3) F(o3);
    const [dl] = await Promise.all([pg.waitForEvent('download', { timeout: 8000 }), pg.evaluate(() => [...document.querySelectorAll('#race-card .rc-btn')].find(b => /Télécharger/.test(b.textContent)).click())]);
    const file = await dl.path();
    const data = JSON.parse(readFileSync(file, 'utf8'));
    if (data.natclass !== 'save' || !data.kids || !Object.keys(data.kids).length) F(tag + ' the save file is empty');
    await pg.evaluate(() => { localStorage.removeItem('nateiva_world_v1'); window.__WORLD__.save.stars = {}; });
    await pg.evaluate(() => window.__WORLD__.openSavePanel());
    const input = await pg.$('#race-card input[type=file]');
    await input.setInputFiles(file);
    await pg.waitForTimeout(4500);
    const back = await pg.evaluate(() => ({ stars: window.__WORLD__.save.stars, hero: window.__WORLD__.save.hero && window.__WORLD__.save.hero.name }));
    if ((back.stars || {}).bubbles !== 3 || back.hero !== 'Léa') F(tag + ' opening the save file did not bring the progress back: ' + JSON.stringify(back));
    // cloud: save → code → a second device restores it
    await pg.evaluate(() => window.__WORLD__.openSavePanel());
    await pg.evaluate(() => document.querySelector('#race-card .rc-btn.invite').click());
    await pg.waitForTimeout(4000);
    const code = await pg.evaluate(() => window.__WORLD__.SYNC.code());
    const lastOk = await pg.evaluate(() => [window.__WORLD__.SYNC.lastOk, window.__WORLD__.SYNC.base]);
    if (!code || !lastOk[0]) { const dbg = await pg.evaluate(async () => { const S = window.__WORLD__.SYNC; const body = JSON.stringify({ payload: S.collect(), updatedAt: Date.now() }); try { const r = await fetch(S.base + '/v1/blob/' + S.code(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body }); return r.status + ' ' + (await r.text()).slice(0, 80) + ' len=' + body.length + ' resetting=' + window.__RESETTING__; } catch (e) { return 'ERR ' + e.message; } }); F(tag + ' the cloud save did not happen: code=' + code + ' ' + JSON.stringify(lastOk) + ' manual: ' + dbg); }
    if (code && lastOk[0]) {
    const other = await (await browser.newContext({ viewport: { width: 412, height: 915 } })).newPage();
    await other.addInitScript(u => { localStorage.setItem('nateiva_clean_v163', '1'); localStorage.setItem('nateiva_sync_url', u); if (sessionStorage.getItem('booted')) return; sessionStorage.setItem('booted', '1'); localStorage.setItem('nateiva_world_v1', JSON.stringify({ grade: 0, lang: 'fr', sound: false, country: 'CM', countryChosen: 1, companion: { kind: 'coco', name: 'Coco', level: 1 } })); }, SYNC_URL);
    await other.goto(APP + '?restore=' + code, { waitUntil: 'load' });
    for (let w = 0; w < 24; w++) { await other.waitForTimeout(400); if (await other.evaluate(() => [...document.querySelectorAll('#race-card .rc-btn')].some(b => /Récupérer|Get it/.test(b.textContent)))) break; }
    const okBtn = await other.evaluate(() => { const b = [...document.querySelectorAll('#race-card .rc-btn')].find(b => /Récupérer|Get it/.test(b.textContent)); if (b) { b.click(); return ''; } return (document.querySelector('#race-card') || document.body).innerText.slice(0, 200); });
    if (okBtn) F(tag + ' the ?restore= link did not offer to get the save back; screen: ' + okBtn.replace(/\s+/g, ' '));
    await other.waitForTimeout(4500);
    const got = await other.evaluate(() => ({ stars: window.__WORLD__.save.stars, hero: window.__WORLD__.save.hero && window.__WORLD__.save.hero.name }));
    if ((got.stars || {}).bubbles !== 3 || got.hero !== 'Léa') F(tag + ' the cloud save code did not restore progress on another device: ' + JSON.stringify(got));
    }
  }
  if (w === 1366) { // AUTOSAVE: finishing an activity backs the progress up to the cloud by itself
    await pg.evaluate(() => { const S = window.__WORLD__.SYNC; S.setCode(''); try { localStorage.removeItem('nateiva_sync_code'); } catch (e) {} window.__WORLD__.save.stars = { garden: 3 }; window.__WORLD__.autoSave(); });
    await pg.waitForTimeout(2500);
    const ac = await pg.evaluate(() => window.__WORLD__.SYNC.code());
    let cloud = null; if (ac) { try { cloud = await (await fetch(SYNC_URL + '/v1/blob/' + ac)).json(); } catch (e) {} }
    const blob = cloud && cloud.payload && JSON.stringify(cloud.payload);
    if (!ac || !blob || !/"garden":3/.test(blob)) F(tag + ' AUTOSAVE: finishing an activity did not back the progress up to the cloud automatically');
  }
  errs.forEach(e => F(tag + ' page error: ' + e));
  await ctx.close();
}
await browser.close();
srv.kill();
fails.forEach(f => console.log('✗ ' + f));
console.log(fails.length ? `HERO TEST: ${fails.length} problem(s) ❌` : 'HERO TEST: country first → hero designed (presets, colours, cap with the name, flag) → shown in game → changed later → country switch keeps each country’s progress → save file + cloud code restore + automatic cloud autosave, on 250px / phone / desktop CLEAR ✅');
process.exit(fails.length ? 1 : 0);
