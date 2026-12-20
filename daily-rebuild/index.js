// A tiny Cloudflare Worker that rebuilds bitcoin21.io once a day, so the stock, gold and
// index prices on the home page stay fresh (scripts/fetch-markets.mjs runs before each build).
//
// It only calls the site's Workers Builds deploy hook. The hook URL is a secret
// (`wrangler secret put DEPLOY_HOOK_URL`), because anyone who has it can start a build.
// It answers no web requests: workers_dev is off and it has no routes.
export default {
  async scheduled(controller, env) {
    if (!env.DEPLOY_HOOK_URL) throw new Error('DEPLOY_HOOK_URL is not set');
    const res = await fetch(env.DEPLOY_HOOK_URL, { method: 'POST' });
    const body = await res.text();
    if (!res.ok) throw new Error(`Deploy hook answered ${res.status}: ${body.slice(0, 200)}`);
    console.log(`Daily rebuild started (${controller.cron}): ${body.slice(0, 200)}`);
  },
};
