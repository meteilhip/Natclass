// scripts/play-test.mjs — PLAY law (v1.77), real Chrome on a tall 20:9 phone (320×735, touch), every island,
// every chapter, MAT / CE1 / CE2 / CM2. Each game is PLAYED like a child for a few seconds:
//   STUCK  — while a game runs there is always something to tap/drag on screen (owner report v1.76:
//            the bubble-sorting sea went empty and never refilled after the 💡 → 🎬 demo).
//   EDGE   — every tappable thing is fully inside the screen (owner report v1.76: "4 × ? = 20" bubbles
//            were cut at the right edge of a tall phone).
//   DEMO   — opening the 🎬 demo from 💡 in the middle of a game and closing it must not freeze the game.
//   AUTO   — a game never waits on a "next / continue / finish" tap: it moves on by itself (owner report
//            v1.76: Code with Momo stopped on 🏆 TERMINER), and the end-of-chapter card opens the next chapter.
//   PROG   — the progress strip is visible, says how many rounds are left, and never covers the game.
//   SCROLL — (owner report v1.79: "impossible to scroll down") anything taller than the screen scrolls with
//            a real finger drag, nothing tappable is left out of reach below the screen, and the long
//            pickers (country list) scroll too.
// Needs the dev server (node scripts/dev-server.mjs). Run: node scripts/play-test.mjs  (GRADES=0,3 to narrow)
import { chromium } from 'playwright';
import { existsSync, mkdirSync } from 'node:fs';
const APP = process.env.APP_URL || 'http://localhost:8081/play.html';
const exe = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => existsSync(p));
const browser = await chromium.launch(exe && !process.env.CI ? { executablePath: exe } : {});
mkdirSync('play-failures', { recursive: true });
const GRADES = (process.env.GRADES || '0,3,4,6').split(',').map(Number);
const W = +(process.env.W || 320), H = +(process.env.H || 735);
const PLAY_MS = +(process.env.PLAY_MS || 9000);
const fails = []; let games = 0, progressed = 0;

async function newPage(grade) {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  const pg = await ctx.newPage();
  pg.errs = [];
  pg.on('pageerror', e => pg.errs.push(e.message));
  await pg.addInitScript(g => {
    if (sessionStorage.getItem('booted')) return; sessionStorage.setItem('booted', '1');
    localStorage.setItem('nateiva_clean_v163', '1'); localStorage.setItem('nateiva_world_v1', JSON.stringify({ grade: g, lang: 'fr', sound: false, country: 'CM', countryChosen: 1, companion: { kind: 'coco', name: 'Coco', level: 1 }, seenIntro: {}, demoSeen: { __all: 1 } }));
  }, grade);
  await pg.goto(APP, { waitUntil: 'load' });
  await pg.waitForTimeout(1200);
  return pg;
}

