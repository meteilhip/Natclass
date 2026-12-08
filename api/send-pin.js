// api/send-pin.js — e-mails a family's Parent-Space PIN from support@nateiva.com.
// Provider: Resend (https://resend.com) — single HTTP call, no SDK needed.
// Requires the Vercel env var RESEND_API_KEY and the nateiva.com domain verified in Resend.
// Without the key the endpoint answers 501 and the app falls back to the family-name reset.

const FROM = 'Natclass <support@nateiva.com>';
const MAX_PER_INSTANCE = 40; // soft brake per warm serverless instance
let sent = 0;

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ ok: false, reason: 'method' }); return; }

  const key = process.env.RESEND_API_KEY;
  if (!key) { res.status(501).json({ ok: false, reason: 'not-configured' }); return; }
  if (sent >= MAX_PER_INSTANCE) { res.status(429).json({ ok: false, reason: 'rate' }); return; }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = null; } }
  const email = String((body && body.email) || '').trim().slice(0, 120);
  const pin = String((body && body.pin) || '').replace(/\D/g, '').slice(0, 8);
  const lang = String((body && body.lang) || 'fr').toLowerCase() === 'en' ? 'en' : 'fr';
  const family = String((body && body.family) || '').trim().slice(0, 60) || (lang === 'en' ? 'your family' : 'votre famille');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || pin.length < 4) {
    res.status(400).json({ ok: false, reason: 'bad-input' });
    return;
  }

  const subject = lang === 'en' ? 'Your Natclass Parent Space PIN code' : 'Votre code PIN Espace Parents — Natclass';
  const text = lang === 'en' ?
    'Hello,\n\n' +
    'Here is the Parent Space PIN code for the family "' + family + '":\n\n' +
    '    ' + pin + '\n\n' +
    'This code opens the Parent Space in Natclass (child progress, theme choices, screen time).\n' +
    'If you did not request this e-mail, you can ignore it: the code never leaves your device otherwise.\n\n' +
    '— The Natclass team · support@nateiva.com' :
    'Bonjour,\n\n' +
    'Voici le code PIN de l’Espace Parents pour la famille « ' + family + ' » :\n\n' +
    '    ' + pin + '\n\n' +
    'Ce code ouvre l’Espace Parents dans Natclass (suivi des enfants, choix des thèmes, temps d’écran).\n' +
    'Si vous n’avez pas demandé cet e-mail, vous pouvez l’ignorer : le code ne quitte jamais votre appareil autrement.\n\n' +
    '— L’équipe Natclass · support@nateiva.com';
  const html = lang === 'en' ?
    '<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;padding:18px;border:2px solid #FFD23F;border-radius:14px">' +
    '<h2 style="color:#5E60CE;margin-top:0">🔒 Parent Space — Natclass</h2>' +
    '<p>Here is the PIN code for the family <b>"' + family.replace(/</g, '&lt;') + '"</b>:</p>' +
    '<p style="font-size:34px;font-weight:800;letter-spacing:10px;text-align:center;color:#E5252A;margin:18px 0">' + pin + '</p>' +
    '<p style="color:#555;font-size:13px">This code opens the Parent Space (child progress, themes, screen time). ' +
    'If you did not request this e-mail, ignore it.</p>' +
    '<p style="color:#888;font-size:12px">— The Natclass team · support@nateiva.com</p></div>' :
    '<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;padding:18px;border:2px solid #FFD23F;border-radius:14px">' +
    '<h2 style="color:#5E60CE;margin-top:0">🔒 Espace Parents — Natclass</h2>' +
    '<p>Voici le code PIN pour la famille <b>« ' + family.replace(/</g, '&lt;') + ' »</b> :</p>' +
    '<p style="font-size:34px;font-weight:800;letter-spacing:10px;text-align:center;color:#E5252A;margin:18px 0">' + pin + '</p>' +
    '<p style="color:#555;font-size:13px">Ce code ouvre l’Espace Parents (suivi des enfants, thèmes, temps d’écran). ' +
    'Si vous n’avez pas demandé cet e-mail, ignorez-le.</p>' +
    '<p style="color:#888;font-size:12px">— L’équipe Natclass · support@nateiva.com</p></div>';

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: [email], subject, text, html })
    });
    if (!r.ok) {
      const detail = await r.text().catch(() => '');
      res.status(502).json({ ok: false, reason: 'provider', status: r.status, detail: detail.slice(0, 200) });
      return;
    }
    sent++;
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(502).json({ ok: false, reason: 'network' });
  }
};
