# bitcoin21.io

The website of Bitcoin 21 (B21 Media): the academy, consulting, the sponsor kit and the team.

It is a static Astro site, with one small piece of server code for the consulting order form.
Arabic is the main language. The sponsors page also exists in English.

## Working on it

```
npm ci
npm run dev      # local preview
npm run build    # builds dist/
npm run check    # checks the built pages and the house style
npm test         # checks the order form's rules
```

Page copy lives in `src/data/`. Styles live in `src/styles/global.css`.

## Market prices

The home page shows the Bitcoin price, Bitcoin against gold and US stock indexes, and ten Bitcoin
company stocks. `scripts/fetch-markets.mjs` runs before every build (`npm run markets` runs it on
its own) and saves the prices to `src/data/markets.json`. If the price source is down, the build
keeps the last saved file. In the browser, `public/js/markets.js` refreshes the Bitcoin price every
minute from mempool.space; everything else changes only when the site is rebuilt.

## The consulting order form

`/consulting/order/` is a plain HTML form that posts to `/api/order`. That address is answered by
`worker/index.js`, the only code that runs per request: every other address is a static file. For
each order it:

1. checks the form (`worker/order.js`), and allows about 5 orders a minute from one network address;
2. for a Lightning payment, asks our Lightning address for an invoice worth the order's price in
   dollars, with the order number in the invoice's comment (`worker/lightning.js`); for an on-chain
   payment, asks CoinOS for a new bitcoin address for the same account and amount; for a USDT
   payment, gives our Tron address (`USDT_TRON_ADDRESS` in `wrangler.jsonc`) and takes 1 to 99 cents
   off the price, picked by the order number, so the amount tells us which order a payment is for;
3. emails the order to the team, with the client's address as the reply address;
4. emails the client a copy;
5. answers with `/consulting/order/result/`, filled in with the order number and how to pay.

It holds no key, token or password, and keeps no data. A Lightning address gives invoices to anyone
and pays only its owner, so this code can ask for invoices but can never spend or see the balance.
If the team's email cannot be sent, the order is refused and the client is sent to
`/consulting/order/problem/`, so no one pays for an order we did not receive.

Email goes through Cloudflare Email Sending. Set it up once in the Cloudflare dashboard, under
Compute, Email Service, Email Sending: onboard `bitcoin21.io`, and add `info@bitcoin21.io` as a
verified destination address. The client's copy (step 4) needs the Workers Paid plan. Without it
the order still works, the result page shows everything, and only that copy is skipped.

To try it on your machine, run `npm run build` and then `npx wrangler dev`. Emails are not sent
there: Wrangler writes them to `.wrangler/tmp/email/`. A Lightning order does ask CoinOS for a
real invoice, which simply expires if no one pays it.

## Hosting and the daily rebuild

The site runs on Cloudflare Workers, as static files plus the order form's code. Cloudflare's Workers Builds watches this
repository, runs `npm run build` and then `npx wrangler deploy` (settings in `wrangler.jsonc`).

So that the prices stay fresh, a second, tiny Worker in `daily-rebuild/` starts a new build every
day at 22:30 UTC by calling a Workers Builds deploy hook. Setting it up once:

1. In the Cloudflare dashboard, open the `bitcoin21-website` Worker, then Settings, Builds,
   Deploy Hooks, and create a hook for the `main` branch. Copy its URL. Treat it like a password:
   anyone who has it can start builds.
2. From the repository root, deploy the timer and give it the hook URL:

```
npx wrangler deploy --config daily-rebuild/wrangler.jsonc
npx wrangler secret put DEPLOY_HOOK_URL --config daily-rebuild/wrangler.jsonc
```

Each run shows up in the site's build history with the trigger "deploy hook". To stop the daily
rebuilds, delete the hook in the dashboard or the `bitcoin21-daily-rebuild` Worker.
