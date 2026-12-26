// App Store creative assets of EdgeLetter (iOS 27+, optional): product page header
// (3840×1646) and search results art (3840×2560), PNG without alpha, from the
// real screenshots in store/ios/ (take those first). Run from a folder with
// Playwright installed:
//   node ../edgeletter/mobile/scripts/store-creative.mjs   # e.g. from the estudapo repo
// Safe areas (Apple Help → Creative assets specifications): header 1646×661 at
// (1097, 493), search 2168×1030 at (836, 765). Anything outside may be cropped.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const at = (p) => fileURLToPath(new URL(p, import.meta.url));
const png = (p) => `data:image/png;base64,${readFileSync(p).toString('base64')}`;

const mark = '<svg viewBox="9 9 46 46"><g fill="none" stroke="#F5F3EE" stroke-width="4"><path d="M20 34V12H44V34"/><path d="M26 20H38"/><path d="M12 28L32 42L52 28V52H12Z"/></g></svg>';
const T = {
  fonts: 'family=Cormorant+Garamond:wght@600&family=Newsreader:wght@500;600;700', body: 'Newsreader, Georgia, serif', display: "'Cormorant Garamond', Georgia, serif", weight: 600, tracking: '-.02em',
  ink: '#F5F3EE', background: 'radial-gradient(110% 110% at 20% 0%, #cf6740 0%, rgba(207,103,64,0) 60%), linear-gradient(160deg, #B44A27 0%, #8a3519 100%)',
  shadow: 'rgba(50,18,6,.5)', pill: ['#F5F3EE', '#8a3519'], mark, name: 'EdgeLetter', header: [250, 270], search: [210, 215],
};

const JOBS = [
  { dir: at('../store/ios'), prefix: 'en-', shots: ['en-iphone-63-1-overview', 'en-iphone-63-2-editor', 'en-iphone-63-3-posts', 'en-iphone-63-4-stats'],
    copy: { header: 'A quiet place to write a newsletter', search: 'Write, publish to your own site and send by email', pill: 'From your phone' } },
  { dir: at('../store/ios'), prefix: 'pt-', shots: ['pt-iphone-63-1-overview', 'pt-iphone-63-2-editor', 'pt-iphone-63-3-posts', 'pt-iphone-63-4-stats'],
    copy: { header: 'Um lugar tranquilo para escrever sua newsletter', search: 'Escreva, publique no seu site e envie por e-mail', pill: 'Tudo pelo celular' } },
];

// ── drawing: same layout in every Rubrion app ──
const req = createRequire(join(process.cwd(), 'noop.js'));
let pw;
for (const m of ['playwright', '@playwright/test']) { try { pw = req(m); break; } catch {} }
if (!pw) { console.error('playwright not found from', process.cwd()); process.exit(1); }

const css = `
@import url('https://fonts.googleapis.com/css2?${T.fonts}&display=swap');
*{margin:0;box-sizing:border-box}
body{width:var(--w);height:var(--h);overflow:hidden;position:relative;font-family:${T.body};color:${T.ink};background:${T.background}}
.phone{position:absolute;border-radius:9%/4.2%;background:#14161a;padding:1.6%;box-shadow:0 60px 140px ${T.shadow}}
.phone img{display:block;width:100%;border-radius:7.6%/3.5%}
.brand{position:absolute;display:flex;flex-direction:column;justify-content:center}
.row{display:flex;align-items:center}
.row svg,.row img{display:block;height:100%;width:auto}
.name{font-family:${T.display};font-weight:${T.weight};letter-spacing:${T.tracking};line-height:1;white-space:nowrap}
.tag{font-weight:600;line-height:1.16;text-wrap:balance}
.pill{display:inline-block;background:${T.pill[0]};color:${T.pill[1]};font-weight:700;border-radius:999px;white-space:nowrap}
`;
const phone = (src, x, y, w, rot, z = 1) =>
  `<div class="phone" style="left:${x}px;top:${y}px;width:${w}px;transform:rotate(${rot}deg);z-index:${z}"><img src="${src}"></div>`;
const logo = (h, size, gap) =>
  `<div class="row" style="gap:${gap}px"><div style="height:${h}px">${T.mark}</div>${T.name ? `<div class="name" style="font-size:${size}px">${T.name}</div>` : ''}</div>`;

// Header: the brand centered in the safe area, phones only outside it.
const header = (c, s) => `<!doctype html><html><head><style>${css}</style></head><body style="--w:3840px;--h:1646px">
  ${phone(s[1], 110, 380, 560, -10)}${phone(s[0], 540, 230, 590, -4, 2)}
  ${phone(s[2], 2710, 230, 590, 4, 2)}${phone(s[3], 3170, 380, 560, 10)}
  <div class="brand" style="left:1197px;top:493px;width:1446px;height:661px;gap:34px;align-items:center;text-align:center">
    ${logo(T.header[0], T.header[1], 44)}
    <div class="tag" style="font-size:80px">${c.header}</div>
    <div class="pill" style="font-size:50px;padding:14px 44px">${c.pill}</div>
  </div></body></html>`;

// Search results: text on the left, two phones on the right, all inside the safe area.
const search = (c, s) => `<!doctype html><html><head><style>${css}</style></head><body style="--w:3840px;--h:2560px">
  ${phone(s[3], 3210, 300, 680, 12)}${phone(s[2], -130, 1480, 760, -12)}
  <div class="brand" style="left:836px;top:765px;width:1240px;height:1030px;gap:42px;align-items:flex-start">
    ${logo(T.search[0], T.search[1], 36)}
    <div class="tag" style="font-size:92px">${c.search}</div>
    <div class="pill" style="font-size:54px;padding:16px 48px">${c.pill}</div>
  </div>
  ${phone(s[0], 2140, 800, 415, -3, 2)}${phone(s[1], 2565, 815, 405, 4, 2)}</body></html>`;

const browser = await pw.chromium.launch();
await Promise.all(JOBS.map(async ({ dir, prefix, copy, shots }) => {
  const s = shots.map((n) => png(join(dir, `${n}.png`)));
  for (const [name, html, width, height] of [['cabecalho', header, 3840, 1646], ['busca', search, 3840, 2560]]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    await page.setContent(html(copy, s), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const path = join(dir, `${prefix}${name}-${width}x${height}.png`);
    await page.screenshot({ path, type: 'png' });
    console.log('wrote', path);
    await page.close();
  }
}));
await browser.close();
