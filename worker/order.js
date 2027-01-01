// The rules of an order, with nothing that needs Cloudflare to run, so `npm test` can check them:
// what a valid request is, what it costs, how dollars become satoshis, and what the two emails say.
// An order carries the language of the form it came from ('ar' or 'en'). The client hears back in
// that language; the team's email is always in Arabic and says when the client wrote in English.

import { renderEmail } from './email.js';

/** Dollars. A written question is one price; the two kinds of session are charged by the hour. */
export const PRICES = { written: 50, session: 100, setup: 100 };

/** How long a session can be booked for. A wallet setup session is never shorter than 2 hours. */
export const MIN_HOURS = { session: 1, setup: 2 };
export const MAX_HOURS = 5;

export const SERVICE_NAMES = {
  written: 'سؤال مكتوب',
  session: 'جلسة مباشرة',
  setup: 'جلسة إعداد محافظ',
};

const SERVICE_NAMES_EN = {
  written: 'Written question',
  session: 'Live session',
  setup: 'Wallet setup session',
};

export const PAY_NAMES = {
  lightning: 'بيتكوين عبر شبكة البرق',
  onchain: 'بيتكوين على الشبكة الرئيسية',
  usdt: 'USDT على ترون',
  card: 'بطاقة بنكية',
  ask: 'لم يدفع بعد، ينتظر ردنا المجاني',
};

// The same payment links the consulting page uses.
export const CARD_LINKS = {
  written: 'https://buy.stripe.com/14A3cv2tkb9xcH23HIdnW00',
  hour: 'https://buy.stripe.com/14AfZh5FwelJ7mIfqqdnW01',
  // The wallet setup session has its own link, which starts at 2 hours.
  setup: 'https://buy.stripe.com/cNifZh2tk6Th9uQ1zAdnW03',
};

const MAX_DETAILS = 4000;
const EMAIL = /^[^\s@<>"',;:\\]+@[^\s@<>"',;:\\]+\.[^\s@<>"',;:\\]{2,}$/;

/**
 * Reads the submitted form. Returns { order } or { error }, where error is a short English word
 * for the log: the visitor only ever sees the general problem page.
 */
export function parseOrder(fields, lang = 'ar') {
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
    // The form has one hours field for each kind of session, because their shortest lengths differ.
    const min = MIN_HOURS[service];
    hours = Number(get(service === 'setup' ? 'setup_hours' : 'hours') || String(min));
    if (!Number.isInteger(hours) || hours < min || hours > MAX_HOURS) return { error: 'hours' };
  }

  return { order: { service, pay, email, details, hours, usd: PRICES[service] * hours, lang: lang === 'en' ? 'en' : 'ar' } };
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

/** "سؤال مكتوب" or "جلسة مباشرة، ساعتان", and in English "Live session, 2 hours". */
export function serviceLine(order) {
  if (order.lang === 'en') {
    const name = SERVICE_NAMES_EN[order.service];
    if (order.service === 'written') return name;
    return `${name}, ${order.hours} ${order.hours === 1 ? 'hour' : 'hours'}`;
  }
  const name = SERVICE_NAMES[order.service];
  if (order.service === 'written') return name;
  return order.hours === 1 ? `${name}، ساعة واحدة` : order.hours === 2 ? `${name}، ساعتان` : `${name}، ${order.hours} ساعات`;
}

export const cardLinkFor = (order) => CARD_LINKS[order.service === 'session' ? 'hour' : order.service];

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

const BECH32 = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';

/**
 * True for a bitcoin address of the kind CoinOS gives ("bc1..."), with its checksum checked,
 * so a damaged address is never shown to a client.
 */
export function isBitcoinAddress(address) {
  const s = String(address ?? '');
  if (!/^bc1[02-9ac-hj-np-z]{11,87}$/.test(s)) return false;
  const data = [...s.slice(3)].map((c) => BECH32.indexOf(c));
  // The checksum covers the "bc" prefix (written out as these five numbers) and the rest.
  let chk = 1;
  for (const v of [3, 3, 0, 2, 3, ...data]) {
    const top = chk >>> 25;
    chk = ((chk & 0x1ffffff) << 5) ^ v;
    [0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3].forEach((g, i) => {
      if ((top >>> i) & 1) chk ^= g;
    });
  }
  // Addresses that start "bc1q" end in one checksum constant, newer ones ("bc1p") in another.
  return chk >>> 0 === (data[0] === 0 ? 1 : 0x2bc830a3);
}

/** Whole satoshis as bitcoin with 8 decimals, the unit wallets ask for: 98064 is "0.00098064". */
export const satsToBtc = (sats) => (sats / 100_000_000).toFixed(8);

/**
 * What the client is told about paying, by state:
 * lightning (invoice made), lightning-later (invoice could not be made now), onchain (address
 * made), usdt (address and amount shown), card, address (the team sends one by email), ask.
 */
export function payState(order, invoice, usdt, onchain) {
  if (order.pay === 'lightning') return invoice ? 'lightning' : 'lightning-later';
  if (order.pay === 'onchain' && onchain) return 'onchain';
  if (order.pay === 'usdt' && usdt) return 'usdt';
  if (order.pay === 'card') return 'card';
  if (order.pay === 'ask') return 'ask';
  return 'address';
}

/** "50 دولاراً" or "300 دولار": the amount in words, for places where "$50" would display backwards. */
export const amountWords = (usd) => (usd === 50 ? '50 دولاراً' : `${usd} دولار`);