// what a child can touch right now, and whether it is cut by the screen edge
const SNAP = () => {
  const W9 = window.__WORLD__, host = document.getElementById('scene-game');
  const vw = innerWidth, vh = innerHeight;
  const top = parseFloat(getComputedStyle(document.body).getPropertyValue('--stageTop')) || 0;
  const els = [...host.querySelectorAll('g.grab, .grab, button, .qz-opt, [data-ans]')].filter(e => {
    if (e.closest('.act-menu')) return false;
    const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none' || cs.pointerEvents === 'none' || +cs.opacity === 0) return false;
    const r = e.getBoundingClientRect(); return r.width > 6 && r.height > 6;
  });
  const scrollerOf = e => { for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { const cs = getComputedStyle(a); if (/(auto|scroll)/.test(cs.overflowY) && a.scrollHeight > a.clientHeight + 2) return a; } return null; };
  const vis = [], cut = [];
  els.forEach(e => {
    const clip = e.querySelector && e.querySelector('[clip-path] > rect'); // a jigsaw piece: only its clipped slice is visible
    const r = (clip || e).getBoundingClientRect();
    const inside = r.right > 0 && r.left < vw && r.bottom > top && r.top < vh;
    if (!inside) return;
    vis.push({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    const big = r.width < vw * 0.9; // ignore full-width panels
    if (big && (r.left < -3 || r.right > vw + 3 || (r.bottom > vh + 3 && !scrollerOf(e)))) cut.push((e.textContent || e.tagName).replace(/\s+/g, ' ').trim().slice(0, 14) + ` [${Math.round(r.left)},${Math.round(r.right)}]`);
  });
  const RE = /(suivant|suivante|continuer|terminer|niveau suivant|essai suivant|next|continue|finish)/i;
  const nextUp = [...host.querySelectorAll('button, g.grab')].some(e => { if (e.closest('.act-menu, [data-noauto]')) return false; const t = (e.textContent || '').replace(/\s+/g, ' ').trim(); if (!t || t.length > 60 || !RE.test(t) || /valider|submit/i.test(t)) return false; const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return r.width > 8 && cs.display !== 'none' && cs.visibility !== 'hidden' && (e.tagName !== 'BUTTON' || (!e.disabled && (!e.classList.contains('qz-next') || e.classList.contains('on')))); });
  const unreach = [...host.querySelectorAll('button, .qz-opt')].filter(e => { if (e.closest('svg')) return false; const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return false; const r = e.getBoundingClientRect(); return r.height > 6 && r.top >= vh - 2 && !scrollerOf(e); }).map(e => (e.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 16));
  let scr = null; host.querySelectorAll('*').forEach(a => { if (scr || a.closest('svg')) return; const cs = getComputedStyle(a); if (/(auto|scroll)/.test(cs.overflowY) && a.scrollHeight > a.clientHeight + 40 && a.clientHeight > 120) { const r = a.getBoundingClientRect(); scr = { x: Math.round(r.left + r.width / 2), y: Math.round(Math.min(vh - 60, r.top + r.height * 0.7)), y2: Math.round(Math.max(top + 40, r.top + r.height * 0.25)) }; a.__scrTest = 1; } });
  const gp = document.getElementById('game-prog'), gr = gp.getBoundingClientRect();
  return {
    unreach, scr, nextUp, zone: W9.activeZone, vis: vis.length, pick: vis.length ? vis[Math.floor(Math.random() * vis.length)] : null, cut,
    cheer: document.body.classList.contains('cheering') || document.getElementById('cheer-card').classList.contains('on'),
    idx: W9.Rounds.idx, sub: W9.Rounds.subN || 0, menu: !!host.querySelector('.act-menu, .prep-hub'),
    gpOn: getComputedStyle(gp).display !== 'none', gpTxt: document.getElementById('gp-lbl').textContent, gpBottom: gr.bottom, top,
    modal: !!document.querySelector('#ch-demo, #help-card, .lz-ov, #bs-ov')
  };
};

async function drag(pg, x, y1, y2) { // a real finger: touchStart → moves → touchEnd (honours touch-action like a phone)
  const cdp = pg.__cdp || (pg.__cdp = await pg.context().newCDPSession(pg));
  const tp = (type, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  await tp('touchStart', y1); for (let k = 1; k <= 16; k++) { await tp('touchMove', Math.round(y1 + (y2 - y1) * k / 16)); await pg.waitForTimeout(10); } await tp('touchEnd', y2);
  await pg.waitForTimeout(450);
}
async function playGame(pg, zk, act, tag, checkCheer) {
  games++;
  await pg.evaluate(([k, a]) => { const W9 = window.__WORLD__; W9.enterZone(k, a); }, [zk, act]);
  await pg.waitForTimeout(500);
  // first visit of an island may show its intro card → GO
  await pg.evaluate(() => { const b = [...document.querySelectorAll('#scene-game g.grab')].find(b => /PARTI|GO!/.test(b.textContent)); if (b) b.dispatchEvent(new Event('click')); });
  await pg.evaluate(() => { const s = document.getElementById('chd-skip'); if (s) s.click(); });
  await pg.waitForTimeout(700);
  const t0 = Date.now(); let lastVisAt = Date.now(), idx0 = null, sub0 = 0, moved = false, demoDone = false, cutSeen = null, gpChecked = false, scrChecked = false, unreachSeen = null;
  while (Date.now() - t0 < PLAY_MS) {
    const s = await pg.evaluate(SNAP);
    if (!s.zone) { fails.push(tag + ': the game left the island by itself'); return; }
    if (s.cheer || s.menu) { moved = true; break; } // finished (or a chapter ended back on the menu)
    if (idx0 == null) { idx0 = s.idx; sub0 = s.sub; }
    if (s.idx !== idx0 || s.sub !== sub0) moved = true;
    if (s.modal) { await pg.evaluate(() => { document.querySelectorAll('#chd-skip, #hc-x, .lz-x, .lz-skip').forEach(b => b.click()); }); await pg.waitForTimeout(300); lastVisAt = Date.now(); continue; }
    if (s.vis) lastVisAt = Date.now();
    else if (Date.now() - lastVisAt > 5200) { fails.push(tag + ': STUCK — nothing to tap on screen for 5 s' + (demoDone ? ' (after the 💡 → 🎬 demo)' : '')); await pg.screenshot({ path: `play-failures/${tag.replace(/[^\w-]+/g, '_')}.png`, timeout: 8000 }).catch(() => {}); return; }
    if (s.cut.length && !cutSeen) cutSeen = s.cut.slice(0, 3).join(' · ');
    if (s.unreach.length && !unreachSeen) unreachSeen = s.unreach.slice(0, 3).join(' · ');
    if (s.scr && !scrChecked) { // SCROLL: a finger drag really scrolls the tall panel
      scrChecked = true;
      // the finger may scroll the big panel or an inner list: any of them moving counts
      await pg.evaluate(() => { document.querySelectorAll('#scene-game *').forEach(e => { if (!e.closest('svg') && e.scrollHeight > e.clientHeight + 2) e.__st0 = e.scrollTop; }); });
      await drag(pg, s.scr.x, s.scr.y, s.scr.y2);
      const movedS = await pg.evaluate(() => { let m = false; document.querySelectorAll('#scene-game *').forEach(e => { if (e.__st0 != null) { if (e.scrollTop > e.__st0) m = true; e.scrollTop = e.__st0; delete e.__st0; } delete e.__scrTest; }); return m; });
      const before = 0, after = movedS ? 1 : 0;
      if (after <= before && await pg.evaluate(() => !!document.querySelector('#scene-game .quiz-wrap, #scene-game .qz-panel'))) fails.push(tag + ': SCROLL — the panel is taller than the screen but a finger drag does not scroll it ' + (process.env.DEBUG ? JSON.stringify(s.scr) + ' ' + await pg.evaluate(p => { let x = document.elementFromPoint(p.x, p.y), o = []; while (x) { o.push((x.id || x.className.baseVal || x.className || x.tagName).toString().slice(0, 16) + ':' + x.scrollHeight + '/' + x.clientHeight); x = x.parentElement; } return o.join('>'); }, s.scr) : ''));
      lastVisAt = Date.now(); continue;
    }
    if (!gpChecked && Date.now() - t0 > 1500) {
      gpChecked = true;
      if (!s.gpOn) fails.push(tag + ': PROG — no progress strip while playing');
      else if (!/\d+\/\d+/.test(s.gpTxt)) fails.push(tag + ': PROG — the strip does not say the round: "' + s.gpTxt + '"');
      else if (s.gpBottom > s.top + 1) fails.push(tag + ': PROG — the strip reaches into the game area');
    }
    // the 💡 → 🎬 demo, once, in the middle of the game
    if (!demoDone && Date.now() - t0 > 2500) {
      demoDone = true;
      const opened = await pg.evaluate(() => { document.getElementById('btn-tip').click(); const d = document.getElementById('hc-demo'); if (d) { d.click(); return true; } const x = document.getElementById('hc-x'); if (x) x.click(); return false; });
      if (opened) { await pg.waitForTimeout(600); await pg.evaluate(() => { const s9 = document.getElementById('chd-skip'); if (s9) s9.click(); }); }
      await pg.waitForTimeout(300); lastVisAt = Date.now();
      continue;
    }
    if (s.nextUp) { // AUTO: hands off — it must move on by itself
      let gone = false;
      const sig0 = await pg.evaluate(() => document.getElementById('scene-game').innerText + '|' + document.querySelector('#scene-game svg.stage, #scene-game')?.textContent.length + '|' + window.__WORLD__.Rounds.idx);
      for (let w = 0; w < 32 && !gone; w++) { await pg.waitForTimeout(500); const s2 = await pg.evaluate(SNAP); gone = !s2.nextUp || (await pg.evaluate(() => document.getElementById('scene-game').innerText + '|' + document.querySelector('#scene-game svg.stage, #scene-game')?.textContent.length + '|' + window.__WORLD__.Rounds.idx)) !== sig0; }
      if (!gone) { const nb = await pg.evaluate(() => [...document.querySelectorAll('#scene-game button, #scene-game g.grab')].map(e => (e.textContent || '').replace(/\s+/g, ' ').trim()).filter(t => t && t.length < 60 && /(suivant|suivante|continuer|terminer|next|continue|finish)/i.test(t)).join(' | ')); await pg.screenshot({ path: `play-failures/${tag.replace(/[^\w-]+/g, '_')}.png` }).catch(() => {}); fails.push(tag + ': AUTO — waits on a next/finish button instead of moving on by itself: ' + nb); return; }
      moved = true; continue;
    }
    if (s.pick) { await pg.mouse.click(s.pick.x, s.pick.y); }
    await pg.waitForTimeout(650);
  }
  if (cutSeen) fails.push(tag + ': EDGE — cut by the screen edge: ' + cutSeen);
  if (unreachSeen) fails.push(tag + ': SCROLL — out of reach below the screen (nothing scrolls to it): ' + unreachSeen);
  if (checkCheer) { // finishing a chapter opens the next one by itself
    const nx = await pg.evaluate(() => { const W9 = window.__WORLD__; W9.Rounds.zone = W9.activeZone; W9.Rounds.over = false; W9.zoneComplete(); const n = document.getElementById('cheer-btn').textContent; return { cur: W9.ZoneAct.cur, hasNext: /➡/.test(n) }; });
    if (nx.hasNext) {
      let ok = false;
      for (let w = 0; w < 44 && !ok; w++) { await pg.waitForTimeout(500); ok = await pg.evaluate(c => !document.getElementById('cheer-card').classList.contains('on') && window.__WORLD__.ZoneAct.cur !== c, nx.cur); }
      if (!ok) fails.push(tag + ': AUTO — the end-of-chapter card does not open the next chapter by itself');
    }
  }
  if (moved) progressed++;
}

async function runGrade(grade) {
  const pg = await newPage(grade);
  const plan = await pg.evaluate(() => {
    const W9 = window.__WORLD__, d = W9.GRADES[W9.save.grade].d;
    return W9.ZONES.filter(z => d >= (z.lo || 0) && d <= (z.hi == null ? 6 : z.hi)).map(z => {
      const m = W9.ZONE_MENUS[z.key] ? W9.ZONE_MENUS[z.key](d) : null;
      const acts = m && m.length ? m.map(a => a.id) : [null];
      return [z.key, acts];
    });
  });
  const ONLY = (process.env.ZONES || '').split(',').filter(Boolean);
  for (const [zk, acts] of plan) {
    if (ONLY.length && !ONLY.includes(zk)) continue;
    for (const [ai, a] of acts.entries()) {
      const tag = `[${W}x${H} g${grade}] ${zk}${a ? '/' + a : ''}`;
      try { await playGame(pg, zk, a, tag, ai === 0 && acts.length > 1); } catch (e) { fails.push(tag + ': ' + e.message.split('\n')[0]); }
      await pg.evaluate(() => { try { window.__WORLD__.showMap(); } catch (e) {} });
      await pg.waitForTimeout(200);
    }
  }
  pg.errs.forEach(e => fails.push(`[g${grade}] page error: ${e}`));
  await pg.context().close();
}
async function pickers() { // the long lists scroll with a finger too
  const pg = await newPage(6);
  for (const [name, open, box] of [['country picker', () => window.__WORLD__.openCountryPicker ? window.__WORLD__.openCountryPicker() : document.querySelector('#grade-dock .gpill.cty').click(), '#cty-card'], ['accessibility panel', () => window.__WORLD__.A11Y.open(), '.a11y-card'], ['Prépa · subjects', () => { window.__WORLD__.enterZone('academy', 'revision'); }, '.quiz-wrap']]) {
    await pg.evaluate(open); await pg.waitForTimeout(1400);
    await pg.evaluate(() => { const b = [...document.querySelectorAll('#scene-game g.grab')].find(b => /PARTI|GO!/.test(b.textContent)); if (b) b.dispatchEvent(new Event('click')); }); await pg.waitForTimeout(900);
    await pg.evaluate(() => { const k = document.getElementById('chd-skip'); if (k) k.click(); }); await pg.waitForTimeout(900);
    await pg.evaluate(() => { const l = [...document.querySelectorAll('.prep-link')].find(b => /trimestre|term/i.test(b.textContent)); if (l) l.click(); });
    await pg.waitForTimeout(600);
    await pg.evaluate(() => { const c = [...document.querySelectorAll('.prep-card')][0]; if (c) c.click(); }); await pg.waitForTimeout(600);
    const m = await pg.evaluate(b => { const e = document.querySelector(b); if (!e) return null; const r = e.getBoundingClientRect(); return { sh: e.scrollHeight, ch: e.clientHeight, x: r.left + r.width / 2, y: Math.min(innerHeight - 60, r.top + r.height * 0.75), y2: Math.max(60, r.top + r.height * 0.25) }; }, box);
    if (!m) { fails.push('SCROLL — ' + name + ' did not open'); continue; }
    if (m.sh > m.ch + 20) { await drag(pg, m.x, m.y, m.y2); const st = await pg.evaluate(b => document.querySelector(b).scrollTop, box); if (st <= 0) fails.push('SCROLL — ' + name + ' is taller than the screen but does not scroll with a finger'); }
    await pg.evaluate(() => { document.querySelectorAll('#cty-overlay').forEach(e => e.classList.remove('on')); document.querySelectorAll('#a11y-ov').forEach(e => e.remove()); try { window.__WORLD__.showMap(); } catch (e) {} }); await pg.waitForTimeout(300);
  }
  await pg.context().close();
}
await Promise.all([...GRADES.map(runGrade), pickers()]);
await browser.close();
fails.forEach(f => console.log('✗ ' + f));
console.log(fails.length
  ? `PLAY TEST: ${fails.length} problem(s) in ${games} games ❌`
  : `PLAY TEST: ${games} games played on a ${W}×${H} phone (MAT/CE1/CE2/CM2) — never stuck, never waiting on a next button, nothing cut at the edge, 💡 → 🎬 demo safe, progress strip on (${progressed} advanced by random taps) CLEAR ✅`);
process.exit(fails.length ? 1 : 0);
