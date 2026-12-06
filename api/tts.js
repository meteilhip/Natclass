// Nateiva School Game — neural TTS endpoint (Vercel serverless)
// Serves studio-quality native voices with NO API key, via Microsoft Edge's free
// read-aloud service: fr-FR-DeniseNeural (French) / en-US-JennyNeural (English).
// GET /api/tts?text=bonjour&lang=fr-FR&rate=0.86  ->  audio/mpeg
const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  try {
    const q = req.query || {};
    const text = String(q.text || 'ok').slice(0, 600);
    const lang = String(q.lang || 'fr-FR').toLowerCase();
    const voice = lang.startsWith('en') ? 'en-US-JennyNeural' : 'fr-FR-DeniseNeural';
    // game sends rate 0.5..1.2 (1 = normal); clamp to -18%..+10% (V1.82: widened from -16% for the slower, warmer demo narration) so Edge Neural voices stay crystal-clear with zero vocoder slurring
    const r = parseFloat(q.rate);
    const pct = Math.max(-18, Math.min(10, Math.round(((isNaN(r) ? 0.9 : r) - 1) * 100)));
    const rateStr = (pct >= 0 ? '+' : '') + pct + '%';

    const tts = new MsEdgeTTS();
    await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(text, { rate: rateStr });

    res.statusCode = 200;
    res.setHeader('Content-Type', 'audio/mpeg');
    // same word+voice+rate is replayed constantly by kids: cache hard at the CDN
    res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=2592000, immutable');

    let sent = false;
    audioStream.on('data', (chunk) => { sent = true; res.write(chunk); });
    audioStream.on('end', () => { try { tts.close(); } catch (e) {} res.end(); });
    audioStream.on('error', () => {
      try { tts.close(); } catch (e) {}
      if (!sent) { res.statusCode = 502; res.setHeader('Content-Type', 'text/plain'); res.setHeader('Cache-Control', 'no-store'); }
      res.end(sent ? undefined : 'tts stream error');
    });
  } catch (e) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain');
    res.setHeader('Cache-Control', 'no-store');
    res.end('tts error: ' + (e && e.message));
  }
};
