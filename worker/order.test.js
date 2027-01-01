// Run with `npm test`. These check the order rules and the invoice maker without any network:
// the "internet" here is a small table of canned answers.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { makeInvoice, makeOnchain, usdPerBtc } from './lightning.js';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { CARD_LINKS, cardLinkFor, clientEmail, invoiceSats, isBitcoinAddress, isTronAddress, newRef, parseOrder, payState, satsFor, satsToBtc, serviceLine, teamEmail, usdtFor } from './order.js';

const good = { service: 'written', pay: 'lightning', email: 'someone@example.com', details: 'سؤالي عن المحافظ الباردة', hours: '3', website: '' };

test('a valid written question costs 50 dollars and ignores hours', () => {
  const { order } = parseOrder(good);
  assert.equal(order.usd, 50);
  assert.equal(order.hours, 1);
  assert.equal(serviceLine(order), 'سؤال مكتوب');
});

test('sessions are charged by the hour, 1 to 5', () => {
  assert.equal(parseOrder({ ...good, service: 'session', hours: '3' }).order.usd, 300);
  // A wallet setup session has its own hours field and is never shorter than 2 hours.
  assert.equal(parseOrder({ ...good, service: 'setup', setup_hours: '5' }).order.usd, 500);
  assert.equal(parseOrder({ ...good, service: 'setup', setup_hours: '2' }).order.usd, 200);
  assert.equal(parseOrder({ ...good, service: 'setup', setup_hours: '' }).order.usd, 200);
  assert.equal(parseOrder({ ...good, service: 'setup', hours: '1' }).order.usd, 200);
  for (const setup_hours of ['1', '0', '6', '2.5', 'x']) assert.equal(parseOrder({ ...good, service: 'setup', setup_hours }).error, 'hours');
  assert.equal(parseOrder({ ...good, service: 'session', hours: '1', setup_hours: '4' }).order.usd, 100);
  assert.equal(parseOrder({ ...good, service: 'session', hours: '' }).order.usd, 100);
  for (const hours of ['0', '6', '2.5', 'x', '-1']) assert.equal(parseOrder({ ...good, service: 'session', hours }).error, 'hours');
});

test('bad requests are refused', () => {
  assert.equal(parseOrder({ ...good, website: 'http://spam' }).error, 'honeypot');
  assert.equal(parseOrder({ ...good, service: 'free' }).error, 'service');
  assert.equal(parseOrder({ ...good, service: 'constructor' }).error, 'service');
  assert.equal(parseOrder({ ...good, pay: 'cash' }).error, 'pay');
  assert.equal(parseOrder({ ...good, details: '   ' }).error, 'details');
  assert.equal(parseOrder({ ...good, details: 'x'.repeat(4001) }).error, 'details');
  for (const email of ['', 'nobody', 'a@b', 'a b@c.com', 'a@b.com\nbcc: x@y.com', 'a@b.com, c@d.com', '<a@b.com>'])
    assert.equal(parseOrder({ ...good, email }).error, 'email', email);
});

test('order numbers are short and unambiguous', () => {
  for (let i = 0; i < 200; i++) assert.match(newRef(), /^B21-[2-9A-HJKMNP-Z]{6}$/);
  assert.equal(newRef(new Uint8Array([255, 255, 255])), 'B21-222222');
});

test('dollars become satoshis', () => {
  assert.equal(satsFor(50, 100_000), 50_000);
  assert.equal(satsFor(100, 48_031), 208_199);
  assert.throws(() => satsFor(50, 0));
  assert.throws(() => satsFor(50, NaN));
});

test('the amount is read from the invoice itself', () => {
  assert.equal(invoiceSats('lnbc20820n1p4nvjjhsp5j98e09n6wylayfusk4pg84x95275dvfcxrr889zglwrxuvhx5t3q'), 2082);
  assert.equal(invoiceSats('lnbc10n1p4nvnwusp5x5g8t0j97q68'), 1);
  assert.equal(invoiceSats('lnbc500u1pabc'), 50_000);
  assert.equal(invoiceSats('lnbc1m1pabc'), 100_000);
  assert.equal(invoiceSats('lnbc1pabcdef'), null);
  assert.equal(invoiceSats('nonsense'), null);
});

