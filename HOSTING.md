# Orbit family server

GitHub Pages serves the free edition. A separate HTTPS origin runs family accounts and Stripe Checkout. The free edition never posts credentials. The family site uses an adult-managed username and password, plus a one-time recovery key. Replacing a password rotates the recovery key and revokes prior sessions. A local profile and a family account are independent. They do not migrate or synchronize.

## Run locally

Use Node 24. Run `npm ci --ignore-scripts`, `npm test`, `npm run build` and `npm start`. Open http://127.0.0.1:8080 using this exact origin. For local development the SQLite files live in the ignored `.orbit-data/` directory. The server works without Stripe. To run the free build alone, use `npm run start:static` on the same port after stopping the family server. Use separate browser profiles to simulate separate origins.

## Connect GitHub and Railway

1. In [Railway](https://railway.com/new), create a new project for Orbit. Allow the Railway GitHub integration to read `toM0dots/orbit-study-lab`. Review projected hosting and storage costs before provisioning.
2. Choose **Deploy from GitHub repo**, select the repository and branch `main`, and use the root Dockerfile. Attach one persistent volume at `/data` and use a single replica. Set the health check to `/healthz`. For a command-line setup instead, use a current [Railway CLI](https://docs.railway.com/infrastructure-as-code) with the repository dependencies installed. In an empty linked environment run `railway config plan`, review the service and volume in [the definition](.railway/railway.ts), then `railway config apply`. Use only one setup method.
3. In the service’s public networking settings, generate an HTTPS domain. The container needs both the volume and domain. Redeploy after adding them. Railway supplies `RAILWAY_PUBLIC_DOMAIN`, `RAILWAY_VOLUME_MOUNT_PATH` and `PORT`. For a custom domain, set `ORBIT_ORIGIN` to the canonical HTTPS origin without a trailing slash. Outside Railway mount the volume at `/data`, set `ORBIT_DATA_DIR=/data` and provide `ORBIT_ORIGIN`. The process drops root privileges to UID 1000. For authentication limits, use `ORBIT_TRUST_PROXY=1` only behind a proxy that guarantees the final forwarded IP is accurate and blocks direct access.
4. Verify `/healthz`, register a test account, save its recovery key, sign out, restart the service and verify sign-in again. Test recovery, the old session and account isolation in separate browsers. Set up encrypted volume backups and test restoration. Protect the SQLite database, its journal files and backups as secrets.
5. Optionally set the **public** GitHub Actions repository variable `ORBIT_FAMILY_URL` to the verified HTTPS origin and run the Pages workflow. Only this link is used in the static build. Keep all Stripe settings on the commercial host.

## Test checkout

1. In a [Stripe sandbox](https://dashboard.stripe.com/test/products), create a one-time CNY price of ¥19.90 for **Orbit Plus · 30 days**. The offer covers five daily challenges per course, with bilingual hints and worked solutions. The daily sets rotate at midnight UTC. Variations can recur. The pass expires 30 days after the successful charge. No auto-renewal.
2. Add a Stripe webhook destination on the commercial origin at `/api/stripe/webhook`. Select these events.

   - `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `checkout.session.expired`
   - `payment_intent.succeeded`, `payment_intent.payment_failed`, `payment_intent.canceled`
   - `charge.refunded`, `charge.dispute.created`, `charge.dispute.updated`, `charge.dispute.closed`

3. In the hosting service’s private variables set `STRIPE_SECRET_KEY` to a test key, `STRIPE_WEBHOOK_SECRET` to that destination’s signing secret, `STRIPE_PRICE_ID` to the one-time price ID and `ORBIT_PRICE_FEN=1990`. Keep `STRIPE_ALLOW_LIVE` unset. Redeploy. Avoid putting secrets into chat, Git, build arguments or public variables.
4. Select **Sign in → Create account**, save the recovery key, and confirm **Test mode**. Check the price, currency, adult confirmation and **Open test checkout**. Test an abandoned checkout and a successful [Stripe test payment](https://docs.stripe.com/testing). Verify the returning account can choose a course. Verify another account cannot. Check signed webhook deliveries, duplicate delivery, a refund, a dispute and expiry. A redirect alone cannot activate a pass. A refund of any amount or an unresolved dispute suspends access. Available wallets vary by Stripe account, market and device.
5. Before opening sales, confirm the merchant, price, applicable permissions for course materials, privacy and family consent process, support contact, terms, taxes, refund handling and data deletion process. A separately approved launch requires the matching live price, key, webhook secret and `STRIPE_ALLOW_LIVE=true` on the HTTPS host. Keep the sandbox and live environments separate. Live mode stays off by default.

## Data boundaries

Progress, imported documents, practice answers, recordings and tutor history stay in the browser. Clearing storage loses the local workspace. Downloading optional model files contacts the model host. Local profiles use a browser-derived key. Family account workspaces use a key provided by the authenticated server. They are encrypted locally, with no cloud backup of study material.

The family server stores usernames, password and recovery verifiers, session-token hashes, temporary rate-limit records, workspace keys and billing references. Stripe manages checkout and payment details. The server rechecks the current payment state when a user requests Plus access. If Stripe cannot be reached, the paid set can be temporarily unavailable. Core lessons remain accessible. The open repository contains the generator, so the paid benefit is the hosted practice service. Source code and downloadable course materials have no copy protection.
