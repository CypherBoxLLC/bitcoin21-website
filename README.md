# bitcoin21.io

The website of Bitcoin 21 (B21 Media): the academy, consulting, the sponsor kit and the team.

It is a static Astro site. Arabic is the main language. The sponsors page also exists in English.

## Working on it

```
npm ci
npm run dev      # local preview
npm run build    # builds dist/
npm run check    # checks the built pages and the house style
```

Page copy lives in `src/data/`. Styles live in `src/styles/global.css`.

## Market prices

The home page shows the Bitcoin price, Bitcoin against gold and US stock indexes, and ten Bitcoin
company stocks. `scripts/fetch-markets.mjs` runs before every build (`npm run markets` runs it on
its own) and saves the prices to `src/data/markets.json`. If the price source is down, the build
keeps the last saved file. In the browser, `public/js/markets.js` refreshes the Bitcoin price every
minute from mempool.space; everything else changes only when the site is rebuilt.

## Hosting and the daily rebuild

The site runs on Cloudflare Workers as static files. Cloudflare's Workers Builds watches this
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