// A pretend internet: CoinOS answers with whatever this test tells it to.
function fakeNet({ rate = 100_000, pr = 'lnbc500u1pfake', callbackHost = 'coinos.io', ratesDown = false, onchain = {} } = {}) {
  const calls = [];
  const posts = [];
  const fetcher = async (url, init = {}) => {
    calls.push(url);
    const json = (body, status = 200) => new Response(JSON.stringify(body), { status });
    if (url === 'https://coinos.io/api/invoice' && init.method === 'POST') {
      const sent = JSON.parse(init.body);
      posts.push(sent);
      // What CoinOS answers for a bitcoin address, unless the test changes a part of it.
      const answer = { type: 'bitcoin', amount: sent.invoice.amount, hash: goodAddress, id: '5175a854-87a4-42f3-ae6e-7c6c739a0646', ...onchain };
      return json(answer, onchain.status ?? 200);
    }
    if (url === 'https://coinos.io/api/rates') return ratesDown ? json({}, 500) : json({ USD: rate });
    if (url === 'https://mempool.space/api/v1/prices') return json({ USD: rate });
    if (url === 'https://coinos.io/.well-known/lnurlp/b21ar')
      return json({ tag: 'payRequest', callback: `https://${callbackHost}/api/lnurl/abc`, minSendable: 1000, maxSendable: 100_000_000_000, commentAllowed: 512 });
    if (url.startsWith(`https://${callbackHost}/api/lnurl/abc?`))
      return json({ pr, routes: [], verify: 'https://coinos.io/api/lnurl/verify/585b1fa2-69b8-4df8-93a3-a149c9bc5c26' });
    return json({}, 404);
  };
  return { fetcher, calls, posts };
}

// Two real addresses CoinOS gave out, and the first with its last letter changed.
const goodAddress = 'bc1qyn4pusvz3ynyk6ls3dew9p7s35jkkt7ygtf2ey';
const otherAddress = 'bc1q8mkkvhlren4awm06ku6u74s2ltx2sujcpylkp7';
const brokenAddress = 'bc1qyn4pusvz3ynyk6ls3dew9p7s35jkkt7ygtf2ez';

test('a bitcoin address is checked letter by letter', () => {
  assert.ok(isBitcoinAddress(goodAddress));
  assert.ok(isBitcoinAddress(otherAddress));
  // A newer kind of address (it starts "bc1p"), from the Bitcoin documents that define it.
  assert.ok(isBitcoinAddress('bc1p0xlxvlhemja6c4dqv22uapctqupfhlxm9h8z3k2e72q4k9hcz7vqzk5jj0'));
  assert.ok(!isBitcoinAddress(brokenAddress));
  assert.ok(!isBitcoinAddress(goodAddress.toUpperCase()));
  assert.ok(!isBitcoinAddress('1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa'));
  assert.ok(!isBitcoinAddress('tb1qw508d6qejxtdg4y5r3zarvary0c5xw7kxpjzsx'));
  assert.ok(!isBitcoinAddress(''));
  assert.ok(!isBitcoinAddress(undefined));
});

test('an on-chain order gets a new address for the right amount', async () => {
  const { fetcher, posts } = fakeNet();
  const onchain = await makeOnchain(fetcher, 'b21ar@coinos.io', 50, 'B21-ABC234');
  assert.deepEqual(onchain, {
    address: goodAddress,
    sats: 50_000,
    btc: '0.00050000',
    uri: `bitcoin:${goodAddress}?amount=0.00050000`,
    page: 'https://coinos.io/invoice/5175a854-87a4-42f3-ae6e-7c6c739a0646',
  });
  assert.deepEqual(posts, [{ invoice: { type: 'bitcoin', amount: 50_000, memo: 'B21-ABC234' }, user: { username: 'b21ar' } }]);
  assert.equal(satsToBtc(98_064), '0.00098064');
  assert.equal(satsToBtc(150_000_000), '1.50000000');
});

