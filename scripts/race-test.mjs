// scripts/race-test.mjs — RACE law (v1.75), end to end in real Chrome against a real race server.
// A teacher creates a race → three children join on three separate devices with the 6-letter code
// → they play: same questions in the same order on every device (fair), points = right answers +
// speed + streak → the live board ranks most points first → a parent watches live → at the end
// gold/silver/bronze + the promised prize for the podium, a sticker for everyone, and the race
// appears in each child's history for the Parents' space. Offline: a same-tablet race works.
// Needs the dev server (node scripts/dev-server.mjs). Run: node scripts/race-test.mjs
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP = process.env.APP_URL || 'http://localhost:8081/play.html';
const PORT = 8099, DB = '/tmp/natclass-race-test.db';
try { rmSync(DB); } catch (e) {}
const srv = spawn(process.execPath, [join(root, 'ops/ovh-school-game/sync/server.js')], { env: { ...process.env, PORT: String(PORT), DB_PATH: DB } });
for (let i = 0; i < 50; i++) { try { const h = await fetch(`http://localhost:${PORT}/healthz`); if (h.ok) break; } catch (e) {} await new Promise(r => setTimeout(r, 200)); }
const API = `http://localhost:${PORT}/v1/race`;
const exe = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => existsSync(p));
const browser = await chromium.launch(exe && !process.env.CI ? { executablePath: exe } : {});
const fails = [];
const F = m => fails.push(m);
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function device(name, w, h, online = true, country = 'CM') {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const pg = await ctx.newPage();
  pg.on('pageerror', e => F(name + ' page error: ' + e.message));
  await pg.addInitScript(([api, on, cty]) => {
    localStorage.setItem('nateiva_clean_v163', '1'); localStorage.setItem('nateiva_world_v1', JSON.stringify({ grade: 3, lang: 'fr', sound: false, country: cty, countryChosen: 1, companion: { kind: 'coco', name: 'Coco', level: 1 }, seenIntro: {}, demoSeen: { __all: 1 } }));
    localStorage.setItem('nateiva_race_url', on ? api : 'http://localhost:1/none');
  }, [API, online, country]);
  await pg.goto(APP, { waitUntil: 'load' });
  await pg.waitForTimeout(1200);
  await pg.evaluate(() => { const o = document.getElementById('cp-ov'); if (o) o.remove(); ['pp-overlay', 'pg-overlay', 'fs-overlay', 'kp-overlay', 'cp-overlay'].forEach(id => { const e = document.getElementById(id); if (e) e.classList.remove('on'); }); window.__WORLD__.Race.base = null; });
  return pg;
}
const clickText = async (pg, re) => { const ok = await pg.evaluate(src => { const r = new RegExp(src); const b = [...document.querySelectorAll('#race-card button')].find(x => r.test(x.textContent)); if (b) b.click(); return !!b; }, re.source); if (!ok) F('button not found: ' + re); await pg.waitForTimeout(350); };
const noOverflow = async (pg, tag) => { const bad = await pg.evaluate(() => { const c = document.getElementById('race-card'); if (!c) return 'no card'; const r = c.getBoundingClientRect(); if (r.left < -1 || r.right > innerWidth + 1) return 'card wider than screen'; const out = [...c.querySelectorAll('*')].filter(e => { const b = e.getBoundingClientRect(); return b.width && (b.right > r.right + 1 || b.left < r.left - 1); }).map(e => e.className || e.tagName); return out.length ? 'overflow: ' + out.slice(0, 3).join(',') : ''; }); if (bad) F(tag + ' ' + bad); };

// 1. teacher creates
const teacher = await device('teacher', 1366, 768);
await teacher.evaluate(() => window.__WORLD__.openRace());
await clickText(teacher, /Créer un groupe/);
await teacher.evaluate(() => { const i = [...document.querySelectorAll('#race-card input')]; i[0].value = 'CE1 Les Lions'; i[1].value = 'Un livre de contes'; });
await clickText(teacher, /Créer le groupe/);
await teacher.waitForTimeout(800);
const code = await teacher.evaluate(() => { const c = document.querySelector('.rc-code'); return c ? c.textContent.trim() : ''; });
if (!/^[A-Z2-9]{6}$/.test(code)) F('teacher did not get an online 6-letter code: "' + code + '"');

