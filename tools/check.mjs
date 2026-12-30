// Opens every component and checks that it works: no script errors, no sideways
// scrolling on a phone, and the main interaction of each one does its job.
//   npm test                              all components
//   npm test -- buttons/,fields/sky       only slugs starting with these
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const filters = (process.argv[2] ?? '').split(',');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'catalog.json'), 'utf8')).filter((c) => filters.some((f) => c.slug.startsWith(f)));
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
  'buttons/paper-plane': async (p) => { await p.click('.plane'); await p.waitForFunction(() => document.querySelector('.plane-label').textContent === 'Sent'); return true; },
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
  'buttons/zipper': async (p) => { await p.click('.zip'); return has(p, '.zip[aria-expanded="true"]'); },
  'buttons/wax-seal': async (p) => { await p.click('.seal'); await p.waitForTimeout(700); return (await text(p, '.seal-text')) === 'Signed, thank you'; },
  'buttons/rocker-switch': async (p) => { await p.click('.rocker'); return has(p, '.rocker[aria-checked="true"]'); },
  'buttons/bubble-wrap': async (p) => { await p.click('.wrap-sheet button'); return (await text(p, '.wrap output')) === '49 left to pop'; },
  'buttons/coin-slide': async (p) => { await p.locator('.coin input').fill('60'); const early = !(await has(p, '.coin.is-paid')); await p.locator('.coin input').fill('100'); return early && has(p, '.coin.is-paid'); },
  'buttons/open-door': async (p) => { await p.hover('.door'); await p.waitForTimeout(800); return (await p.locator('.door-leaf').evaluate((el) => getComputedStyle(el).transform)) !== 'none'; },
  'buttons/match-strike': async (p) => { await p.click('.match'); const lit = await has(p, '.match.is-lit'); await p.click('.match'); return lit && has(p, '.match.is-out'); },
  'buttons/share-fan': async (p) => { await p.click('.fan > button'); await p.waitForTimeout(700); const open = await p.isVisible('.fan a'); await p.keyboard.press('Escape'); return open && !(await has(p, '.fan.is-open')); },
  'buttons/copy-sheet': async (p) => { await p.evaluate(() => { window.saved = ''; navigator.clipboard.writeText = async (t) => { window.saved = t; }; }); await p.click('.sheet'); return (await text(p, '.sheet [role]')) === 'Copied' && (await p.evaluate(() => window.saved)).startsWith('https://'); },
  'buttons/spring-launcher': async (p) => { await p.focus('[data-knob]'); await p.keyboard.press('Enter'); await p.waitForSelector('.is-ringing', { timeout: 5000 }); return (await text(p, '.launch p')).startsWith('Ding'); },
  'fields/abacus-stepper': async (p) => { await p.locator('.abacus-rod button').nth(4).click(); const up = (await p.inputValue('#abacus-input')) === '54'; await p.fill('#abacus-input', '7'); return up && (await p.locator('.abacus-rod .is-on').count()) === 7; },
  'fields/mood-face': async (p) => { await p.locator('.mood input').fill('2'); const low = await text(p, '.mood output'); await p.locator('.mood input').fill('100'); return low === 'Never again' && (await text(p, '.mood output')).startsWith('Best'); },
  'fields/luggage-tags': async (p) => { await p.fill('#tags-input', 'Hat'); await p.keyboard.press('Enter'); await p.fill('#tags-input', 'hat'); await p.keyboard.press('Enter'); return (await p.inputValue('[name="packing"]')) === 'Raincoat,Torch,Good book,Hat'; },
  'fields/time-zone-picker': async (p) => { await p.fill('.zone input', 'bogota'); await p.keyboard.press('Enter'); return (await p.getAttribute('.zone', 'data-zone')) === 'America/Bogota'; },
  'fields/stay-dates': async (p) => { await p.click('[data-turn="1"]'); await p.locator('.stay-grid button').nth(4).click(); await p.locator('.stay-grid button').nth(9).click(); return (await text(p, '.stay output')).endsWith('5 nights') && (await p.inputValue('[name="to"]')).endsWith('-10'); },
  'fields/paint-fan': async (p) => { await p.locator('.paint input').nth(0).check({ force: true }); return (await text(p, '.paint output')).startsWith('Brick dust'); },
  'fields/bath-thermometer': async (p) => { await p.locator('.thermo input').fill('20'); await p.click('.thermo button'); return (await text(p, '.thermo output')) === '68°F'; },
  'fields/clock-hands': async (p) => { await p.fill('.hands input', '09:15'); await p.click('[data-half="12"]'); return (await p.inputValue('.hands input')) === '21:15'; },
  'fields/signature-pad': async (p) => { const b = await p.locator('.sign canvas').boundingBox(); await p.mouse.move(b.x + 60, b.y + 90); await p.mouse.down(); await p.mouse.move(b.x + 200, b.y + 60, { steps: 8 }); await p.mouse.up(); await p.click('[data-save]'); return (await p.inputValue('[name="signature"]')).length > 1000; },
  'forms/pizza-order': async (p) => { await p.check('[value="basil"]', { force: true }); await p.check('[value="Large"]', { force: true }); return (await text(p, '.pizza output')) === '$18.00' && has(p, '[data-name="basil"]'); },
  'forms/seat-map': async (p) => { await p.click('[data-seat="A1"]'); await p.click('[data-seat="B2"]'); return (await p.inputValue('[name="seats"]')) === 'A1,B2' && (await text(p, '.seats output')).includes('$18'); },
  'forms/split-bill': async (p) => { await p.fill('#bill-sum', '100'); await p.check('[value="0"]', { force: true }); const all = await p.locator('.bill-slip b').allTextContents(); return all.join() === '$33.34,$33.33,$33.33'; },
  'forms/growing-password': async (p) => { await p.fill('#grow-pass', 'password'); const weak = await p.locator('.grow button').isDisabled(); await p.fill('#grow-pass', 'teapot canyon 42'); return weak && (await p.locator('.grow button').isEnabled()); },
  'forms/fill-the-gaps': async (p) => { await p.click('.gaps button'); const stopped = (await text(p, '.gaps output')).includes('call you'); await p.fill('[name="name"]', 'Bo'); await p.fill('[name="email"]', 'bo@mail.com'); await p.click('.gaps button'); return stopped && (await text(p, '.gaps output')) === 'See you soon, Bo!'; },
  'forms/bike-repair': async (p) => { await p.locator('.repair input').first().check(); await p.focus('[data-part="Saddle"]'); await p.keyboard.press('Enter'); await p.locator('.repair input').nth(1).check(); return (await text(p, '.repair-send')) === 'Book a repair for 2 things'; },
  'tables/league': async (p) => { const i = p.locator('.league input'); await i.nth(0).fill('0'); await i.nth(1).fill('5'); return (await text(p, '.league tbody tr')).includes('Orchard'); },
  'tables/timeline': async (p) => { await p.locator('.plan-bar').first().focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Shift+ArrowRight'); return (await text(p, '.plan output')) === 'Paint the walls: Mar 2 to Mar 6'; },
  'tables/mini-sheet': async (p) => { await p.click('[data-cell="B2"]'); await p.keyboard.type('100'); await p.keyboard.press('Enter'); const total = await text(p, '[data-cell="D7"]'); await p.click('[data-cell="A9"]'); await p.keyboard.type('=A9+1'); return total === '593.5' && (await text(p, '[data-cell="A9"]')) === 'Goes in a circle'; },
  'tables/invoice': async (p) => { await p.locator('.invoice [name="hours"]').first().fill('10'); return (await text(p, '.invoice [data-total]')) === '€2,160.00'; },
  'dashboards/beehives': async (p) => { await p.focus('[data-hive="4"]'); await p.keyboard.press('Enter'); return (await text(p, '.hives h2')) === 'Edith' && has(p, '.hives-note.is-warning'); },
  'dashboards/metro': async (p) => { await p.focus('.metro-train'); await p.keyboard.press('Enter'); await p.waitForTimeout(3200); return (await text(p, '.metro [data-sum]')).includes('running late'); },
  'dashboards/coffee-roast': async (p) => { await p.locator('#roast-gas').fill('100'); await p.waitForFunction(() => document.querySelector('.roast-word').textContent.includes('hot'), null, { timeout: 12000 }); await p.click('.roast header button'); return (await text(p, '.roast output')) === '66%'; },
  'templates/record-fair': async (p) => { await p.locator('.tickets input').first().fill('1'); return (await text(p, '.tickets button')) === 'Buy for $22'; },
  'templates/trail-guide': async (p) => { await p.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, 1e5); }); await p.waitForTimeout(300); return (await text(p, '.trail-text')).startsWith('19.0 km'); },
  'templates/eclipse': async (p) => { const days = Number(await text(p, '.eclipse dd')); await p.fill('#eclipse-mail', 'a@b.co'); await p.click('.eclipse button'); return days >= 0 && (await text(p, '.eclipse form')).includes('on the list'); },
  'templates/vending-links': async (p) => { await p.keyboard.press('a'); await p.keyboard.press('3'); await p.waitForTimeout(1100); return (await p.getAttribute('.tray a', 'href')) === '#letters'; },
  'animated/koi-pond': async (p) => { await p.mouse.click(300, 300); return has(p, '.pond[data-fed="1"]'); },
  'animated/lava-lamp': async (p) => { const y = () => p.locator('.lava circle').first().getAttribute('cy'); const a = await y(); await p.waitForTimeout(500); return a !== (await y()); },
  'animated/domino-text': async (p) => { await p.click('.domino button'); await p.waitForTimeout(900); return (await text(p, '.domino button')) === 'Stand them up' && (await p.locator('.domino h2 span').first().evaluate((el) => getComputedStyle(el).transform)) !== 'none'; },
  'animated/train-marquee': async (p) => { const at = () => p.locator('.train li').first().evaluate((el) => getComputedStyle(el).offsetDistance); const a = await at(); await p.waitForTimeout(300); return a !== (await at()); },
  'animated/folding-map': async (p) => { await p.locator('.map').press('Enter'); return has(p, '.map[aria-expanded="true"]') && (await p.locator('.map-panel').count()) === 6; },
  'animated/starlings': async (p) => p.evaluate(() => { const c = document.querySelector('.flock canvas'); return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some((v, i) => i % 4 === 3 && v > 200); }),
  'animated/spirograph': async (p) => { await p.waitForTimeout(500); await p.locator('[name="teeth"]').fill('30'); return (await text(p, '[data-out="teeth"]')) === '30' && p.evaluate(() => { const c = document.querySelector('.spiro canvas'); return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some((v) => v); }); },
  'animated/rainy-window': async (p) => { await p.mouse.move(200, 200); await p.mouse.move(400, 260, { steps: 6 }); return has(p, '.rain[data-wiped]'); },
  'animated/kaleidoscope': async (p) => { await p.focus('.kaleido'); const now = () => p.getAttribute('.kaleido', 'aria-valuenow'); const a = await now(); for (let i = 0; i < 4; i++) await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300); return a !== (await now()); },
  'animated/pluck-strings': async (p) => { await p.focus('.strings'); await p.keyboard.press('4'); return has(p, '.strings[data-last="4"]'); },
  'components/photo-wall': async (p) => { await p.locator('.wall figure').nth(2).press('Enter'); return (await p.locator('.wall dialog').isVisible()) && (await text(p, '.wall dialog p')) === 'Not allowed up here'; },
  'components/filing-tabs': async (p) => { await p.locator('.files [role="tab"]').first().press('End'); return (await p.locator('#files-gripes').isVisible()) && !(await p.locator('#files-plots').isVisible()); },
  'components/squeezebox': async (p) => { await p.locator('.squeeze summary').nth(2).click(); await p.waitForTimeout(700); return (await p.locator('.squeeze details[open]').count()) === 1 && (await p.locator('.squeeze-fold').nth(2).isVisible()); },
  'components/roller-blind': async (p) => { await p.locator('.blind input').fill('80'); return (await p.locator('.blind').evaluate((el) => el.style.getPropertyValue('--v'))) === '80'; },
  'components/slide-viewer': async (p) => { await p.focus('.viewer-lever'); await p.keyboard.press('Enter'); await p.keyboard.press('ArrowRight'); return (await text(p, '.viewer h2')) === 'Whale at nine'; },
  'components/toy-piano': async (p) => { await p.keyboard.down('d'); return has(p, '.piano .is-down[data-n="4"]'); },
  'components/sticky-board': async (p) => { await p.locator('.board li').first().focus(); await p.keyboard.press('Control+ArrowRight'); return (await p.locator('.board ul').nth(1).locator('li').count()) === 3; },
  'components/pie-menu': async (p) => { await p.focus('.pie'); await p.keyboard.press('Enter'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); return (await text(p, '.pie p')) === 'Fish added' && (await p.locator('.pie-stamps svg').count()) === 1; },
  'components/balloon-reactions': async (p) => { await p.locator('.react button').first().click(); await p.locator('.react button').first().press('Enter'); return (await p.getAttribute('.react button', 'data-count')) === '26'; },
  'components/parcel-tracker': async (p) => { for (let i = 0; i < 3; i++) await p.click('[data-go="1"]'); return (await text(p, '.parcel [role="status"]')).startsWith('Delivered') && (await p.locator('[data-go="1"]').isDisabled()); },
  'buttons/cat-switch': async (p) => { await p.click('.catbox button'); const on = await has(p, '.catbox [aria-checked="true"]'); await p.waitForTimeout(1700); return on && has(p, '.catbox [aria-checked="false"]'); },
  'buttons/lift-call': async (p) => { await p.click('.lift button'); const lit = await has(p, '.lift.is-called'); await p.waitForSelector('.lift.is-open'); return lit && (await text(p, '.lift [role]')) === 'Here'; },
  'buttons/pig-tip': async (p) => { await p.click('.pig'); await p.waitForTimeout(700); return (await text(p, '.pig-total')).startsWith('$50 '); },
  'buttons/shutter': async (p) => { await p.evaluate(() => { const s = document.querySelector('.shutter'); new MutationObserver(() => { window.shut ||= s.classList.contains('is-shut'); }).observe(s, { attributes: true }); }); await p.click('.shutter button'); await p.waitForSelector('.shutter .is-new'); return (await p.evaluate(() => window.shut)) && (await text(p, '.shutter figcaption')) === 'Photo 1'; },
  'buttons/nesting-dolls': async (p) => { for (let i = 0; i < 4; i++) { await p.locator('.dolls button').nth(i).click(); await p.waitForTimeout(800); } return (await p.locator('.dolls span').last().textContent()) === 'All gone!'; },
  'buttons/rubber-stamps': async (p) => { await p.click('.desk button >> nth=1'); await p.waitForSelector('.desk-mark'); return (await text(p, '.desk-mark')) === 'DECLINED'; },
  'buttons/gift-box': async (p) => { await p.evaluate(() => { navigator.clipboard.writeText = async (t) => { window.saved = t; }; }); await p.click('.gift'); await p.waitForTimeout(700); await p.click('.gift'); await p.waitForTimeout(100); return (await p.evaluate(() => window.saved)) === 'SOCKS15' && (await text(p, '.gift-label')) === 'Copied'; },
  'buttons/desk-bell': async (p) => { await p.click('.bell'); await p.click('.bell'); return (await text(p, '.bell-say')) === 'Yes, still on the way'; },
  'buttons/seesaw-vote': async (p) => { await p.click('.seesaw button >> nth=1'); const right = await p.locator('.seesaw').evaluate((el) => parseFloat(el.style.getPropertyValue('--tilt'))); return right > 0 && (await p.locator('.seesaw small').nth(1).textContent()) === '8 votes'; },
  'buttons/jelly': async (p) => { const d = () => p.getAttribute('.jelly-skin', 'd'); const a = await d(); await p.click('.jelly'); await p.waitForTimeout(120); return a !== (await d()); },
  'fields/tape-measure': async (p) => { const c = await p.locator('.tape-case').boundingBox(); await p.mouse.move(c.x + 60, c.y + 60); await p.mouse.down(); await p.mouse.move(c.x + 160, c.y + 60, { steps: 4 }); await p.mouse.up(); if (Number(await p.inputValue('.tape input')) < 40) return false; await p.fill('.tape input', '12.5'); const at = await p.locator('.tape').evaluate((el) => el.style.getPropertyValue('--at')); return (await text(p, '.tape output')) === '12.5cm' && at.startsWith('0.208') && has(p, '.tape-strip text'); },
  'fields/torch-search': async (p) => { await p.fill('.torch input', 'pa'); await p.keyboard.press('ArrowDown'); const second = await text(p, '.torch output'); await p.fill('.torch input', 'zzz'); return second === 'Passport, 2 of 4' && (await text(p, '.torch output')).startsWith('Nothing'); },
  'fields/scoop-rating': async (p) => { await p.check('.scoops [value="5"]', { force: true }); await p.check('.scoops [value="3"]', { force: true }); return (await p.locator('.scoop.is-on').count()) === 3 && (await text(p, '.scoops output')).startsWith('A good'); },
  'fields/giraffe-height': async (p) => { await p.fill('.giraffe input', '183'); return (await text(p, '.giraffe output')) === '183 cm' && (await text(p, '.giraffe-text span')) === '6 ft 0 in'; },
  'fields/currency-notes': async (p) => { await p.fill('.notes input >> nth=0', '10'); const yen = await p.inputValue('.notes input >> nth=1'); await p.click('.notes button'); return yen === '1,800' && (await p.inputValue('.notes input >> nth=1')) === '10' && (await p.inputValue('.notes select')) === 'JPY'; },
  'fields/plug-checks': async (p) => { await p.check('.plugs [value="fan"]', { force: true }); await p.waitForTimeout(500); return (await p.locator('.plugs :checked').count()) === 2 && (await p.locator('.plugs label:nth-of-type(4) .plug').evaluate((el) => getComputedStyle(el).transform)).includes('49'); },
  'fields/wind-compass': async (p) => { await p.focus('.compass svg'); await p.keyboard.press('PageUp'); await p.keyboard.press('ArrowLeft'); return (await p.inputValue('.compass input')) === '95' && (await text(p, '.compass output')) === 'East'; },
  'fields/ghost-email': async (p) => { await p.click('.ghost input'); await p.keyboard.type('a@ic'); await p.keyboard.press('Tab'); const done = await p.inputValue('.ghost input'); await p.fill('.ghost input', 'b@gmial.com'); await p.click('.ghost button'); return done === 'a@icloud.com' && (await p.inputValue('.ghost input')) === 'b@gmail.com'; },
  'fields/paint-mixer': async (p) => { for (const [i, v] of [100, 0, 100].entries()) await p.locator('.mixer [type="range"]').nth(i).fill(String(v)); const green = (await text(p, '.mixer output span')) === 'Leaf' || (await p.inputValue('[name="colour"]')) === '#058804'; for (let i = 0; i < 3; i++) await p.locator('.mixer [type="range"]').nth(i).fill('0'); return green && (await p.inputValue('[name="colour"]')) === '#ffffff'; },
  'fields/radio-tuner': async (p) => { await p.check('.tuner [value="Disco 99"]', { force: true }); return (await text(p, '.tuner output')).startsWith('Disco 99') && (await p.locator('.tuner').evaluate((el) => el.style.getPropertyValue('--to').trim())) === '90'; },
  'forms/mailbox-signup': async (p) => { await p.click('.mailbox button'); const asked = (await text(p, '.mailbox output')).startsWith('Write'); await p.fill('.mailbox input', 'a@b.co'); await p.click('.mailbox button'); await p.waitForSelector('.mailbox.is-sent'); return asked && (await text(p, '.mailbox output')).includes('a@b.co'); },
  'forms/table-booking': async (p) => { await p.check('[name="size"][value="8"]', { force: true }); const none = (await p.inputValue('[name="table"]')) === ''; await p.click('.table-spot >> nth=6'); await p.click('.table-side > button'); return none && (await text(p, '.table-plan output')).startsWith('Booked: Long table for 8'); },
  'forms/chat-form': async (p) => { const send = async (t) => { await p.fill('.chat input', t); await p.keyboard.press('Enter'); }; await p.click('.chat form button'); await p.waitForSelector('.chat input[placeholder^="Under"]'); await send('Bath'); await p.waitForSelector('.chat input[placeholder="Your name"]'); await send('Bo'); await p.waitForSelector('.chat input[type="tel"]'); await send('12'); await p.waitForSelector('text=a bit short'); await send('555 0142'); await p.click('text=Tomorrow'); await p.waitForSelector('text=All set'); return true; },
  'forms/cake-order': async (p) => { await p.check('.cake [name="tiers"][value="3"]', { force: true }); await p.fill('.cake [name="candles"]', '4'); await p.fill('.cake [name="message"]', 'Hi'); return (await p.locator('.cake-layer').count()) === 3 && (await text(p, '.cake button')) === 'Order for $88.00' && (await text(p, '.cake [data-message]')) === 'Hi'; },
  'forms/ballot-box': async (p) => { await p.click('.ballot button'); const asked = (await text(p, '.ballot-hint')).startsWith('Mark'); await p.check('.ballot input >> nth=0'); await p.click('.ballot button'); await p.waitForSelector('.ballot.is-done'); return asked && (await text(p, '.ballot .is-mine')) === 'Skate park27%'; },
  'forms/moving-van': async (p) => { const start = await text(p, '.van output'); await p.locator('.van [data-by="1"]').nth(3).click(); await p.waitForTimeout(500); return start === '$141' && (await text(p, '.van output')) === '$162' && (await p.locator('.van-item').count()) === 9; },
  'forms/name-badge': async (p) => { await p.fill('.badge [name="name"]', 'Bartholomew Longfellow'); const fits = await p.locator('.badge-name').evaluate((el) => el.scrollWidth <= el.clientWidth && el.textContent.startsWith('Bartholomew')); await p.check('.badge [value="#4bd6a0"]', { force: true }); await p.click('.badge button'); return fits && (await text(p, '.badge button')).startsWith('Pick'); },
  'forms/bug-report': async (p) => { const at = () => p.locator('.bug-crawler').evaluate((el) => el.style.transform); const a = await at(); await p.waitForTimeout(300); const moved = a !== (await at()); await p.fill('.bug [name="title"]', 'x'); await p.click('.bug button'); await p.waitForSelector('text=Got it'); return moved; },
  'forms/tip-jar': async (p) => { await p.click('.jar button'); const first = await text(p, '.jar output'); await p.fill('.jar [name="own"]', '200'); await p.click('.jar button'); return first === '$405 raised, $195 to go.' && (await text(p, '.jar output')).includes('whole roof') && (await p.locator('.jar-coin').count()) === 121; },
  'forms/receipt-checkout': async (p) => { await p.check('.till [value="van"]', { force: true }); await p.fill('.till [name="code"]', 'teapot'); const pay = await text(p, '.till button'); await p.fill('.till [name="name"]', 'Bo'); await p.fill('.till [name="street"]', 'A 1'); await p.fill('.till [name="city"]', 'Oslo'); await p.click('.till button'); return pay === 'Pay $60.82' && (await text(p, '.till-paper')).includes('PAID'); },
  'tables/tide-table': async (p) => { await p.focus('.tide [role="slider"]'); await p.keyboard.press('ArrowRight'); const a = await text(p, '.tide output'); await p.hover('.tide-sea >> nth=0'); return a.startsWith('Thu 14:45') && (await text(p, '.tide output')).startsWith('Mon 12:0'); },
  'tables/periodic-table': async (p) => { await p.locator('.elements-grid button').first().focus(); await p.keyboard.press('ArrowRight'); const he = await text(p, '.elements h2'); await p.click('.elements-families button >> nth=1'); return he === 'Helium' && (await p.locator('.elements-grid button').count()) === 118 && (await p.locator('.elements-grid .is-dim').count()) === 111; },
  'tables/kayak-compare': async (p) => { await p.check('.compare input'); await p.click('.compare-pick >> nth=2'); return (await p.locator('.compare tbody tr:visible').count()) === 6 && (await p.locator('.compare .is-best').count()) === 4 && (await p.locator('.compare-pick').nth(2).textContent()) === 'Chosen'; },
  'tables/week-timetable': async (p) => { await p.click('.week-class >> nth=10'); await p.click('.week-class >> nth=11'); const clash = await text(p, '.week output'); await p.click('.week-top [value="Bea"]'); return clash === 'Swing and House are at the same time.' && (await p.locator('.week-class.is-dim').count()) === 12; },
  'tables/file-tree': async (p) => { const start = await p.locator('.files-tree tbody tr').count(); await p.locator('.files-tree tr[data-at="/photos"]').focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowDown'); const at = await p.evaluate(() => document.activeElement.dataset.at); return start === 8 && at === '/photos/lisbon' && (await p.locator('.files-tree tbody tr').count()) === 11; },
  'tables/habit-stamps': async (p) => { const streak = () => text(p, '.habits tbody tr:nth-child(1) b'); const box = async (n) => { const b = await p.locator('.habits tbody tr:nth-child(1) label').nth(n).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2]; }; const before = await streak(); await p.mouse.move(...(await box(15))); await p.mouse.down(); await p.mouse.move(...(await box(18)), { steps: 12 }); await p.mouse.up(); const after = await streak(); await p.locator('.habits input').nth(18).focus(); await p.keyboard.press('Space'); return before === '0' && after === '7' && (await p.locator('.habits input').nth(18).isChecked()) === false; },
  'tables/log-tail': async (p) => { const start = await p.locator('.log tr').count(); await p.fill('.log input', 'gull'); const only = await p.locator('.log tr:visible').allTextContents(); await p.fill('.log input', ''); await p.waitForTimeout(1300); await p.locator('.log-scroll').evaluate((el) => { el.scrollTop = 0; }); await p.waitForSelector('.log-jump:not([hidden])'); return only.length > 2 && only.every((t) => /gull/i.test(t)) && (await p.locator('.log tr').count()) > start; },
  'tables/chess-moves': async (p) => { await p.click('.chess td [value="23"]'); const king = await p.locator('.chess-piece.is-white:not(.is-out)').evaluateAll((els) => els.filter((e) => e.textContent.startsWith('\u265a')).map((e) => e.style.getPropertyValue('--x'))[0]); await p.click('.chess td [value="33"]'); return king === '2' && (await p.locator('.chess-piece:not(.is-out)').count()) === 20; },
  'tables/movable-columns': async (p) => { const heads = () => p.locator('.birds th').allTextContents(); await p.locator('.birds th').first().focus(); await p.keyboard.press('Alt+ArrowRight'); const moved = (await heads()).join(); await p.click('.birds-top [value="mood"]', { force: true }); const a = await p.locator('.birds th').nth(3).boundingBox(); await p.mouse.move(a.x + 40, a.y + 20); await p.mouse.down(); const b = await p.locator('.birds th').first().boundingBox(); await p.mouse.move(b.x + 20, b.y + 20, { steps: 10 }); await p.mouse.up(); return moved.startsWith('Seen,Bird') && (await heads()).length === 5 && (await heads())[0] === 'Doing'; },
  'tables/recipe-scaler': async (p) => { const at = (n) => p.locator('.recipe-amount').nth(n).textContent(); const start = [await at(0), await at(2)].join(); await p.click('.recipe [data-by="1"]'); const five = await at(0); await p.check('.recipe [value="cups"]'); return start === '800 g,2' && five === '1 kg' && (await at(4)) === '3 cups'; },
  'dashboards/weather-station': async (p) => { await p.focus('.weather-chart'); for (let i = 0; i < 9; i++) await p.keyboard.press('ArrowRight'); return (await text(p, '.weather-now p')).startsWith('Heavy rain') && (await text(p, '[data-rain]')) === '95%'; },
  'dashboards/submarine': async (p) => { const deep = async () => parseFloat(await text(p, '[data-dial="press"] b')); await p.waitForFunction(() => document.querySelector('[data-dial="press"] b').textContent); const a = await deep(); await p.fill('.sub input', '200'); await p.waitForFunction((n) => parseFloat(document.querySelector('[data-dial="press"] b').textContent) > n + 1, a, { timeout: 9000 }); return true; },
  'dashboards/ski-lifts': async (p) => { await p.locator('.ski-lift').nth(3).focus(); await p.keyboard.press('Enter'); const name = await text(p, '.ski h2'); await p.click('.ski button'); return name === 'North Face' && (await text(p, '[data-wait]')).startsWith('Closed') && (await p.locator('.ski-run.is-shut').count()) === 1; },
  'dashboards/bakery': async (p) => { await p.evaluate(() => { Math.random = () => .4; }); const till = () => text(p, '.bakery header output'); const a = await till(); const low = await p.locator('.bakery-tag').nth(3).textContent(); await p.click('.bakery-oven button'); await p.waitForFunction(() => /(\d+) left/.exec(document.querySelectorAll('.bakery-tag')[3].textContent)?.[1] > 4, null, { timeout: 6000 }); return low === 'Lemon tart3 left' && a !== (await till()); },
  'dashboards/money-jars': async (p) => { const lid = p.locator('.jars-lid').nth(3); const b = await lid.boundingBox(); await p.mouse.move(b.x + 40, b.y + 10); await p.mouse.down(); await p.mouse.move(b.x + 40, b.y - 90, { steps: 5 }); await p.mouse.up(); const plans = await p.locator('.jars-lid').evaluateAll((els) => els.map((e) => Number(e.getAttribute('aria-valuenow')))); return plans[3] > 400 && plans[0] < 620 && Math.abs(plans.reduce((x, y) => x + y) - 1800) <= 3; },
  'dashboards/observatory': async (p) => { const orion = p.locator('.stars [value="Orion"]'); const early = await orion.isDisabled(); await p.fill('.stars input', '29'); await orion.click(); return early && (await text(p, '.stars h2')) === 'Orion' && (await text(p, '.stars output')) === '5:00'; },
  'dashboards/run-log': async (p) => { await p.click('.runs-week button >> nth=3'); await p.waitForTimeout(200); await p.focus('.runs-lines'); await p.hover('.runs-lines'); const mid = Number(await p.getAttribute('.runs-lines', 'aria-valuenow')); return (await text(p, '.runs h1')) === 'Late for the bus' && mid === 50 && (await text(p, '[data-pace]')) === '4:07'; },
  'dashboards/wind-farm': async (p) => { await p.fill('.farm input', '12'); const full = await text(p, '.farm-power b'); await p.locator('.farm-mill').first().focus(); await p.keyboard.press('Enter'); const less = await text(p, '.farm-power b'); await p.fill('.farm input', '27'); return full === '48.0 MW' && less === '40.0 MW' && (await text(p, '.farm-power span')).startsWith('Too strong'); },
  'dashboards/aquarium': async (p) => { const full = async () => parseInt(await text(p, '[data-food-text]')); const a = await full(); await p.click('[data-feed]'); await p.waitForFunction((n) => parseInt(document.querySelector('[data-food-text]').textContent) > n + 4, a, { timeout: 9000 }); await p.locator('.tank-fish').nth(5).focus(); await p.keyboard.press('Enter'); return (await text(p, '.tank h2')) === 'Old Moss'; },
  'dashboards/sound-desk': async (p) => { for (let i = 0; i < 5; i++) await p.click(`.desk5-strip button >> nth=${i}`); await p.waitForFunction(() => document.querySelector('[data-note]').textContent.startsWith('Silence')); await p.click('.desk5-strip button >> nth=0'); await p.waitForTimeout(600); return !(await text(p, '[data-note]')).startsWith('Silence'); },
  'templates/noodle-bar': async (p) => { const a = await text(p, '.noodle button'); await p.check('.noodle [name="top"] >> nth=1'); await p.click('.noodle [data-broth] label >> nth=2'); const b = await text(p, '.noodle button'); await p.click('.noodle button'); return a === 'Order for $13.50' && b === 'Order for $15.50' && (await text(p, '.noodle-said')).includes('47'); },
  'templates/barber-shop': async (p) => { await p.click('.barber [data-cuts] label >> nth=2'); await p.click('.barber [data-beards] label >> nth=2'); await p.click('.barber [data-times] label >> nth=7'); const b = await text(p, '.barber button'); await p.click('.barber button'); return b === 'Take the 15:20 chair, $44' && (await text(p, '.barber output')).includes('15:20') && (await p.locator('[data-times] :disabled').count()) === 3; },
  'templates/lighthouse-stay': async (p) => { await p.click('.light [data-go="1"]'); const top = await text(p, '.light h2'); const end = await p.isDisabled('.light [data-go="1"]'); await p.locator('.light-floor').nth(2).focus(); await p.keyboard.press('Enter'); await p.click('.light-book'); return top === 'Lamp room' && end && (await text(p, '.light h2')) === 'Low bunk' && (await text(p, '.light-book')) === 'Asked the keeper'; },
  'templates/type-specimen': async (p) => { await p.fill('[data-axis="wdth"]', '60'); await p.click('.specimen-glyphs button >> nth=17'); await p.mouse.move(1200, 200); await p.waitForTimeout(900); const w = await p.locator('.specimen-hero span').evaluateAll((els) => els.map((e) => parseFloat(e.style.getPropertyValue('--w')))); return (await text(p, '.specimen-big')) === 'R' && (await text(p, '.specimen output >> nth=0')) === '60' && w[6] > 130 && w[0] < 60; },
  'templates/podcast-show': async (p) => { await p.click('.show li button >> nth=2'); await p.waitForTimeout(1300); const t = await text(p, '.show time'); await p.click('.show-play'); const b = await p.locator('.show canvas').boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + 20); return /^0:0[1-3] \/ 28:00$/.test(t) && (await text(p, '.show time')).startsWith('14:0') && (await p.getAttribute('.show-play', 'aria-label')) === 'Play'; },
  'templates/wedding-invite': async (p) => { await p.click('.invite-flap'); await p.waitForFunction(() => !document.querySelector('.invite-card').inert); await p.waitForTimeout(700); await p.click('.invite-many button >> nth=1'); await p.click('.invite-send'); return (await text(p, '.invite-send')) === 'See you there, all 3 of you' && (await has(p, '.invite-petal')); },
  'templates/museum-walk': async (p) => { await p.mouse.move(600, 300); await p.mouse.wheel(0, 600); await p.waitForTimeout(1200); const at = await p.evaluate(() => document.querySelector('.museum-hall').scrollLeft); await p.focus('.museum-hall'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(500); return at > 600 && (await p.evaluate(() => document.querySelector('.museum-hall').scrollLeft)) > at; },
  'templates/crane-soon': async (p) => { const spot = (i) => p.locator('.crane-slot').nth(i).evaluate((e) => { const b = e.getBoundingClientRect(); return b.x + b.width / 2; }); await p.mouse.move((await spot(2)), 300); await p.waitForTimeout(2200); await p.mouse.click(await spot(2), 300); await p.waitForTimeout(900); const missed = (await text(p, '.crane p')).startsWith('Missed'); await p.mouse.move(await spot(0), 300); await p.waitForTimeout(2600); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForTimeout(900); return missed && (await text(p, '.crane p')) === 'Good. Now the letter O.'; },
  'templates/resume-islands': async (p) => { await p.locator('.isles-stop').nth(3).focus(); await p.keyboard.press('Enter'); const t = await text(p, '.isles h2'); await p.click('.isles [data-by="1"]'); return t === 'Lead designer' && (await text(p, '.isles h2')) === 'The next island' && (await p.isDisabled('.isles [data-by="1"]')); },
  'templates/app-landing': async (p) => { const n = () => p.locator('.sprout-leaf').evaluateAll((els) => els.filter((e) => e.style.transform === 'scale(1)').length); const a = await n(); await p.click('.sprout-water'); await p.click('.sprout-water'); await p.waitForTimeout(1900); return (await n()) > a + 3 && (await text(p, '.sprout-top span')) === 'More of that, please'; },
  'animated/firefly-jar': async (p) => { const b = p.locator('.jar7 button'); await b.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(300); const open = await b.getAttribute('aria-pressed'); await p.keyboard.press('Enter'); return open === 'true' && (await b.getAttribute('aria-label')) === 'Open the jar'; },
  'animated/snow-globe': async (p) => { const ink = () => p.evaluate(() => { const c = document.querySelector('.globe canvas'); const d = c.getContext('2d').getImageData(0, 0, 720, 300).data; let n = 0; for (let i = 3; i < d.length; i += 40) n += d[i] > 100; return n; }); const a = await ink(); await p.focus('.globe-ball'); await p.keyboard.press('Enter'); await p.waitForTimeout(1500); return a < 5 && (await ink()) > a + 20; },
  'animated/newtons-cradle': async (p) => { const turn = () => p.locator('.cradle-ball > g').evaluateAll((els) => els.map((e) => parseFloat(e.getAttribute('transform').slice(7)))); await p.locator('.cradle-ball').nth(1).focus(); await p.keyboard.press('Enter'); const seen = [0, 0, 0, 0, 0]; for (let i = 0; i < 30; i++) { (await turn()).forEach((v, k) => { seen[k] = Math.max(seen[k], -v); }); await p.waitForTimeout(50); } return seen[4] > 25 && seen[3] > 25 && seen[1] < 12; },
  'animated/jellyfish': async (p) => { const at = () => p.evaluate(() => { const c = document.querySelector('.jellies'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let sum = 0, n = 0; for (let i = 3; i < d.length; i += 400) if (d[i] > 90) { sum += (i / 4) % c.width; n++; } return [n, sum / n]; }); await p.waitForTimeout(600); const [n, a] = await at(); await p.waitForTimeout(700); return n > 60 && a !== (await at())[1]; },
  'animated/marble-run': async (p) => { await p.waitForFunction(() => parseInt(document.querySelector('.marbles output').textContent) > 0, null, { timeout: 12000 }); await p.locator('.marbles-plank').nth(3).focus(); await p.keyboard.press('ArrowLeft'); return (await p.locator('.marbles-plank').nth(3).getAttribute('aria-valuenow')) === '8'; },
  'animated/hourglass': async (p) => { const gone = async () => parseInt(await text(p, '.sandglass output')); await p.waitForTimeout(1500); const a = await gone(); await p.focus('.sandglass button'); await p.keyboard.press('Enter'); await p.waitForTimeout(900); const b = await gone(); return a > 0 && a < 50 && b > 50; },
  'animated/neon-sign': async (p) => { await p.waitForFunction(() => document.querySelectorAll('.neon .is-lit').length === 7, null, { timeout: 9000 }); await p.locator('.neon [role]').nth(1).focus(); await p.keyboard.press('Enter'); return (await p.locator('.neon [role]').nth(1).getAttribute('aria-checked')) === 'false'; },
  'animated/ink-water': async (p) => { const dark = () => p.evaluate(() => { const c = document.querySelector('.ink canvas'), k = document.createElement('canvas'); k.width = 96; k.height = 60; const x = k.getContext('2d'); x.drawImage(c, 0, 0, 96, 60); const d = x.getImageData(0, 0, 96, 60).data; let n = 0; for (let i = 0; i < d.length; i += 4) n += d[i] + d[i + 1] + d[i + 2] < 560; return n; }); await p.waitForTimeout(500); const a = await dark(); await p.check('.ink [value="1"]', { force: true }); await p.mouse.move(80, 80); await p.mouse.down(); for (let i = 1; i < 12; i++) await p.mouse.move(80 + i * 60, 80 + (i % 3) * 20); await p.mouse.up(); await p.waitForTimeout(400); return a > 100 && (await dark()) > a + 40; },
  'animated/dandelion': async (p) => { await p.waitForTimeout(300); await p.click('.clock9 button'); await p.waitForTimeout(1300); return (await text(p, '.clock9 p')) === '75 seeds to go'; },
  'animated/pendulum-wave': async (p) => { const shot = () => p.evaluate(() => document.querySelector('.waves15 canvas').toDataURL().length); const box = { x: 500, y: 350 }; await p.mouse.move(box.x, box.y); await p.mouse.down(); await p.mouse.move(box.x - 200, box.y, { steps: 4 }); await p.waitForTimeout(200); const a = await shot(); await p.waitForTimeout(200); const still = a === (await shot()); await p.mouse.up(); await p.waitForTimeout(500); return still && a !== (await shot()); },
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