test('a wrong answer for a bitcoin address is never used', async () => {
  const make = (onchain) => makeOnchain(fakeNet({ onchain }).fetcher, 'b21ar@coinos.io', 50, 'B21-ABC234');
  await assert.rejects(make({ hash: brokenAddress }), /no valid bitcoin address/);
  await assert.rejects(make({ hash: 'lnbc500u1pfake' }), /no valid bitcoin address/);
  await assert.rejects(make({ amount: 40_000 }), /unexpected answer/);
  await assert.rejects(make({ type: 'lightning' }), /unexpected answer/);
  await assert.rejects(make({ status: 500 }), /answered 500/);
  // An answer with no usable page still gives the address: the page is only for the QR code.
  assert.equal((await make({ id: 'nonsense' })).page, '');
});

test('an invoice is made for the right amount and carries the order number', async () => {
  const { fetcher, calls } = fakeNet();
  const invoice = await makeInvoice(fetcher, 'b21ar@coinos.io', 50, 'B21-ABC234');
  assert.deepEqual(invoice, { pr: 'lnbc500u1pfake', sats: 50_000, page: 'https://coinos.io/invoice/585b1fa2-69b8-4df8-93a3-a149c9bc5c26' });
  assert.equal(calls.at(-1), 'https://coinos.io/api/lnurl/abc?amount=50000000&comment=B21-ABC234');
});

test('an invoice for the wrong amount is never used', async () => {
  await assert.rejects(makeInvoice(fakeNet({ pr: 'lnbc400u1pfake' }).fetcher, 'b21ar@coinos.io', 50, 'B21-ABC234'), /does not match/);
});

test('an invoice address on another site is refused', async () => {
  await assert.rejects(makeInvoice(fakeNet({ callbackHost: 'evil.example' }).fetcher, 'b21ar@coinos.io', 50, 'B21-ABC234'), /unexpected/);
});

test('the price falls back to mempool.space when CoinOS has none', async () => {
  const { fetcher, calls } = fakeNet({ ratesDown: true, rate: 90_000 });
  assert.equal(await usdPerBtc(fetcher), 90_000);
  assert.equal(calls.length, 2);
});

test('each service pays by card through its own link', () => {
  const link = (service) => cardLinkFor(parseOrder({ ...good, service, pay: 'card' }).order);
  assert.equal(link('written'), CARD_LINKS.written);
  assert.equal(link('session'), CARD_LINKS.hour);
  assert.equal(link('setup'), CARD_LINKS.setup);
  assert.equal(new Set(Object.values(CARD_LINKS)).size, 3);
  for (const url of Object.values(CARD_LINKS)) assert.match(url, /^https:\/\/buy\.stripe\.com\/[0-9A-Za-z]+$/);
});

test('each way of paying leads to its own message', () => {
  const order = (pay) => parseOrder({ ...good, pay }).order;
  assert.equal(payState(order('lightning'), { pr: 'x' }), 'lightning');
  assert.equal(payState(order('lightning'), null), 'lightning-later');
  assert.equal(payState(order('onchain'), null), 'address');
  assert.equal(payState(order('onchain'), null, null, { address: 'bc1q' }), 'onchain');
  assert.equal(payState(order('usdt'), null), 'address');
  assert.equal(payState(order('usdt'), null, { amount: '50.37', address: 'T' }), 'usdt');
  assert.equal(payState(order('card'), null), 'card');
  assert.equal(payState(order('ask'), null), 'ask');
});

// The Tron address the site gives out, read from the settings file that goes live.
const tronAddress = /"USDT_TRON_ADDRESS":\s*"([^"]+)"/.exec(readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8'))[1];

