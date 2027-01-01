// Draws the link preview pictures (1200 x 630) that WhatsApp, Telegram and X show when someone
// shares a page, and writes them to public/og/. It also makes the browser tab and home screen
// icons in public/ from the logo. Run it by hand after changing a card:
//   node scripts/share-images.mjs
// It needs a Chromium browser on this Mac (Brave or Chrome) to draw the cards with the site's fonts.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = join(root, 'public/og');
mkdirSync(out, { recursive: true });

const browsers = [
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
];
const browser = browsers.find((b) => existsSync(b));
if (!browser) throw new Error('No Chromium browser found to draw the cards.');

const font = (pkg, file) => pathToFileURL(join(root, 'node_modules/@fontsource', pkg, 'files', file)).href;
const coin = 'data:image/svg+xml;base64,' + readFileSync(join(root, 'src/assets/bitcoin.svg')).toString('base64');
// The logo is black on white; the card shows it white on black.
const logo = 'data:image/png;base64,' + readFileSync(join(root, 'src/assets/logo.png')).toString('base64');

const cards = [
  {
    file: 'home',
    eyebrow: 'مستقلون منذ 2022',
    title: 'المصدر العربي الأول لأخبار البيتكوين وتقنياته',
    sub: 'أخبار بحياد، وأبحاث عميقة، وأكاديمية مجانية بالعربي.',
    stats: [
      ['13.5 مليون', 'ظهور على X'],
      ['343', 'درساً مجانياً'],
      ['11.4 ألف', 'متابع على X'],
    ],
  },
  {
    file: 'regulation',
    eyebrow: 'القوانين',
    title: 'قوانين البيتكوين في بلدك.',
    sub: 'الخليج ومصر والمشرق وشمال أفريقيا: الشراء والتعدين وتعامل البنوك، مع المصادر الرسمية.',
    zones: [
      ['green', 'منطقة خضراء'],
      ['grey', 'منطقة رمادية'],
      ['red', 'منطقة حمراء'],
    ],
  },
  {
    file: 'consulting',
    eyebrow: 'الاستشارات',
    title: 'استشارة خاصة من فريق بيتكوين 21.',
    sub: 'التعدين، والوصاية الذاتية، وخطة التوريث، وقبول الدفع بالبيتكوين.',
    chips: ['نرد خلال 48 ساعة'],
  },
  {
    file: 'about',
    eyebrow: 'من نحن',
    title: 'نعلّم البيتكوين باللغة العربية منذ 2018.',
    // Non-breaking spaces keep the name on one line.
    sub: 'فريق مستقل: أخبار بحياد، وأبحاث، وسلاسل مع د.\u00a0سيف\u00a0الدين\u00a0عمّوص.',
  },
  {
    file: 'sponsors',
    eyebrow: 'للشركات والرعاة',
    title: 'رعاية الدروس والسلاسل التعليمية.',
    sub: 'جمهور من المستثمرين والمهنيين في الخليج وشمال أفريقيا.',
    stats: [
      ['13.5 مليون', 'ظهور على X'],
      ['6.1 ألف', 'مشترك في يوتيوب'],
      ['82%', 'بين 25 و 54 سنة'],
    ],
  },
  {
    file: 'home-en',
    en: true,
    eyebrow: 'Independent since 2022',
    title: 'The leading Arabic source for Bitcoin news and technology',
    sub: 'Neutral news, in-depth research and a free academy in Arabic.',
    stats: [
      ['13.5M', 'impressions on X'],
      ['343', 'free lessons'],
      ['11.4K', 'followers on X'],
    ],
  },
  {
    file: 'regulation-en',
    en: true,
    eyebrow: 'Regulation',
    title: 'Bitcoin rules in your country.',
    sub: 'The Gulf, Egypt, the Levant and North Africa: buying, mining and how banks deal with it, with the official sources.',
    zones: [
      ['green', 'Green zone'],
      ['grey', 'Grey zone'],
      ['red', 'Red zone'],
    ],
  },
  {
    file: 'consulting-en',
    en: true,
    eyebrow: 'Consulting',
    title: 'Private consulting with the Bitcoin 21 team.',
    sub: 'Mining, self-custody, inheritance planning and accepting bitcoin payments.',
    chips: ['We reply within 48 hours', 'In Arabic or English'],
  },
  {
    file: 'about-en',
    en: true,
    eyebrow: 'About us',
    title: 'Teaching Bitcoin in Arabic since 2018.',
    // Non-breaking spaces keep the name on one line.
    sub: 'An independent team: neutral news, research, and series with Dr.\u00a0Saifedean\u00a0Ammous.',
  },
  {
    file: 'sponsors-en',
    en: true,
    eyebrow: 'For companies and sponsors',
    title: 'Reach the Arabic Bitcoin audience.',
    sub: 'Sponsored lessons and series for long-term investors and professionals across the Gulf and North Africa.',
    stats: [
      ['13.5M', 'impressions on X'],
      ['6.1K', 'YouTube subscribers'],
      ['82%', 'aged 25 to 54'],
    ],
  },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function page(c) {
  const brand = c.en ? 'Bitcoin 21' : 'بيتكوين 21';
  const extra = c.stats
    ? `<div class="stats">${c.stats.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>`
    : c.zones
      ? `<div class="chips">${c.zones.map(([z, l]) => `<span class="chip"><i class="dot ${z}"></i>${esc(l)}</span>`).join('')}</div>`
      : c.chips
        ? `<div class="chips">${c.chips.map((l) => `<span class="chip">${esc(l)}</span>`).join('')}</div>`
        : '';
  return `<!doctype html>
<html lang="${c.en ? 'en' : 'ar'}" dir="${c.en ? 'ltr' : 'rtl'}"><head><meta charset="utf-8"><style>
@font-face { font-family: A; font-weight: 400; src: url(${font('alexandria', 'alexandria-arabic-400-normal.woff2')}); unicode-range: U+0600-06FF, U+0750-077F, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: A; font-weight: 600; src: url(${font('alexandria', 'alexandria-arabic-600-normal.woff2')}); unicode-range: U+0600-06FF, U+0750-077F, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: A; font-weight: 400; src: url(${font('inter', 'inter-latin-400-normal.woff2')}); unicode-range: U+0000-00FF; }
@font-face { font-family: A; font-weight: 600; src: url(${font('inter', 'inter-latin-600-normal.woff2')}); unicode-range: U+0000-00FF; }
@font-face { font-family: A; font-weight: 700; src: url(${font('inter', 'inter-latin-700-normal.woff2')}); unicode-range: U+0000-00FF; }
* { box-sizing: border-box; margin: 0; }
html, body { width: 1200px; height: 630px; overflow: hidden; background: #000; color: #fff; font-family: A, sans-serif; }
.card { position: relative; width: 1200px; height: 630px; overflow: hidden;
  background:
    radial-gradient(520px 420px at ${c.en ? '78%' : '22%'} 52%, rgba(247,147,26,.20), rgba(247,147,26,0) 70%),
    repeating-linear-gradient(115deg, rgba(255,255,255,0) 0 46px, rgba(255,255,255,.035) 46px 47px),
    #000; }
.stars { position: absolute; inset: 0;
  background-image: radial-gradient(1.4px 1.4px at 12% 18%, #fff8 50%, transparent 51%), radial-gradient(1.2px 1.2px at 31% 82%, #fff6 50%, transparent 51%),
    radial-gradient(1.6px 1.6px at 44% 9%, #fff7 50%, transparent 51%), radial-gradient(1.2px 1.2px at 6% 64%, #fff5 50%, transparent 51%),
    radial-gradient(1.4px 1.4px at 38% 46%, #fff5 50%, transparent 51%), radial-gradient(1.2px 1.2px at 20% 92%, #fff6 50%, transparent 51%),
    radial-gradient(1.4px 1.4px at 92% 12%, #fff5 50%, transparent 51%), radial-gradient(1.2px 1.2px at 64% 94%, #fff4 50%, transparent 51%); ${c.en ? 'transform: scaleX(-1);' : ''} }
.art { position: absolute; top: 0; bottom: 0; ${c.en ? 'right' : 'left'}: 0; width: 480px; }
.orbit { position: absolute; left: 50%; top: 50%; border: 2px dotted rgba(255,255,255,.22); border-radius: 50%; transform: translate(-50%, -50%) rotate(-8deg); }
.o1 { width: 330px; height: 150px; } .o2 { width: 450px; height: 210px; } .o3 { width: 600px; height: 280px; }
.sun { position: absolute; left: 50%; top: 50%; width: 170px; height: 170px; transform: translate(-50%, -50%); border-radius: 50%;
  box-shadow: 0 0 60px 18px rgba(247,147,26,.30); }
.sun img { width: 100%; height: 100%; display: block; }
.ball { position: absolute; border-radius: 50%; }
.earth { width: 46px; height: 46px; left: 74%; top: 33%; background: radial-gradient(circle at 35% 35%, #8ec5ff, #2f6fd6 55%, #12306b); }
.moon { width: 13px; height: 13px; left: 85%; top: 29%; background: radial-gradient(circle at 35% 35%, #f4f4f4, #9a9a9a); }
.mars { width: 26px; height: 26px; left: 24%; top: 30%; background: radial-gradient(circle at 35% 35%, #f6b08a, #d3603a 55%, #7a2a15); }
.giant { width: 64px; height: 64px; left: 16%; top: 66%; background: radial-gradient(circle at 35% 35%, #fbe3b0, #d9a860 55%, #8a5a24); }
.ring { position: absolute; left: calc(16% - 26px); top: calc(66% + 22px); width: 116px; height: 22px; border: 3px solid rgba(232,200,140,.85); border-radius: 50%; transform: rotate(-14deg); }
.text { position: absolute; top: 56px; bottom: 52px; ${c.en ? 'left' : 'right'}: 72px; width: 640px; display: flex; flex-direction: column; }
.brand { display: flex; align-items: center; gap: 16px; font-size: 30px; font-weight: 400; }
.brand img { width: 92px; height: 92px; filter: invert(1); margin: -22px -18px; }
.media { position: absolute; top: 56px; height: 48px; ${c.en ? 'right' : 'left'}: 72px; display: flex; align-items: center; font-size: 28px; color: #e6e6e6; direction: ltr; }
.eyebrow { margin-top: auto; display: inline-flex; align-items: center; gap: 12px; font-size: 24px; color: #cfcfcf; }
.live { width: 12px; height: 12px; border-radius: 50%; background: #12a150; box-shadow: 0 0 0 5px rgba(18,161,80,.22); }
h1 { text-wrap: balance; margin-top: 18px; font-size: ${c.title.length > 60 ? 46 : c.title.length > 34 ? 56 : 64}px; line-height: 1.22; font-weight: 400; letter-spacing: ${c.en ? '-0.02em' : '0'}; }
.sub { text-wrap: pretty; margin-top: 18px; font-size: 26px; line-height: 1.5; color: #b5b5b5; }
.stats { margin-top: 30px; display: flex; gap: 40px; }
.stats div { display: flex; flex-direction: column; gap: 4px; }
.stats b { font-size: 34px; font-weight: 400; color: #f7931a; }
.stats span { font-size: 19px; color: #9a9a9a; }
.chips { margin-top: 30px; display: flex; flex-wrap: wrap; gap: 12px; }
.chip { display: inline-flex; align-items: center; gap: 10px; padding: 9px 18px; border: 1.5px solid rgba(255,255,255,.28); border-radius: 999px; font-size: 21px; color: #e6e6e6; }
.dot { width: 13px; height: 13px; border-radius: 50%; display: inline-block; }
.dot.green { background: #12a150; } .dot.grey { background: #9a9a9a; } .dot.red { background: #e5484d; }
.url { position: absolute; bottom: 44px; ${c.en ? 'right' : 'left'}: 0; width: 480px; text-align: center; font-size: 24px; font-weight: 400; letter-spacing: .02em; color: #e6e6e6; direction: ltr; }
.url span { color: #f7931a; }
</style></head><body><div class="card">
<div class="stars"></div>
<div class="art">
  <div class="orbit o3"></div><div class="orbit o2"></div><div class="orbit o1"></div>
  <div class="ball mars"></div><div class="ball giant"></div><div class="ring"></div>
  <div class="ball earth"></div><div class="ball moon"></div>
  <div class="sun"><img src="${coin}" alt=""></div>
</div>
<div class="media">B21 Media</div>
<div class="url">bitcoin21<span>.io</span></div>
<div class="text">
  <div class="brand"><img src="${logo}" alt="">${brand}</div>
  <p class="eyebrow"><i class="live"></i>${esc(c.eyebrow)}</p>
  <h1>${esc(c.title)}</h1>
  <p class="sub">${esc(c.sub)}</p>
  ${extra}
</div>
</div></body></html>`;
}

const work = mkdtempSync(join(tmpdir(), 'b21-og-'));
try {
  for (const c of cards) {
    const html = join(work, `${c.file}.html`);
    const png = join(work, `${c.file}.png`);
    writeFileSync(html, page(c));
    execFileSync(browser, [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--window-size=1200,630',
      '--virtual-time-budget=3000',
      `--screenshot=${png}`,
      pathToFileURL(html).href,
    ], { stdio: 'ignore' });
    const jpg = join(out, `${c.file}.jpg`);
    await sharp(png).resize(1200, 630, { fit: 'cover', position: 'top' }).jpeg({ quality: 86, mozjpeg: true }).toFile(jpg);
    console.log(`public/og/${c.file}.jpg`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}

// Tab and home screen icons: the logo in white on a black square.
const mark = await sharp(join(root, 'src/assets/logo.png')).negate({ alpha: false }).trim({ background: '#000000' }).toBuffer();
async function icon(size, file) {
  const inner = Math.round(size * 0.88);
  const art = await sharp(mark).resize(inner, inner, { fit: 'contain', background: '#000000' }).toBuffer();
  const buf = await sharp({ create: { width: size, height: size, channels: 3, background: '#000000' } })
    .composite([{ input: art, gravity: 'center' }])
    .png()
    .toBuffer();
  if (file) writeFileSync(join(root, 'public', file), buf);
  return buf;
}
await icon(180, 'apple-touch-icon.png');
await icon(512, 'icon-512.png');
// favicon.ico: a 32 px PNG inside the small ICO wrapper that browsers ask for on their own.
const png32 = await icon(32);
const head = Buffer.alloc(22);
head.writeUInt16LE(0, 0);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(1, 4);
head.writeUInt8(32, 6);
head.writeUInt8(32, 7);
head.writeUInt16LE(1, 10);
head.writeUInt16LE(32, 12);
head.writeUInt32LE(png32.length, 14);
head.writeUInt32LE(22, 18);
writeFileSync(join(root, 'public/favicon.ico'), Buffer.concat([head, png32]));
console.log('public/favicon.ico, public/apple-touch-icon.png, public/icon-512.png');
