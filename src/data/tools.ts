// The tools we recommend, shown at the top of the academy (src/components/Tools.astro).
// Each tool has a level, what it is good for and a few plain facts (custody, open source, layer).
// We take no commission from any company listed here. Links go to each tool's own website.

export type Level = 'beginner' | 'intermediate' | 'advanced';
export type Use = 'spend' | 'fast' | 'hot' | 'cold' | 'trade';
export type Trait = 'self' | 'shared' | 'custodial' | 'kyc' | 'nokyc' | 'arab' | 'hard' | 'free' | 'fees' | 'oss' | 'offline' | 'l1' | 'l2';

export const levels: Record<Level, string> = {
  beginner: 'مبتدئ',
  intermediate: 'متوسط',
  advanced: 'متقدم',
};

export const uses: Record<Use, string> = {
  spend: 'مبلغ للإنفاق',
  fast: 'إرسال واستقبال سريع عبر البرق',
  hot: 'تخزين متوسط المدى',
  cold: 'تخزين طويل المدى',
  trade: 'الشراء والبيع',
};

export const traits: Record<Trait, string> = {
  self: 'لاوصائي',
  shared: 'حفظ مشترك',
  custodial: 'وصائي',
  kyc: 'تطلب إثبات الهوية (KYC)',
  nokyc: 'بلا إثبات هوية',
  arab: 'تقبل الجنسيات العربية',
  hard: 'صعب الاستخدام',
  free: 'مجاني',
  fees: 'رسوم منخفضة',
  oss: 'مفتوح المصدر',
  offline: 'مفتاح معزول عن الإنترنت',
  l1: 'الشبكة الرئيسية',
  l2: 'شبكة البرق',
};

/** What each label means, shown under the filters. */
export const glossary: { term: string; text: string }[] = [
  { term: 'لاوصائي', text: 'أنت تملك المفاتيح، ولا يستطيع أحد تجميد رصيدك.' },
  { term: 'وصائي', text: 'الشركة تملك المفاتيح وتحفظ رصيدك عندها، مثل البنك.' },
  { term: 'حفظ مشترك', text: 'تحمل مفتاحاً واحداً من 3، والباقي عند شركتين: لا أحد يحرّك المال وحده، ولا أنت.' },
  { term: 'مفتاح معزول عن الإنترنت', text: 'يحميك من السرقة عن بُعد، ولا يحميك من أخطائك أو من أخطاء الشركة.' },
  { term: 'إثبات الهوية (KYC)', text: 'تطلب المنصة صورة هويتك ووجهك، فيرتبط اسمك بكل بيتكوين تشتريه منها.' },
  { term: 'الشبكة الرئيسية', text: 'شبكة البيتكوين نفسها: أعلى أمان، ورسوم أعلى للمبالغ الصغيرة.' },
  { term: 'شبكة البرق', text: 'شبكة تعمل فوق شبكة البيتكوين: دفعات فورية برسوم منخفضة جداً.' },
];

/** The four steps, from a little spending money to the family's savings. */
export const ladder: { step: string; title: string; text: string; href: string }[] = [
  { step: '1', title: 'مبلغ صغير للإنفاق', text: 'محفظة برق على هاتفك.', href: '#tools-lightning' },
  { step: '2', title: 'مدخرات متوسطة المدى', text: 'محفظة ساخنة تملك مفاتيحها.', href: '#tools-hot' },
  { step: '3', title: 'مدخرات طويلة المدى', text: 'جهاز توقيع ولوح فولاذي للكلمات.', href: '#tools-signers' },
  { step: '4', title: 'ثروة كبيرة أو للعائلة', text: 'توقيع متعدد وخطة توريث.', href: '#tools-multisig' },
];

