// Draws the picture on the academy's link to the tools page (src/assets/tools.jpg): a laptop,
// a phone with the wallet apps we recommend, a signing device, a steel seed plate and dice.
// The devices are drawn, not photographed, so no maker's product photo is copied.
// Run it by hand after changing it:
//   node scripts/tools-picture.mjs
// It needs a Chromium browser on this Mac (Brave or Chrome).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const browser = [
  '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
].find((b) => existsSync(b));
if (!browser) throw new Error('No Chromium browser found to draw the picture.');

const W = 1600;
const H = 800;
const data = (file) => {
  const type = file.endsWith('.png') ? 'png' : file.endsWith('.svg') ? 'svg+xml' : 'jpeg';
  return `data:image/${type};base64,` + readFileSync(join(root, 'src/assets', file)).toString('base64');
};
const apps = ['phoenix.jpg', 'blink.jpg', 'strike.jpg', 'bluewallet.jpg', 'cypherbox.jpg', 'aqua.jpg', 'wos.jpg', 'coinos.png', 'kraken.jpg'];
const signers = ['trezor.jpg', 'blockstream.jpg', 'bitbox.jpg', 'keystone.jpg', 'envoy.jpg'];
const coin = data('bitcoin.svg');
// A QR-like pattern for the signer's screen: three corner squares and filler, not a real code.
const qr = [
  '11100111', '10100101', '11101111', '00010100',
  '10110011', '01001010', '11101101', '10110110',
].join('');

