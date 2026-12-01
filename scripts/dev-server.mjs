// scripts/dev-server.mjs — SchoolGameSoul §5: ONE localhost port (8081) serving the web app
// AND the neural-voice endpoint (/api/tts and /tts), exactly like production.
// Run: node scripts/dev-server.mjs
import http from 'http';
import { readFile } from 'fs/promises';
import { extname, join, normalize } from 'path';
import { fileURLToPath } from 'url';

const ROOT = normalize(join(fileURLToPath(import.meta.url), '..', '..'));
const PORT = 8081;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };

// shim the Vercel (req,res) handler API onto plain node
function vercelify(res) {
  res.status = c => { res.statusCode = c; return res; };
  res.json = o => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)); };
  res.send = b => res.end(b);
  return res;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost:' + PORT);
  const p = url.pathname;
  try {
    if (p === '/api/tts' || p === '/tts') {
      req.query = Object.fromEntries(url.searchParams);
      const mod = await import('../api/tts.js');
      await (mod.default || mod)(req, vercelify(res));
      return;
    }
    if (p === '/api/send-pin') {
      let raw = ''; for await (const ch of req) raw += ch;
      req.body = raw;
      const mod = await import('../api/send-pin.js');
      await (mod.default || mod)(req, vercelify(res));
      return;
    }
    let fp = p === '/' ? '/play.html' : p;
    fp = normalize(join(ROOT, fp));
    if (!fp.startsWith(ROOT)) { res.statusCode = 403; res.end(); return; }
    const data = await readFile(fp);
    res.setHeader('Content-Type', MIME[extname(fp)] || 'application/octet-stream');
    res.setHeader('Cache-Control', 'no-store');
    res.end(data);
  } catch (e) {
    res.statusCode = e.code === 'ENOENT' ? 404 : 500;
    res.end(e.code === 'ENOENT' ? 'Not found: ' + p : 'Server error');
  }
});
server.listen(PORT, () => console.log('Nateiva School Game dev server — http://localhost:' + PORT + '  (app + /api/tts + /api/send-pin, one port, per SchoolGameSoul §5)'));
