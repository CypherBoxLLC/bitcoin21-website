// Fetches market prices for the home page and saves them to src/data/markets.json.
// Runs before every build (npm "prebuild"). If the fetch fails, the last saved file stays,
// so a build never breaks because a price source is down.
//
// Sources: Yahoo Finance daily closes (one request per symbol), and the New York Fed's daily
// federal funds data for the Fed's target range. The Bitcoin price on the page also refreshes
// live in the browser from mempool.space (public/js/markets.js).
import { writeFile, readFile } from 'node:fs/promises';

const OUT = new URL('../src/data/markets.json', import.meta.url);
const DAY = 86400;
const PERIODS = { m3: 91, y1: 365, y3: 3 * 365, y5: 5 * 365 + 1 };

// The ten best-known Bitcoin company stocks. `since` hides any price from before the company
// traded under this name: Twenty One's earlier prices belong to the Cantor Equity Partners SPAC,
// and the Hut 8 listed today is the company formed by the merger with US Bitcoin in late 2023.
const STOCKS = [
  { symbol: 'MSTR', name: 'Strategy', ar: 'أكبر شركة تحتفظ بالبيتكوين' },
  { symbol: 'COIN', name: 'Coinbase', ar: 'منصة تداول أمريكية' },
  { symbol: 'XYZ', name: 'Block', ar: 'شركة جاك دورسي للمدفوعات' },
  { symbol: 'MARA', name: 'MARA Holdings', ar: 'تعدين' },
  { symbol: 'RIOT', name: 'Riot Platforms', ar: 'تعدين' },
  { symbol: 'CLSK', name: 'CleanSpark', ar: 'تعدين' },
  { symbol: 'HUT', name: 'Hut 8', ar: 'تعدين وبنية تحتية', since: '2023-12-01' },
  { symbol: 'GLXY', name: 'Galaxy Digital', ar: 'خدمات مالية وتعدين' },
  { symbol: '3350.T', name: 'Metaplanet', ar: 'خزينة بيتكوين في اليابان' },
  { symbol: 'XXI', name: 'Twenty One', ar: 'خزينة بيتكوين أمريكية', since: '2025-12-09' },
];
const COMPARE = [
  { symbol: 'BTC-USD', name: 'Bitcoin', ar: 'البيتكوين' },
  { symbol: 'GC=F', name: 'Gold', ar: 'الذهب' },
  { symbol: '^GSPC', name: 'S&P 500', ar: 'S&P 500' },
  { symbol: '^NDX', name: 'Nasdaq 100', ar: 'ناسداك 100' },
];

