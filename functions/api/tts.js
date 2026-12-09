// functions/api/tts.js — Natclass neural voice on CLOUDFLARE PAGES (Workers runtime).
// The old Vercel function used the msedge-tts npm package (Node 'ws') which cannot run
// on Workers, so this is a native implementation of the Edge read-aloud WebSocket
// protocol: open the socket, send the speech config + SSML, collect the binary mp3
// frames until turn.end, return one audio/mpeg response. Cached at the edge 30 days.
//
// GET /api/tts?t=<text>&l=fr|en[&v=<voice>][&r=<-20|0|+10>]  -> audio/mpeg
// GET /api/tts?ping=1                                        -> {"ok":true} (deploy check)

// v1.84: native single-language voices only (owner: pronunciation must be native). Multilingual voices guessed the
// language of short French phrases and drifted into an English accent. Denise (fr-FR) and Ava (en-US); Jenny as the second try.
const VOICES = { fr: 'fr-FR-DeniseNeural', en: 'en-US-AvaNeural', es: 'es-ES-ElviraNeural', de: 'de-DE-KatjaNeural', zh: 'zh-CN-XiaoxiaoNeural' };
// accepts BOTH param dialects: t|q|text, l|lang (fr, en-US, es-ES, de-DE, zh-CN…), r (-10%) | rate (0.88 multiplier)
const pickLang = v => { const k = String(v || 'fr').slice(0, 2).toLowerCase(); return VOICES[k] ? k : 'fr'; };
const pickRate = (r, mult) => { if (r) return r; const m = parseFloat(mult); if (m > 0.3 && m < 2) { const p = Math.round((m - 1) * 100); return (p >= 0 ? '+' : '') + p + '%'; } return '-10%'; };
const CLASSIC = { fr: 'fr-FR-DeniseNeural', en: 'en-US-JennyNeural' };
const TRUSTED = '6A5AA1D4EAFF4E9FB37E23D68491D6F4';

/* Sec-MS-GEC v2 — "<CS64 checksum>-<SHA-256>" of Edge's copyright line + the v1 ticks+token
   input (ported from msedge-tts/dist/SecMsGec.js, which the Node runtime used on Vercel;
   pure Web Crypto + DataView, so it runs unchanged on Workers). */
