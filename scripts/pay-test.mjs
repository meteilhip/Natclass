// scripts/pay-test.mjs — PAY law (v1.76), real Chrome + the real payment server in TEST mode.
// Super Admin turns payment on and sets prices → a child's free trial ends → the child sees a
// friendly card (no prices) → a grown-up answers the parents' question → pays by Mobile Money →
// provider page → back in the game, confirmed by the server → unlocked. Also: school licence code
// unlocks another child; a paying group creator's group is free for invited players; a signed
// Stripe webhook unlocks, a forged one is refused; payment OFF blocks nobody.
// Needs the dev server (node scripts/dev-server.mjs). Run: node scripts/pay-test.mjs
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { createHmac } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP = process.env.APP_URL || 'http://localhost:8081/play.html';
const PORT = 8095, DB = '/tmp/natclass-pay-test.db', KEY = 'super-admin-test-key', WH = 'whsec_test_secret';
try { rmSync(DB); } catch (e) {}
const B = `http://localhost:${PORT}`;
const srv = spawn(process.execPath, [join(root, 'ops/ovh-school-game/sync/server.js')], { env: { ...process.env, PORT: String(PORT), DB_PATH: DB, ADMIN_KEY: KEY, PAY_TEST: '1', PAY_PUBLIC_BASE: B + '/v1/pay', STRIPE_WEBHOOK_SECRET: WH } });
for (let i = 0; i < 50; i++) { try { const h = await fetch(B + '/healthz'); if (h.ok) break; } catch (e) {} await new Promise(r => setTimeout(r, 200)); }
const exe = ['/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => existsSync(p));
const browser = await chromium.launch(exe && !process.env.CI ? { executablePath: exe } : {});
const fails = [];
const F = m => fails.push(m);
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function device(name, country = 'CM', w = 390, h = 844) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const pg = await ctx.newPage();
  pg.on('pageerror', e => F(name + ' page error: ' + e.message));
  await pg.addInitScript(([b, c]) => { localStorage.setItem('nateiva_pay_url', b + '/v1/pay'); localStorage.setItem('nateiva_race_url', b + '/v1/race'); localStorage.setItem('nateiva_sync_url', b); if (sessionStorage.getItem('booted')) return; sessionStorage.setItem('booted', '1'); localStorage.setItem('nateiva_clean_v163', '1'); localStorage.setItem('nateiva_world_v1', JSON.stringify({ grade: 3, lang: 'fr', sound: false, country: c, countryChosen: 1, companion: { kind: 'coco', name: 'Coco', level: 1 }, seenIntro: {}, demoSeen: { __all: 1 } })); }, [B, country]);
  await pg.goto(APP, { waitUntil: 'load' });
  await pg.waitForTimeout(1300);
  return pg;
}
const btn = (pg, re) => pg.evaluate(src => { const r = new RegExp(src); const b = [...document.querySelectorAll('#race-card button, #race-card a')].find(x => r.test(x.textContent)); if (b) { b.click(); return true; } return false; }, re.source);
const card = pg => pg.evaluate(() => { const c = document.getElementById('race-card'); return c ? c.innerText : ''; });
async function grownUp(pg) {
  const txt = await card(pg);
  const m = txt.match(/(\d+) × (\d+)/);
  await pg.fill('#race-card input', m ? String(+m[1] * +m[2]) : '0');
  await btn(pg, /Continuer/);
  await pg.waitForTimeout(400);
}
async function payThrough(pg, planRe, methodRe) {
  if (planRe) await pg.evaluate(src => { const r = new RegExp(src); const b = [...document.querySelectorAll('.pay-plan')].find(x => r.test(x.textContent)); if (b) b.click(); }, planRe.source);
  if (methodRe) await pg.evaluate(src => { const r = new RegExp(src); const b = [...document.querySelectorAll('#race-card .hero-o')].find(x => r.test(x.textContent)); if (b) b.click(); }, methodRe.source);
  await Promise.all([pg.waitForURL(/\/v1\/pay\/test\//, { timeout: 10000 }), btn(pg, /Payer en toute sécurité/)]);
  await Promise.all([pg.waitForURL(/play\.html/, { timeout: 10000 }), pg.click('#p')]);
  await pg.waitForTimeout(4000);
}
// 1. Super Admin console
const admin = await device('admin', 'CM', 1366, 900);
await admin.goto(APP + '?admin=1', { waitUntil: 'load' });
await admin.waitForTimeout(1500);
if (!/Super Admin/.test(await card(admin))) F('play.html?admin=1 does not open the Super Admin console');
await admin.fill('#race-card input[type=password]', 'wrong'); await btn(admin, /Entrer/); await admin.waitForTimeout(800);
if (!/Mauvais mot de passe/.test(await card(admin))) F('a wrong admin password is not refused');
await admin.fill('#race-card input[type=password]', KEY); await btn(admin, /Entrer/); await admin.waitForTimeout(900);
await admin.evaluate(() => {
  const lab = re => [...document.querySelectorAll('.adm-chk')].find(l => re.test(l.textContent)).querySelector('input');
  const set = (re, v) => { const i = lab(re); if (i.checked !== v) i.click(); };
  set(/Paiement ACTIVÉ/, true); set(/Abonnement par enfant/, true); set(/créateur du groupe/, true); set(/Licence école/, true);
  set(/Mobile Money/, true); set(/Carte/, true);
  const num = [...document.querySelectorAll('#race-card input[type=number]')];
  num[0].value = '0'; num[0].dispatchEvent(new Event('input'));
});
await btn(admin, /Enregistrer/); await admin.waitForTimeout(800);
const cfg = await (await fetch(B + '/v1/pay/config')).json();
if (!cfg.enabled || cfg.trialDays !== 0 || !cfg.models.child || !cfg.models.school || !cfg.models.creator) F('the admin settings were not saved: ' + JSON.stringify(cfg).slice(0, 200));
// 2. a child whose trial is over → friendly card → a parent pays (Mobile Money)
const kid = await device('kid', 'CM');
await kid.evaluate(async () => { await window.__WORLD__.Pay.refresh(true); window.__WORLD__.enterZone('bubbles'); });
await kid.waitForTimeout(500);
const wall = await card(kid);
if (!/période d’essai est finie/.test(wall)) F('the child is not told the trial is over: ' + wall.slice(0, 120));
if (/FCFA|XAF|€|\$|\d+[ ,.]\d{3}/.test(wall)) F('the child-facing card must not show prices: ' + wall.slice(0, 160));
if (await kid.evaluate(() => !!window.__WORLD__.activeZone)) F('the island opened although the trial is over');
await btn(kid, /Un parent débloque/); await kid.waitForTimeout(300);
await grownUp(kid);
const plans = await kid.evaluate(() => [...document.querySelectorAll('.pay-plan')].map(p => p.textContent));
if (!plans.some(p => /Abonnement enfant/.test(p) && /1\s?000\s?FCFA/.test(p.replace(/ | /g, ' ')))) F('the parent does not see the child plan at 1 000 FCFA: ' + plans.join(' | '));
await payThrough(kid, /Abonnement enfant/, /Mobile Money/);
const after = await card(kid);
if (!/Natclass est débloqué/.test(after)) F('no confirmation after paying: ' + after.slice(0, 120));
const ok = await kid.evaluate(async () => { const W = window.__WORLD__; await W.Pay.refresh(true); document.getElementById('race-ov') && document.getElementById('race-ov').remove(); W.enterZone('bubbles'); await new Promise(r => setTimeout(r, 300)); return { allowed: W.Pay.allowed('play'), zone: W.activeZone }; });
if (!ok.allowed || ok.zone !== 'bubbles') F('after paying, the child still cannot play: ' + JSON.stringify(ok));
// 3. school licence: a teacher pays by card → code → another child unlocks with it
const teacher = await device('teacher', 'CM');
await teacher.evaluate(async () => { await window.__WORLD__.Pay.refresh(true); window.__WORLD__.Pay.parent('play'); });
await teacher.waitForTimeout(300);
await payThrough(teacher, /Licence école/, /Carte/);
const scode = await teacher.evaluate(() => { const c = document.querySelector('.rc-code'); return c ? c.textContent.trim() : ''; });
if (!/^S[A-Z2-9]{7}$/.test(scode)) F('the school did not get a school code: "' + scode + '"');
const pupil = await device('pupil', 'CM', 250, 540);
await pupil.evaluate(async () => { await window.__WORLD__.Pay.refresh(true); window.__WORLD__.enterZone('river'); });
await pupil.waitForTimeout(300);
await btn(pupil, /code école/); await pupil.waitForTimeout(300);
await pupil.fill('#race-card input', scode); await btn(pupil, /Valider/); await pupil.waitForTimeout(1500);
if (!(await pupil.evaluate(() => window.__WORLD__.Pay.allowed('play')))) F('the school code did not unlock the pupil');
// 4. a paying group creator: invited players join free
const creator = await device('creator', 'FR');
await creator.evaluate(async () => { await window.__WORLD__.Pay.refresh(true); window.__WORLD__.Pay.parent('play'); });
await creator.waitForTimeout(300);
await payThrough(creator, /Créateur de groupes/, /Carte/);
const rc = await creator.evaluate(async () => { const W = window.__WORLD__; const r = await W.Race.create({ name: 'Club', grade: 3, n: 5, prize: '', country: 'FR', creator: W.Race.myId(), seed: 77 }); return r.code; });
const guest = await device('guest', 'US');
await guest.evaluate(async c => { await window.__WORLD__.Pay.refresh(true); window.__WORLD__.raceJoin(c); }, rc);
await guest.waitForTimeout(1500);
await guest.evaluate(() => { document.querySelector('#race-card input').value = 'Sam'; });
await btn(guest, /C’EST PARTI/); await guest.waitForTimeout(1500);
if (!(await guest.evaluate(() => !!document.querySelector('.rc-q')))) F('an invited player could not play the paying creator’s group');
// 5. Stripe webhook: a signed event unlocks, a forged one is refused
const t0 = await (await fetch(B + '/v1/pay/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: 'WEBHOOK001', country: 'FR', model: 'child', method: 'card', returnUrl: APP }) })).json();
const ev = JSON.stringify({ type: 'checkout.session.completed', data: { object: { client_reference_id: t0.ref, payment_status: 'paid' } } });
const forged = await fetch(B + '/v1/pay/webhook/stripe', { method: 'POST', headers: { 'Stripe-Signature': 't=' + Math.floor(Date.now() / 1000) + ',v1=deadbeef' }, body: ev });
if (forged.status !== 400) F('a forged Stripe webhook was accepted');
const ts = Math.floor(Date.now() / 1000), sig = createHmac('sha256', WH).update(ts + '.' + ev).digest('hex');
await fetch(B + '/v1/pay/webhook/stripe', { method: 'POST', headers: { 'Stripe-Signature': `t=${ts},v1=${sig}` }, body: ev });
const st = await (await fetch(B + '/v1/pay/status?id=WEBHOOK001')).json();
if (!st.active) F('a correctly signed Stripe webhook did not unlock: ' + JSON.stringify(st));
// 6. payment OFF → nobody is blocked
await fetch(B + '/v1/pay/admin', { method: 'PUT', headers: { 'Content-Type': 'application/json', 'X-Admin-Key': KEY }, body: JSON.stringify(Object.assign({}, cfg, { enabled: false })) });
const free = await device('free', 'CM');
const fz = await free.evaluate(async () => { const W = window.__WORLD__; await W.Pay.refresh(true); W.enterZone('bubbles'); await new Promise(r => setTimeout(r, 300)); return W.activeZone; });
if (fz !== 'bubbles') F('with payment OFF a child was blocked');
await browser.close();
srv.kill();
fails.forEach(f => console.log('✗ ' + f));
console.log(fails.length ? `PAY TEST: ${fails.length} problem(s) ❌` : 'PAY TEST: admin sets prices → trial ends → friendly card (no prices) → parent check → Mobile Money → confirmed → unlocked · school code · free groups of a paying creator · signed Stripe webhook / forged refused · payment OFF blocks nobody CLEAR ✅');
process.exit(fails.length ? 1 : 0);
