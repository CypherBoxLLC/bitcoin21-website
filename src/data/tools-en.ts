// English words for the tools page. Levels, uses, labels, links and icons stay in src/data/tools.ts;
// this file holds the English for each Arabic line there. Each group is found by its id and each tool
// by its name (and its mode, when one app shows up twice). A missing entry stops the build, so no
// Arabic slips onto an English page.
import { featured, glossary, groups, ladder, levels, traits, uses, type Level, type Tool, type ToolGroup, type Trait, type Use } from './tools';
import type { Lang } from './site';

/** Tools left out of the English page. */
const leftOut = new Set(['OKX']);

const levelsEn: Record<Level, string> = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };

const usesEn: Record<Use, string> = {
  spend: 'Spending money',
  fast: 'Fast payments over Lightning',
  hot: 'Medium-term storage',
  cold: 'Long-term storage',
  trade: 'Buying and selling',
};

const traitsEn: Record<Trait, string> = {
  self: 'Non-custodial',
  shared: 'Shared custody',
  custodial: 'Custodial',
  kyc: 'ID check required (KYC)',
  nokyc: 'No ID check',
  arab: 'Accepts Arab nationalities',
  hard: 'Hard to use',
  free: 'Free',
  fees: 'Low fees',
  oss: 'Open source',
  offline: 'Key kept offline',
  l1: 'Main network',
  l2: 'Lightning network',
};

const glossaryEn = [
  { term: 'Non-custodial', text: 'You hold the keys, and no one can freeze your balance.' },
  { term: 'Custodial', text: 'The company holds the keys and keeps your balance, like a bank.' },
  { term: 'Shared custody', text: 'A vault with several keys split between you and one or more companies.' },
  { term: 'Key kept offline', text: "It protects you from theft over the internet. It does not protect you from your own mistakes or the company's." },
  { term: 'ID check (KYC)', text: 'The platform asks for a photo of your ID and your face, so your name is tied to every bitcoin you buy there.' },
  { term: 'Main network', text: 'The Bitcoin network itself: the highest security, and higher fees for small amounts.' },
  { term: 'Lightning network', text: 'A network that runs on top of the Bitcoin network: instant payments with very low fees.' },
];

const ladderEn = [
  { title: 'A small amount to spend', text: 'A Lightning wallet on your phone.' },
  { title: 'Medium-term savings', text: 'A hot wallet whose keys you hold.' },
  { title: 'Long-term savings', text: 'A signing device and a steel plate for the words.' },
  { title: 'Large or family savings', text: 'Multisig and an inheritance plan.' },
];

const featuredEn = {
  title: 'One Arabic app for every step',
  text: "Start with Lightning for everyday spending with Strike or CoinOS, then move your savings into vaults whose keys you hold: a self-custodial Lightning vault on Ark, a hot vault from 12 words, and a cold vault that only moves with the signing device's approval. Free and open source, and it works with your own node.",
  disclosure: 'Made by the Bitcoin 21 team.',
  links: { 'موقع التطبيق': 'App website' } as Record<string, string>,
};

const whereEn: Record<string, string> = {
  'هاتف وحاسوب': 'Phone and computer',
  'حاسوب': 'Computer',
  'متصفح Tor': 'Tor Browser',
  'هاتف': 'Phone',
  'المتصفح': 'Web browser',
  'هاتف Android احتياطي': 'Spare Android phone',
  'جهاز': 'Device',
  'أداة': 'Tool',
  'خدمة استشارية': 'Advisory service',
  'جهاز منزلي': 'Home device',
};

const modeEn: Record<string, string> = {
  'جهاز توقيع على Android': 'Signing device on Android',
  'مفتاح في توقيع متعدد': 'A key in a multisig',
  'الخطط المدفوعة': 'Paid plans',
};

const nameEn: Record<string, string> = { 'لوح فولاذي': 'Steel plate' };

