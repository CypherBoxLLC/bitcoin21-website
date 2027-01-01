// The one thing on bitcoin21.io that runs per request: the consulting order form.
//
// Every page is still a static file. Cloudflare only starts this code for /api/* (see wrangler.jsonc).
// It takes the form from /consulting/order/ and works out how this one order is paid: a Lightning
// invoice, a new bitcoin address, or our Tron address with an amount of the order's own. Then it
// emails the order to the team, emails the client a copy, and answers with
// the page /consulting/order/result/ filled in. It keeps nothing: no database, no log of the request.
//
// If the team's email cannot be sent, the order is refused and the client is told to write to us,
// so that no one pays for an order we never received.
//
// The English form posts to /api/order?lang=en. Its client then sees the English pages under /en/
// and gets the English email; anything else is treated as the Arabic form.

import { makeInvoice, makeOnchain } from './lightning.js';
import { cardLinkFor, clientEmail, formatSats, newRef, parseOrder, payState, serviceLine, teamEmail, usdtFor } from './order.js';

const PAGES = {
  ar: { form: '/consulting/order/', result: '/consulting/order/result/', problem: '/consulting/order/problem/' },
  en: { form: '/en/consulting/order/', result: '/en/consulting/order/result/', problem: '/en/consulting/order/problem/' },
};
/** The language of the form that posted, from the address it posted to. */
export const langOf = (url) => (url.searchParams.get('lang') === 'en' ? 'en' : 'ar');
const MAX_BODY = 20_000;

const seeOther = (url, path) =>
  new Response(null, { status: 303, headers: { location: new URL(path, url).href, 'cache-control': 'no-store' } });

async function handleOrder(request, env, fetcher) {
  const url = new URL(request.url);
  const lang = langOf(url);
  const pages = PAGES[lang];
  if (request.method !== 'POST') return seeOther(url, pages.form);
  const problem = (why) => {
    console.log(`order refused: ${why}`);
    return seeOther(url, pages.problem);
  };

  // Only our own form may post here, and only a small form.
  if (request.headers.get('origin') !== url.origin) return problem('origin');
  if (!(request.headers.get('content-type') || '').startsWith('application/x-www-form-urlencoded')) return problem('type');
  if (Number(request.headers.get('content-length') || '0') > MAX_BODY) return problem('size');

  // A few orders a minute from one network address are plenty for a person. The address is not kept.
  if (env.ORDER_LIMIT) {
    const { success } = await env.ORDER_LIMIT.limit({ key: request.headers.get('cf-connecting-ip') || 'unknown' });
    if (!success) return problem('rate');
  }

  const body = await request.text();
  if (body.length > MAX_BODY) return problem('size');
  const { order, error } = parseOrder(Object.fromEntries(new URLSearchParams(body)), lang);
  if (error) return problem(error);

  const ref = newRef();
  let invoice = null;
  if (order.pay === 'lightning') {
    try {
      invoice = await makeInvoice(fetcher, env.LIGHTNING_ADDRESS, order.usd, ref);
    } catch (e) {
      // The order still goes through: the team sends the invoice by hand.
      console.log(`invoice not made: ${e.message}`);
    }
  }

  // On-chain bitcoin: a new address for this one order, from the same CoinOS account.
  let onchain = null;
  if (order.pay === 'onchain') {
    try {
      onchain = await makeOnchain(fetcher, env.LIGHTNING_ADDRESS, order.usd, ref);
    } catch (e) {
      // The order still goes through: the team sends an address by hand.
      console.log(`bitcoin address not made: ${e.message}`);
    }
  }

  // A USDT order gets our Tron address and an amount of its own. Nothing to fetch, so it cannot fail.
  const usdt = usdtFor(order, ref, env.USDT_TRON_ADDRESS);

  const from = { email: env.ORDER_FROM, name: 'بيتكوين 21' };
  try {
    await env.TEAM_MAIL.send({ from, to: env.TEAM_EMAIL, replyTo: order.email, ...teamEmail(order, ref, invoice, usdt, onchain) });
  } catch (e) {
    return problem(`team email: ${e.code || ''} ${e.message}`);
  }

  // The client's copy is a convenience: the result page already shows everything.
  let mailed = false;
  try {
    const clientFrom = { ...from, name: order.lang === 'en' ? 'Bitcoin 21' : from.name };
    await env.CLIENT_MAIL.send({ from: clientFrom, to: order.email, replyTo: env.TEAM_EMAIL, ...clientEmail(order, ref, invoice, env.TEAM_EMAIL, usdt, onchain) });
    mailed = true;
  } catch (e) {
    // Only the error code: the message could carry the client's address.
    console.log(`client email not sent: ${e.code || 'error'}`);
  }

  return resultPage(url, env, order, ref, { invoice, usdt, onchain }, mailed);
}

