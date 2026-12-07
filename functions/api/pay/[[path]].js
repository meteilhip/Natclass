// functions/api/pay/[[path]].js — Natclass payments (v1.76), same-origin for the game.
// Forwards /api/pay/* to the OVH sync service (/v1/pay/*) unchanged: method, query string, raw body
// (Stripe signs the raw body) and the headers that matter (Content-Type, X-Admin-Key,
// Stripe-Signature). Never cached. Provider webhooks point here:
//   Stripe:   https://natclass.pages.dev/api/pay/webhook/stripe
//   CinetPay: https://natclass.pages.dev/api/pay/notify/cinetpay
const UP = 'https://vps-6964d2a4.vps.ovh.us/school-game-sync';
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Key' };
export async function onRequest(context) {
  const { request, params, env } = context;
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  const url = new URL(request.url);
  const parts = [].concat(params.path || []).filter(Boolean);
  if (!parts.length || parts.length > 2 || !parts.every(p => /^[A-Za-z0-9]{1,40}$/.test(p))) return new Response(JSON.stringify({ ok: false, reason: 'route' }), { status: 404, headers: Object.assign({ 'Content-Type': 'application/json' }, cors) });
  const target = ((env && env.SYNC_UPSTREAM) || UP) + '/v1/pay/' + parts.join('/') + url.search;
  const h = {};
  ['content-type', 'x-admin-key', 'stripe-signature'].forEach(k => { const v = request.headers.get(k); if (v) h[k] = v; });
  h['x-forwarded-for'] = request.headers.get('CF-Connecting-IP') || '';
  try {
    const r = await fetch(target, { method: request.method, headers: h, body: ['GET', 'HEAD'].includes(request.method) ? undefined : await request.text(), signal: AbortSignal.timeout(15000) });
    const out = new Headers(cors);
    out.set('Content-Type', r.headers.get('Content-Type') || 'application/json');
    out.set('Cache-Control', 'no-store');
    return new Response(await r.arrayBuffer(), { status: r.status, headers: out });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, reason: 'origin-down' }), { status: 502, headers: Object.assign({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, cors) });
  }
}
