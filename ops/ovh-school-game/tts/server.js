// ops/ovh-school-game/tts/server.js — Natclass neural voice on the OVH VPS.
// Cloudflare's egress is 403-blocked by the Edge speech service, so synthesis happens
// here with the proven msedge-tts Node library; the Pages function proxies + edge-caches.
// GET /tts?t=<text>&l=fr|en[&v=voice][&r=-10%]  -> audio/mpeg
// GET /healthz                                  -> {ok:true}
const http = require('http');
const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
const PORT = process.env.PORT || 8093;
const VOICES = { fr: 'fr-FR-DeniseNeural', en: 'en-US-JennyNeural' };

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (url.pathname === '/healthz') { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify({ ok: true, service: 'natclass-tts-ovh' })); return; }
  if (url.pathname !== '/tts') { res.statusCode = 404; res.end('{"ok":false}'); return; }
  const text = (url.searchParams.get('t') || url.searchParams.get('q') || '').slice(0, 600);
  const lang = url.searchParams.get('l') === 'en' ? 'en' : 'fr';
  const voice = url.searchParams.get('v') || VOICES[lang];
  const rate = url.searchParams.get('r') || '-10%';
  if (!text.trim()) { res.statusCode = 400; res.end('{"ok":false,"reason":"no-text"}'); return; }
  try {
    const tts = new MsEdgeTTS();
    await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = await tts.toStream(text, { rate });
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