type GroupEn = {
  title: string;
  text: string;
  warning?: { title: string; text: string; points: string[]; links?: Record<number, string> };
  /** Tool text by name, or by "name / mode" when one app shows up twice in a group. */
  tools: Record<string, string>;
};

const groupsEn: Record<string, GroupEn> = {
  'tools-exchanges': {
    title: 'Platforms for buying and selling',
    text: 'For buying and selling, and for collecting until the amount grows. Then withdraw it to a wallet whose keys you hold.',
    warning: {
      title: 'A platform is a temporary stop: collect there, then withdraw once the amount grows',
      text: 'A platform is a third party: it holds your balance while it stays there, and it knows your name and every transaction you make. Thieves may hack it, it may go bankrupt or freeze your account, and your data may leak so that scammers learn you own Bitcoin. It puts your safety and privacy at risk if you do not spread the risk and manage your coins well:',
      points: [
        'Do not leave your balance on a platform for long. If you buy small amounts, collect them there until the amount grows, then withdraw it once to a wallet whose keys you hold: every small withdrawal costs you a fee, and small amounts in your wallet cost you higher fees when you spend them later.',
        'Spread the risk: use more than one platform, and do not keep all your money in one place.',
        'A platform that checks your ID ties your name to every address you withdraw to. Manage your coins well: keep what you bought there apart from your other coins, and do not combine them in one transaction.',
        'Protect your account with a two-step verification app, not SMS, and with an email address you use nowhere else.',
      ],
    },
    tools: {
      Rain: 'A platform widely used in the Gulf, where you buy with a local bank transfer.',
      CoinMENA: 'A Bahraini platform licensed in Bahrain and Dubai. Check that it is available in your country.',
      Binance:
        'The largest platform in the world, with a P2P market in local currencies and Lightning withdrawals. It sells many coins other than Bitcoin, so buy Bitcoin and withdraw it.',
      Kraken: 'An established global platform licensed in Abu Dhabi. It takes bank transfers and allows Lightning withdrawals.',
      Bitfinex: 'An established platform for professional traders that allows Lightning withdrawals. It asks for ID for large amounts and for fiat withdrawals.',
      Coinbase: 'A large US platform listed on the stock market, but its services are limited in most Arab countries.',
      Strike: 'Buy, sell and send over Lightning with low fees. Check that it is available in your country.',
    },
  },
  'tools-private': {
    title: 'Buying and spending with more privacy',
    text: 'Alternatives that do not hold your balance, and some never ask for your ID. Sometimes slower, but they protect your privacy more.',
    tools: {
      'Bull Bitcoin':
        'A Bitcoin-only platform that sends what you buy straight to your wallet, so it never holds your balance. Available only in Canada, Europe, Mexico and Costa Rica.',
      Bisq: 'A decentralised peer-to-peer market that runs on your computer over Tor and does not ask for your ID. Slower and harder, but more private.',
      RoboSats: 'Peer-to-peer buying and selling over Lightning, with no account and no ID check.',
      Bitrefill: 'Spend Bitcoin on gift cards and phone top-ups over Lightning, with no ID check for small amounts.',
    },
  },
  'tools-lightning': {
    title: 'Lightning wallets',
    text: 'For small everyday payments: instant, with very low fees.',
    tools: {
      'Cypher Box': 'A Lightning account with Strike or CoinOS for spending, and a Lightning vault on Ark whose keys you hold.',
      'Wallet of Satoshi': 'The simplest Lightning wallet. The company holds the balance, so keep only a small amount in it.',
      Blink: 'An easy, open-source Lightning wallet. The company holds the balance.',
      CoinOS: 'A Lightning wallet that runs in the browser with nothing to install. The service holds the balance.',
      Phoenix: 'A Lightning wallet whose keys you hold, where the app manages the channels for you.',
      AQUA: 'Bitcoin, Liquid and Lightning together in one app whose keys you hold.',
      Zeus: 'For advanced users: connect it to your own node, or run a Lightning node inside the phone.',
    },
  },
  'tools-hot': {
    title: 'Hot wallets',
    text: 'Wallets on your phone whose keys you hold. Good for medium savings, not for large amounts.',
    tools: {
      'Cypher Box': 'A complete Arabic app: Lightning for spending, a hot vault, and a cold vault with a signing device.',
      BlueWallet: 'A wallet on the Bitcoin network that can also watch your cold wallet.',
    },
  },
  'tools-desktop': {
    title: 'Computer wallets',
    text: 'Full control over every transaction, and they work with signing devices.',
    tools: {
      Sparrow: 'The most capable Bitcoin wallet for the computer: signing devices, multisig and your own node.',
      Electrum: 'One of the oldest Bitcoin wallets, light and compatible with signing devices.',
    },
  },
  'tools-signers': {
    title: 'Signing devices',
    text: 'Devices that keep your keys away from the internet. This is where your long-term savings belong.',
    warning: {
      title: 'A warning before you buy a signing device',
      text: 'A signing device on its own means you trust the company that made it and everyone who shipped it to you. Do not put your savings on it before you add layers that protect you from the company itself:',
      points: [
        'Add a passphrase: an extra password that makes a wallet no one else knows, even if someone gets your words.',
        'Make your words from your own dice rolls, then check them in an independent calculator that has nothing to do with the company, so you do not rely on the device for randomness.',
        'For large amounts, use multisig with devices from different companies, so one company\'s mistake is not enough to steal your savings.',
        'Buy the device straight from the maker, not from a reseller or a general online store. Or use an everyday device that the seller does not know will become a wallet, such as an Android phone or a Raspberry Pi, which makes it hard to target with supply-chain attacks.',
      ],
      links: { 1: 'The EntropyLab calculator guide' },
    },
    tools: {
      'Cypher Box / جهاز توقيع على Android':
        'Offline Seed-Signing on an ordinary Android phone, which is hard to target with supply-chain attacks. It makes your words from dice rolls, signs only while the phone is cut off from the internet, and wipes the words after every signature. It also works as one key in a multisig.',
      'Blockstream Jade': 'A well-priced device that signs by cable or by camera while it stays offline.',
      Trezor: 'One of the best-known signing devices, and one of the easiest for beginners.',
      BitBox02: 'A simple Swiss device, with a Bitcoin-only edition.',
      Keystone: 'A large screen, and it signs through QR codes with no cable at all.',
      'Foundation Passport': 'Fully cut off from the network. It signs through the camera or a memory card.',
      COLDCARD: 'Bitcoin only, with advanced security options, and it signs while offline.',
      SeedSigner:
        'You build it yourself from a Raspberry Pi and common parts, so it is hard to target with supply-chain attacks, and it keeps no key once it is switched off.',
    },
  },
  'tools-plates': {
    title: 'Plates for your words',
    text: 'Record your recovery words on steel, so fire and water cannot destroy them.',
    tools: {
      'لوح فولاذي': 'You engrave or punch the words into a steel plate. The cheapest and strongest way.',
      Billfodl: 'A steel plate where you slot in the letters of your words yourself.',
      'Cryptosteel Capsule': 'A small steel tube that holds the letters of your words.',
    },
  },
  'tools-multisig': {
    title: 'Multisig and inheritance',
    text: 'For large amounts and for families: the money only moves with more than one key from different companies, and it reaches your heirs after you.',
    tools: {
      'Cypher Box / مفتاح في توقيع متعدد': 'Make an Android phone in Offline Seed-Signing mode one key in a multisig run by Nunchuk or Sparrow.',
      Nunchuk: 'Multisig with an inheritance plan your family uses to reach your savings.',
    },
  },
  'tools-collab': {
    title: 'Collaborative custody',
    text: 'For large amounts, for anyone who does not want to hold every key alone: a company holds one key in your multisig and helps with setup, recovery and inheritance, but cannot move your money on its own. Read on each card how many keys you hold. These are paid subscription services.',
    tools: {
      Casa: 'A vault of 3 or 5 keys: you hold most of them, and Casa holds one key that signs with you if you lose one of yours. It includes an inheritance plan. It supports coins other than Bitcoin, so use it for Bitcoin only.',
      Onramp:
        'Custody across 3 institutions: Onramp, BitGo and CoinCover hold the three keys, and the money only moves with two of them agreeing and with your permission. You hold no key, so this is spread-out custodial storage, not self-custody.',
      'The Bitcoin Adviser':
        'An adviser who works with you: one key with you, one with the adviser, and one with the vault company (Unchained or Theya). Your money only moves with one of their signatures, and the two companies together can move it without your key. They write an inheritance plan with you and test it with your family.',
      'Nunchuk / الخطط المدفوعة':
        'On the paid plans Nunchuk holds one key in your wallet (2 of 3, or 2 of 4 with an inheritance key) and helps you recover. It does not ask for ID.',
    },
  },
  'tools-nodes': {
    title: 'Ready-made nodes',
    text: 'Your own node checks everything itself, so no one learns your addresses and balance.',
    tools: {
      Umbrel: 'A ready-made device or system that runs a Bitcoin and Lightning node at the press of a button.',
      MyNode: 'A ready-made node system on a small device, with a simple screen to run your Bitcoin and Lightning node.',
    },
  },
};