// Dots on the steel plate: each row is one word written as punched holes, like a punch-dot plate.
// The pattern is random-looking decoration, not a real seed.
const rows = ['10110010110', '01101001011', '11010110100', '00101101101', '10011010011', '01110100110'];

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:${W}px;height:${H}px;overflow:hidden;background:#07080a}
.scene{position:relative;width:100%;height:100%;
  background:radial-gradient(900px 520px at 50% 58%,rgba(247,147,26,.20),transparent 70%),
             radial-gradient(1200px 700px at 50% 120%,#1a1c22,transparent 70%),#07080a}
.floor{position:absolute;left:0;right:0;bottom:0;height:230px;background:linear-gradient(#0b0c0f,#121318)}
.shadow{position:absolute;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.65),transparent)}
/* laptop */
.laptop{position:absolute;left:250px;top:120px;width:760px}
.lid{height:460px;border-radius:22px 22px 6px 6px;background:#2a2c33;padding:16px;box-shadow:0 0 0 2px #3a3d46 inset}
.screen{height:100%;border-radius:10px;background:linear-gradient(160deg,#111318,#0b0c10);padding:34px 38px;display:flex;flex-direction:column;gap:22px}
.bal{display:flex;align-items:center;gap:16px}
.bal img{width:58px;height:58px}
.bar{height:16px;border-radius:8px;background:#2a2d35}
.chart{flex:1;border-radius:12px;background:linear-gradient(180deg,rgba(247,147,26,.18),rgba(247,147,26,0));position:relative;overflow:hidden}
.chart svg{position:absolute;inset:0;width:100%;height:100%}
.base{height:26px;margin:0 -50px;border-radius:0 0 26px 26px;background:linear-gradient(#3b3e47,#23252b)}
/* phone */
.phone{position:absolute;left:880px;top:200px;width:270px;height:540px;border-radius:44px;background:#16171b;
  padding:14px;box-shadow:0 0 0 3px #34363d inset,0 30px 60px rgba(0,0,0,.5)}
.pscreen{height:100%;border-radius:32px;background:linear-gradient(170deg,#1b1d24,#0d0e12);padding:70px 24px;display:grid;
  grid-template-columns:repeat(3,1fr);gap:22px 18px;align-content:center}
.pscreen img{width:100%;aspect-ratio:1;border-radius:18px;object-fit:cover}
.pscreen img.white{background:#fff;padding:8px}
.notch{position:absolute;left:50%;top:26px;width:86px;height:22px;margin-left:-43px;border-radius:12px;background:#000}
/* signer */
.signer{position:absolute;left:1190px;top:360px;width:200px;height:330px;border-radius:30px;
  background:linear-gradient(150deg,#3a3d45,#1e2025);box-shadow:0 0 0 2px #4a4d57 inset,0 26px 50px rgba(0,0,0,.55);padding:26px 22px}
.sscreen{height:170px;border-radius:12px;background:#050608;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #2b2d33}
.qr{width:112px;height:112px;display:grid;grid-template-columns:repeat(8,1fr);gap:3px}
.qr i{background:#e9e9e9;border-radius:2px}
.qr i.o{background:transparent}
.btns{display:flex;justify-content:center;gap:26px;margin-top:34px}
.btns i{width:46px;height:46px;border-radius:50%;background:#14151a;box-shadow:0 0 0 2px #4a4d57}
.brands{position:absolute;left:1200px;top:180px;display:grid;grid-template-columns:repeat(3,62px);gap:14px}
.brands img{width:62px;height:62px;border-radius:16px;box-shadow:0 10px 24px rgba(0,0,0,.5)}
/* steel plate */
.plate{position:absolute;left:150px;top:560px;width:520px;height:190px;border-radius:14px;transform:rotate(-4deg);
  background:linear-gradient(115deg,#9aa0a8,#d9dde2 30%,#8d939b 55%,#c9cdd3 80%,#8a9097);
  box-shadow:0 0 0 2px #6f747b inset,0 26px 40px rgba(0,0,0,.55);padding:22px 30px;display:flex;flex-direction:column;justify-content:space-between}
.prow{display:flex;align-items:center;gap:12px}
.prow b{width:30px;font:700 16px/1 Helvetica,Arial,sans-serif;color:#4a4e55}
.prow i{width:14px;height:14px;border-radius:50%;background:transparent;box-shadow:0 0 0 1.5px rgba(70,74,80,.45) inset}
.prow i.x{background:#2d3035;box-shadow:inset 0 2px 3px rgba(0,0,0,.8)}
.screw{position:absolute;width:14px;height:14px;border-radius:50%;background:#6c7178;box-shadow:inset 0 1px 2px rgba(0,0,0,.6)}
/* dice */
.die{position:absolute;width:96px;height:96px;border-radius:20px;background:linear-gradient(150deg,#ffffff,#d9d9d9);
  box-shadow:0 18px 30px rgba(0,0,0,.55);display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);padding:14px}
.die i{width:16px;height:16px;border-radius:50%;background:#111;place-self:center}
</style></head><body><div class="scene">
<div class="floor"></div>
<div class="shadow" style="left:200px;top:640px;width:880px;height:90px"></div>
<div class="laptop">
  <div class="lid"><div class="screen">
    <div class="bal"><img src="${coin}" alt=""><div style="flex:1;display:flex;flex-direction:column;gap:12px"><div class="bar" style="width:46%;background:#e9e9e9"></div><div class="bar" style="width:30%"></div></div></div>
    <div class="chart"><svg viewBox="0 0 600 200" preserveAspectRatio="none"><path d="M0 170 L60 150 L120 158 L180 120 L240 128 L300 92 L360 100 L420 64 L480 72 L540 36 L600 30" fill="none" stroke="#f7931a" stroke-width="5" stroke-linejoin="round"/></svg></div>
    <div style="display:flex;flex-direction:column;gap:12px"><div class="bar" style="width:80%"></div><div class="bar" style="width:62%"></div><div class="bar" style="width:70%"></div></div>
  </div></div>
  <div class="base"></div>
</div>
<div class="plate">
  <span class="screw" style="left:10px;top:10px"></span><span class="screw" style="right:10px;top:10px"></span>
  <span class="screw" style="left:10px;bottom:10px"></span><span class="screw" style="right:10px;bottom:10px"></span>
  ${rows.map((r, n) => `<div class="prow"><b>${String(n + 1).padStart(2, '0')}</b>${[...r].map((d) => `<i class="${d === '1' ? 'x' : ''}"></i>`).join('')}</div>`).join('')}
</div>
<div class="die" style="left:690px;top:640px;transform:rotate(12deg)"><i style="grid-area:1/1"></i><i style="grid-area:2/2"></i><i style="grid-area:3/3"></i></div>
<div class="die" style="left:770px;top:680px;transform:rotate(-8deg);width:84px;height:84px;padding:12px"><i style="grid-area:1/1"></i><i style="grid-area:1/3"></i><i style="grid-area:3/1"></i><i style="grid-area:3/3"></i><i style="grid-area:2/2"></i></div>
<div class="phone"><div class="notch"></div><div class="pscreen">
  ${apps.map((a) => `<img class="${a.endsWith('.png') ? 'white' : ''}" src="${data('apps/' + a)}" alt="">`).join('')}
</div></div>
<div class="brands">${signers.map((s) => `<img src="${data('apps/' + s)}" alt="">`).join('')}</div>
<div class="signer"><div class="sscreen"><div class="qr">${Array.from({ length: 64 }, (_, i) => `<i class="${qr[i] === '0' ? 'o' : ''}"></i>`).join('')}</div></div>
  <div class="btns"><i></i><i></i></div></div>
</div></body></html>`;

const work = mkdtempSync(join(tmpdir(), 'b21-tools-'));
try {
  const page = join(work, 'tools.html');
  const png = join(work, 'tools.png');
  writeFileSync(page, html);
  execFileSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--window-size=${W},${H}`, '--virtual-time-budget=3000', `--screenshot=${png}`, pathToFileURL(page).href], { stdio: 'ignore' });
  await sharp(png).resize(W, H, { fit: 'cover', position: 'top' }).jpeg({ quality: 84, mozjpeg: true }).toFile(join(root, 'src/assets/tools.jpg'));
  console.log('src/assets/tools.jpg');
} finally {
  rmSync(work, { recursive: true, force: true });
}
