// Facts used on more than one page: addresses, channels, numbers and the team.

export type Lang = 'ar' | 'en';

export const SITE = {
  url: 'https://bitcoin21.io',
  email: 'info@bitcoin21.io',
  handle: '@bitcoin21_ar',
  x: 'https://x.com/Bitcoin21_ar',
  youtube: 'https://www.youtube.com/@Bitcoin21_ar',
  telegram: 'https://t.me/BarqNet',
  statsDate: { ar: 'ديسمبر 2026', en: 'December 2026' },
};

export const channels = [
  { name: 'X', href: SITE.x },
  { name: 'YouTube', href: SITE.youtube },
  { name: 'Telegram', href: SITE.telegram },
  { name: 'Instagram', href: 'https://www.instagram.com/bitcoin21_ar/' },
  { name: 'Apple Podcasts', href: 'https://podcasts.apple.com/us/podcast/%D8%A8%D9%8A%D8%AA%D9%83%D9%88%D9%8A%D9%86-21/id1633922513' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/bitcoin21ar/' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@bitcoin21_ar' },
  { name: 'Facebook', href: 'https://www.facebook.com/bitcoin21ar' },
];

export const nav = {
  ar: [
    { label: 'الأكاديمية', href: '/academy/' },
    { label: 'الاستشارات', href: '/consulting/' },
    { label: 'القوانين', href: '/regulation/' },
    { label: 'الرعاية', href: '/sponsors/' },
    { label: 'من نحن', href: '/about/' },
  ],
  en: [
    { label: 'Academy', href: '/en/academy/' },
    { label: 'Consulting', href: '/en/consulting/' },
    { label: 'Regulation', href: '/en/regulation/' },
    { label: 'Sponsors', href: '/en/sponsors/' },
    { label: 'About', href: '/en/about/' },
  ],
};

/** The same page in the given language: the English site is the Arabic one with /en in front. */
export const pathFor = (lang: Lang, path: string) => (lang === 'en' ? `/en${path}` : path);
/** The other language's copy of an Arabic path, for the language switch. */
export const altFor = (lang: Lang, path: string) => (lang === 'en' ? path : `/en${path}`);

/** What we cover, the same four rows as the sponsor kit. */
export const coverage = {
  ar: [
    { title: 'الأخبار والاقتصاد الكلي', text: 'أخبار البيتكوين كل يوم، ننقلها بحياد ومن دون تهويل، والسياسة النقدية التي تحرك السوق' },
    { title: 'الأبحاث', text: 'أبحاث عميقة عن الوصاية والتعدين وشبكة البرق والتنظيم' },
    { title: 'المراجعات', text: 'شركات وخدمات وصائية وتطبيقات ومنتجات، نقيّمها باستقلال' },
    { title: 'السلاسل الطويلة', text: 'مع د. سيف الدين عمّوص، وكتاب معيار البيتكوين بالعربي' },
  ],
  en: [
    { title: 'News and macro', text: 'Daily Bitcoin news, reported neutrally and without hype, and the monetary policy that moves the market' },
    { title: 'Research', text: 'In-depth work on custody, mining, Lightning and regulation' },
    { title: 'Reviews', text: 'Companies, custodians, apps and products, assessed independently' },
    { title: 'Long-form series', text: 'With Dr. Saifedean Ammous, and The Bitcoin Standard in Arabic' },
  ],
};

export const team = {
  ar: [
    {
      id: 'basem',
      name: 'باسم',
      role: 'مؤسس',
      text: 'مهندس نظم طاقة ومصمم تطبيق محفظة Cypher Box. مختص في هندسة الشبكات والأمن الرقمي والتعليم والتطوير مفتوح المصدر.',
    },
    {
      id: 'nasser',
      name: 'ناصر',
      role: 'شريك مؤسس',
      text: 'أكثر من 4 سنوات خبرة في البيتكوين: الوصاية الذاتية وإدارة المعاملات وصناعة المحتوى التعليمي.',
    },
    {
      id: 'sooly',
      name: 'سولي',
      role: 'مستشار أعمال',
      text: 'مؤسس شركة NeoWealth التي تساعد الأفراد ذوي الملاءة المالية العالية والمكاتب العائلية والشركات في الشرق الأوسط وأفريقيا على استخدام البيتكوين.',
    },
    {
      id: 'majd',
      name: 'الدكتور مجد',
      role: 'التسويق والتواصل',
      text: 'طبيب، ويدير قسم التسويق والتواصل الاجتماعي في بيتكوين 21.',
    },
  ],
  en: [
    {
      id: 'basem',
      name: 'Basem',
      role: 'Founder',
      text: 'A power systems engineer and the designer of the Cypher Box wallet app. He works in network engineering, digital security, education and open-source development.',
    },
    {
      id: 'nasser',
      name: 'Nasser',
      role: 'Co-founder',
      text: 'More than 4 years of experience in Bitcoin: self-custody, managing transactions and making educational content.',
    },
    {
      id: 'sooly',
      name: 'Sooly',
      role: 'Business adviser',
      text: 'Founder of NeoWealth, which helps high-net-worth individuals, family offices and companies in the Middle East and Africa use Bitcoin.',
    },
    {
      id: 'majd',
      name: 'Dr. Majd',
      role: 'Marketing and communications',
      text: 'A medical doctor who runs marketing and social media at Bitcoin 21.',
    },
  ],
};
