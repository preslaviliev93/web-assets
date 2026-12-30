// Opens every component and checks that it works: no script errors, no sideways
// scrolling on a phone, and the main interaction of each one does its job.
//   npm test
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8'));
const browser = await chromium.launch({ channel: 'chrome' });
const text = (page, selector) => page.locator(selector).first().textContent();
const has = (page, selector) => page.locator(selector).count().then((n) => n > 0);

const checks = {
  'buttons/keycap': async (p) => { await p.keyboard.down('s'); return has(p, '.keycap.is-down[data-key="s"]'); },
  'buttons/hold-to-delete': async (p) => {
    await p.hover('.hold'); await p.mouse.down(); await p.waitForTimeout(400); await p.mouse.up(); await p.waitForTimeout(400);
    if (await has(p, '.hold.is-done')) return false;
    await p.mouse.down(); await p.waitForTimeout(1700); await p.mouse.up();
    return has(p, '.hold.is-done');
  },
  'buttons/paper-plane': async (p) => { await p.click('.plane'); await p.waitForTimeout(2000); return (await text(p, '.plane-label')) === 'Sent'; },
  'buttons/ticket-tear': async (p) => { await p.click('.ticket'); return (await text(p, '.ticket-main')) === 'See you Friday'; },
  'buttons/download': async (p) => { await p.click('.download'); await p.waitForSelector('.download.is-done', { timeout: 9000 }); return true; },
  'buttons/star-burst': async (p) => { await p.click('.star'); await p.waitForTimeout(700); return (await text(p, '.star-count')) === '1,000'; },
  'fields/code-reels': async (p) => {
    await p.fill('.code input', '111111'); const wrong = await has(p, '.code.is-wrong');
    await p.fill('.code input', '246810'); return wrong && has(p, '.code.is-right');
  },
  'fields/notched-label': async (p) => { await p.fill('[name="email"]', 'nope'); await p.locator('[name="email"]').press('x'); await p.locator('[name="email"]').blur(); return has(p, '[name="email"]:user-invalid'); },
  'fields/password-lock': async (p) => {
    await p.fill('.lock input', 'password1'); const weak = await has(p, '.lock[data-level="1"]');
    await p.fill('.lock input', 'marble otter 41 Kite'); return weak && has(p, '.lock[data-level="4"]');
  },
  'fields/elastic-slider': async (p) => { await p.locator('.elastic input').fill('25'); await p.waitForTimeout(100); return (await text(p, '.elastic output')) === '25'; },
  'fields/rotary-dial': async (p) => { await p.focus('.rotary'); await p.keyboard.type('10'); await p.waitForTimeout(2600); return (await p.inputValue('[name="phone"]')) === '10'; },
  'fields/folder-drop': async (p) => { await p.setInputFiles('.folder input', { name: 'a.txt', mimeType: 'text/plain', buffer: Buffer.from('a') }); await p.waitForTimeout(3500); return (await text(p, '.folder li small')) === 'Saved'; },
  'forms/live-card': async (p) => {
    const [number, name, date, cvc] = ['number', 'name', 'date', 'cvc'].map((n) => p.locator(`.pay [name="${n}"]`));
    await number.fill('4242424242424241'); await name.fill('A B'); await date.fill('1239'); await cvc.fill('123'); await p.click('.pay button');
    const refused = (await text(p, '.pay output')).includes('card number');
    await number.fill('4242424242424242'); await p.click('.pay button');
    return refused && (await text(p, '.pay button')).startsWith('Paid');
  },
  'forms/boarding-pass': async (p) => { await p.fill('[name="name"]', 'Ana'); await p.fill('[name="city"]', 'Zürich'); return (await text(p, '[data-code]')) === 'ZUR'; },
  'forms/one-question': async (p) => {
    await p.keyboard.press('Enter'); const stuck = (await text(p, '.ask-steps')).includes('1 of');
    await p.keyboard.type('Ana'); await p.keyboard.press('Enter'); await p.waitForTimeout(700);
    await p.click('text=Gears slip'); await p.waitForTimeout(1100); await p.click('text=Tomorrow'); await p.waitForTimeout(1100);
    await p.keyboard.type('a@b.co'); await p.keyboard.press('Enter'); await p.waitForTimeout(700);
    return stuck && (await text(p, '[data-name]')) === 'Ana' && has(p, '[data-end]:not(.is-after)');
  },
  'forms/shy-owl': async (p) => { await p.focus('[name="password"]'); await p.click('.owl-show'); return has(p, '.owl.is-hiding.is-peeking'); },
  'forms/postcard': async (p) => { await p.fill('textarea', 'Hi'); await p.fill('[name="name"]', 'A'); await p.fill('[name="email"]', 'a@b.co'); await p.click('.postcard button'); return has(p, '.postcard.is-sent'); },
  'tables/stock-table': async (p) => {
    await p.click('[data-id="price"] button'); const cheap = (await text(p, '.stock tbody tr td:nth-child(2)')) === 'Thai basil';
    await p.check('[data-row]'); await p.click('[data-bulk="remove"]'); await p.waitForTimeout(500);
    return cheap && (await text(p, '.stock output')).includes('of 15');
  },
  'tables/departures': async (p) => { await p.waitForTimeout(3500); return (await text(p, '.flaps tbody td:nth-child(2)')).trim() === 'LJUBLJANA'; },
  'tables/plan-picker': async (p) => { await p.click('text=Yearly'); return (await text(p, '.plans-price span')) === '$75'; },
  'tables/cohort-heatmap': async (p) => { await p.focus('[data-v][tabindex="0"]'); await p.keyboard.press('ArrowRight'); return (await text(p, '.cohort output')).startsWith('131 of the 184'); },
  'dashboards/bike-share': async (p) => { await p.click('text=Quarter'); await p.click('[data-view]'); return (await p.locator('.bikes-table tbody tr').count()) === 90; },
  'dashboards/server-rack': async (p) => { await p.click('.rack-unit >> nth=0'); return (await text(p, '.rack h2')) === 'core-switch' && !(await p.isVisible('.rack-alert')); },
  'dashboards/smart-home': async (p) => { await p.click('.home-off'); return (await text(p, '[data-watts-now]')) === '140 W' && !(await has(p, '[data-room][aria-pressed="true"]')); },
  'templates/desktop-portfolio': async (p) => { await p.click('[data-show="1"]'); const shown = await p.isVisible('#viewer'); await p.click('#viewer .win-title button'); return shown && !(await p.isVisible('#viewer')); },
  'templates/desk-timer': async (p) => { await p.focus('.tock-dial'); await p.keyboard.press('ArrowUp'); await p.click('[data-add="1"]'); return (await text(p, 'form .tock-button')) === 'Order for $78' && Number(await p.getAttribute('.tock-dial', 'aria-valuenow')) === 26; },
  'templates/tin-bar': async (p) => { await p.click('.tin'); return has(p, '.tin[aria-expanded="true"]'); },
  'templates/lights-out-404': async (p) => { await p.click('.dark button'); return has(p, '.dark.is-lit'); },
  'animated/pull-lamp': async (p) => { await p.focus('.lamp-handle'); await p.keyboard.press('Enter'); return has(p, '.lamp.is-on'); },
  'animated/scatter-text': async (p) => { await p.click('.scatter'); return (await p.getAttribute('.scatter', 'aria-label')) === 'Bonjour'; },
  'animated/flip-clock': async (p) => { await p.waitForTimeout(1200); return (await p.locator('.flip-digit').count()) === 6; },
  'animated/postcard-deck': async (p) => { await p.focus('.deck'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(900); return (await p.locator('.deck article:not([inert]) h3').textContent()) === 'Noon, Santorini'; },
  'components/toaster': async (p) => { await p.click('text=Error'); await p.waitForTimeout(900); return (await text(p, '.toaster li')).startsWith('Upload failed'); },
  'components/command-menu': async (p) => { await p.keyboard.press('Control+k'); await p.keyboard.type('pntry'); await p.keyboard.press('Enter'); return (await text(p, '.command-open')) === 'Showing the pantry'; },
  'components/record-player': async (p) => { await p.click('[data-skip="1"]'); await p.click('.record-play'); await p.waitForTimeout(1600); return (await text(p, '.record h2')) === 'Salt on the window' && Number(await p.inputValue('.record input')) >= 1; },
  'components/cookie-bites': async (p) => { await p.uncheck('[name="ads"]'); return has(p, '[data-bite="ads"].is-bitten') && (await text(p, '[data-save]')) === 'Save choice'; },
};

let failed = 0;
const queue = [...catalog];
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) {
    const item = queue.shift();
    const problems = [];
    const url = pathToFileURL(path.join(root, item.slug, 'index.html')).href;
    const page = await browser.newPage({ viewport: { width: item.width, height: item.height } });
    page.setDefaultTimeout(6000);
    page.on('pageerror', (e) => problems.push(`script error: ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`));
    await page.goto(url);
    try {
      const check = checks[item.slug];
      if (check && !(await check(page))) problems.push('the interaction did not give the expected result');
    } catch (e) { problems.push(e.message.split('\n')[0]); }
    await page.setViewportSize({ width: 390, height: 780 });
    await page.goto(url);
    await page.waitForTimeout(400);
    const extra = await page.evaluate(() => {
      const hidden = [document.body, document.documentElement].some((el) => getComputedStyle(el).overflowX === 'hidden');
      const cut = [...document.querySelectorAll('button, input, a, h1, h2, output')].filter((el) => {
        const box = el.getBoundingClientRect();
        const scrolls = el.closest('[class*="scroll"], [class*="-table"], dialog:not([open]), [inert], [hidden]');
        return !scrolls && box.width && (box.right > innerWidth + 2 || box.left < -2) && getComputedStyle(el).opacity !== '0';
      }).length;
      return { wide: hidden ? 0 : document.documentElement.scrollWidth - innerWidth, cut };
    });
    if (extra.wide > 1) problems.push(`scrolls sideways by ${extra.wide}px on a phone`);
    if (extra.cut) problems.push(`${extra.cut} controls cut off on a phone`);
    await page.close();
    if (problems.length) failed++;
    console.log(problems.length ? `FAIL  ${item.slug}\n      ${problems.join('\n      ')}` : `ok    ${item.slug}`);
  }
}));
console.log(`${catalog.length - failed} of ${catalog.length} passed`);
await Promise.race([browser.close(), new Promise((done) => setTimeout(done, 3000))]);
process.exit(failed ? 1 : 0);
