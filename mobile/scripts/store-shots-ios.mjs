// App Store screenshots of EdgeLetter: iPhone 6.3" (1206×2622), iPhone 6.9" (1320×2868)
// and iPad 13" (2064×2752), RGB, with the user agent of the store app (purchases hidden).
// From production, signed in as the store-review account (only reads). Run from a
// folder with Playwright installed, REVIEW_EMAIL and REVIEW_PASS (the review code)
// in the environment: node <repo>/mobile/scripts/store-shots-ios.mjs
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const req = createRequire(join(process.cwd(), 'noop.js'));
let pw;
for (const m of ['playwright', '@playwright/test']) { try { pw = req(m); break; } catch {} }
if (!pw) { console.error('playwright not found from', process.cwd()); process.exit(1); }

const OUT = process.env.OUT ?? fileURLToPath(new URL('../store/ios', import.meta.url));
mkdirSync(OUT, { recursive: true });
const safari = (os) => `Mozilla/5.0 (${os} like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 EdgeLetterApp`;
const IPHONE = safari('iPhone; CPU iPhone OS 18_5');
const DEVICES = {
  'iphone-63': { viewport: { width: 402, height: 874 }, deviceScaleFactor: 3, userAgent: IPHONE },
  'iphone-69': { viewport: { width: 440, height: 956 }, deviceScaleFactor: 3, userAgent: IPHONE },
  'ipad-13': { viewport: { width: 1032, height: 1376 }, deviceScaleFactor: 2, userAgent: safari('iPad; CPU OS 18_5') },
};
const browser = await pw.chromium.launch();
const open = (device, lang, extra = {}) =>
  browser.newContext({ ...DEVICES[device], isMobile: true, hasTouch: true, locale: lang === 'pt' ? 'pt-BR' : 'en-US', timezoneId: 'America/Sao_Paulo', ...extra });
const settle = async (page, ms = 1500) => {
  await page.waitForLoadState('networkidle', { timeout: 12000 }).catch(() => {});
  await page.waitForTimeout(ms);
};
const { REVIEW_EMAIL, REVIEW_PASS } = process.env;
if (!REVIEW_EMAIL || !REVIEW_PASS) { console.error('set REVIEW_EMAIL and REVIEW_PASS (see store/app-store-connect.md, section 9)'); process.exit(1); }

const BASE = 'https://app.edgeletter.blog';
const first = await open('iphone-63', 'en');
const p0 = await first.newPage();
await p0.goto(`${BASE}/signin`, { waitUntil: 'domcontentloaded' });
await p0.evaluate((fields) => {
  const form = Object.assign(document.createElement('form'), { method: 'post' });
  for (const [name, value] of Object.entries(fields)) form.append(Object.assign(document.createElement('input'), { type: 'hidden', name, value }));
  document.body.append(form);
  form.submit();
}, { action: 'code', email: REVIEW_EMAIL, next: '/', code: REVIEW_PASS });
await p0.waitForURL((u) => !u.pathname.startsWith('/signin'), { timeout: 20000 });
const post = await p0.evaluate(() => [...document.querySelectorAll('a[href^="/admin?post="]')].find((a) => /slow mornings/i.test(a.textContent))?.getAttribute('href'));
const state = await first.storageState();
await first.close();

await Promise.all(['en', 'pt'].flatMap((lang) => Object.keys(DEVICES).map(async (device) => {
  const cookies = [...state.cookies.filter((c) => c.name !== 'lang'),
    { name: 'lang', value: lang, domain: 'app.edgeletter.blog', path: '/', expires: -1, httpOnly: false, secure: true, sameSite: 'Lax' }];
  const context = await open(device, lang, { storageState: { ...state, cookies } });
  const page = await context.newPage();
  const shot = async (n, name, path, act) => {
    await page.goto(BASE + path, { waitUntil: 'domcontentloaded' });
    await settle(page);
    await act?.();
    await page.waitForTimeout(500);
    await page.screenshot({ path: join(OUT, `${lang}-${device}-${n}-${name}.png`) });
  };
  await shot(1, 'overview', '/');
  await shot(2, 'editor', post);
  // on the phone the list of posts sits below the editor
  await shot(3, 'posts', '/admin', () => device !== 'ipad-13' && page.evaluate(() => {
    const h = [...document.querySelectorAll('h2')].find((x) => /manus|post|publica/i.test(x.textContent) && x.getBoundingClientRect().top > 200);
    if (h) scrollTo(0, scrollY + h.getBoundingClientRect().top - 90);
  }));
  await shot(4, 'stats', '/admin/stats');
  await context.close();
})));
await browser.close();
