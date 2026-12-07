// functions/api/race/[[path]].js — Natclass group races (v1.75), same-origin for the game.
// Forwards /api/race[/CODE[/member]] to the OVH sync service (/v1/race…), which stores races
// in SQLite. GET answers are edge-cached for 3 s so a whole class polling the live leaderboard
// costs the origin about one request per 3 s per race.
//   POST /api/race                 -> create a race      { ok, code, race }
//   GET  /api/race/CODE            -> race + members     { ok, race, members[] }
//   POST /api/race/CODE/member     -> upsert my progress { ok }
//   GET  /api/race?ping=1          -> { ok, service }
const UP = 'https://vps-6964d2a4.vps.ovh.us/school-game-sync';
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' };
const j = (status, obj, extra) => new Response(JSON.stringify(obj), { status, headers: Object.assign({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, cors, extra || {}) });

export async function onRequest(context) {
  const { request, params, env } = context;
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  const url = new URL(request.url);
  const up = (env && env.SYNC_UPSTREAM) || UP;
  const parts = [].concat(params.path || []).filter(Boolean);
  if (url.searchParams.get('ping')) {
    let origin = null;
    try { const h = await fetch(up + '/healthz', { signal: AbortSignal.timeout(6000) }); origin = h.status; } catch (e) { origin = 'down'; }
    return j(200, { ok: true, service: 'natclass-race', origin });
  }
  if (parts.length > 2 || (parts[0] && !/^[A-Za-z0-9]{6}$/.test(parts[0])) || (parts[1] && parts[1] !== 'member')) return j(404, { ok: false, reason: 'route' });
  const target = up + '/v1/race' + (parts[0] ? '/' + parts[0].toUpperCase() : '') + (parts[1] ? '/member' : '');
  if (request.method === 'GET') {
    const cache = caches.default;
    const key = new Request(url.origin + '/api/race/' + (parts[0] || '').toUpperCase() + '?cache=1', { method: 'GET' });
    const hit = await cache.match(key);
    if (hit) return hit;
    try {
      const r = await fetch(target, { signal: AbortSignal.timeout(8000) });
      const body = await r.text();
      const res = new Response(body, { status: r.status, headers: Object.assign({ 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3, s-maxage=3' }, cors) });
      if (r.ok) context.waitUntil(cache.put(key, res.clone()));
      return res;
    } catch (e) { return j(502, { ok: false, reason: 'origin-down' }); }
  }
  if (request.method === 'POST') {
    const body = await request.text();
    if (body.length > 4096) return j(413, { ok: false, reason: 'too-big' });
    try {
      const r = await fetch(target, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': request.headers.get('CF-Connecting-IP') || '' }, body, signal: AbortSignal.timeout(8000) });
      return new Response(await r.text(), { status: r.status, headers: Object.assign({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, cors) });
    } catch (e) { return j(502, { ok: false, reason: 'origin-down' }); }
  }
  return j(405, { ok: false, reason: 'method' });
}
