// The academy: every track is a free YouTube playlist on our channel.
// Counts were read from YouTube in December 2026.

const list = (id: string) => `https://www.youtube.com/playlist?list=${id}`;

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
        title: 'الدورة التمهيدية لاحتراف البيتكوين',
        text: 'دورة كاملة تبدأ من الصفر: ما هو البيتكوين، وكيف تشتريه وتخزنه وتستخدمه.',
        count: '22 درساً',
        href: list('PLwUKVGBkK--1HlCnG7yUsSgK-QMKAWKnJ'),
        image: 'course',
      },
      {
        title: 'ما هو النقد؟',
        text: 'سلسلة مع د. سيف الدين عمّوص، مؤلف كتاب معيار البيتكوين، عن النقد والفيات وطريقة عمل البيتكوين.',
        count: '6 حلقات',
        href: list('PLwUKVGBkK--0ziV2Ep7d8EYPqel5p6FtS'),
        image: 'saif',
      },
      {
        title: 'طريق البيتكوين',
        text: 'سلسلة قصيرة تشرح لماذا ظهر البيتكوين وما المشكلة التي يحلها.',
        count: '3 حلقات',
        href: list('PLwUKVGBkK--1rpzQEXTVxqzZuDN75CWDQ'),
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
        title: 'شبكة البرق وتطبيقاتها',
        text: 'الدفع السريع بالبيتكوين: كيف تعمل شبكة البرق وما أفضل تطبيقاتها.',
        count: '8 دروس',
        href: list('PLwUKVGBkK--2WsVaETMrKkauxou82aII0'),
        image: 'lightning',
      },
      {
        title: 'مشاكل العملات وتقنية البلوكتشين',
        text: 'لماذا نركز على البيتكوين وحده، وما مشاكل العملات البديلة.',
        count: '13 حلقة',
        href: list('PLwUKVGBkK--3EHPZpBHufMmtz309SR04t'),
      },
    ],
  },
  {
    title: 'كتب وأخبار',
    text: 'محتوى للاستماع والمتابعة الأسبوعية.',
    tracks: [
      {
        title: 'كتاب معيار البيتكوين',
        text: 'الكتاب الصوتي بالعربي، مجاناً.',
        count: '11 حلقة',
        href: list('PLwUKVGBkK--1q9vtr35-PmYRfjif8Szts'),
        image: 'standard',
      },
      {
        title: 'حصاد الأسبوع',
        text: 'ملخصنا الأسبوعي لأهم أخبار البيتكوين.',
        count: '18 حلقة',
        href: list('PLwUKVGBkK--1ZxuhLhQulTFEhSI54gWgz'),
        image: 'digest',
      },
      {
        title: 'مقالات وبودكاست',
        text: 'مقالات مترجمة وحلقات بودكاست للاستماع.',
        count: '76 حلقة',
        href: list('PLwUKVGBkK--283xn4wFTMoSFb-8BzehAS'),
      },
    ],
  },
];

/** The four tracks shown on the home page. */
export const featured: Track[] = [groups[0].tracks[0], groups[1].tracks[0], groups[0].tracks[1], groups[2].tracks[0]];
