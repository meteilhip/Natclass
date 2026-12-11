// functions/api/send-pin.js — Natclass parent PIN e-mail on CLOUDFLARE PAGES.
// Same contract as the old serverless function: POST {email, pin, family} -> sends the PIN
// from support@nateiva.com via Resend. Needs RESEND_API_KEY in the Pages project's
// environment variables; without it answers 501 and the app falls back to the offline reset.

const FROM = 'NATEIVA School Game <support@nateiva.com>';

export async function onRequestPost(context) {
  const key = context.env.RESEND_API_KEY;
  const json = (code, obj) => new Response(JSON.stringify(obj), { status: code, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  if (!key) return json(501, { ok: false, reason: 'not-configured' });
  let body;
  try { body = await context.request.json(); } catch (e) { return json(400, { ok: false, reason: 'bad-json' }); }
  const email = String((body && body.email) || '').trim().slice(0, 120);
  const pin = String((body && body.pin) || '').replace(/\D/g, '').slice(0, 8);
  const family = String((body && body.family) || '').trim().slice(0, 60) || 'votre famille';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || pin.length < 4) return json(400, { ok: false, reason: 'bad-input' });

  const subject = 'Votre code PIN Espace Parents — NATEIVA School Game';
  const text =
    'Bonjour,\n\nVoici le code PIN de l’Espace Parents pour la famille « ' + family + ' » :\n\n    ' + pin +
    '\n\nCe code ouvre l’Espace Parents dans NATEIVA School Game (suivi des enfants, choix des thèmes, temps d’écran).\n' +
    'Si vous n’avez pas demandé cet e-mail, vous pouvez l’ignorer.\n\n— L’équipe NATEIVA · support@nateiva.com';
  const html =
    '<div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;padding:18px;border:2px solid #FFD23F;border-radius:14px">' +
    '<h2 style="color:#5E60CE;margin-top:0">🔒 Espace Parents — NATEIVA School Game</h2>' +
    '<p>Voici le code PIN pour la famille <b>« ' + family.replace(/</g, '&lt;') + ' »</b> :</p>' +
    '<p style="font-size:34px;font-weight:800;letter-spacing:10px;text-align:center;color:#E5252A;margin:18px 0">' + pin + '</p>' +
    '<p style="color:#555;font-size:13px">Si vous n’avez pas demandé cet e-mail, ignorez-le.</p>' +
    '<p style="color:#888;font-size:12px">— L’équipe NATEIVA · support@nateiva.com</p></div>';

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: [email], subject, text, html })
    });
    if (!r.ok) return json(502, { ok: false, reason: 'provider', status: r.status });
    return json(200, { ok: true });
  } catch (e) { return json(502, { ok: false, reason: 'network' }); }
}

export async function onRequestGet() {
  return new Response(JSON.stringify({ ok: false, reason: 'method' }), { status: 405, headers: { 'Content-Type': 'application/json' } });
}
