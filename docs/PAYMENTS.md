# Payments — owner setup (v1.76)

Payments are **off by default**. Until the Super Admin turns them on, everyone plays free.

## How it works
- **Free trial first.** A new child plays free for the number of days the Super Admin sets (default 7).
- **After the trial**, the child sees a friendly card with **no prices** ("ask a grown-up").
- **Grown-up check.** The family PIN, or a multiplication question if no PIN is set, opens the parents' page with the plans and payment methods.
- **Payment methods.**
  - **Mobile Money** through **CinetPay** (Orange Money, MTN MoMo, Wave, Moov and others, depending on the country).
  - **Cards** through **Stripe** Checkout.
- **Confirmation happens on the server**, never in the browser:
  - Stripe sends a **signed webhook**, checked with HMAC (Hash-based Message Authentication Code).
  - For CinetPay, the server **asks CinetPay again** whether the payment went through before unlocking anything.
- **What can be paid for** (the Super Admin chooses):

  | Model | Who pays | What it unlocks |
  |---|---|---|
  | `child` | A parent | Play for one child |
  | `creator` | Whoever creates groups | Their groups become free to join |
  | `race` | The creator of one race | That race is free to join |
  | `school` | A school | A school code (S + 7 characters) for a number of pupils (school seats) |

## What the owner must do (once)
1. **Redeploy the OVH sync service.** It answers 502 today. Online races, cloud saves and payments all go through it.
2. **Create provider accounts.**
   - **CinetPay** merchant account: gives an API key and a site ID.
   - **Stripe** account: gives a secret key; then create a webhook, which gives a webhook signing secret.
3. **Put the keys on the server only.** They go in `/opt/nateiva-school-game/ops/ovh-school-game/.env.production` (permissions 600). Never commit them to the repo.

   ```
   ADMIN_KEY=<a long random string you choose; it opens the Super Admin console>
   STRIPE_SECRET_KEY=<from Stripe>
   STRIPE_WEBHOOK_SECRET=<from the Stripe webhook>
   CINETPAY_APIKEY=<from CinetPay>
   CINETPAY_SITE_ID=<from CinetPay>
   PAY_PUBLIC_BASE=https://natclass.pages.dev/api/pay
   ```

   Then restart the stack:

   ```
   docker compose --project-name nateiva-school-game --env-file .env.production -f compose.yaml up -d --build
   ```
4. **Webhook addresses to give the providers.**
   - **Stripe** (event `checkout.session.completed`): `https://natclass.pages.dev/api/pay/webhook/stripe`
   - **CinetPay** notify URL: sent automatically with each payment, as `https://natclass.pages.dev/api/pay/notify/cinetpay`.
5. **Open the Super Admin console** at `https://natclass.pages.dev/play.html?admin=1` and enter the `ADMIN_KEY`.
   - Turn on test mode and try a payment.
   - Set the trial days, the models and the payment methods.
   - Set a price per country, in its own currency.
   - Turn payments **on**.

## Default prices (editable in the console)

| Country / currency | Default price | Basis |
|---|---|---|
| Cameroon and other CFA (Communauté Financière Africaine) franc countries — XAF / XOF | 1 000 per month | A placeholder for a low monthly fee; adjust to the market |
| Euro countries (France, Belgium, Italy, Spain) — EUR | 2.99 per month | A typical price for a children's learning app |
| Switzerland — CHF | 2.99 per month | Same as the euro price |
| Canada — CAD | 3.99 per month | The euro price, converted and rounded to a .99 price |
| United States — USD | 2.99 per month | Same as the euro price |

These are starting values only. The Super Admin sets the real prices.

## Test mode
- With **test mode** on (or `PAY_TEST=1` on the server), checkout opens a test page instead of a real provider.
- Test payments are confirmed the same way as real ones. The PAY gate (`node scripts/pay-test.mjs`) runs the whole flow in CI.
