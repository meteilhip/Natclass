// functions/api/tts.js — Natclass neural voice on CLOUDFLARE PAGES (Workers runtime).
// The old Vercel function used the msedge-tts npm package (Node 'ws') which cannot run
// on Workers, so this is a native implementation of the Edge read-aloud WebSocket
// protocol: open the socket, send the speech config + SSML, collect the binary mp3
// frames until turn.end, return one audio/mpeg response. Cached at the edge 30 days.
//
// GET /api/tts?t=<text>&l=fr|en[&v=<voice>][&r=<-20|0|+10>]  -> audio/mpeg
// GET /api/tts?ping=1                                        -> {"ok":true} (deploy check)

const VOICES = { fr: 'fr-FR-DeniseNeural', en: 'en-US-JennyNeural' };
const TRUSTED = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';

async function secMsGec() {
  // DRM token: SHA-256 of (windows-epoch ticks rounded down to 5 min) + trusted token, upper hex
  let s = Math.floor(Date.now() / 1000) + 11644473600;
  s -= s % 300;
  const ticks = s * 10000000;
  const data = new TextEncoder().encode(String(ticks) + TRUSTED);
  const h = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

function reqId() {
  return [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  if (url.searchParams.get('ping')) {
    return new Response(JSON.stringify({ ok: true, service: 'natclass-tts', runtime: 'cloudflare-pages', tEcho: url.searchParams.get('t'), all: [...url.searchParams.keys()].join(',') }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  }
  const text = (url.searchParams.get('t') || url.searchParams.get('q') || '').slice(0, 600); // q = alias (some fetchers strip bare 't')
  const lang = url.searchParams.get('l') === 'en' ? 'en' : 'fr';
  const voice = url.searchParams.get('v') || VOICES[lang];
  const rate = url.searchParams.get('r') || '-10%';
  if (!text.trim()) return new Response(JSON.stringify({ ok: false, reason: 'no-text', all: [...url.searchParams.keys()].join(',') }), { status: url.searchParams.get('dbg') ? 200 : 400, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

  // edge cache first: the same sentence is asked thousands of times
  const cache = caches.default;
  const cacheKey = new Request(url.toString(), { method: 'GET' });
  const hit = await cache.match(cacheKey);
  if (hit) return hit;

  const dbg = url.searchParams.get('dbg');
  try {
  const gec = await secMsGec();
  if (dbg === 'pre') return new Response(JSON.stringify({ dbg: 'pre', gecLen: gec.length, textLen: text.length, lang }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  const wsUrl = 'https://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1'
    + '?TrustedClientToken=' + TRUSTED + '&Sec-MS-GEC=' + gec + '&Sec-MS-GEC-Version=1-130.0.2849.68'
    + '&ConnectionId=' + reqId();
  const upgrade = await fetch(wsUrl, {
    headers: {
      Upgrade: 'websocket',
      Origin: 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0'
    }
  });
  const ws = upgrade.webSocket;
  if (dbg) {
    let bodyTxt = ''; try { if (!ws) bodyTxt = (await upgrade.text()).slice(0, 300); } catch (e) {}
    if (!ws) return new Response(JSON.stringify({ dbg: true, upgradeStatus: upgrade.status, hasWS: false, body: bodyTxt }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  }
  if (!ws) return new Response(JSON.stringify({ ok: false, reason: 'ws-refused', status: upgrade.status }), { status: 502, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  ws.accept();

  const chunks = [];
  const done = new Promise((resolve, reject) => {
    const to = setTimeout(() => reject(new Error('timeout')), 20000);
    ws.addEventListener('message', ev => {
      if (typeof ev.data === 'string') {
        if (ev.data.includes('Path:turn.end')) { clearTimeout(to); try { ws.close(); } catch (e) {} resolve(); }
      } else {
        const buf = new Uint8Array(ev.data);
        const hlen = (buf[0] << 8) | buf[1];
        const header = new TextDecoder().decode(buf.slice(2, 2 + hlen));
        if (header.includes('Path:audio')) chunks.push(buf.slice(2 + hlen));
      }
    });
    ws.addEventListener('error', () => { clearTimeout(to); reject(new Error('ws-error')); });
    ws.addEventListener('close', () => { clearTimeout(to); resolve(); });
  });

  const rid = reqId();
  ws.send('X-Timestamp:' + new Date().toString() + '\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n'
    + JSON.stringify({ context: { synthesis: { audio: { metadataoptions: { sentenceBoundaryEnabled: 'false', wordBoundaryEnabled: 'false' }, outputFormat: 'audio-24khz-48kbitrate-mono-mp3' } } } }));
  ws.send('X-RequestId:' + rid + '\r\nContent-Type:application/ssml+xml\r\nX-Timestamp:' + new Date().toString() + '\r\nPath:ssml\r\n\r\n'
    + "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='" + (lang === 'en' ? 'en-US' : 'fr-FR') + "'>"
    + "<voice name='" + voice + "'><prosody pitch='+0Hz' rate='" + rate + "' volume='+0%'>" + esc(text) + '</prosody></voice></speak>');

  try { await done; } catch (e) {
    return new Response(JSON.stringify({ ok: false, reason: String(e.message || e) }), { status: 502, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  }
  if (!chunks.length) return new Response(JSON.stringify({ ok: false, reason: 'no-audio' }), { status: 502, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

  const total = chunks.reduce((a, c) => a + c.length, 0);
  const body = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) { body.set(c, off); off += c.length; }
  const res = new Response(body, {
    headers: {
      'Content-Type': 'audio/mpeg',
      'Cache-Control': 'public, max-age=86400, s-maxage=2592000, immutable',
      'Access-Control-Allow-Origin': '*'
    }
  });
  if (dbg) return new Response(JSON.stringify({ dbg: true, ok: true, bytes: total }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  context.waitUntil(cache.put(cacheKey, res.clone()));
  return res;
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, caught: String(e && e.message || e) }), { status: dbg ? 200 : 502, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  }
}
