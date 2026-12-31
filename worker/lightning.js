// One Lightning invoice per order, from our CoinOS account, without holding any key or token.
//
// A Lightning address (name@host) is a public web address that hands out invoices: anyone may ask it
// for an invoice of a given amount, and only the account's owner receives the money. So this code can
// make invoices but can never spend, read the balance or touch the account. The order number travels
// in the invoice's comment, so each payment shows in CoinOS with the order it belongs to.

import { invoiceSats, satsFor } from './order.js';

const TIMEOUT_MS = 8000;

async function getJson(fetcher, url) {
  const res = await fetcher(url, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`${new URL(url).host} answered ${res.status}`);
  return res.json();
}

/** The price of one bitcoin in dollars: CoinOS first (what the wallet itself shows), then mempool.space. */
export async function usdPerBtc(fetcher) {
  try {
    const rates = await getJson(fetcher, 'https://coinos.io/api/rates');
    if (typeof rates.USD === 'number') return rates.USD;
    throw new Error('no USD rate');
  } catch {
    const prices = await getJson(fetcher, 'https://mempool.space/api/v1/prices');
    if (typeof prices.USD !== 'number') throw new Error('no USD price');
    return prices.USD;
  }
}

/**
 * Asks the Lightning address for an invoice worth `usd` dollars, marked with the order number.
 * Returns { pr, sats, page } or throws. The caller treats a failure as "send the invoice by hand".
 */
export async function makeInvoice(fetcher, address, usd, ref) {
  const [name, host] = address.split('@');
  const sats = satsFor(usd, await usdPerBtc(fetcher));
  const msats = sats * 1000;

  const info = await getJson(fetcher, `https://${host}/.well-known/lnurlp/${encodeURIComponent(name)}`);
  if (info.tag !== 'payRequest' || typeof info.callback !== 'string') throw new Error('not a Lightning address');
  const callback = new URL(info.callback);
  if (callback.protocol !== 'https:' || callback.host !== host) throw new Error('unexpected invoice address');
  if (msats < info.minSendable || msats > info.maxSendable) throw new Error('amount outside the allowed range');

  callback.searchParams.set('amount', String(msats));
  if (info.commentAllowed >= ref.length) callback.searchParams.set('comment', ref);
  const made = await getJson(fetcher, callback.href);
  if (typeof made.pr !== 'string' || !/^lnbc[0-9a-z]+$/i.test(made.pr)) throw new Error('no invoice in the answer');

  // Never show an invoice whose amount is not the one we asked for.
  if (invoiceSats(made.pr) !== sats) throw new Error('invoice amount does not match the order');

  // CoinOS shows any invoice, with its QR code and whether it was paid, on a public page.
  const id = typeof made.verify === 'string' ? made.verify.split('/').pop() : '';
  const page = /^[0-9a-f-]{36}$/.test(id) ? `https://${host}/invoice/${id}` : '';
  return { pr: made.pr, sats, page };
}