const EDGE_COPYRIGHT = 'Copyright (C) Microsoft Corporation. All rights reserved.';
const SWAP_FIRST_WORD = { swappedWord: 0xEF0569FB, swappedSum: 0x76F50F34, swappedProduct: 0xC3EFEA97 };
const SWAP_SECOND_WORD = { swappedWord: 0xC31713DB, swappedSum: 0x1881CE3C, swappedProduct: 0x35BD1EC9 };
const MIX_FIRST_WORD = [0xCF98B111, 0x87085B9F, 0x12CEB96D, 0x257E1D83];
const MIX_SECOND_WORD = [0xA27416F5, 0xD38396FF, 0x7C932B89, 0xBFA49F69];
const swapHalves = v => ((v << 16) | (v >>> 16)) >>> 0;
function swapTerm(word, key, m) {
  const sum = Math.imul(word, key) + Math.imul(swapHalves(word), m.swappedWord);
  const product = Math.imul(swapHalves(sum), m.swappedSum) >>> 0;
  return (Math.imul(swapHalves(product), m.swappedProduct) + product) >>> 0;
}
function swapAndMultiply(value, ms) { for (const m of ms) value = Math.imul(swapHalves(value), m) >>> 0; return value; }
function cs64(message, digest) {
  const dv = new DataView(digest.buffer, digest.byteOffset, digest.byteLength);
  const k1 = (dv.getUint32(0, true) | 1) >>> 0, k2 = (dv.getUint32(4, true) | 1) >>> 0;
  const padded = new Uint8Array(Math.ceil(message.length / 8) * 8);
  padded.set(message);
  const words = new DataView(padded.buffer);
  let swapSum = 0, lastSwap = 0, mix = 0, mixSum = 0;
  for (let off = 0; off < padded.length; off += 8) {
    const w1 = words.getUint32(off, true), w2 = words.getUint32(off + 4, true);
    const s1 = swapTerm(w1, k1, SWAP_FIRST_WORD);
    lastSwap = swapTerm(w2, k2, SWAP_SECOND_WORD);
    swapSum = (swapSum + s1 + lastSwap) >>> 0;
    mix = swapAndMultiply(Math.imul(mix + w1, k1), MIX_FIRST_WORD);
    mixSum = (mixSum + mix) >>> 0;
    mix = swapAndMultiply(Math.imul(mix + w2, k2), MIX_SECOND_WORD);
    mixSum = (mixSum + mix) >>> 0;
  }
  const out = new Uint8Array(8);
  const ov = new DataView(out.buffer);
  ov.setUint32(0, (lastSwap ^ mix) >>> 0, true);
  ov.setUint32(4, (swapSum ^ mixSum) >>> 0, true);
  return out;
}
const upHex = bytes => Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
async function secMsGec() {
  const ticks = Math.floor(Date.now() / 1000) + 11644473600;
  const windowsTicks = (ticks - (ticks % 300)) * 10000000;
  const message = new TextEncoder().encode(EDGE_COPYRIGHT + String(windowsTicks) + TRUSTED);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', message));
  return upHex(cs64(message, digest)) + '-' + upHex(digest);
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
  const text = (url.searchParams.get('t') || url.searchParams.get('q') || url.searchParams.get('text') || '').slice(0, 600); // q = alias (some fetchers strip bare 't'); text = the app's own dialect
  const lang = pickLang(url.searchParams.get('l') || url.searchParams.get('lang'));
  const v0 = url.searchParams.get('v');
  let voice = v0 && /^[a-z]{2}-[A-Z]{2}-[A-Za-z]+Neural$/.test(v0) ? v0 : VOICES[lang];
  const locale = lang === 'en' ? 'en-US' : lang === 'fr' ? 'fr-FR' : voice.slice(0, 5);
  const rate = pickRate(url.searchParams.get('r'), url.searchParams.get('rate'));
  if (!text.trim()) return new Response(JSON.stringify({ ok: false, reason: 'no-text', all: [...url.searchParams.keys()].join(',') }), { status: url.searchParams.get('dbg') ? 200 : 400, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

  // edge cache first: the same sentence is asked thousands of times
  const cache = caches.default;
  const cacheKey = new Request(url.toString(), { method: 'GET' });
  const hit = await cache.match(cacheKey);
  if (hit) return hit;

  const dbg = url.searchParams.get('dbg');
  try {
  // 1) OVH upstream first: Microsoft 403-blocks Cloudflare egress, but the OVH box
  //    runs the proven Node synthesizer. The edge still caches the mp3 30 days.
  const up = (context.env && context.env.TTS_UPSTREAM) || 'https://vps-6964d2a4.vps.ovh.us/school-game-tts';
  try {
    const u9 = await fetch(up + '/tts?t=' + encodeURIComponent(text) + '&l=' + lang + '&v=' + encodeURIComponent(voice) + '&r=' + encodeURIComponent(rate), { signal: AbortSignal.timeout(15000) });
    if (u9.ok && (u9.headers.get('Content-Type') || '').includes('audio')) {
      const body9 = await u9.arrayBuffer();
      const res9 = new Response(body9, { headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'public, max-age=86400, s-maxage=2592000, immutable', 'Access-Control-Allow-Origin': '*' } });
      if (dbg) return new Response(JSON.stringify({ dbg: true, via: 'ovh', bytes: body9.byteLength }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
      context.waitUntil(cache.put(cacheKey, res9.clone()));
      return res9;
    }
    if (dbg) var upDbg9 = { status: u9.status, ct: u9.headers.get('Content-Type') };
  } catch (e) { if (dbg) var upDbg9 = { err: String(e && e.message || e).slice(0, 80) }; }
  // 2) direct Edge socket — up to 3 tries (Microsoft refuses some Cloudflare egress now and then),
  //    the last one with the classic voice. Word timings come back too, so the app can light each
  //    phrase exactly when it is heard while the sentence is spoken in ONE fluid breath.
  const synth = async (vName) => {
    const gec = await secMsGec();
    const wsUrl = 'https://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1'
      + '?TrustedClientToken=' + TRUSTED + '&Sec-MS-GEC=' + gec + '&Sec-MS-GEC-Version=2-143.0.3650.96'
      + '&ConnectionId=' + reqId();
    const upgrade = await fetch(wsUrl, { headers: { Upgrade: 'websocket', Origin: 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold', 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 Edg/130.0.0.0' } });
    const ws = upgrade.webSocket;
    if (!ws) throw new Error('ws-refused ' + upgrade.status);
    ws.accept();
    const chunks = [], words = [];
    const done = new Promise((resolve, reject) => {
      const to = setTimeout(() => reject(new Error('timeout')), 20000);
      ws.addEventListener('message', ev => {
        if (typeof ev.data === 'string') {
          if (ev.data.includes('Path:turn.end')) { clearTimeout(to); try { ws.close(); } catch (e) {} resolve(); }
          else if (ev.data.includes('Path:audio.metadata')) {
            try { const j = JSON.parse(ev.data.slice(ev.data.indexOf('\r\n\r\n') + 4)); (j.Metadata || []).forEach(m => { if (m.Type === 'WordBoundary' && m.Data) words.push([Math.round(m.Data.Offset / 10000), (m.Data.text && m.Data.text.Text) || '']); }); } catch (e) {}
          }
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
    const multi = /Multilingual/.test(vName);
    ws.send('X-Timestamp:' + new Date().toString() + '\r\nContent-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n'
      + JSON.stringify({ context: { synthesis: { audio: { metadataoptions: { sentenceBoundaryEnabled: 'false', wordBoundaryEnabled: 'true' }, outputFormat: 'audio-24khz-48kbitrate-mono-mp3' } } } }));
    ws.send('X-RequestId:' + reqId() + '\r\nContent-Type:application/ssml+xml\r\nX-Timestamp:' + new Date().toString() + '\r\nPath:ssml\r\n\r\n'
      + "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='" + locale + "'>"
      + "<voice name='" + vName + "'>" + (multi ? "<lang xml:lang='" + locale + "'>" : '')
      + "<prosody pitch='+0Hz' rate='" + rate + "' volume='+0%'>" + esc(text) + '</prosody>' + (multi ? '</lang>' : '') + '</voice></speak>');
    await done;
    if (!chunks.length) throw new Error('no-audio');
    return { chunks, words };
  };
  let got = null, lastErr = null;
  const tries = [voice, voice, CLASSIC[lang] || voice];
  for (const vName of tries) { try { got = await synth(vName); voice = vName; break; } catch (e) { lastErr = e; } }
  if (!got) return new Response(JSON.stringify({ ok: false, reason: String(lastErr && lastErr.message || lastErr) }), { status: 502, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  const { chunks, words } = got;
  const total = chunks.reduce((a, c) => a + c.length, 0);
  const body = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) { body.set(c, off); off += c.length; }
  const res = new Response(body, {
    headers: {
      'Content-Type': 'audio/mpeg',
      'Cache-Control': 'public, max-age=86400, s-maxage=2592000, immutable',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Expose-Headers': 'X-Words, X-Voice',
      'X-Words': encodeURIComponent(JSON.stringify(words.slice(0, 160))),
      'X-Voice': voice
    }
  });
  if (dbg) return new Response(JSON.stringify({ dbg: true, ok: true, bytes: total, voice, words: words.length }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  context.waitUntil(cache.put(cacheKey, res.clone()));
  return res;
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, caught: String(e && e.message || e) }), { status: dbg ? 200 : 502, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  }
}
