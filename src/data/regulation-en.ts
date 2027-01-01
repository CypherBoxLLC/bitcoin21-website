// English words for the regulation page and the home page summary. The facts, links and sources
// stay in src/data/regulation.ts; this file only holds the English for each Arabic line there.
// A country or standard missing here stops the build, so no Arabic slips onto an English page.
import { REVIEWED, countries, standards } from './regulation';
import { banksLabel, etfNote, miningLabel, regions, tradingLabel, zones, type Country, type Region } from './regulation-types';
import type { Lang } from './site';

const reviewedEn = '20 December 2026';

const countryEn: Record<string, { name: string; note: string }> = {
  sa: { name: 'Saudi Arabia', note: 'No licensing body and no licensed platform yet.' },
  ae: { name: 'United Arab Emirates', note: 'The most developed rules in the region, with federal and local licensing bodies.' },
  bh: { name: 'Bahrain', note: 'The first licensing system in the Gulf, run by the Central Bank of Bahrain since 2019.' },
  om: { name: 'Oman', note: 'The virtual asset rules are still a draft. Mining runs under licence in large projects.' },
  qa: { name: 'Qatar', note: 'No licences for cryptocurrencies. The Qatar Financial Centre licenses tokenisation only.' },
  kw: { name: 'Kuwait', note: 'A full ban on trading and mining since 2023, with crackdowns on mining machines.' },
  iq: { name: 'Iraq', note: 'The central bank stops people buying it with cards and e-wallets, and the Kurdistan Region bans it.' },
  ir: { name: 'Iran', note: 'The central bank tightly restricts platforms, and international sanctions cut off the banks.' },
  ye: { name: 'Yemen', note: 'No law and no licences, and the banking system is split by the war.' },
  eg: { name: 'Egypt', note: 'Trading needs a licence from the central bank, and none has been issued.' },
  jo: { name: 'Jordan', note: 'The licensing law is in force and the central bank lets banks keep virtual assets in custody, but no platform is licensed yet.' },
  lb: { name: 'Lebanon', note: 'Banque du Liban bars financial institutions from virtual assets without its permission.' },
  sy: { name: 'Syria', note: 'The Central Bank of Syria warns against it, and no law regulates it.' },
  ps: { name: 'Palestine', note: 'The law bans trading until the Monetary Authority issues its instructions.' },
  ma: { name: 'Morocco', note: 'The 2017 ban still applies, and parliament has not yet passed the regulation law 42.25.' },
  dz: { name: 'Algeria', note: 'The law has made holding, trading and mining a crime since 2025.' },
  tn: { name: 'Tunisia', note: 'No specific law, and the currency exchange laws reach anyone who deals in it.' },
  ly: { name: 'Libya', note: 'The Central Bank of Libya treats it as illegal, and the courts punish miners.' },
  sd: { name: 'Sudan', note: 'The central bank warns against it, and there is no specific law.' },
  mr: { name: 'Mauritania', note: 'The central bank bans dealing in virtual assets, and renewed the ban in 2026.' },
  us: { name: 'United States', note: 'Bitcoin ETFs and licences in every state, but the market structure law has not passed yet.' },
  eu: { name: 'European Union', note: 'Since July 2026 only firms licensed under MiCA may serve EU customers.' },
  gb: { name: 'United Kingdom', note: 'Platforms registered with the FCA serve individuals, and the full regime starts in October 2027.' },
  ch: { name: 'Switzerland', note: 'Banks supervised by FINMA offer Bitcoin to their customers.' },
  sg: { name: 'Singapore', note: 'Service providers licensed by MAS serve residents.' },
  hk: { name: 'Hong Kong', note: '13 platforms licensed by the SFC serve individuals.' },
  jp: { name: 'Japan', note: 'Platforms are registered with the FSA, and Japan classed cryptocurrencies as financial instruments in 2026.' },
  sv: { name: 'El Salvador', note: 'Accepting Bitcoin became optional in 2025 under its deal with the IMF.' },
  tr: { name: 'Turkey', note: 'Platforms work under Capital Markets Board oversight, and final licences have not been issued yet.' },
  pk: { name: 'Pakistan', note: 'A new licensing system in 2026, and no platform has a full licence yet.' },
  in: { name: 'India', note: 'Taxes and anti-money-laundering registration, but no licensing law.' },
  cn: { name: 'China', note: 'A full ban on trading and mining, renewed in 2026.' },
};

