// The academy: every track is a free YouTube playlist on our channel.
// Counts were read from YouTube in December 2026.

const list = (id: string) => `https://www.youtube.com/playlist?list=${id}`;
const video = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export interface Track {
  title: string;
  text: string;
  count: string;
  href: string;
  /** A file name in src/assets, without .jpg. */
  image?: string;
}

export interface TrackGroup {
  title: string;
  text: string;
  tracks: Track[];
}

export const groups: TrackGroup[] = [
  {
    title: 'ابدأ من هنا',
    text: 'إذا كنت جديداً على البيتكوين، هذه المسارات تبني لك الأساس.',
    tracks: [
      {
        title: 'ما هو النقد؟',
        text: 'سلسلة مع د. سيف الدين عمّوص، مؤلف كتاب معيار البيتكوين، عن النقد والفيات وطريقة عمل البيتكوين.',
        count: '6 حلقات',
        href: list('PLwUKVGBkK--0ziV2Ep7d8EYPqel5p6FtS'),
        image: 'saif',
      },
      {
        title: 'طريق البيتكوين (أبو أحمد)',
        text: 'بودكاست من 3 أجزاء مع طريق البيتكوين عن التضخم والاقتصاد العالمي.',
        count: '3 حلقات',
        href: list('PLwUKVGBkK--1rpzQEXTVxqzZuDN75CWDQ'),
        image: 'bitcoinway',
      },
      {
        title: 'كتاب معيار البيتكوين',
        text: 'الكتاب الصوتي بالعربي، مجاناً.',
        count: '11 حلقة',
        href: list('PLwUKVGBkK--1q9vtr35-PmYRfjif8Szts'),
        image: 'standard',
      },
      {
        title: 'البيتكوين: تقييم شرعي إسلامي',
        text: 'ورقة بحثية للدكتور عبدالرحمن بن يوسف مانجيرا عن البيتكوين والعملات المشفرة من الناحية الشرعية.',
        count: 'فيديو واحد',
        href: video('5f0ULnPLmds'),
        image: 'sharia-paper',
      },
      {
        title: 'حُجّة صعود البيتكوين',
        text: 'مقالة مسموعة لفوجاي بوياباتي: تحليل أساسي لأسباب صعود البيتكوين.',
        count: 'فيديو واحد',
        href: video('QemIzq8BQ0o'),
        image: 'bullish-case',
      },
    ],
  },
  {
    title: 'التخزين والادخار',
    text: 'كيف تحفظ البيتكوين بنفسك، وكيف تدّخر به على المدى الطويل.',
    tracks: [
      {
        title: 'سلم الوصاية الذاتية',
        text: 'طرق تخزين البيتكوين خطوة بخطوة، من محفظة الهاتف إلى أجهزة التوقيع والتوقيع المتعدد.',
        count: '11 درساً',
        href: list('PLwUKVGBkK--2rqiXl82quRwjNBJcnV4Tj'),
        image: 'custody',
      },
      {
        title: 'الادخار بالبيتكوين 2025',
        text: 'كيف تبني خطة ادخار بالبيتكوين وتلتزم بها.',
        count: '4 حلقات',
        href: list('PLwUKVGBkK--1s-nQm4CmjFncZ0I0I_3b1'),
        image: 'saving',
      },
      {
        title: 'الادخار بالبيتكوين للمتوسطين',
        text: 'كيف تختار تطبيق المحفظة، وتعاين الرسوم والتحويلات. للمستوى المتوسط.',
        count: 'فيديو واحد',
        href: 'https://www.youtube.com/watch?v=zoWMN0brTgU&list=PLwUKVGBkK--1s-nQm4CmjFncZ0I0I_3b1',
        image: 'saving-intermediate',
      },
    ],
  },
  {
    title: 'شروحات الأدوات',
    text: 'شروحات فيديو لأجهزة التوقيع والمحافظ والمنصات التي نذكرها في صفحة الأدوات.',
    tracks: [
      {
        title: 'شرح محفظة Jade',
        text: 'تشغيل جهاز Jade من Blockstream خطوة بخطوة، للمبتدئين في التخزين البارد.',
        count: 'فيديو واحد',
        href: video('PZ8vuO_SCo8'),
        image: 'tut-jade',
      },
      {
        title: 'فتح حساب على كراكن',
        text: 'فتح الحساب وإثبات الهوية وضبط إعدادات الأمان قبل أول عملية شراء.',
        count: 'فيديو واحد',
        href: video('ok2xSaYzN9c'),
        image: 'tut-kraken',
      },
      {
        title: 'Kraken Pro ومحفظة CoinOS',
        text: 'شراء البيتكوين من Kraken Pro، ثم سحبه إلى محفظة البرق CoinOS.',
        count: 'فيديو واحد',
        href: video('D1GauDaDnmc'),
        image: 'tut-kraken-coinos',
      },
      {
        title: 'تشغيل جهاز Passport',
        text: 'تشغيل جهاز Passport من Foundation ووصله بتطبيق Envoy وتطبيق Cypher Box.',
        count: 'فيديو واحد',
        href: video('pxvW_SgWN8w'),
        image: 'tut-passport',
      },
      {
        title: 'محفظة Keystone ولوح الفولاذ',
        text: 'ورشة عمل: تشغيل جهاز Keystone، وتسجيل الكلمات على لوح فولاذي.',
        count: 'فيديو واحد',
        href: video('n4Ttu8C7Pdc'),
        image: 'tut-keystone',
      },
      {
        title: 'مراجعة BitBox02',
        text: 'مراجعة النسخة المخصصة للبيتكوين من جهاز BitBox02.',
        count: 'فيديو واحد',
        href: video('rz51UzSor3I'),
        image: 'tut-bitbox',
      },
      {
        title: 'مراجعة Trezor Safe 5',
        text: 'مراجعة النسخة المخصصة للبيتكوين، ومقارنة مع Trezor Safe 3.',
        count: 'فيديو واحد',
        href: video('4GshDvC_WW0'),
        image: 'tut-trezor',
      },
      {
        title: 'شرح محفظة AQUA',
        text: 'محفظة AQUA للبيتكوين وUSDT، وكيف تشتري البيتكوين بلا منصة تداول.',
        count: 'فيديو واحد',
        href: video('PssWjXRVZX0'),
        image: 'tut-aqua',
      },
    ],
  },
  {
    title: 'التقنية والتعدين',
    text: 'لمن يريد أن يفهم كيف تعمل الشبكة من الداخل.',
    tracks: [
      {
        title: 'تعدين البيتكوين',
        text: 'هل التعدين مربح لك؟ ما الأجهزة التي تحتاجها، وكيف تركّبها وتشغّلها.',
        count: '11 درساً',
        href: list('PLwUKVGBkK--1jDs2NC_DnPsp82SgCr27X'),
        image: 'mining',
      },
      {
        title: 'كيف يعمل البيتكوين تقنياً؟',
        text: 'الحلقة 10 من سلسلة البيتكوين للمبتدئين، عن إثبات العمل.',
        count: 'فيديو واحد',
        href: video('dtIuLkPXy0M'),
        image: 'how-bitcoin-works',
      },
      {
        title: 'كيف يعمل البيتكوين في 4 دقائق',
        text: 'شرح مبسّط وسريع، قبل أن تدخل في التفاصيل التقنية.',
        count: 'فيديو واحد',
        href: video('7NEBuBia3yk'),
        image: 'bitcoin-4-minutes',
      },
      {
        title: 'التعدين وموازنة شبكة الكهرباء',
        text: 'حوار مع محمد آل الشيخ، الرئيس التنفيذي التقني في ديما للطاقة، عن دور التعدين في موازنة شبكة الكهرباء.',
        count: 'فيديو واحد',
        href: video('JLRs6GWtL_w'),
        image: 'mining-grid',
      },
      {
        title: 'عقدة بيتكوين وبرق لاوصائية',
        text: 'تركيب العقدة وتنصيبها، وفتح القنوات، وتمرير المدفوعات، وإدارة السيولة على شبكة البرق.',
        count: 'فيديو واحد',
        href: video('5wyhUu37eg4'),
        image: 'lightning-node',
      },
    ],
  },
  {
    title: 'كتب وأخبار',
    text: 'محتوى للاستماع والمتابعة الأسبوعية.',
    tracks: [
      {
        title: 'مقالات وبودكاست',
        text: 'مقالات مترجمة وحلقات بودكاست للاستماع.',
        count: '76 حلقة',
        href: list('PLwUKVGBkK--283xn4wFTMoSFb-8BzehAS'),
      },
    ],
  },
];

/** The four tracks shown on the home page, picked by title so removing a track never shifts them. */
const byTitle = (title: string): Track => {
  const track = groups.flatMap((g) => g.tracks).find((t) => t.title === title);
  if (!track) throw new Error(`No academy track called ${title}`);
  return track;
};
export const featured: Track[] = ['ما هو النقد؟', 'سلم الوصاية الذاتية', 'الادخار بالبيتكوين 2025', 'تعدين البيتكوين'].map(byTitle);