async function chart(symbol) {
  const now = Math.floor(Date.now() / 1000);
  const from = now - (PERIODS.y5 + 20) * DAY;
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?period1=${from}&period2=${now}&interval=1d`;
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`${symbol}: HTTP ${res.status}`);
  const result = (await res.json())?.chart?.result?.[0];
  if (!result?.timestamp) throw new Error(`${symbol}: no data`);
  const closes = result.indicators.quote[0].close;
  const points = result.timestamp.map((t, i) => [t, closes[i]]).filter(([, c]) => typeof c === 'number');
  return { meta: result.meta, points };
}

// The close on the last trading day at or before `t`, or null when the series starts later.
function closeAt(points, t, since) {
  const start = since ? Date.parse(since) / 1000 : 0;
  if (points[0][0] > t || start > t) return null;
  let best = null;
  for (const [ts, c] of points) {
    if (ts > t) break;
    best = c;
  }
  return best;
}

function summarise(meta, points, since) {
  const price = meta.regularMarketPrice ?? points.at(-1)[1];
  const now = points.at(-1)[0];
  const base = {};
  const change = {};
  for (const [key, days] of Object.entries(PERIODS)) {
    const then = closeAt(points, now - days * DAY, since);
    base[key] = then === null ? null : round(then);
    change[key] = then === null ? null : round(((price - then) / then) * 100, 1);
  }
  return { price: round(price), currency: meta.currency, base, change };
}

const round = (n, d = 2) => Math.round(n * 10 ** d) / 10 ** d;

// One year of Bitcoin closes, thinned to about 120 points for the small chart.
function spark(points) {
  const cutoff = points.at(-1)[0] - 365 * DAY;
  const year = points.filter(([t]) => t >= cutoff);
  const step = Math.max(1, Math.floor(year.length / 120));
  const thin = year.filter((_, i) => i % step === 0);
  if (thin.at(-1) !== year.at(-1)) thin.push(year.at(-1));
  return thin.map(([t, c]) => [t, Math.round(c)]);
}

// Saving $100 every month for the last 60 months: buy on the first trading day of each month,
// then value everything at each later purchase date and at today's price.
const DCA_MONTHS = 60;
const DCA_AMOUNT = 100;
const SAVINGS_RATE = 0.02; // a bank savings account at 2% a year, interest added monthly

function monthStarts(points) {
  const firsts = new Map();
  for (const [t, c] of points) {
    const d = new Date(t * 1000);
    const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
    if (!firsts.has(key)) firsts.set(key, c);
  }
  return firsts;
}

function dca(series) {
  const now = new Date();
  const months = [];
  for (let i = DCA_MONTHS - 1; i >= 0; i--) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
    months.push(`${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`);
  }
  const out = { months, amount: DCA_AMOUNT, rate: SAVINGS_RATE, invested: [], series: {} };
  months.forEach((_, i) => out.invested.push((i + 1) * DCA_AMOUNT));
  for (const [key, points] of Object.entries(series)) {
    const firsts = monthStarts(points);
    let units = 0;
    const values = [];
    let last = null;
    for (const m of months) {
      const price = firsts.get(m) ?? last;
      if (!price) throw new Error(`${key}: no price for ${m}`);
      last = price;
      units += DCA_AMOUNT / price;
      values.push(round(units * price));
    }
    const today = points.at(-1)[1];
    out.series[key] = { values, final: round(units * today) };
  }
  let balance = 0;
  const cash = [];
  for (let i = 0; i < months.length; i++) {
    if (i) balance *= 1 + SAVINGS_RATE / 12;
    balance += DCA_AMOUNT;
    cash.push(round(balance));
  }
  out.series.cash = { values: cash, final: round(cash.at(-1) * (1 + SAVINGS_RATE / 12)) };
  out.total = DCA_MONTHS * DCA_AMOUNT;
  return out;
}

// The Fed's target range for the federal funds rate, the effective rate, and the last change.
// The New York Fed publishes both every business day; the API needs no key.
const FED_URL = 'https://markets.newyorkfed.org/api/rates/unsecured/effr/last/500.json';

async function fedRate() {
  const res = await fetch(FED_URL, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`New York Fed ${res.status}`);
  const rates = (await res.json()).refRates; // newest first
  const latest = rates[0];
  const range = (r) => `${r.targetRateFrom}-${r.targetRateTo}`;
  const changedAt = rates.findIndex((r) => range(r) !== range(latest));
  const out = {
    lower: latest.targetRateFrom,
    upper: latest.targetRateTo,
    effective: latest.percentRate,
    date: latest.effectiveDate,
    source: 'New York Fed',
  };
  if (changedAt > 0) {
    const before = rates[changedAt];
    out.since = rates[changedAt - 1].effectiveDate;
    out.change = Math.round((latest.targetRateTo - before.targetRateTo) * 100) / 100;
  }
  return out;
}

async function savedFed() {
  try {
    return JSON.parse(await readFile(OUT, 'utf8')).fed ?? null;
  } catch {
    return null;
  }
}

async function main() {
  const compare = [];
  let btcSpark = [];
  const daily = {};
  for (const c of COMPARE) {
    const { meta, points } = await chart(c.symbol);
    compare.push({ ...c, ...summarise(meta, points) });
    if (c.symbol === 'BTC-USD') btcSpark = spark(points);
    daily[c.symbol] = points;
  }
  const saving = dca({ btc: daily['BTC-USD'], gold: daily['GC=F'], spx: daily['^GSPC'] });
  const stocks = [];
  for (const s of STOCKS) {
    const { meta, points } = await chart(s.symbol);
    const { since, ...rest } = s;
    stocks.push({ ...rest, ...summarise(meta, points, since) });
  }
  let fed;
  try {
    fed = await fedRate();
  } catch (err) {
    fed = await savedFed();
    if (!fed) throw err;
    console.warn(`Could not refresh the Fed rate (${err.message}). Keeping the last saved rate.`);
  }
  const data = {
    updated: new Date().toISOString(),
    source: 'Yahoo Finance',
    btc: { ...compare[0], spark: btcSpark },
    compare,
    stocks,
    dca: saving,
    fed,
  };
  await writeFile(OUT, JSON.stringify(data, null, 2) + '\n');
  console.log(`Market prices saved (${stocks.length} stocks, BTC $${data.btc.price}, Fed ${fed.lower}-${fed.upper}%).`);
}

main().catch(async (err) => {
  try {
    await readFile(OUT);
    console.warn(`Could not refresh market prices (${err.message}). Keeping the last saved prices.`);
  } catch {
    console.error(`Could not fetch market prices and no saved copy exists: ${err.message}`);
    process.exit(1);
  }
});