test('the Tron address in the settings is a real one', () => {
  // A Tron address is 21 bytes (the first is 0x41) and 4 check bytes, written in base58.
  const alphabet = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  let n = 0n;
  for (const c of tronAddress) {
    assert.ok(alphabet.includes(c));
    n = n * 58n + BigInt(alphabet.indexOf(c));
  }
  const bytes = Buffer.from(n.toString(16).padStart(50, '0'), 'hex');
  assert.equal(bytes.length, 25);
  assert.equal(bytes[0], 0x41);
  const sha = (b) => createHash('sha256').update(b).digest();
  assert.deepEqual(bytes.subarray(21), sha(sha(bytes.subarray(0, 21))).subarray(0, 4));
  assert.ok(isTronAddress(tronAddress));
});

test('a USDT order gets our address and an amount of its own', () => {
  const order = parseOrder({ ...good, service: 'session', hours: '2', pay: 'usdt' }).order;
  const usdt = usdtFor(order, 'B21-ABC234', tronAddress);
  assert.equal(usdt.address, tronAddress);
  // A 200 dollar order asks for 199.01 to 199.99: never more than the price.
  assert.match(usdt.amount, /^199\.\d\d$/);
  assert.notEqual(usdt.amount, '199.00');
  assert.ok(Number(usdt.amount) < order.usd && Number(usdt.amount) > order.usd - 1);
  assert.deepEqual(usdtFor(order, 'B21-ABC234', tronAddress), usdt);

  // Every order number takes 1 to 99 cents off, and the numbers spread over many amounts.
  const seen = new Set();
  for (let i = 0; i < 500; i++) {
    const cents = Number(usdtFor(order, newRef(), tronAddress).amount.split('.')[1]);
    assert.ok(cents >= 1 && cents <= 99);
    seen.add(cents);
  }
  assert.ok(seen.size > 80);

  // Only USDT orders, and only with a valid address: otherwise the team sends one by email.
  assert.equal(usdtFor(parseOrder({ ...good, pay: 'onchain' }).order, 'B21-ABC234', tronAddress), null);
  assert.equal(usdtFor(order, 'B21-ABC234', ''), null);
  assert.equal(usdtFor(order, 'B21-ABC234', undefined), null);
  assert.equal(usdtFor(order, 'B21-ABC234', '0x52908400098527886E0F7030069857D2E4169EE7'), null);
});

test('the on-chain emails name the amount and the address', () => {
  const order = parseOrder({ ...good, pay: 'onchain' }).order;
  const onchain = { address: goodAddress, sats: 98_064, btc: '0.00098064', uri: `bitcoin:${goodAddress}?amount=0.00098064`, page: 'https://coinos.io/invoice/id' };
  const team = teamEmail(order, 'B21-ABC234', null, null, onchain);
  assert.ok(team.text.includes('98,064'));
  assert.ok(team.text.includes(goodAddress));
  assert.ok(team.html.includes('href="https://coinos.io/invoice/id"'));
  const client = clientEmail(order, 'B21-ABC234', null, 'info@bitcoin21.io', null, onchain);
  assert.ok(client.text.includes('98,064'));
  assert.ok(client.text.includes('0.00098064 BTC'));
  assert.ok(client.text.includes(goodAddress));
  assert.ok(client.html.includes(goodAddress));
  // When no address could be made, the client is told to wait for our email, and the team to send one.
  assert.ok(clientEmail(order, 'B21-ABC234', null, 'info@bitcoin21.io', null, null).text.includes('سنرسل لك عنوان الدفع'));
  assert.ok(teamEmail(order, 'B21-ABC234', null, null, null).text.includes('أرسل له في ردك عنواناً'));
});

test('the USDT emails name the amount and the address', () => {
  const order = parseOrder({ ...good, pay: 'usdt' }).order;
  const usdt = usdtFor(order, 'B21-ABC234', tronAddress);
  const team = teamEmail(order, 'B21-ABC234', null, usdt);
  assert.ok(team.text.includes(`${usdt.amount} USDT`));
  assert.ok(team.html.includes(`href="https://tronscan.org/#/address/${tronAddress}"`));
  const client = clientEmail(order, 'B21-ABC234', null, 'info@bitcoin21.io', usdt);
  assert.ok(client.text.includes(`${usdt.amount} USDT`));
  assert.ok(client.text.includes(tronAddress));
  assert.ok(client.html.includes(tronAddress));
  // With no address set, the client is told to wait for our email.
  assert.ok(clientEmail(order, 'B21-ABC234', null, 'info@bitcoin21.io', null).text.includes('سنرسل لك عنوان الدفع'));
});

