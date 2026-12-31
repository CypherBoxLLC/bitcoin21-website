// The rules of an order, with nothing that needs Cloudflare to run, so `npm test` can check them:
// what a valid request is, what it costs, how dollars become satoshis, and what the two emails say.

import { renderEmail } from './email.js';

/** Dollars. A written question is one price; the two kinds of session are charged by the hour. */
export const PRICES = { written: 50, session: 100, setup: 100 };

export const SERVICE_NAMES = {
  written: 'سؤال مكتوب',
  session: 'جلسة مباشرة',
  setup: 'جلسة إعداد محافظ',
};

export const PAY_NAMES = {
  lightning: 'بيتكوين عبر البرق',
  onchain: 'بيتكوين على الشبكة الرئيسية',
  usdt: 'USDT على ترون',
  card: 'بطاقة بنكية',
  ask: 'لم يدفع بعد، ينتظر ردنا المجاني',
};

// The same payment links the consulting page uses.
export const CARD_LINKS = {
  written: 'https://buy.stripe.com/14A3cv2tkb9xcH23HIdnW00',
  hour: 'https://buy.stripe.com/14AfZh5FwelJ7mIfqqdnW01',
};

const MAX_DETAILS = 4000;
const EMAIL = /^[^\s@<>"',;:\\]+@[^\s@<>"',;:\\]+\.[^\s@<>"',;:\\]{2,}$/;

/**
 * Reads the submitted form. Returns { order } or { error }, where error is a short English word
 * for the log: the visitor only ever sees the general problem page.
 */
export function parseOrder(fields) {
  const get = (name) => String(fields[name] ?? '').trim();

  // Bots fill every field they find. People never see this one.
  if (get('website')) return { error: 'honeypot' };

  const service = get('service');
  if (!Object.hasOwn(PRICES, service)) return { error: 'service' };

  const pay = get('pay');
  if (!Object.hasOwn(PAY_NAMES, pay)) return { error: 'pay' };

  const email = get('email');
  if (email.length > 254 || !EMAIL.test(email)) return { error: 'email' };

  const details = get('details').replace(/\r\n?/g, '\n');
  if (!details || details.length > MAX_DETAILS) return { error: 'details' };

  let hours = 1;
  if (service !== 'written') {
    hours = Number(get('hours') || '1');
    if (!Number.isInteger(hours) || hours < 1 || hours > 5) return { error: 'hours' };
  }

  return { order: { service, pay, email, details, hours, usd: PRICES[service] * hours } };
}

/** A short order number the client and the team can both quote, without letters that look alike. */
export function newRef(bytes = crypto.getRandomValues(new Uint8Array(24))) {
  const alphabet = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  let out = '';
  for (const b of bytes) {
    // Skip the few byte values that would make some letters slightly more likely than others.
    if (b >= 248) continue;
    out += alphabet[b % alphabet.length];
    if (out.length === 6) break;
  }
  return `B21-${out.padEnd(6, '2')}`;
}

/** Dollars to whole satoshis at a given price of one bitcoin in dollars. */
export function satsFor(usd, usdPerBtc) {
  if (!(usdPerBtc > 1000 && usdPerBtc < 100_000_000)) throw new Error('bitcoin price out of range');
  return Math.round((usd / usdPerBtc) * 100_000_000);
}

/**
 * The amount a Lightning invoice asks for, in satoshis, read from its first part
 * (for example "lnbc20820n" is 2,082 satoshis). Null when the invoice names no amount.
 */
export function invoiceSats(invoice) {
  const text = String(invoice).toLowerCase();
  const m = /^lnbc(\d+)([munp]?)$/.exec(text.slice(0, text.lastIndexOf('1')));
  if (!m) return null;
  const perUnit = { '': 100_000_000, m: 100_000, u: 100, n: 0.1, p: 0.0001 }[m[2]];
  return Math.round(Number(m[1]) * perUnit * 10000) / 10000;
}

export const formatSats = (sats) => sats.toLocaleString('en-US');

/** "سؤال مكتوب" or "جلسة مباشرة، 2 ساعة". */
export function serviceLine(order) {
  const name = SERVICE_NAMES[order.service];
  if (order.service === 'written') return name;
  return order.hours === 1 ? `${name}، ساعة واحدة` : order.hours === 2 ? `${name}، ساعتان` : `${name}، ${order.hours} ساعات`;
}

export const cardLinkFor = (order) => (order.service === 'written' ? CARD_LINKS.written : CARD_LINKS.hour);

/** The shape of a Tron address. The test file checks the real one's checksum too. */
export const isTronAddress = (s) => /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(String(s ?? ''));

/**
 * How a USDT order is paid: our one Tron address, and an amount that belongs to this order.
 * Payments on Tron are public and all arrive at the same address, so the order number picks
 * 1 to 99 cents to take off the price. That amount tells the team which order a payment is for,
 * and no one can point at a stranger's payment and call it theirs.
 * Null when the order is not paid in USDT or no valid address is set: then the team sends one by email.
 */
export function usdtFor(order, ref, address) {
  if (order.pay !== 'usdt' || !isTronAddress(address)) return null;
  let n = 0;
  for (const c of ref) n = (n * 31 + c.charCodeAt(0)) % 99;
  // A 50 dollar order asks for 49.01 to 49.99.
  return { amount: `${order.usd - 1}.${String(n + 1).padStart(2, '0')}`, address };
}