const standardEn: Record<string, { name: string; text: string }> = {
  FATF: {
    name: 'Recommendation 15 and the Travel Rule',
    text: 'The global anti-money-laundering standard for virtual assets: platforms are licensed or registered, and every transfer carries the sender and receiver details.',
  },
  'Basel Committee (BIS)': {
    name: 'How banks treat crypto-assets',
    text: 'The capital rules banks apply to their dealings in crypto-assets.',
  },
  IOSCO: {
    name: 'Recommendations for digital asset markets',
    text: '18 recommendations to protect investors: keeping client money separate, preventing conflicts of interest and preventing market manipulation.',
  },
};

const labelsEn = {
  zones: {
    green: { label: 'Green zone', text: 'A clear law and licensing bodies: you buy Bitcoin from platforms licensed in your country.' },
    grey: { label: 'Grey zone', text: 'No ban and no complete law, or warnings only, or a law passed that has not taken effect.' },
    red: { label: 'Red zone', text: 'A ban, a criminal offence, or crackdowns on trading or mining.' },
  },
  trading: { licensed: 'Licensed and regulated', unregulated: 'Unregulated', restricted: 'Restricted', banned: 'Banned' },
  mining: { licensed: 'Under licence', allowed: 'Allowed', unregulated: 'Unregulated', restricted: 'Restricted', banned: 'Banned' },
  banks: { 3: 'Banks cooperate', 2: 'Depends on the bank', 1: 'Banks are cautious' },
  regions: {
    gulf: 'The Gulf, Iraq, Iran and Yemen',
    levant: 'Egypt and the Levant',
    africa: 'North Africa and Sudan',
    world: 'Global markets',
  } as Record<Region, string>,
  etfNote: {
    label: 'The IBIT fund',
    short: 'You may find it at US stock brokers, but it does not let you withdraw real Bitcoin to your cold wallet.',
    long: 'IBIT is a BlackRock fund that tracks the Bitcoin price and trades on the US stock market like any share. In some grey and red countries you can buy it through a stock broker. But you own a share of the fund, not Bitcoin. You cannot withdraw it to your cold wallet or send it on the Bitcoin network, and the fund keeps it with someone else instead of you.',
  },
};

const labelsAr = {
  zones,
  trading: tradingLabel,
  mining: miningLabel,
  banks: banksLabel,
  regions: Object.fromEntries(regions.map((r) => [r.id, r.label])) as Record<Region, string>,
  etfNote,
};

/** The labels for one language. */
export const regLabels = (lang: Lang) => (lang === 'ar' ? labelsAr : labelsEn);

/** When the page was last reviewed, in the page's language. */
export const reviewed = (lang: Lang) => (lang === 'ar' ? REVIEWED.ar : reviewedEn);

/** A country's name and note in the page's language. */
export const countryText = (c: Country, lang: Lang) => {
  if (lang === 'ar') return { name: c.ar, note: c.note };
  const en = countryEn[c.id];
  if (!en) throw new Error(`No English text for the country ${c.id} in src/data/regulation-en.ts`);
  return en;
};

/** The international standards in the page's language. */
export const standardsFor = (lang: Lang) =>
  standards.map((s) => {
    if (lang === 'ar') return s;
    const en = standardEn[s.body];
    if (!en) throw new Error(`No English text for the standard ${s.body} in src/data/regulation-en.ts`);
    return { ...s, ...en };
  });

// Fail the build at once if a country was added without English.
countries.forEach((c) => countryText(c, 'en'));