// 2. three children on three phones (one 250px)
const kids = [['Awa', 390, 844, 'all', 'CM'], ['Bilal', 250, 540, 'half', 'FR'], ['Chloé', 412, 915, 'none', 'US']];
const pages = [];
for (const [nm, w, h, , cty] of kids) {
  const pg = await device(nm, w, h, true, cty);
  await pg.evaluate(c => window.__WORLD__.raceJoin(c), code);
  await pg.waitForTimeout(900);
  await noOverflow(pg, nm + ' join screen');
  const rules = await pg.evaluate(() => (document.querySelector('.rc-rules') || {}).textContent || '');
  if (!/ne fait jamais perdre de points/.test(rules) || !/2e essai : \+50/.test(rules)) F(nm + ': the "how to win points" rules are not shown before the race');
  await pg.evaluate(n => { document.querySelector('#race-card input').value = n; }, nm);
  await clickText(pg, /C’EST PARTI/);
  pages.push(pg);
}
// 3. play: Awa always right and fast, Bilal half right, Chloé always wrong
const seen = pages.map(() => []);
for (let q = 0; q < 10; q++) {
  for (let k = 0; k < pages.length; k++) {
    const pg = pages[k], mode = kids[k][3];
    const info = await pg.evaluate(() => { const qEl = document.querySelector('.rc-q'); return qEl ? qEl.textContent : null; });
    if (info == null) { F(kids[k][0] + ' has no question ' + (q + 1)); continue; }
    seen[k].push(info);
    if (q === 2) await noOverflow(pg, kids[k][0] + ' question screen');
    await pg.evaluate(([mode, q]) => {
      const btns = [...document.querySelectorAll('.rc-ch button')];
      // find the right answer by replaying the seeded question list
      const ok = window.__raceQs[q].ci, w1 = (ok + 1) % btns.length, w2 = (ok + 2) % btns.length;
      if (mode === 'all') btns[ok].click();
      else if (mode === 'none') { btns[w1].click(); setTimeout(() => btns[w2].click(), 300); }
      else if (q % 2) btns[ok].click();
      else { btns[w1].click(); setTimeout(() => btns[ok].click(), 300); }
    }, [mode, q]);
  }
  await sleep(4200);
}
if (!seen.every(s => JSON.stringify(s) === JSON.stringify(seen[0]))) F('FAIR: children in Cameroon, France and the US did not get the same questions in the same order');
// ENCOURAGE: a miss never costs points; 2nd try +50; effort +10
const pts = [];
for (const pg of pages) pts.push(await pg.evaluate(() => (window.__WORLD__.save.races ? Object.values(window.__WORLD__.save.races)[0] : {}) ));
if (!(pts[2].first === 0 && pts[2].pts === 10 * (10 - pts[2].second) + 50 * pts[2].second)) F('ENCOURAGE: Chloé (never right first) should only have effort (+10) and 2nd-try (+50) points, never a loss: ' + JSON.stringify(pts[2]));
if (!(pts[1].second === 5 && pts[1].first === 5)) F('ENCOURAGE: Bilal should have 5 first-try and 5 second-try answers, got ' + JSON.stringify(pts[1]));
if (!(pts[1].pts > pts[2].pts && pts[0].pts > pts[1].pts)) F('ranking points should follow effort: ' + pts.map(p => p.pts).join(' / '));
await sleep(1500);
// 4. parent watches live
const parent = await device('parent', 412, 915);
await parent.evaluate(c => window.__WORLD__.raceWatch(c), code);
await parent.waitForTimeout(1500);
const board = await parent.evaluate(() => [...document.querySelectorAll('.rc-row')].map(r => r.textContent));
if (board.length !== 3) F('parent board shows ' + board.length + ' players, expected 3');
if (!/Awa/.test(board[0] || '') || !/🥇/.test(board[0] || '')) F('Awa (all right) should be first with gold: ' + board[0]);
if (!/✅ 10 · 💪 0 · 🔥 10/.test(board[0] || '')) F('the board must show clear categories (✅ first try · 💪 2nd try · 🔥 streak · ⚡ speed): ' + board[0]);
if (!/🎯|⚡|🔥/.test(board[0] || '')) F('category trophies are not shown on the board: ' + board[0]);
if (!/Chloé/.test(board[2] || '')) F('Chloé (all wrong) should be last: ' + board[2]);
const stats = await parent.evaluate(() => [...document.querySelectorAll('.rc-sub')].map(e => e.textContent).join(' | '));
if (!/3 joueurs · 3 ont fini/.test(stats)) F('parent stats wrong: ' + stats);
// INVITE: one big button → WhatsApp / SMS / e-mail / copy, with a link that opens the group
const inv = await parent.evaluate(() => { const b = [...document.querySelectorAll('#race-card .rc-btn.invite')][0]; if (!b) return null; const r = b.getBoundingClientRect(); b.click(); const links = [...document.querySelectorAll('#rc-sheet a')].map(a => a.getAttribute('href') || a.textContent); return { h: r.height, links }; });
if (!inv) F('no INVITE button for the group');
else {
  if (inv.h < 50) F('the INVITE button should be big (' + Math.round(inv.h) + 'px)');
  if (!inv.links.some(l => /wa\.me/.test(l) && l.includes(encodeURIComponent('?join=' + code)))) F('no WhatsApp invite carrying the join link: ' + inv.links.join(' | '));
  if (!inv.links.some(l => /^sms:/.test(l))) F('no SMS invite');
}
// DEEP LINK: opening the invitation lands straight in the group
const guest = await device('guest', 390, 844, true, 'ES');
await guest.goto(APP.replace(/\?.*$/, '') + '?join=' + code, { waitUntil: 'load' });
await guest.waitForTimeout(3500);
const landed = await guest.evaluate(() => { const h = document.querySelector('#race-card h2'); return h ? h.textContent : ''; });
if (!landed.includes(code)) F('the invitation link did not open the group: "' + landed + '"');
await noOverflow(parent, 'parent board');
// 5. gifts: podium + prize, sticker, history for the Parents' space
await pages[0].waitForTimeout(6500);
const awa = await pages[0].evaluate(() => { const s = window.__WORLD__.save; return { gifts: (s.gifts || []).map(g => g.icon + g.fr), races: s.races, txt: [...document.querySelectorAll('.rc-sub')].map(e => e.textContent).join(' | ') }; });
if (!awa.gifts.some(g => /🥇.*Un livre de contes/.test(g))) F('Awa did not receive the gold trophy with the promised prize: ' + JSON.stringify(awa.gifts));
if (!awa.gifts.some(g => /🎁/.test(g))) F('Awa did not receive the finisher sticker');
if (!/Un livre de contes/.test(awa.txt)) F('Awa is not told her gift: ' + awa.txt);
const rec = Object.values(awa.races || {})[0] || {};
if (rec.rank !== 1 || rec.correct !== 10 || !rec.pts) F('Awa history wrong: ' + JSON.stringify(rec));
const chl = await pages[2].evaluate(() => (window.__WORLD__.save.gifts || []).map(g => g.icon));
if (!chl.includes('🎁')) F('Chloé should get the runner sticker: ' + chl);
if (pts[2].second === 0 && chl.some(i => /🥇|🥈|🥉/.test(i))) F('effort points alone must not win a podium medal: ' + chl);
// 6. offline: a same-tablet race
const off = await device('offline tablet', 768, 1024, false);
await off.evaluate(() => window.__WORLD__.openRace());
await clickText(off, /Créer un groupe/);
await clickText(off, /Créer le groupe/);
await off.waitForTimeout(9000);
const lcode = await off.evaluate(() => { const c = document.querySelector('.rc-code'); return c ? c.textContent.trim() : ''; });
if (!/^L[A-Z2-9]{5}$/.test(lcode)) F('offline race should give a same-tablet L-code, got "' + lcode + '"');
await browser.close();
srv.kill();
fails.forEach(f => console.log('✗ ' + f));
console.log(fails.length ? `RACE TEST: ${fails.length} problem(s) ❌` : 'RACE TEST: create → 3 devices join → same questions → live board → parent watch → podium gifts + prize → history → offline tablet race CLEAR ✅');
process.exit(fails.length ? 1 : 0);
