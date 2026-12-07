// ovh-sync/pay.js — Natclass payments (v1.76). Mobile Money (CinetPay) + cards (Stripe).
// The SUPER ADMIN decides everything in the admin console: whether payment is on, the trial length,
// what is paid for (per child / group creator / per race / school licence), the price and currency
// per country, and which methods are offered. Nothing here trusts the browser: a payment counts only
// when the provider confirms it (Stripe signed webhook, CinetPay check API).
//
// Secrets come from the environment (never from the repo):
//   ADMIN_KEY                     super admin console password (required for /v1/pay/admin)
//   STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET
//   CINETPAY_APIKEY, CINETPAY_SITE_ID
//   PAY_PUBLIC_BASE               public URL of these routes, e.g. https://natclass.pages.dev/api/pay
//   PAY_TEST=1                    test mode: a built-in test checkout page replaces the providers
//
// Routes (JSON):
//   GET  /v1/pay/config                      public: what is on, prices, trial
//   GET  /v1/pay/status?id=PLAYER&race=CODE  { active, until, kind, trialEnds, sponsored }
//   POST /v1/pay/checkout                    { id, country, model, method, returnUrl, race? } -> { ok, url, ref }
//   GET  /v1/pay/payment/REF                 { ok, status, kind, code? }
//   POST /v1/pay/redeem                      { id, code } school code -> { ok, until }
//   GET  /v1/pay/admin    (X-Admin-Key)      config + stats
//   PUT  /v1/pay/admin    (X-Admin-Key)      save config
//   POST /v1/pay/webhook/stripe              Stripe → us (signature checked)
//   POST /v1/pay/notify/cinetpay             CinetPay → us (re-checked with CinetPay)
//   GET  /v1/pay/test/REF  /  POST /v1/pay/test/REF   test checkout page (PAY_TEST=1 only)
const crypto = require('crypto');
const COUNTRIES = ['CM', 'FR', 'BE', 'CH', 'IT', 'ES', 'QC', 'ON', 'US'];
const MODELS = ['child', 'creator', 'race', 'school'];
const ZERO_DEC = ['XAF', 'XOF', 'GNF', 'JPY', 'KRW', 'CDF'];
const DEFAULT = {
  enabled: false, testMode: false, trialDays: 7, schoolSeats: 40,
  models: { child: true, creator: false, race: false, school: false },
  methods: { mobile: true, card: true },
  prices: {
    CM: { child: { amount: 1000, currency: 'XAF', period: 'month' }, creator: { amount: 2000, currency: 'XAF', period: 'month' }, race: { amount: 200, currency: 'XAF', period: 'once' }, school: { amount: 50000, currency: 'XAF', period: 'year' } },
    FR: { child: { amount: 2.99, currency: 'EUR', period: 'month' } }, BE: { child: { amount: 2.99, currency: 'EUR', period: 'month' } },
    CH: { child: { amount: 2.99, currency: 'CHF', period: 'month' } }, IT: { child: { amount: 2.99, currency: 'EUR', period: 'month' } },
    ES: { child: { amount: 2.99, currency: 'EUR', period: 'month' } }, QC: { child: { amount: 3.99, currency: 'CAD', period: 'month' } },
    ON: { child: { amount: 3.99, currency: 'CAD', period: 'month' } }, US: { child: { amount: 2.99, currency: 'USD', period: 'month' } }
  },
  note: ''
};
const PERIOD_MS = { week: 7 * 86400000, month: 31 * 86400000, year: 366 * 86400000, once: 0 };

