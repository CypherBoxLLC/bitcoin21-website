// Shapes and Arabic labels for the regulation page (src/pages/regulation.astro).
// The country facts live in src/data/regulation.ts.

export type Zone = 'green' | 'grey' | 'red';
export type Trading = 'licensed' | 'unregulated' | 'restricted' | 'banned';
export type Mining = 'licensed' | 'allowed' | 'unregulated' | 'restricted' | 'banned';
export type Region = 'gulf' | 'levant' | 'africa' | 'world';

export interface Link {
  name: string;
  /** Left out when we could not find an official page to link. */
  url?: string;
}

export interface Country {
  id: string;
  ar: string;
  region: Region;
  zone: Zone;
  trading: Trading;
  mining: Mining;
  /** How easily money moves between banks and licensed platforms: 1 low, 3 high. */
  banks: 1 | 2 | 3;
  /** One short neutral line. */
  note: string;
  regulators?: Link[];
  frameworks?: Link[];
  platforms?: string[];
  /** Bitcoin funds such as IBIT may be on sale through stock brokers here, while Bitcoin itself is not licensed. */
  etf?: boolean;
  /** The pages we used, official ones first. */
  sources: string[];
}

export const zones: Record<Zone, { label: string; text: string }> = {
  green: { label: 'منطقة خضراء', text: 'قانون واضح وجهات ترخيص، وتشتري البيتكوين من منصات مرخصة في بلدك.' },
  grey: { label: 'منطقة رمادية', text: 'لا حظر ولا قانون كامل، أو تحذيرات فقط، أو قانون صدر ولم يبدأ العمل به.' },
  red: { label: 'منطقة حمراء', text: 'حظر أو تجريم أو حملات على التداول أو التعدين.' },
};

export const tradingLabel: Record<Trading, string> = {
  licensed: 'مرخّص ومنظّم',
  unregulated: 'غير منظّم',
  restricted: 'مقيّد',
  banned: 'محظور',
};

export const miningLabel: Record<Mining, string> = {
  licensed: 'بترخيص',
  allowed: 'مسموح',
  unregulated: 'غير منظّم',
  restricted: 'مقيّد',
  banned: 'محظور',
};

export const banksLabel: Record<1 | 2 | 3, string> = {
  3: 'البنوك متعاونة',
  2: 'حسب البنك',
  1: 'البنوك متحفظة',
};

export const regions: { id: Region; label: string }[] = [
  { id: 'gulf', label: 'الخليج والعراق وإيران واليمن' },
  { id: 'levant', label: 'مصر والمشرق' },
  { id: 'africa', label: 'شمال أفريقيا والسودان' },
  { id: 'world', label: 'أسواق عالمية' },
];

/** The warning shown wherever a Bitcoin fund such as IBIT may be the easy way in. */
export const etfNote = {
  label: 'صندوق IBIT',
  short: 'قد تجده عند وسطاء الأسهم الأمريكية، لكنه لا يسمح لك بسحب بيتكوين حقيقي إلى محفظتك الباردة.',
  long: 'IBIT صندوق من BlackRock يتبع سعر البيتكوين، ويباع في البورصة الأمريكية مثل أي سهم. في بعض الدول الرمادية والحمراء تستطيع شراءه عند وسيط أسهم. لكنك تملك حصة في الصندوق، لا بيتكوين. لا تستطيع سحبه إلى محفظتك الباردة، ولا إرساله على شبكة البيتكوين، والصندوق يحفظه عند جهة أخرى بدلاً منك.',
};