export interface Tool {
  name: string;
  /** Which part of the app this card is about, when one app shows up in several groups. */
  mode?: string;
  /** A file in src/assets/apps (without the extension), or none for a letter tile. */
  icon?: string;
  /** The icon is a dark mark on a clear background and needs a white tile in dark mode. */
  plate?: boolean;
  where: string;
  text: string;
  level: Level[];
  use: Use[];
  traits: Trait[];
  href?: string;
  /** Our own tutorial for this tool on YouTube. */
  video?: string;
}

export interface ToolGroup {
  id: string;
  title: string;
  text: string;
  /** A warning shown before the tools of this group. */
  warning?: { title: string; text: string; points: { text: string; link?: { label: string; href: string } }[] };
  tools: Tool[];
}

export const featured = {
  name: 'Cypher Box',
  icon: 'cypherbox',
  title: 'تطبيق عربي واحد لكل خطوة',
  text: 'ابدأ بالبرق للإنفاق اليومي مع Strike أو CoinOS، ثم انقل مدخراتك إلى خزائن تملك مفاتيحها: خزنة برق لاوصائية على Ark، وخزنة ساخنة من 12 كلمة، وخزنة باردة لا تتحرك إلا بموافقة جهاز التوقيع. مجاني ومفتوح المصدر، ويعمل مع عقدتك الخاصة.',
  level: ['beginner', 'intermediate', 'advanced'] as Level[],
  use: ['spend', 'fast', 'hot', 'cold'] as Use[],
  traits: ['custodial', 'self', 'free', 'fees', 'oss', 'l1', 'l2'] as Trait[],
  disclosure: 'من تطوير فريق بيتكوين 21.',
  links: [
    { label: 'App Store', href: 'https://apps.apple.com/us/app/cypher-box/id6752903978' },
    { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=io.cypherbox.btc' },
    { label: 'موقع التطبيق', href: 'https://cypherbox.io/' },
  ],
};

export const groups: ToolGroup[] = [
  {
    id: 'tools-exchanges',
    title: 'منصات الشراء والبيع',
    text: 'للشراء والبيع، وللتجميع حتى يكبر المبلغ. ثم اسحبه إلى محفظة تملك مفاتيحها.',
    warning: {
      title: 'المنصة محطة مؤقتة: اجمع فيها، ثم اسحب حين يكبر المبلغ',
      text: 'المنصة طرف ثالث: تحفظ رصيدك ما دام عندها، وتعرف اسمك وكل عملية تقوم بها. قد يخترقها اللصوص، أو تُفلس، أو تجمّد حسابك، وقد تتسرّب بياناتك فيعرف المحتالون أنك تملك بيتكوين. هي خطر على أمانك وخصوصيتك إذا لم توزّع المخاطر ولم تُحسن إدارة عملاتك:',
      points: [
        { text: 'لا تترك رصيدك في المنصة طويلًا. إن كنت تشتري مبالغ صغيرة، فاجمعها فيها حتى يكبر المبلغ، ثم اسحبه مرة واحدة إلى محفظة تملك مفاتيحها: كل سحب صغير يكلّفك رسومًا، والمبالغ الصغيرة في محفظتك تكلّفك رسومًا أعلى حين تنفقها لاحقًا.' },
        { text: 'وزّع المخاطر: استخدم أكثر من منصة، ولا تضع كل مالك في مكان واحد.' },
        { text: 'المنصة التي تطلب إثبات الهوية تربط اسمك بكل عنوان تسحب إليه. أحسن إدارة عملاتك: افصل ما اشتريته منها عن باقي عملاتك، ولا تجمعها في معاملة واحدة.' },
        { text: 'احمِ حسابك بتطبيق للتحقق بخطوتين، لا برسائل SMS، وبريد لا تستخدمه في مكان آخر.' },
      ],
    },
    tools: [
      {
        name: 'Rain',
        icon: 'rain',
        where: 'هاتف وحاسوب',
        text: 'منصة منتشرة في الخليج، تشتري منها بالتحويل البنكي المحلي.',
        level: ['beginner'],
        use: ['trade'],
        traits: ['custodial', 'kyc', 'arab', 'l1'],
        href: 'https://www.rain.com/',
      },
      {
        name: 'CoinMENA',
        icon: 'coinmena',
        where: 'هاتف وحاسوب',
        text: 'منصة بحرينية مرخّصة في البحرين ودبي. تأكد أنها متاحة في بلدك.',
        level: ['beginner'],
        use: ['trade'],
        traits: ['custodial', 'kyc', 'arab', 'l1'],
        href: 'https://www.coinmena.com/',
      },
      {
        name: 'Binance',
        icon: 'binance',
        where: 'هاتف وحاسوب',
        text: 'أكبر منصة في العالم، وفيها سوق P2P بالعملات المحلية وسحب عبر البرق. تبيع عملات كثيرة غير البيتكوين، فاشترِ البيتكوين واسحبه.',
        level: ['beginner'],
        use: ['trade', 'fast'],
        traits: ['custodial', 'kyc', 'arab', 'fees', 'l1', 'l2'],
        href: 'https://www.binance.com/',
      },
      {
        name: 'OKX',
        icon: 'okx',
        where: 'هاتف وحاسوب',
        text: 'منصة عالمية كبيرة مرخّصة في دبي، وتسمح بالسحب عبر البرق.',
        level: ['beginner'],
        use: ['trade', 'fast'],
        traits: ['custodial', 'kyc', 'arab', 'fees', 'l1', 'l2'],
        href: 'https://www.okx.com/',
      },
      {
        name: 'Kraken',
        video: 'https://www.youtube.com/watch?v=ok2xSaYzN9c',
        icon: 'kraken',
        where: 'هاتف وحاسوب',
        text: 'منصة عالمية قديمة مرخّصة في أبوظبي، تقبل التحويل البنكي وتسمح بالسحب عبر البرق.',
        level: ['beginner'],
        use: ['trade', 'fast'],
        traits: ['custodial', 'kyc', 'arab', 'l1', 'l2'],
        href: 'https://www.kraken.com/',
      },
      {
        name: 'Bitfinex',
        icon: 'bitfinex',
        where: 'هاتف وحاسوب',
        text: 'منصة قديمة للمتداولين المحترفين، تسمح بالسحب عبر البرق. تطلب إثبات الهوية للمبالغ الكبيرة ولسحب الفيات.',
        level: ['advanced'],
        use: ['trade', 'fast'],
        traits: ['custodial', 'kyc', 'l1', 'l2'],
        href: 'https://www.bitfinex.com/',
      },
      {
        name: 'Coinbase',
        icon: 'coinbase',
        where: 'هاتف وحاسوب',
        text: 'منصة أمريكية كبيرة مدرجة في البورصة، لكن خدماتها محدودة في معظم الدول العربية.',
        level: ['beginner'],
        use: ['trade'],
        traits: ['custodial', 'kyc', 'l1', 'l2'],
        href: 'https://www.coinbase.com/',
      },
      {
        name: 'Strike',
        icon: 'strike',
        where: 'هاتف وحاسوب',
        text: 'تشتري وتبيع وترسل عبر البرق برسوم منخفضة. تأكد أنها متاحة في بلدك.',
        level: ['beginner'],
        use: ['trade', 'spend', 'fast'],
        traits: ['custodial', 'kyc', 'fees', 'l1', 'l2'],
        href: 'https://strike.me/',
      },
    ],
  },
  {
    id: 'tools-private',
    title: 'شراء وإنفاق بخصوصية أعلى',
    text: 'بدائل لا تحفظ رصيدك، وبعضها لا يطلب هويتك أبداً. أبطأ أحياناً، لكنها تحمي خصوصيتك أكثر.',
    tools: [
      {
        name: 'Bull Bitcoin',
        icon: 'bullbitcoin',
        where: 'هاتف وحاسوب',
        text: 'منصة للبيتكوين فقط ترسل ما تشتريه مباشرة إلى محفظتك، فلا تحفظ رصيدك. متاحة في كندا وأوروبا والمكسيك وكوستاريكا فقط.',
        level: ['beginner', 'intermediate'],
        use: ['trade'],
        traits: ['self', 'kyc', 'l1', 'l2'],
        href: 'https://www.bullbitcoin.com/',
      },
      {
        name: 'Bisq',
        icon: 'bisq',
        where: 'حاسوب',
        text: 'سوق لامركزي بين الأفراد يعمل على حاسوبك عبر Tor، ولا يطلب هويتك. أبطأ وأصعب، لكنه أكثر خصوصية.',
        level: ['advanced'],
        use: ['trade'],
        traits: ['self', 'nokyc', 'arab', 'oss', 'l1'],
        href: 'https://bisq.network/',
      },
      {
        name: 'RoboSats',
        icon: 'robosats',
        where: 'متصفح Tor',
        text: 'شراء وبيع بين الأفراد عبر البرق، بلا حساب ولا إثبات هوية.',
        level: ['intermediate', 'advanced'],
        use: ['trade', 'fast'],
        traits: ['self', 'nokyc', 'arab', 'oss', 'l2'],
        href: 'https://learn.robosats.org/',
      },
      {
        name: 'Bitrefill',
        icon: 'bitrefill',
        where: 'هاتف وحاسوب',
        text: 'أنفق البيتكوين على بطاقات الهدايا وشحن رصيد الهاتف عبر البرق، بلا إثبات هوية للمبالغ الصغيرة.',
        level: ['beginner'],
        use: ['spend', 'fast'],
        traits: ['nokyc', 'arab', 'l1', 'l2'],
        href: 'https://www.bitrefill.com/',
      },
    ],
  },
  {
    id: 'tools-lightning',
    title: 'محافظ البرق',
    text: 'للدفع اليومي بمبالغ صغيرة: فورية ورسومها منخفضة جداً.',
    tools: [
      {
        name: 'Cypher Box',
        icon: 'cypherbox',
        where: 'هاتف',
        text: 'حساب برق مع Strike أو CoinOS للإنفاق، وخزنة برق على Ark تملك مفاتيحها.',
        level: ['beginner', 'intermediate'],
        use: ['spend', 'fast'],
        traits: ['custodial', 'self', 'free', 'fees', 'oss', 'l2'],
        href: 'https://cypherbox.io/',
      },
      {
        name: 'Wallet of Satoshi',
        icon: 'wos',
        where: 'هاتف',
        text: 'أبسط محفظة برق. الرصيد عند الشركة، فاحفظ فيها مبلغاً صغيراً فقط.',
        level: ['beginner'],
        use: ['spend', 'fast'],
        traits: ['custodial', 'free', 'fees', 'l2'],
        href: 'https://www.walletofsatoshi.com/',
      },
      {
        name: 'Blink',
        icon: 'blink',
        where: 'هاتف',
        text: 'محفظة برق سهلة ومفتوحة المصدر. الرصيد عند الشركة.',
        level: ['beginner'],
        use: ['spend', 'fast'],
        traits: ['custodial', 'free', 'fees', 'oss', 'l2'],
        href: 'https://www.blink.sv/',
      },
      {
        name: 'CoinOS',
        video: 'https://www.youtube.com/watch?v=D1GauDaDnmc',
        icon: 'coinos',
        plate: true,
        where: 'المتصفح',
        text: 'محفظة برق تعمل من المتصفح بلا تثبيت. الرصيد عند الخدمة.',
        level: ['beginner'],
        use: ['spend', 'fast'],
        traits: ['custodial', 'free', 'fees', 'oss', 'l2'],
        href: 'https://coinos.io/',
      },
      {
        name: 'Phoenix',
        icon: 'phoenix',
        where: 'هاتف',
        text: 'محفظة برق تملك مفاتيحها، والتطبيق يدير القنوات عنك.',
        level: ['intermediate'],
        use: ['spend', 'fast'],
        traits: ['hard', 'self', 'free', 'fees', 'oss', 'l1', 'l2'],
        href: 'https://phoenix.acinq.co/',
      },
      {
        name: 'AQUA',
        video: 'https://www.youtube.com/watch?v=PssWjXRVZX0',
        icon: 'aqua',
        where: 'هاتف',
        text: 'تجمع شبكة البيتكوين وLiquid والبرق في تطبيق واحد تملك مفاتيحه.',
        level: ['intermediate'],
        use: ['spend', 'fast', 'hot'],
        traits: ['self', 'free', 'fees', 'oss', 'l1', 'l2'],
        href: 'https://aqua.net/',
      },
      {
        name: 'Zeus',
        icon: 'zeus',
        where: 'هاتف',
        text: 'للمتقدمين: تربطها بعقدتك الخاصة، أو تشغّل عقدة برق داخل الهاتف.',
        level: ['advanced'],
        use: ['spend', 'fast'],
        traits: ['hard', 'self', 'free', 'oss', 'l2'],
        href: 'https://zeusln.com/',
      },
    ],
  },
  {
    id: 'tools-hot',
    title: 'المحافظ الساخنة',
    text: 'محافظ على هاتفك تملك مفاتيحها. مناسبة لمدخرات متوسطة، لا للمبالغ الكبيرة.',
    tools: [
      {
        name: 'Cypher Box',
        icon: 'cypherbox',
        where: 'هاتف',
        text: 'تطبيق عربي متكامل: برق للإنفاق، وخزنة ساخنة، وخزنة باردة مع جهاز توقيع.',
        level: ['beginner', 'intermediate', 'advanced'],
        use: ['spend', 'fast', 'hot', 'cold'],
        traits: ['self', 'free', 'fees', 'oss', 'l1', 'l2'],
        href: 'https://cypherbox.io/',
      },
      {
        name: 'BlueWallet',
        icon: 'bluewallet',
        where: 'هاتف',
        text: 'محفظة على شبكة البيتكوين، ويمكنها أيضاً مراقبة محفظتك الباردة.',
        level: ['beginner'],
        use: ['hot'],
        traits: ['hard', 'self', 'free', 'oss', 'l1'],
        href: 'https://bluewallet.io/',
      },
    ],
  },
  {
    id: 'tools-desktop',
    title: 'محافظ الحاسوب',
    text: 'تحكم كامل في كل معاملة، وتعمل مع أجهزة التوقيع.',
    tools: [
      {
        name: 'Sparrow',
        icon: 'sparrow',
        where: 'حاسوب',
        text: 'أقوى محفظة حاسوب للبيتكوين: أجهزة التوقيع، والتوقيع المتعدد، وعقدتك الخاصة.',
        level: ['advanced'],
        use: ['hot', 'cold'],
        traits: ['hard', 'self', 'free', 'oss', 'l1'],
        href: 'https://sparrowwallet.com/',
      },
      {
        name: 'Electrum',
        icon: 'electrum',
        where: 'حاسوب',
        text: 'من أقدم محافظ البيتكوين، خفيفة وتعمل مع أجهزة التوقيع.',
        level: ['intermediate', 'advanced'],
        use: ['hot', 'cold'],
        traits: ['hard', 'self', 'free', 'oss', 'l1'],
        href: 'https://electrum.org/',
      },
    ],
  },
  {
    id: 'tools-signers',
    title: 'أجهزة التوقيع',
    text: 'أجهزة تحفظ مفاتيحك بعيداً عن الإنترنت. هنا مكان مدخراتك طويلة المدى.',
    warning: {
      title: 'تحذير قبل أن تشتري جهاز توقيع',
      text: 'جهاز التوقيع وحده يعني أنك تثق بالشركة التي صنعته وبكل من نقله إليك. لا تضع فيه مدخراتك قبل أن تضيف طبقات تحميك من الشركة نفسها:',
      points: [
        { text: 'أضف عبارة مرور (Passphrase): كلمة سرّ إضافية تصنع محفظة لا يعرفها أحد غيرك، حتى لو وصل أحد إلى الكلمات.' },
        {
          text: 'اصنع كلماتك من رميات النرد بنفسك، ثم تحقّق منها في حاسبة مستقلة لا علاقة لها بالشركة، فلا تعتمد على عشوائية الجهاز.',
          link: { label: 'دليل حاسبة EntropyLab', href: '/academy/html-calculator/' },
        },
        { text: 'للمبالغ الكبيرة، استخدم توقيعاً متعدداً بأجهزة من شركات مختلفة، فلا يكفي خطأ شركة واحدة لسرقة مدخراتك.' },
        { text: 'اشترِ الجهاز من الشركة المصنّعة مباشرة، لا من وسيط أو متجر إلكتروني عام. أو استخدم جهازاً عاماً لا يعرف بائعه أنه سيصبح محفظة، مثل هاتف Android أو Raspberry Pi، فيصعب استهدافه بهجمات سلاسل التوريد.' },
      ],
    },
    tools: [
      {
        name: 'Cypher Box',
        mode: 'جهاز توقيع على Android',
        icon: 'cypherbox',
        where: 'هاتف Android احتياطي',
        text: 'وضع التوقيع المعزول على هاتف Android عادي، يصعب استهدافه بهجمات سلاسل التوريد. يصنع كلماتك من رميات النرد، ولا يوقّع إلا والهاتف معزول عن الإنترنت، ويمسح الكلمات بعد كل توقيع. ويصلح أيضاً مفتاحاً في توقيع متعدد.',
        level: ['intermediate'],
        use: ['cold'],
        traits: ['self', 'free', 'oss', 'offline', 'l1'],
        href: 'https://cypherbox.io/',
      },
      {
        name: 'Blockstream Jade',
        video: 'https://www.youtube.com/watch?v=PZ8vuO_SCo8',
        icon: 'blockstream',
        where: 'جهاز',
        text: 'جهاز بسعر مناسب، يوقّع بالكابل أو بالكاميرا وهو معزول عن الإنترنت.',
        level: ['beginner'],
        use: ['cold'],
        traits: ['self', 'oss', 'offline', 'l1'],
        href: 'https://blockstream.com/jade/',
      },
      {
        name: 'Trezor',
        video: 'https://www.youtube.com/watch?v=4GshDvC_WW0',
        icon: 'trezor',
        where: 'جهاز',
        text: 'من أشهر أجهزة التوقيع وأسهلها للمبتدئين.',
        level: ['beginner'],
        use: ['cold'],
        traits: ['self', 'oss', 'offline', 'l1'],
        href: 'https://trezor.io/',
      },
      {
        name: 'BitBox02',
        video: 'https://www.youtube.com/watch?v=rz51UzSor3I',
        icon: 'bitbox',
        where: 'جهاز',
        text: 'جهاز سويسري بسيط، وله نسخة للبيتكوين فقط.',
        level: ['beginner'],
        use: ['cold'],
        traits: ['self', 'oss', 'offline', 'l1'],
        href: 'https://bitbox.swiss/',
      },
      {
        name: 'Keystone',
        video: 'https://www.youtube.com/watch?v=n4Ttu8C7Pdc',
        icon: 'keystone',
        where: 'جهاز',
        text: 'شاشة كبيرة، ويوقّع عبر رموز QR من دون أي كابل.',
        level: ['intermediate'],
        use: ['cold'],
        traits: ['self', 'oss', 'offline', 'l1'],
        href: 'https://keyst.one/',
      },
      {
        name: 'Foundation Passport',
        video: 'https://www.youtube.com/watch?v=pxvW_SgWN8w',
        icon: 'envoy',
        where: 'جهاز',
        text: 'معزول تماماً عن الشبكة، يوقّع عبر الكاميرا أو بطاقة الذاكرة.',
        level: ['intermediate'],
        use: ['cold'],
        traits: ['self', 'oss', 'offline', 'l1'],
        href: 'https://foundation.xyz/',
      },
      {
        name: 'COLDCARD',
        icon: 'coldcard',
        where: 'جهاز',
        text: 'للبيتكوين فقط، بخيارات أمان متقدمة، ويوقّع وهو معزول عن الإنترنت.',
        level: ['advanced'],
        use: ['cold'],
        traits: ['self', 'offline', 'l1'],
        href: 'https://coldcard.com/',
      },
      {
        name: 'SeedSigner',
        icon: 'seedsigner',
        where: 'جهاز',
        text: 'تجمعه بنفسك من Raspberry Pi وقطع عامة، فيصعب استهدافه بهجمات سلاسل التوريد، ولا يحفظ أي مفتاح بعد إطفائه.',
        level: ['advanced'],
        use: ['cold'],
        traits: ['self', 'oss', 'offline', 'l1'],
        href: 'https://seedsigner.com/',
      },
    ],
  },
  {
    id: 'tools-plates',
    title: 'ألواح الكلمات',
    text: 'اكتب كلمات الاسترداد على الفولاذ، فلا تتلفها النار ولا الماء.',
    tools: [
      {
        name: 'لوح فولاذي',
        icon: 'steelplate',
        where: 'أداة',
        text: 'تنقش الكلمات أو تثقبها على لوح فولاذي. أرخص طريقة وأقواها.',
        level: ['beginner'],
        use: ['cold'],
        traits: [],
      },
      {
        name: 'Billfodl',
        icon: 'billfodl',
        where: 'أداة',
        text: 'لوح فولاذي تركّب عليه حروف كلماتك بنفسك.',
        level: ['beginner'],
        use: ['cold'],
        traits: [],
        href: 'https://billfodl.com/',
      },
      {
        name: 'Cryptosteel Capsule',
        icon: 'cryptosteel',
        where: 'أداة',
        text: 'أنبوب فولاذي صغير تحفظ فيه حروف كلماتك.',
        level: ['beginner'],
        use: ['cold'],
        traits: [],
        href: 'https://cryptosteel.com/',
      },
    ],
  },
  {
    id: 'tools-multisig',
    title: 'التوقيع المتعدد والتوريث',
    text: 'للمبالغ الكبيرة وللعائلة: لا يتحرك المال إلا بأكثر من مفتاح من شركات مختلفة، ويصل إلى ورثتك من بعدك.',
    tools: [
      {
        name: 'Cypher Box',
        mode: 'مفتاح في توقيع متعدد',
        icon: 'cypherbox',
        where: 'هاتف Android احتياطي',
        text: 'اجعل هاتف Android في وضع التوقيع المعزول مفتاحاً واحداً في توقيع متعدد تديره Nunchuk أو Sparrow.',
        level: ['advanced'],
        use: ['cold'],
        traits: ['self', 'free', 'oss', 'l1'],
        href: 'https://cypherbox.io/',
      },
      {
        name: 'Nunchuk',
        icon: 'nunchuk',
        where: 'هاتف وحاسوب',
        text: 'توقيع متعدد مع خطة توريث تصل بها عائلتك إلى مدخراتك.',
        level: ['advanced'],
        use: ['cold'],
        traits: ['hard', 'self', 'oss', 'l1'],
        href: 'https://nunchuk.io/',
      },
    ],
  },
  {
    id: 'tools-collab',
    title: 'الحفظ التعاوني',
    text: 'للمبالغ الكبيرة لمن لا يريد أن يحمل كل المفاتيح وحده: شركة تحمل مفتاحاً واحداً في توقيعك المتعدد، وتساعدك في الإعداد والاسترجاع والتوريث، ولا تستطيع تحريك مالك وحدها. اقرأ في كل بطاقة كم مفتاحاً تحمل أنت. خدمات باشتراك مدفوع.',
    tools: [
      {
        name: 'Casa',
        icon: 'casa',
        where: 'هاتف',
        text: 'خزنة من 3 مفاتيح أو 5: تحمل أنت أغلبها، وتحمل Casa مفتاحاً واحداً يوقّع معك إن ضاع أحد مفاتيحك. فيها خطة توريث. تدعم عملات غير البيتكوين، فاستخدمها للبيتكوين فقط.',
        level: ['intermediate', 'advanced'],
        use: ['cold'],
        traits: ['self', 'l1'],
        href: 'https://casa.io/',
      },
      {
        name: 'Onramp',
        icon: 'onramp',
        where: 'هاتف وحاسوب',
        text: 'حفظ بين 3 مؤسسات: المفاتيح الثلاثة عند Onramp وBitGo وCoinCover، ولا يتحرك المال إلا بموافقة اثنتين منها وبإذنك. أنت لا تحمل مفتاحاً، فهو حفظ وصائي موزّع وليس حفظاً ذاتياً.',
        level: ['beginner', 'intermediate'],
        use: ['cold'],
        traits: ['custodial', 'kyc', 'l1'],
        href: 'https://onrampbitcoin.com/',
      },
      {
        name: 'The Bitcoin Adviser',
        icon: 'bitcoinadviser',
        where: 'خدمة استشارية',
        text: 'مستشار يرافقك: مفتاح معك، ومفتاح مع المستشار، ومفتاح مع شركة الخزنة (Unchained أو Theya). لا تحرّك مالك إلا بتوقيع إحداهما، والشركتان معاً تستطيعان تحريكه بلا مفتاحك. يكتب معك خطة توريث ويجرّبها مع عائلتك.',
        level: ['intermediate', 'advanced'],
        use: ['cold'],
        traits: ['shared', 'l1'],
        href: 'https://thebitcoinadviser.com/',
      },
      {
        name: 'Nunchuk',
        mode: 'الخطط المدفوعة',
        icon: 'nunchuk',
        where: 'هاتف وحاسوب',
        text: 'في الخطط المدفوعة تحمل Nunchuk مفتاحاً واحداً في محفظتك (2 من 3، أو 2 من 4 مع مفتاح للتوريث)، وتساعدك في الاسترجاع. لا تطلب إثبات هوية.',
        level: ['advanced'],
        use: ['cold'],
        traits: ['self', 'nokyc', 'oss', 'l1'],
        href: 'https://nunchuk.io/pricing',
      },
    ],
  },
  {
    id: 'tools-nodes',
    title: 'العقد الجاهزة',
    text: 'عقدتك الخاصة تتحقق من كل شيء بنفسها، فلا يعرف أحد عناوينك ورصيدك.',
    tools: [
      {
        name: 'Umbrel',
        icon: 'umbrel',
        where: 'جهاز منزلي',
        text: 'جهاز أو نظام جاهز تشغّل عليه عقدة البيتكوين والبرق بضغطة زر.',
        level: ['intermediate'],
        use: [],
        traits: ['self', 'l1', 'l2'],
        href: 'https://umbrel.com/',
      },
      {
        name: 'MyNode',
        icon: 'mynode',
        where: 'جهاز منزلي',
        text: 'نظام جاهز للعقدة على جهاز صغير، بواجهة بسيطة تدير منها عقدة البيتكوين والبرق.',
        level: ['intermediate'],
        use: [],
        traits: ['self', 'l1', 'l2'],
        href: 'https://mynodebtc.com/',
      },
    ],
  },
];
