// ops/ovh-school-game/tts/server.js — Natclass neural voice on the OVH VPS.
// Cloudflare's egress is 403-blocked by the Edge speech service, so synthesis happens
// here with the proven msedge-tts Node library; the Pages function proxies + edge-caches.
// GET /tts?t=<text>&l=fr|en[&v=voice][&r=-10%]  -> audio/mpeg
// GET /healthz                                  -> {ok:true}
const http = require('http');
const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
const PORT = process.env.PORT || 8093;
const VOICES = { fr: 'fr-FR-VivienneMultilingualNeural', en: 'en-US-AvaMultilingualNeural', es: 'es-ES-ElviraNeural', de: 'de-DE-KatjaNeural', zh: 'zh-CN-XiaoxiaoNeural' };
// accepts BOTH param dialects: t|q|text, l|lang (fr, en-US, es-ES, de-DE, zh-CN…), r (-10%) | rate (0.88 multiplier)
const pickLang = v => { const k = String(v || 'fr').slice(0, 2).toLowerCase(); return VOICES[k] ? k : 'fr'; };
const pickRate = (r, mult) => { if (r) return r; const m = parseFloat(mult); if (m > 0.3 && m < 2) { const p = Math.round((m - 1) * 100); return (p >= 0 ? '+' : '') + p + '%'; } return '-10%'; };

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (url.pathname === '/healthz') { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify({ ok: true, service: 'natclass-tts-ovh' })); return; }
  if (url.pathname !== '/tts') { res.statusCode = 404; res.end('{"ok":false}'); return; }
  const text = (url.searchParams.get('t') || url.searchParams.get('q') || url.searchParams.get('text') || '').slice(0, 600); // q = alias (some fetchers strip bare 't'); text = the app's own dialect
  const lang = pickLang(url.searchParams.get('l') || url.searchParams.get('lang'));
  const v0 = url.searchParams.get('v');
  const voice = v0 && /^[a-z]{2}-[A-Z]{2}-[A-Za-z]+Neural$/.test(v0) ? v0 : VOICES[lang];
  const rate = pickRate(url.searchParams.get('r'), url.searchParams.get('rate'));
  if (!text.trim()) { res.statusCode = 400; res.end('{"ok":false,"reason":"no-text"}'); return; }
  const CLASSIC = { fr: 'fr-FR-DeniseNeural', en: 'en-US-JennyNeural' };
  try {
    let audioStream = null, lastE = null;
    for (const vName of [voice, voice, CLASSIC[lang] || voice]) { // v1.82: retry, then the classic voice
      try { const tts = new MsEdgeTTS(); await tts.setMetadata(vName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3); ({ audioStream } = await tts.toStream(text, { rate })); break; } catch (e) { lastE = e; }
    }
    if (!audioStream) throw lastE || new Error('no-voice');
    const chunks = [];
    audioStream.on('data', c => chunks.push(c));
    audioStream.on('end', () => {
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=2592000, immutable');
      res.end(Buffer.concat(chunks));
    });
    audioStream.on('error', () => { res.statusCode = 502; res.setHeader('Cache-Control', 'no-store'); res.end('{"ok":false,"reason":"stream"}'); });
  } catch (e) {
    res.statusCode = 502; res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, reason: String(e && e.message || e).slice(0, 120) }));
  }
}).listen(PORT, '0.0.0.0', () => console.log('natclass-tts-ovh on :' + PORT));