test('the team gets the whole order, the client never gets their own text back', () => {
  const { order } = parseOrder({ ...good, service: 'session', hours: '2', details: 'علامة <b>MARK77</b> من العميل' });
  const invoice = { pr: 'lnbc2m1pfake', sats: 200_000, page: 'https://coinos.io/invoice/id' };
  const team = teamEmail(order, 'B21-ABC234', invoice);
  assert.match(team.subject, /B21-ABC234/);
  assert.ok(team.subject.includes('200 دولار'));
  assert.ok(!team.subject.includes('$'));
  assert.ok(team.text.includes('علامة <b>MARK77</b> من العميل'));
  assert.ok(team.html.includes('علامة &lt;b&gt;MARK77&lt;/b&gt; من العميل'));
  assert.ok(!team.html.includes('<b>MARK77'));
  assert.ok(team.html.includes('<span dir="ltr" style="unicode-bidi:isolate;">$200</span>'));
  assert.ok(team.html.includes('https://bitcoin21.io/icon-512.png'));
  assert.ok(team.text.includes('someone@example.com'));
  assert.ok(team.text.includes('200,000'));

  const client = clientEmail(order, 'B21-ABC234', invoice, 'info@bitcoin21.io');
  assert.ok(client.text.includes('lnbc2m1pfake'));
  assert.ok(client.text.includes('ساعتان'));
  assert.ok(!client.text.includes('MARK77'));
  assert.ok(!client.html.includes('MARK77'));
  assert.ok(!client.html.includes('<b>'));
  assert.ok(client.html.startsWith('<div dir="rtl"'));
  assert.ok(client.html.includes('max-width:560px;margin:0 0 0 auto;'));
  assert.ok(client.html.includes('https://bitcoin21.io/icon-512.png'));
  assert.ok(client.html.includes('href="https://coinos.io/invoice/id"'));
});

test('no text in the emails breaks the house style', () => {
  const { order } = parseOrder(good);
  for (const pay of ['lightning', 'onchain', 'usdt', 'card', 'ask']) {
    const o = { ...order, pay };
    const all = teamEmail(o, 'B21-ABC234', null).text + clientEmail(o, 'B21-ABC234', null, 'info@bitcoin21.io').text;
    assert.ok(!/[\u2013\u2014\u0660-\u0669\u06F0-\u06F9]/.test(all), pay);
  }
});

// Orders from the English site (/en/consulting/order/ posts to /api/order?lang=en).
const goodEn = { ...good, details: 'My question about cold wallets' };
const arabicLetters = /[\u0600-\u06FF]/;

test('an English order names its service in English', () => {
  assert.equal(parseOrder(goodEn, 'en').order.lang, 'en');
  assert.equal(parseOrder(goodEn).order.lang, 'ar');
  assert.equal(parseOrder(goodEn, 'fr').order.lang, 'ar');
  assert.equal(serviceLine(parseOrder(goodEn, 'en').order), 'Written question');
  assert.equal(serviceLine(parseOrder({ ...goodEn, service: 'session', hours: '1' }, 'en').order), 'Live session, 1 hour');
  assert.equal(serviceLine(parseOrder({ ...goodEn, service: 'setup', setup_hours: '3' }, 'en').order), 'Wallet setup session, 3 hours');
});