/** The message to the team, with the client's own words. */
export function teamEmail(order, ref, invoice, usdt, onchain) {
  const en = order.lang === 'en';
  // The team reads Arabic, whatever language the client used.
  order = { ...order, lang: 'ar' };
  const parts = [
    { h: 'طلب جديد' },
    {
      rows: [
        ['رقم الطلب', ref, 'ltr'],
        ['الخدمة', serviceLine(order)],
        ['المبلغ', `$${order.usd}`, 'ltr'],
        ['طريقة الدفع', PAY_NAMES[order.pay]],
        ['بريد العميل', order.email, 'ltr'],
        ...(en ? [['لغة العميل', 'الإنجليزية: كتب من الموقع الإنجليزي، فردّ عليه بالإنجليزية']] : []),
      ],
    },
  ];
  if (invoice) {
    parts.push({ p: `فاتورة البرق: ${formatSats(invoice.sats)} ساتوشي. تظهر الدفعة في CoinOS وعليها رقم الطلب.` });
    if (invoice.page) parts.push({ button: ['حالة الفاتورة', invoice.page] });
  } else if (order.pay === 'lightning') {
    parts.push({ p: 'لم ننجح في إصدار فاتورة البرق تلقائياً. أرسل له فاتورة في ردك.' });
  } else if (onchain) {
    parts.push(
      { p: `عرضنا عليه هذا العنوان على الشبكة الرئيسية، وطلبنا منه ${formatSats(onchain.sats)} ساتوشي. تظهر الدفعة في CoinOS وعليها رقم الطلب.` },
      { code: onchain.address },
    );
    if (onchain.page) parts.push({ button: ['حالة الدفعة', onchain.page] });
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
export function clientEmail(order, ref, invoice, teamAddress, usdt, onchain) {
  if (order.lang === 'en') return clientEmailEn(order, ref, invoice, teamAddress, usdt, onchain);
  const pay = {
    lightning: () => [
      { p: `ادفع ${formatSats(invoice.sats)} ساتوشي بهذه الفاتورة من أي محفظة برق:` },
      { code: invoice.pr },
      ...(invoice.page ? [{ button: ['افتح الفاتورة مع رمز QR', invoice.page] }] : []),
      { p: 'بعد الدفع نبدأ العمل على طلبك ونراسلك على هذا البريد.' },
    ],
    'lightning-later': () => [{ p: 'سنرسل لك فاتورة البرق في ردنا على هذا البريد خلال 48 ساعة.' }],
    onchain: () => [
      { p: `أرسل ${formatSats(onchain.sats)} ساتوشي (${onchain.btc} BTC) إلى هذا العنوان على الشبكة الرئيسية:` },
      { code: onchain.address },
      ...(onchain.page ? [{ button: ['افتح العنوان مع رمز QR', onchain.page] }] : []),
      { p: 'بعد الدفع نبدأ العمل على طلبك ونراسلك على هذا البريد.' },
    ],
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
  }[payState(order, invoice, usdt, onchain)]();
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

/** The client's copy for an order sent from the English site. It says the same as the Arabic one. */
function clientEmailEn(order, ref, invoice, teamAddress, usdt, onchain) {
  const after = { p: 'Once you have paid, we start on your request and write to you at this address.' };
  const pay = {
    lightning: () => [
      { p: `Pay ${formatSats(invoice.sats)} sats with this invoice from any Lightning wallet:` },
      { code: invoice.pr },
      ...(invoice.page ? [{ button: ['Open the invoice with a QR code', invoice.page] }] : []),
      after,
    ],
    'lightning-later': () => [{ p: 'We will send you the Lightning invoice in our reply to this address within 48 hours.' }],
    onchain: () => [
      { p: `Send ${formatSats(onchain.sats)} sats (${onchain.btc} BTC) to this address on the main Bitcoin network:` },
      { code: onchain.address },
      ...(onchain.page ? [{ button: ['Open the address with a QR code', onchain.page] }] : []),
      after,
    ],
    usdt: () => [
      { p: `Send ${usdt.amount} USDT on the Tron network (TRC-20) to this address:` },
      { code: usdt.address },
      { p: 'Send exactly this amount: it is how we know the payment is for your order.' },
      { small: 'Tron network only: if you send on another network, the money is lost. If your platform takes its withdrawal fee out of the amount, add the fee so the full amount reaches us.' },
      after,
    ],
    card: () => [{ p: 'Pay by card with this button, and type this same email address on the payment page.' }, { button: ['Pay by card', cardLinkFor(order)] }],
    address: () => [{ p: 'We will send you the payment address at this email address within 48 hours.' }],
    ask: () => [{ p: 'We will reply within 48 hours. This reply is free, and you pay nothing before it.' }],
  }[payState(order, invoice, usdt, onchain)]();
  const parts = [
    { h: 'We have your request' },
    {
      rows: [
        ['Order number', ref, 'ltr'],
        ['Service', serviceLine(order)],
        ['Amount', `$${order.usd}`, 'ltr'],
      ],
    },
    ...pay,
    { small: 'Never send us your recovery phrase or any password. We will never ask for them.' },
    { small: `If you did not send this request, ignore this message or tell us at ${teamAddress}` },
  ];
  return { subject: `Your request with Bitcoin 21: ${ref}`, ...renderEmail(parts, 'en') };
}
