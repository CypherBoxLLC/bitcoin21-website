// English words for the Academy tracks. The videos, links, counts and pictures stay in
// src/data/academy.ts; each English entry is found by the track's or group's Arabic title.
// A title missing here stops the build, so no Arabic slips onto an English page.
import { featured, groups, type Track, type TrackGroup } from './academy';
import type { Lang } from './site';

const groupEn: Record<string, { title: string; text: string }> = {
  'ابدأ من هنا': { title: 'Start here', text: 'If you are new to Bitcoin, these tracks build your foundation.' },
  'التخزين والادخار': { title: 'Storage and saving', text: 'How to keep Bitcoin yourself, and how to save in it for the long term.' },
  'شروحات الأدوات': {
    title: 'Tool tutorials',
    text: 'Video tutorials for the signing devices, wallets and platforms we name on the tools page.',
  },
  'التقنية والتعدين': { title: 'Technology and mining', text: 'For anyone who wants to understand how the network works on the inside.' },
  'كتب وأخبار': { title: 'Books and news', text: 'Things to listen to and follow each week.' },
};

const trackEn: Record<string, { title: string; text: string; count: string }> = {
  'ما هو النقد؟': {
    title: 'What is money?',
    text: 'A series with Dr. Saifedean Ammous, author of The Bitcoin Standard, on money, fiat and how Bitcoin works.',
    count: '6 episodes',
  },
  'طريق البيتكوين (أبو أحمد)': {
    title: 'Bitcoin Way (Abu Ahmad)',
    text: 'A 3-part podcast with Bitcoin Way on inflation and the world economy.',
    count: '3 episodes',
  },
  'كتاب معيار البيتكوين': { title: 'The Bitcoin Standard', text: 'The audiobook in Arabic, free.', count: '11 episodes' },
  'البيتكوين: تقييم شرعي إسلامي': {
    title: 'Bitcoin: an Islamic Sharia assessment',
    text: 'A research paper by Dr. Abdulrahman bin Yusuf Mangera on Bitcoin and cryptocurrencies from the Sharia point of view.',
    count: 'One video',
  },
  'حُجّة صعود البيتكوين': {
    title: 'The Bullish Case for Bitcoin',
    text: 'An audio article by Vijay Boyapati: a fundamental analysis of why Bitcoin rises.',
    count: 'One video',
  },
  'سلم الوصاية الذاتية': {
    title: 'The self-custody ladder',
    text: 'Ways to store Bitcoin step by step, from a phone wallet to signing devices and multisig.',
    count: '11 lessons',
  },
  'الادخار بالبيتكوين 2025': {
    title: 'Saving in Bitcoin 2025',
    text: 'How to build a Bitcoin savings plan and stick to it.',
    count: '4 episodes',
  },
  'الادخار بالبيتكوين للمتوسطين': {
    title: 'Saving in Bitcoin, intermediate',
    text: 'How to choose a wallet app, and check fees and transfers. For the intermediate level.',
    count: 'One video',
  },
  'شرح محفظة Jade': {
    title: 'The Jade wallet',
    text: "Setting up Blockstream's Jade step by step, for beginners in cold storage.",
    count: 'One video',
  },
  'فتح حساب على كراكن': {
    title: 'Opening a Kraken account',
    text: 'Opening the account, verifying your identity and setting up security before your first purchase.',
    count: 'One video',
  },
  'Kraken Pro ومحفظة CoinOS': {
    title: 'Kraken Pro and the CoinOS wallet',
    text: 'Buying Bitcoin on Kraken Pro, then withdrawing it to the CoinOS Lightning wallet.',
    count: 'One video',
  },
  'تشغيل جهاز Passport': {
    title: 'Setting up Passport',
    text: "Setting up Foundation's Passport and connecting it to the Envoy app and the Cypher Box app.",
    count: 'One video',
  },
  'محفظة Keystone ولوح الفولاذ': {
    title: 'Keystone and a steel plate',
    text: 'A workshop: setting up Keystone, and recording the words on a steel plate.',
    count: 'One video',
  },
  'مراجعة BitBox02': { title: 'BitBox02 review', text: 'A review of the Bitcoin-only edition of the BitBox02.', count: 'One video' },
  'مراجعة Trezor Safe 5': {
    title: 'Trezor Safe 5 review',
    text: 'A review of the Bitcoin-only edition, compared with the Trezor Safe 3.',
    count: 'One video',
  },
  'شرح محفظة AQUA': {
    title: 'The AQUA wallet',
    text: 'The AQUA wallet for Bitcoin and USDT, and how to buy Bitcoin without an exchange.',
    count: 'One video',
  },
  'تعدين البيتكوين': {
    title: 'Bitcoin mining',
    text: 'Is mining profitable for you? What machines you need, and how to install and run them.',
    count: '11 lessons',
  },
  'كيف يعمل البيتكوين تقنياً؟': {
    title: 'How does Bitcoin work technically?',
    text: 'Episode 10 of the Bitcoin for beginners series, on proof of work.',
    count: 'One video',
  },
  'كيف يعمل البيتكوين في 4 دقائق': {
    title: 'How Bitcoin works in 4 minutes',
    text: 'A quick, simple explanation before you get into the technical details.',
    count: 'One video',
  },
  'التعدين وموازنة شبكة الكهرباء': {
    title: 'Mining and balancing the power grid',
    text: 'A conversation with Mohammed Al-Sheikh, chief technology officer at Dima Energy, on how mining helps balance the power grid.',
    count: 'One video',
  },
  'عقدة بيتكوين وبرق لاوصائية': {
    title: 'A self-custodial Bitcoin and Lightning node',
    text: 'Setting up and installing the node, opening channels, routing payments and managing liquidity on Lightning.',
    count: 'One video',
  },
  'مقالات وبودكاست': { title: 'Articles and podcasts', text: 'Translated articles and podcast episodes to listen to.', count: '76 episodes' },
};

const track = (t: Track): Track => {
  const en = trackEn[t.title];
  if (!en) throw new Error(`No English text for the academy track ${t.title} in src/data/academy-en.ts`);
  return { ...t, ...en };
};

const groupsEn: TrackGroup[] = groups.map((g) => {
  const en = groupEn[g.title];
  if (!en) throw new Error(`No English text for the academy group ${g.title} in src/data/academy-en.ts`);
  return { ...g, ...en, tracks: g.tracks.map(track) };
});

/** The Academy's groups of tracks in the page's language. */
export const groupsFor = (lang: Lang) => (lang === 'ar' ? groups : groupsEn);

/** The four tracks shown on the home page, in the page's language. */
export const featuredFor = (lang: Lang) => (lang === 'ar' ? featured : featured.map(track));