module.exports = function payRoutes(db) {
  db.exec('CREATE TABLE IF NOT EXISTS pay_kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)');
  db.exec('CREATE TABLE IF NOT EXISTS pay_ent (k TEXT PRIMARY KEY, v TEXT NOT NULL, until INTEGER NOT NULL)');
  db.exec('CREATE TABLE IF NOT EXISTS pay_tx (ref TEXT PRIMARY KEY, v TEXT NOT NULL, status TEXT NOT NULL, created INTEGER NOT NULL)');
  const kvGet = db.prepare('SELECT v FROM pay_kv WHERE k = ?'), kvPut = db.prepare('INSERT INTO pay_kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v');
  const entGet = db.prepare('SELECT v, until FROM pay_ent WHERE k = ?'), entPut = db.prepare('INSERT INTO pay_ent (k, v, until) VALUES (?, ?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v, until = excluded.until');
  const txGet = db.prepare('SELECT v, status FROM pay_tx WHERE ref = ?'), txPut = db.prepare('INSERT INTO pay_tx (ref, v, status, created) VALUES (?, ?, ?, ?) ON CONFLICT(ref) DO UPDATE SET v = excluded.v, status = excluded.status');
  const txStats = db.prepare("SELECT v FROM pay_tx WHERE status = 'paid' AND created > ?");
  const entActive = db.prepare('SELECT COUNT(*) AS n FROM pay_ent WHERE until > ? AND k LIKE ?');
  const env = k => process.env[k] || '';
  const cfg = () => { try { const r = kvGet.get('config'); return r ? Object.assign({}, DEFAULT, JSON.parse(r.v)) : JSON.parse(JSON.stringify(DEFAULT)); } catch (e) { return JSON.parse(JSON.stringify(DEFAULT)); } };
  const testing = c => env('PAY_TEST') === '1' || !!c.testMode;
  const pub = env('PAY_PUBLIC_BASE') || 'https://natclass.pages.dev/api/pay';
  const idOk = v => /^[A-Za-z0-9]{6,16}$/.test(String(v || ''));
  const ent = k => { const r = entGet.get(k); return r && r.until > Date.now() ? Object.assign(JSON.parse(r.v), { until: r.until }) : null; };
  const grant = (k, v, until) => entPut.run(k, JSON.stringify(v), until);
  const safeEq = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
  const adminOk = req => !!env('ADMIN_KEY') && safeEq(req.headers['x-admin-key'] || '', env('ADMIN_KEY'));
  const newRef = () => 'NC' + Date.now().toString(36).toUpperCase() + crypto.randomBytes(4).toString('hex').toUpperCase();
  const schoolCode = () => { const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let c = 'S'; for (let i = 0; i < 7; i++) c += A[crypto.randomInt(32)]; return c; };

  function fulfil(ref) {
    const row = txGet.get(ref);
    if (!row) return null;
    const tx = JSON.parse(row.v);
    if (row.status === 'paid') return tx;
    const until = tx.period === 'once' ? Date.now() + 366 * 86400000 : Date.now() + (PERIOD_MS[tx.period] || PERIOD_MS.month);
    if (tx.model === 'child') { const prev = ent('child:' + tx.id); grant('child:' + tx.id, { kind: 'child', ref }, Math.max(until, prev ? prev.until + (until - Date.now()) : 0)); }
    if (tx.model === 'creator') grant('creator:' + tx.id, { kind: 'creator', ref }, until);
    if (tx.model === 'race' && tx.race) grant('race:' + tx.race + ':' + tx.id, { kind: 'race', ref }, until);
    if (tx.model === 'school') { tx.code = schoolCode(); grant('school:' + tx.code, { kind: 'school', ref, seats: cfg().schoolSeats || 40, used: [] }, until); }
    tx.paidAt = Date.now();
    txPut.run(ref, JSON.stringify(tx), 'paid', tx.created);
    return tx;
  }
  function amountFor(c, country, model) {
    const p = ((c.prices || {})[country] || {})[model] || ((c.prices || {}).CM || {})[model];
    if (!p || !(p.amount > 0) || !p.currency) return null;
    return { amount: Number(p.amount), currency: String(p.currency).toUpperCase(), period: p.period || 'month' };
  }
  async function stripeSession(tx, ret) {
    const zero = ZERO_DEC.includes(tx.currency);
    const f = new URLSearchParams();
    f.set('mode', 'payment'); f.set('client_reference_id', tx.ref);
    f.set('success_url', ret + (ret.includes('?') ? '&' : '?') + 'paid=' + tx.ref); f.set('cancel_url', ret + (ret.includes('?') ? '&' : '?') + 'payCancel=' + tx.ref);
    f.set('line_items[0][quantity]', '1');
    f.set('line_items[0][price_data][currency]', tx.currency.toLowerCase());
    f.set('line_items[0][price_data][unit_amount]', String(zero ? Math.round(tx.amount) : Math.round(tx.amount * 100)));
    f.set('line_items[0][price_data][product_data][name]', 'Natclass · ' + tx.label);
    f.set('metadata[ref]', tx.ref);
    const r = await fetch('https://api.stripe.com/v1/checkout/sessions', { method: 'POST', headers: { Authorization: 'Bearer ' + env('STRIPE_SECRET_KEY'), 'Content-Type': 'application/x-www-form-urlencoded' }, body: f.toString() });
    const j = await r.json();
    if (!r.ok || !j.url) throw new Error('stripe ' + (j.error && j.error.message));
    return j.url;
  }
  async function cinetpayLink(tx, ret) {
    const body = { apikey: env('CINETPAY_APIKEY'), site_id: env('CINETPAY_SITE_ID'), transaction_id: tx.ref, amount: Math.round(tx.amount), currency: tx.currency, description: 'Natclass ' + tx.label, notify_url: pub + '/notify/cinetpay', return_url: ret + (ret.includes('?') ? '&' : '?') + 'paid=' + tx.ref, channels: 'MOBILE_MONEY', lang: tx.lang === 'en' ? 'en' : 'fr' };
    const r = await fetch('https://api-checkout.cinetpay.com/v2/payment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json();
    if (!j || j.code !== '201' || !j.data || !j.data.payment_url) throw new Error('cinetpay ' + (j && j.message));
    return j.data.payment_url;
  }
  async function cinetpayCheck(ref) {
    const r = await fetch('https://api-checkout.cinetpay.com/v2/payment/check', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ apikey: env('CINETPAY_APIKEY'), site_id: env('CINETPAY_SITE_ID'), transaction_id: ref }) });
    const j = await r.json();
    return !!(j && j.data && j.data.status === 'ACCEPTED');
  }
  function stripeVerify(raw, sig) {
    const sec = env('STRIPE_WEBHOOK_SECRET'); if (!sec || !sig) return false;
    const parts = Object.fromEntries(String(sig).split(',').map(p => p.split('=')));
    if (!parts.t || !parts.v1 || Math.abs(Date.now() / 1000 - Number(parts.t)) > 600) return false;
    const mac = crypto.createHmac('sha256', sec).update(parts.t + '.' + raw).digest('hex');
    return safeEq(mac, parts.v1);
  }
  function rawBody(req, cb) { let raw = ''; req.on('data', ch => { raw += ch; if (raw.length > 65536) { try { req.destroy(); } catch (e) {} } }); req.on('end', () => cb(raw)); }

  return function handle(req, res, url, json, readBody) {
    const m = url.pathname.match(/^\/v1\/pay\/([a-z]+)(?:\/([A-Za-z0-9]+))?\/?$/);
    if (!m) return false;
    const route = m[1], arg = m[2];
    const c = cfg();
    if (route === 'config' && req.method === 'GET') {
      json(200, { ok: true, enabled: !!c.enabled, testMode: testing(c), trialDays: c.trialDays, models: c.models, methods: { mobile: !!c.methods.mobile && (testing(c) || !!env('CINETPAY_APIKEY')), card: !!c.methods.card && (testing(c) || !!env('STRIPE_SECRET_KEY')) }, prices: c.prices, note: c.note });
      return true;
    }
    if (route === 'status' && req.method === 'GET') {
      const id = url.searchParams.get('id'), race = (url.searchParams.get('race') || '').toUpperCase();
      if (!idOk(id)) { json(400, { ok: false, reason: 'bad-id' }); return true; }
      let first = ent('trial:' + id);
      if (!first) { grant('trial:' + id, { kind: 'trial', start: Date.now() }, Date.now() + 10 * 366 * 86400000); first = { start: Date.now() }; }
      const child = ent('child:' + id) || ent('schoolkid:' + id);
      const creator = ent('creator:' + id);
      const raceEnt = race ? ent('race:' + race + ':' + id) : null;
      const sponsored = race ? !!ent('sponsor:' + race) : false;
      json(200, { ok: true, enabled: !!c.enabled, active: !!(child || creator), until: (child || creator || {}).until || 0, kind: (child || creator || {}).kind || null, race: !!raceEnt, sponsored, trialEnds: (first.start || Date.now()) + (c.trialDays || 0) * 86400000 });
      return true;
    }
    if (route === 'checkout' && req.method === 'POST') {
      readBody(req, 4096, async b => {
        try {
          if (!b || !idOk(b.id) || !MODELS.includes(b.model) || !c.models[b.model]) { json(400, { ok: false, reason: 'bad-request' }); return; }
          const country = COUNTRIES.includes(b.country) ? b.country : 'CM';
          const price = amountFor(c, country, b.model);
          if (!price) { json(400, { ok: false, reason: 'no-price' }); return; }
          const method = b.method === 'mobile' ? 'mobile' : 'card';
          const ret = /^https?:\/\/[^\s]+$/.test(String(b.returnUrl || '')) ? String(b.returnUrl).split('#')[0] : 'https://natclass.pages.dev/play.html';
          const labels = { child: 'abonnement enfant', creator: 'créateur de groupes', race: 'entrée de course', school: 'licence école' };
          const tx = { ref: newRef(), id: b.id, model: b.model, country, method, race: /^[A-Z2-9]{6}$/.test(String(b.race || '')) ? b.race : '', amount: price.amount, currency: price.currency, period: price.period, label: labels[b.model], lang: b.lang === 'en' ? 'en' : 'fr', created: Date.now() };
          txPut.run(tx.ref, JSON.stringify(tx), 'pending', tx.created);
          let link;
          if (testing(c)) link = pub + '/test/' + tx.ref + '?ret=' + encodeURIComponent(ret);
          else if (method === 'mobile') link = await cinetpayLink(tx, ret);
          else link = await stripeSession(tx, ret);
          json(200, { ok: true, url: link, ref: tx.ref, amount: tx.amount, currency: tx.currency });
        } catch (e) { json(502, { ok: false, reason: 'provider', detail: String(e.message || e).slice(0, 120) }); }
      });
      return true;
    }
    if (route === 'payment' && req.method === 'GET' && arg) {
      const row = txGet.get(arg);
      if (!row) { json(404, { ok: false, reason: 'not-found' }); return true; }
      const tx = JSON.parse(row.v);
      const answer = () => { const r2 = txGet.get(arg); const t2 = JSON.parse(r2.v); json(200, { ok: true, status: r2.status, model: t2.model, code: t2.code || null, amount: t2.amount, currency: t2.currency }); };
      if (row.status !== 'paid' && tx.method === 'mobile' && !testing(c) && env('CINETPAY_APIKEY')) { cinetpayCheck(arg).then(ok => { if (ok) fulfil(arg); answer(); }).catch(() => answer()); return true; }
      answer();
      return true;
    }
    if (route === 'redeem' && req.method === 'POST') {
      readBody(req, 1024, b => {
        const code = String((b && b.code) || '').toUpperCase();
        if (!b || !idOk(b.id) || !/^S[A-Z2-9]{7}$/.test(code)) { json(400, { ok: false, reason: 'bad-code' }); return; }
        const r = entGet.get('school:' + code);
        if (!r || r.until < Date.now()) { json(404, { ok: false, reason: 'not-found' }); return; }
        const v = JSON.parse(r.v); v.used = v.used || [];
        if (!v.used.includes(b.id)) { if (v.used.length >= (v.seats || 40)) { json(409, { ok: false, reason: 'full' }); return; } v.used.push(b.id); entPut.run('school:' + code, JSON.stringify(v), r.until); }
        grant('schoolkid:' + b.id, { kind: 'school', code }, r.until);
        json(200, { ok: true, until: r.until });
      });
      return true;
    }
    if (route === 'admin') {
      if (!env('ADMIN_KEY')) { json(503, { ok: false, reason: 'admin-not-configured' }); return true; }
      if (!adminOk(req)) { json(401, { ok: false, reason: 'bad-key' }); return true; }
      if (req.method === 'GET') {
        const since = Date.now() - 30 * 86400000, rev = {}, byModel = {};
        txStats.all(since).forEach(r => { const t = JSON.parse(r.v); rev[t.currency] = Math.round(((rev[t.currency] || 0) + t.amount) * 100) / 100; byModel[t.model] = (byModel[t.model] || 0) + 1; });
        json(200, { ok: true, config: c, stats: { paid30d: Object.values(byModel).reduce((a, b) => a + b, 0), revenue30d: rev, byModel, activeChildren: entActive.get(Date.now(), 'child:%').n, activeCreators: entActive.get(Date.now(), 'creator:%').n, schools: entActive.get(Date.now(), 'school:%').n }, keys: { stripe: !!env('STRIPE_SECRET_KEY'), stripeWebhook: !!env('STRIPE_WEBHOOK_SECRET'), cinetpay: !!(env('CINETPAY_APIKEY') && env('CINETPAY_SITE_ID')), testEnv: env('PAY_TEST') === '1' } });
        return true;
      }
      if (req.method === 'PUT') {
        readBody(req, 16384, b => {
          if (!b || typeof b !== 'object') { json(400, { ok: false, reason: 'bad-json' }); return; }
          const n = { enabled: !!b.enabled, testMode: !!b.testMode, trialDays: Math.max(0, Math.min(90, Math.round(Number(b.trialDays) || 0))), schoolSeats: Math.max(1, Math.min(2000, Math.round(Number(b.schoolSeats) || 40))), models: {}, methods: { mobile: !!(b.methods && b.methods.mobile), card: !!(b.methods && b.methods.card) }, prices: {}, note: String(b.note || '').slice(0, 200) };
          MODELS.forEach(k => { n.models[k] = !!(b.models && b.models[k]); });
          COUNTRIES.forEach(k => { const src = (b.prices || {})[k] || {}; n.prices[k] = {}; MODELS.forEach(md => { const p = src[md]; if (p && Number(p.amount) > 0 && /^[A-Za-z]{3}$/.test(String(p.currency || ''))) n.prices[k][md] = { amount: Math.round(Number(p.amount) * 100) / 100, currency: String(p.currency).toUpperCase(), period: ['week', 'month', 'year', 'once'].includes(p.period) ? p.period : 'month' }; }); });
          kvPut.run('config', JSON.stringify(n));
          json(200, { ok: true, config: n });
        });
        return true;
      }
    }
    if (route === 'webhook' && arg === 'stripe' && req.method === 'POST') {
      rawBody(req, raw => {
        if (!stripeVerify(raw, req.headers['stripe-signature'])) { json(400, { ok: false, reason: 'signature' }); return; }
        try { const ev = JSON.parse(raw); if (ev.type === 'checkout.session.completed' && ev.data && ev.data.object && ev.data.object.payment_status === 'paid') fulfil(ev.data.object.client_reference_id); } catch (e) {}
        json(200, { ok: true });
      });
      return true;
    }
    if (route === 'notify' && arg === 'cinetpay' && req.method === 'POST') {
      rawBody(req, async raw => {
        let ref = '';
        try { ref = (JSON.parse(raw) || {}).cpm_trans_id; } catch (e) { ref = new URLSearchParams(raw).get('cpm_trans_id'); }
        if (ref && txGet.get(ref) && await cinetpayCheck(ref).catch(() => false)) fulfil(ref); // never trust the notification itself
        json(200, { ok: true });
      });
      return true;
    }
    if (route === 'test' && arg) {
      if (!testing(c)) { json(404, { ok: false, reason: 'test-off' }); return true; }
      const row = txGet.get(arg);
      if (!row) { json(404, { ok: false, reason: 'not-found' }); return true; }
      const tx = JSON.parse(row.v), ret = url.searchParams.get('ret') || 'https://natclass.pages.dev/play.html';
      const back = s => ret + (ret.includes('?') ? '&' : '?') + s + '=' + arg;
      if (req.method === 'POST') { readBody(req, 512, b => { if (b && b.pay) fulfil(arg); json(200, { ok: true, go: b && b.pay ? back('paid') : back('payCancel') }); }); return true; }
      res.statusCode = 200; res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Natclass · paiement test</title><body style="font-family:system-ui;max-width:420px;margin:30px auto;padding:16px;text-align:center"><h2>🧪 Paiement TEST</h2><p>Aucun argent réel. / No real money.</p><p><b>' + tx.label + '</b><br>' + tx.amount + ' ' + tx.currency + ' · ' + (tx.method === 'mobile' ? 'Mobile Money' : 'Carte / Card') + '</p><button id="p" style="font-size:18px;padding:12px 24px;border-radius:99px;border:0;background:#0CA678;color:#fff">Payer / Pay</button> <button id="c" style="font-size:18px;padding:12px 24px;border-radius:99px;border:0;background:#C9D3EE">Annuler</button><script>const go=p=>fetch(location.pathname+location.search,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pay:p})}).then(r=>r.json()).then(j=>{location.href=j.go});document.getElementById("p").onclick=()=>go(1);document.getElementById("c").onclick=()=>go(0);</script>');
      return true;
    }
    json(404, { ok: false, reason: 'route' });
    return true;
  };
};
module.exports.sponsorRace = function (db, code, creatorId) {
  try {
    const r = db.prepare('SELECT v, until FROM pay_ent WHERE k = ?').get('creator:' + creatorId);
    if (r && r.until > Date.now()) db.prepare('INSERT INTO pay_ent (k, v, until) VALUES (?, ?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v, until = excluded.until').run('sponsor:' + code, JSON.stringify({ kind: 'sponsor', by: creatorId }), r.until);
  } catch (e) {}
};
