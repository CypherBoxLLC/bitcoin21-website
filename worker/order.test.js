// Run with `npm test`. These check the order rules and the invoice maker without any network:
// the "internet" here is a small table of canned answers.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { makeInvoice, usdPerBtc } from './lightning.js';
import { clientEmail, invoiceSats, newRef, parseOrder, payState, satsFor, serviceLine, teamEmail } from './order.js';

const good = { service: 'written', pay: 'lightning', email: 'someone@example.com', details: 'سؤالي عن المحافظ الباردة', hours: '3', website: '' };

test('a valid written question costs 50 dollars and ignores hours', () => {
  const { order } = parseOrder(good);
  assert.equal(order.usd, 50);
  assert.equal(order.hours, 1);
  assert.equal(serviceLine(order), 'سؤال مكتوب');
});

test('sessions are charged by the hour, 1 to 5', () => {
  assert.equal(parseOrder({ ...good, service: 'session', hours: '3' }).order.usd, 300);
  assert.equal(parseOrder({ ...good, service: 'setup', hours: '5' }).order.usd, 500);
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
function fakeNet({ rate = 100_000, pr = 'lnbc500u1pfake', callbackHost = 'coinos.io', ratesDown = false } = {}) {
  const calls = [];
  const fetcher = async (url) => {
    calls.push(url);
    const json = (body, status = 200) => new Response(JSON.stringify(body), { status });
    if (url === 'https://coinos.io/api/rates') return ratesDown ? json({}, 500) : json({ USD: rate });
    if (url === 'https://mempool.space/api/v1/prices') return json({ USD: rate });
    if (url === 'https://coinos.io/.well-known/lnurlp/b21ar')
      return json({ tag: 'payRequest', callback: `https://${callbackHost}/api/lnurl/abc`, minSendable: 1000, maxSendable: 100_000_000_000, commentAllowed: 512 });
    if (url.startsWith(`https://${callbackHost}/api/lnurl/abc?`))
      return json({ pr, routes: [], verify: 'https://coinos.io/api/lnurl/verify/585b1fa2-69b8-4df8-93a3-a149c9bc5c26' });
    return json({}, 404);
  };
  return { fetcher, calls };
}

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

test('each way of paying leads to its own message', () => {
  const order = (pay) => parseOrder({ ...good, pay }).order;
  assert.equal(payState(order('lightning'), { pr: 'x' }), 'lightning');
  assert.equal(payState(order('lightning'), null), 'lightning-later');
  assert.equal(payState(order('onchain'), null), 'address');
  assert.equal(payState(order('usdt'), null), 'address');
  assert.equal(payState(order('card'), null), 'card');
  assert.equal(payState(order('ask'), null), 'ask');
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