const need = <T,>(value: T | undefined, what: string): T => {
  if (value === undefined) throw new Error(`No English text for ${what} in src/data/tools-en.ts`);
  return value;
};

const toolEn = (t: Tool, g: GroupEn, groupId: string): Tool => {
  const key = t.mode ? `${t.name} / ${t.mode}` : t.name;
  return {
    ...t,
    name: nameEn[t.name] ?? t.name,
    mode: t.mode ? need(modeEn[t.mode], `the mode ${t.mode}`) : undefined,
    where: need(whereEn[t.where], `the place ${t.where}`),
    text: need(g.tools[key], `the tool ${key} in ${groupId}`),
  };
};

const englishGroups: ToolGroup[] = groups.map((g) => {
  const en = need(groupsEn[g.id], `the group ${g.id}`);
  return {
    ...g,
    title: en.title,
    text: en.text,
    warning: g.warning && {
      title: need(en.warning, `the warning in ${g.id}`).title,
      text: en.warning!.text,
      points: g.warning.points.map((pt, i) => ({
        text: need(en.warning!.points[i], `point ${i + 1} of the warning in ${g.id}`),
        link: pt.link && {
          label: need(en.warning!.links?.[i], `the link in point ${i + 1} of ${g.id}`),
          href: `/en${pt.link.href}`,
        },
      })),
    },
    tools: g.tools.filter((t) => !leftOut.has(t.name)).map((t) => toolEn(t, en, g.id)),
  };
});

const english = {
  levels: levelsEn,
  uses: usesEn,
  traits: traitsEn,
  glossary: glossaryEn,
  ladder: ladder.map((s, i) => ({ ...s, ...need(ladderEn[i], `ladder step ${s.step}`) })),
  featured: {
    ...featured,
    title: featuredEn.title,
    text: featuredEn.text,
    disclosure: featuredEn.disclosure,
    links: featured.links.map((l) => ({ ...l, label: featuredEn.links[l.label] ?? l.label })),
  },
  groups: englishGroups,
  /** Between items of a list: an Arabic comma or an English one. */
  comma: ', ',
};

const arabic = { levels, uses, traits, glossary, ladder, featured, groups, comma: '، ' };

/** Everything the tools page shows, in the page's language. */
export const toolsFor = (lang: Lang) => (lang === 'ar' ? arabic : english);