/**
 * Fills the static result page. The page holds every possible message, each marked with the states
 * it belongs to (data-show). We keep the ones for this order and remove the rest, then put the
 * order's values into the marked places as plain text, never as HTML.
 */
async function resultPage(url, env, order, ref, { invoice, usdt, onchain }, mailed) {
  const pages = PAGES[order.lang];
  const template = await env.ASSETS.fetch(new Request(new URL(pages.result, url)));
  if (!template.ok) return seeOther(url, pages.problem);

  const states = new Set(['order', payState(order, invoice, usdt, onchain), mailed ? 'mailed' : 'not-mailed']);
  if (invoice?.page || onchain?.page) states.add('qr');
  const text = {
    ref,
    service: serviceLine(order),
    amount: `$${order.usd}`,
    email: order.email,
    sats: invoice ? formatSats(invoice.sats) : '',
    invoice: invoice ? invoice.pr : '',
    'usdt-amount': usdt ? usdt.amount : '',
    'usdt-address': usdt ? usdt.address : '',
    'onchain-sats': onchain ? formatSats(onchain.sats) : '',
    'onchain-btc': onchain ? onchain.btc : '',
    'onchain-address': onchain ? onchain.address : '',
  };
  const links = {
    lightning: invoice ? `lightning:${invoice.pr}` : '',
    bitcoin: onchain ? onchain.uri : '',
    qr: invoice?.page || onchain?.page || '',
    card: cardLinkFor(order),
  };

  const page = new HTMLRewriter()
    // The language switch in the header leads to the other language's empty result page, which
    // would hide this order's payment details. The order was made in one language: drop the switch.
    .on('header a.pill-ghost[lang]', {
      element(el) {
        el.remove();
      },
    })
    .on('[data-show]', {
      element(el) {
        if (el.getAttribute('data-show').split(' ').some((s) => states.has(s))) el.removeAttribute('hidden');
        else el.remove();
      },
    })
    .on('[data-fill]', {
      element(el) {
        el.setInnerContent(text[el.getAttribute('data-fill')] ?? '');
      },
    })
    .on('[data-href]', {
      element(el) {
        el.setAttribute('href', links[el.getAttribute('data-href')] ?? '#');
      },
    })
    .on('[data-copy-fill]', {
      element(el) {
        el.setAttribute('data-copy', text[el.getAttribute('data-copy-fill')] ?? '');
      },
    })
    .transform(template);

  // The static page arrives with the site's security headers (public/_headers). Keep them,
  // and make sure no one's order is ever stored by a browser or a cache.
  const headers = new Headers(page.headers);
  headers.set('cache-control', 'no-store');
  headers.delete('etag');
  headers.delete('content-length');
  return new Response(page.body, { status: 200, headers });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/order') {
      try {
        return await handleOrder(request, env, fetch);
      } catch (e) {
        console.log(`order failed: ${e.message}`);
        const url = new URL(request.url);
        return seeOther(url, PAGES[langOf(url)].problem);
      }
    }
    // Anything else under /api/ does not exist: let the static site answer with its 404 page.
    return env.ASSETS.fetch(request);
  },
};