/**
 * What the client is told about paying, by state:
 * lightning (invoice made), lightning-later (invoice could not be made now), usdt (address and
 * amount shown), card, address (the team sends one by email), ask.
 */
export function payState(order, invoice, usdt) {
  if (order.pay === 'lightning') return invoice ? 'lightning' : 'lightning-later';
  if (order.pay === 'usdt' && usdt) return 'usdt';
  if (order.pay === 'card') return 'card';
  if (order.pay === 'ask') return 'ask';
  return 'address';
}

/** "50 دولاراً" or "300 دولار": the amount in words, for places where "$50" would display backwards. */
export const amountWords = (usd) => (usd === 50 ? '50 دولاراً' : `${usd} دولار`);

/** The message to the team, with the client's own words. */
export function teamEmail(order, ref, invoice, usdt) {
  const parts = [
    { h: 'طلب جديد' },
    {
      rows: [
        ['رقم الطلب', ref, 'ltr'],
        ['الخدمة', serviceLine(order)],
        ['المبلغ', `$${order.usd}`, 'ltr'],
        ['طريقة الدفع', PAY_NAMES[order.pay]],
        ['بريد العميل', order.email, 'ltr'],
      ],
    },
  ];
  if (invoice) {
    parts.push({ p: `فاتورة البرق: ${formatSats(invoice.sats)} ساتوشي. تظهر الدفعة في CoinOS وعليها رقم الطلب.` });
    if (invoice.page) parts.push({ button: ['حالة الفاتورة', invoice.page] });
  } else if (order.pay === 'lightning') {
    parts.push({ p: 'لم ننجح في إصدار فاتورة البرق تلقائياً. أرسل له فاتورة في ردك.' });
  } else if (usdt) {
    parts.push(
      { p: `عرضنا عليه عنواننا على ترون، وطلبنا منه هذا المبلغ بالضبط: ${usdt.amount} USDT. إذا وصلت دفعة بهذا المبلغ فهي لهذا الطلب.` },
      { button: ['افتح العنوان في Tronscan', `https://tronscan.org/#/address/${usdt.address}`] },
    );
  } else if (order.pay === 'onchain' || order.pay === 'usdt') {
    parts.push({ p: 'أرسل له في ردك عنواناً جديداً لهذا الطلب.' });
  } else if (order.pay === 'card') {
    parts.push({ p: 'عرضنا عليه رابط الدفع بالبطاقة في صفحة الطلب.' });
  }
  parts.push({ label: 'نص الطلب' }, { quote: order.details }, { small: 'للرد على العميل، اضغط "رد" على هذه الرسالة.' });
  return {
    subject: `طلب جديد ${ref}: ${serviceLine(order)}، ${amountWords(order.usd)}، ${PAY_NAMES[order.pay]}`,
    ...renderEmail(parts),
  };
}

/**
 * The copy for the client. It never repeats the client's own text: anyone can type any address into
 * the form, so this message must not be usable to send a stranger words of someone's choosing.
 */
export function clientEmail(order, ref, invoice, teamAddress, usdt) {
  const pay = {
    lightning: () => [
      { p: `ادفع ${formatSats(invoice.sats)} ساتوشي بهذه الفاتورة من أي محفظة برق:` },
      { code: invoice.pr },
      ...(invoice.page ? [{ button: ['افتح الفاتورة مع رمز QR', invoice.page] }] : []),
      { p: 'بعد الدفع نبدأ العمل على طلبك ونراسلك على هذا البريد.' },
    ],
    'lightning-later': () => [{ p: 'سنرسل لك فاتورة البرق في ردنا على هذا البريد خلال 48 ساعة.' }],
    usdt: () => [
      { p: `أرسل ${usdt.amount} USDT على شبكة ترون (TRC-20) إلى هذا العنوان:` },
      { code: usdt.address },
      { p: 'أرسل المبلغ كما هو بالضبط، فبه نعرف أن الدفعة لطلبك.' },
      { small: 'الشبكة ترون فقط: إذا أرسلت على شبكة أخرى ضاع المبلغ. وإذا كانت منصتك تخصم رسوم السحب من المبلغ، زدها عليه ليصلنا كاملاً.' },
      { p: 'بعد الدفع نبدأ العمل على طلبك ونراسلك على هذا البريد.' },
    ],
    card: () => [{ p: 'ادفع بالبطاقة من هذا الزر، واكتب في صفحة الدفع هذا البريد نفسه.' }, { button: ['ادفع بالبطاقة', cardLinkFor(order)] }],
    address: () => [{ p: 'سنرسل لك عنوان الدفع على هذا البريد خلال 48 ساعة.' }],
    ask: () => [{ p: 'سنرد عليك خلال 48 ساعة. هذا الرد مجاني، ولا تدفع شيئاً قبله.' }],
  }[payState(order, invoice, usdt)]();
  const parts = [
    { h: 'وصلنا طلبك' },
    {
      rows: [
        ['رقم الطلب', ref, 'ltr'],
        ['الخدمة', serviceLine(order)],
        ['المبلغ', `$${order.usd}`, 'ltr'],
      ],
    },
    ...pay,
    { small: 'لا ترسل لنا أبداً عبارة الاسترداد أو كلمات السر، ولن نطلبها منك.' },
    { small: `إذا لم تكن أنت من أرسل هذا الطلب، تجاهل الرسالة أو أخبرنا على ${teamAddress}` },
  ];
  return { subject: `طلبك عند بيتكوين 21: ${ref}`, ...renderEmail(parts) };
}