test('an English client hears back in English, left to right', () => {
  const { order } = parseOrder({ ...goodEn, service: 'session', hours: '2' }, 'en');
  const invoice = { pr: 'lnbc2m1pfake', sats: 200_000, page: 'https://coinos.io/invoice/id' };
  const usdt = usdtFor({ ...order, pay: 'usdt' }, 'B21-ABC234', tronAddress);
  const onchain = { address: goodAddress, sats: 98_064, btc: '0.00098064', uri: `bitcoin:${goodAddress}?amount=0.00098064`, page: 'https://coinos.io/invoice/id' };
  const cases = [
    [{ ...order, pay: 'lightning' }, invoice, null, null],
    [{ ...order, pay: 'lightning' }, null, null, null],
    [{ ...order, pay: 'onchain' }, null, null, onchain],
    [{ ...order, pay: 'onchain' }, null, null, null],
    [{ ...order, pay: 'usdt' }, null, usdt, null],
    [{ ...order, pay: 'card' }, null, null, null],
    [{ ...order, pay: 'ask' }, null, null, null],
  ];
  for (const [o, inv, u, oc] of cases) {
    const client = clientEmail(o, 'B21-ABC234', inv, 'info@bitcoin21.io', u, oc);
    assert.ok(!arabicLetters.test(client.subject + client.text + client.html), o.pay);
    assert.ok(!/[\u2013\u2014]/.test(client.subject + client.text), o.pay);
    assert.ok(client.html.startsWith('<div dir="ltr" lang="en"'), o.pay);
    assert.ok(client.text.includes('Live session, 2 hours'), o.pay);
    assert.ok(!client.text.includes('My question'), o.pay);
  }
  const lightning = clientEmail(cases[0][0], 'B21-ABC234', invoice, 'info@bitcoin21.io');
  assert.equal(lightning.subject, 'Your request with Bitcoin 21: B21-ABC234');
  assert.ok(lightning.text.includes('200,000 sats'));
  assert.ok(lightning.text.includes('lnbc2m1pfake'));
  assert.ok(clientEmail(cases[4][0], 'B21-ABC234', null, 'info@bitcoin21.io', usdt).text.includes(`${usdt.amount} USDT`));
  assert.ok(clientEmail(cases[2][0], 'B21-ABC234', null, 'info@bitcoin21.io', null, onchain).text.includes('0.00098064 BTC'));
});

test('the team reads an English order in Arabic, told the client wrote in English', () => {
  const { order } = parseOrder({ ...goodEn, service: 'session', hours: '2' }, 'en');
  const team = teamEmail(order, 'B21-ABC234', null);
  assert.ok(team.subject.includes('جلسة مباشرة، ساعتان'));
  assert.ok(team.text.includes('لغة العميل'));
  assert.ok(team.text.includes('My question about cold wallets'));
  assert.ok(team.html.startsWith('<div dir="rtl"'));
  // An Arabic order carries no language line.
  assert.ok(!teamEmail(parseOrder(good).order, 'B21-ABC234', null).text.includes('لغة العميل'));
});

test('the English form is sent back to the English pages', async () => {
  const { default: worker, langOf } = await import('./index.js');
  assert.equal(langOf(new URL('https://bitcoin21.io/api/order?lang=en')), 'en');
  assert.equal(langOf(new URL('https://bitcoin21.io/api/order')), 'ar');
  assert.equal(langOf(new URL('https://bitcoin21.io/api/order?lang=xx')), 'ar');
  const env = {};
  const get = await worker.fetch(new Request('https://bitcoin21.io/api/order?lang=en'), env);
  assert.equal(get.status, 303);
  assert.equal(get.headers.get('location'), 'https://bitcoin21.io/en/consulting/order/');
  // A post from anywhere but our own pages is refused, onto the problem page in the form's language.
  const post = (url) =>
    worker.fetch(new Request(url, { method: 'POST', headers: { origin: 'https://example.com', 'content-type': 'application/x-www-form-urlencoded' }, body: 'x=1' }), env);
  assert.equal((await post('https://bitcoin21.io/api/order?lang=en')).headers.get('location'), 'https://bitcoin21.io/en/consulting/order/problem/');
  assert.equal((await post('https://bitcoin21.io/api/order')).headers.get('location'), 'https://bitcoin21.io/consulting/order/problem/');
});
