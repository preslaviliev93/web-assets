// What happens in each preview. `pose` prepares the still image, `act` is recorded as the animation.

export const scenes = {
  'buttons/keycap': {
    pose: async (a) => { await a.page.evaluate(() => document.querySelectorAll('.keycap')[2].classList.add('is-down')); await a.wait(200); },
    act: async (a) => { await a.wait(300); for (const n of [2, 1, 3]) { await a.over('.keycap', n); await a.down(); await a.wait(170); await a.up(); await a.wait(260); } await a.wait(300); },
  },
  'buttons/hold-to-delete': {
    pose: async (a) => { await a.over('.hold'); await a.down(); await a.wait(700); },
    act: async (a) => { await a.over('.hold'); await a.down(); await a.wait(600); await a.up(); await a.wait(500); await a.down(); await a.wait(1500); await a.up(); await a.wait(1100); },
  },
  'buttons/paper-plane': {
    pose: async (a) => { await a.click('.plane'); await a.wait(560); },
    act: async (a) => { await a.wait(200); await a.click('.plane'); await a.wait(3900); },
  },
  'buttons/ink-fill': {
    pose: async (a) => { await a.over('.ink', 0, 0.1, 0.5, 100); await a.wait(240); },
    act: async (a) => { await a.to(20, 250, 100); await a.over('.ink', 0); await a.wait(250); await a.over('.ink', 1); await a.wait(300); await a.over('.ink', 2); await a.wait(400); await a.to(520, 470); await a.wait(500); },
  },
  'buttons/ticket-tear': {
    pose: async (a) => { await a.click('.ticket'); await a.wait(330); },
    act: async (a) => { await a.wait(200); await a.over('.ticket', 0, 0.4); await a.wait(300); await a.click('.ticket', 0, 0.4); await a.wait(2200); },
  },
  'buttons/magnetic': {
    fps: 20, quality: 40,
    pose: async (a) => { await a.to(560, 170, 300); await a.wait(700); },
    act: async (a) => { await a.to(560, 170, 700); await a.wait(200); await a.to(520, 390, 600); await a.to(270, 370, 700); await a.to(260, 140, 600); await a.to(30, 60, 500); await a.wait(1000); },
  },
  'buttons/download': {
    pose: async (a) => { await a.over('.download'); await a.wait(300); },
    act: async (a) => { await a.over('.download'); await a.wait(500); await a.click('.download'); await a.wait(5200); },
  },
  'buttons/star-burst': {
    pose: async (a) => { await a.click('.star'); await a.wait(230); },
    act: async (a) => { await a.wait(200); await a.click('.star'); await a.wait(1900); await a.click('.star'); await a.wait(900); },
  },
  'fields/code-reels': {
    pose: async (a) => { await a.click('.code input'); await a.type('2468'); await a.wait(600); },
    act: async (a) => { await a.click('.code input'); await a.wait(200); await a.type('246813', 210); await a.wait(1100); for (let i = 0; i < 2; i++) { await a.key('Backspace'); await a.wait(160); } await a.type('10', 260); await a.wait(1600); },
  },
  'fields/notched-label': {
    pose: async (a) => { await a.click('.notch input'); await a.type('Ana Petrova', 5); await a.click('.notch input', 1); await a.type('ana@', 5); await a.click('.notch input', 2); await a.wait(300); },
    act: async (a) => { await a.click('.notch input'); await a.type('Ana Petrova'); await a.click('.notch input', 1); await a.type('ana@'); await a.click('.notch input', 2); await a.wait(900); await a.click('.notch input', 1, 0.8); await a.type('mail.com'); await a.wait(900); },
  },
  'fields/password-lock': {
    pose: async (a) => { await a.click('.lock button'); await a.click('.lock input'); await a.type('marble otter 41', 5); await a.wait(600); },
    act: async (a) => { await a.click('.lock button'); await a.click('.lock input', 0, 0.4); await a.type('marble otter 41', 190); await a.wait(1500); },
  },
  'fields/elastic-slider': {
    pose: async (a) => { await a.over('.elastic circle'); await a.down(); await a.to(500, 200, 300); await a.wait(200); },
    act: async (a) => { await a.over('.elastic circle'); await a.down(); await a.to(570, 170, 500); await a.up(); await a.wait(900); await a.down(); await a.to(570, 268, 100); await a.to(300, 360, 700); await a.up(); await a.wait(1300); },
  },
  'fields/sky-toggle': {
    act: async (a) => { await a.wait(400); await a.click('.sky', 0, 0.5, 0.7); await a.wait(1500); await a.click('.sky', 0, 0.5, 0.7); await a.wait(1100); },
  },
  'fields/rotary-dial': {
    pose: async (a) => { await a.page.evaluate(() => { document.querySelector('.rotary-plate').setAttribute('transform', 'rotate(0)'); document.querySelector('.rotary-number').textContent = '088 412'; }); },
    act: async (a) => { await a.click('.rotary-hole', 2); await a.wait(700); await a.click('.rotary-hole', 0); await a.wait(700); await a.click('.rotary-hole', 5); await a.wait(1900); },
  },
  'fields/folder-drop': {
    pose: async (a) => { await fill(a); await a.page.evaluate(() => document.querySelector('.folder').classList.add('is-over')); await a.wait(700); },
    act: async (a) => { await a.wait(300); await a.page.evaluate(() => document.querySelector('.folder').classList.add('is-over')); await a.wait(900); await fill(a); await a.page.evaluate(() => document.querySelector('.folder').classList.remove('is-over')); await a.wait(3200); },
  },
  'forms/live-card': {
    pose: async (a) => { await a.click('.pay input'); await a.type('4242424242424242', 5); await a.click('.pay input', 1); await a.type('Mira Kovac', 5); await a.click('.pay input', 2); await a.type('0929', 5); await a.wait(300); },
    act: async (a) => { await a.click('.pay input'); await a.type('4242424242424242', 80); await a.click('.pay input', 1); await a.type('Mira Kovac'); await a.click('.pay input', 2); await a.type('0929'); await a.click('.pay input', 3); await a.wait(700); await a.type('314', 150); await a.wait(700); await a.click('.pay button'); await a.wait(1100); },
  },
  'forms/boarding-pass': {
    pose: async (a) => { await a.click('.pass input'); await a.type('Jonas Berg', 5); await a.click('.pass input', 1); await a.type('Oslo', 5); await a.wait(300); },
    act: async (a) => { await a.click('.pass input'); await a.type('Jonas Berg', 90); await a.click('.pass input', 1); await a.type('Oslo', 160); await a.wait(400); await a.page.selectOption('.pass select', 'Saturday'); await a.wait(500); await a.click('.pass button'); await a.wait(1600); },
  },
  'forms/one-question': {
    pose: async (a) => { await a.type('Ines', 5); await a.key('Enter'); await a.wait(900); await a.over('.ask-choices label', 1); await a.wait(200); },
    act: async (a) => { await a.wait(400); await a.type('Ines', 110); await a.click('.ask-foot button'); await a.wait(900); await a.click('.ask fieldset:nth-of-type(2) label', 1); await a.wait(1200); await a.click('.ask fieldset:nth-of-type(3) label', 2); await a.wait(1200); await a.type('ines@mail.com', 45); await a.key('Enter'); await a.wait(1700); },
  },
  'forms/shy-owl': {
    pose: async (a) => { await a.click('.owl input'); await a.type('olive@tree.com', 5); await a.click('.owl input', 1, 0.3); await a.type('secret', 5); await a.click('.owl-show'); await a.wait(800); },
    act: async (a) => { await a.to(200, 80, 500); await a.to(700, 120, 600); await a.click('.owl input'); await a.type('olive@tree.com', 85); await a.click('.owl input', 1, 0.3); await a.wait(300); await a.type('hoot-hoot', 70); await a.wait(200); await a.click('.owl-show'); await a.wait(1300); await a.click('.owl-show'); await a.wait(800); },
  },
  'forms/postcard': {
    pose: async (a) => { await card(a, 2); await a.wait(200); },
    act: async (a) => { await card(a, 45); await a.wait(300); await a.click('.postcard button'); await a.wait(4000); },
  },
  'tables/stock-table': {
    pose: async (a) => { await a.click('.stock [data-row]', 1); await a.click('.stock [data-row]', 3); await a.wait(500); },
    act: async (a) => { await a.click('.stock th button', 3); await a.wait(600); await a.click('.stock [data-row]', 0); await a.click('.stock [data-row]', 1); await a.wait(700); await a.click('[data-bulk="restock"]'); await a.wait(900); await a.click('.stock input[type="search"]'); await a.type('fern', 130); await a.wait(1000); },
  },
  'tables/departures': {
    noPointer: true,
    pose: (a) => a.wait(2600),
    act: (a) => a.wait(10500),
  },
  'tables/plan-picker': {
    act: async (a) => { await a.wait(300); await a.click('.plans-period label', 1); await a.wait(900); await a.click('.plans-choose', 2); await a.wait(900); await a.click('.plans-choose', 0); await a.wait(800); await a.click('.plans-choose', 1); await a.wait(700); },
  },
  'tables/cohort-heatmap': {
    pose: async (a) => { await a.over('[data-v]', 11, 0.5, 0.5, 60); await a.wait(250); },
    act: async (a) => { for (const n of [9, 11, 18, 23, 3]) { await a.over('[data-v]', n); await a.wait(650); } await a.to(1000, 660); await a.wait(400); },
  },
  'dashboards/bike-share': {
    pose: async (a) => { await a.over('.bikes-chart', 0, 0.62, 0.5, 60); await a.wait(300); },
    act: async (a) => { await a.over('.bikes-chart', 0, 0.2, 0.5); await a.over('.bikes-chart', 0, 0.85, 0.4, 1500); await a.wait(400); await a.click('.bikes-range label', 2); await a.wait(900); await a.over('.bikes-hours i', 17); await a.wait(700); await a.over('.bikes-hours i', 134); await a.wait(800); await a.page.emulateMedia({ colorScheme: 'dark' }); await a.wait(1600); },
  },
  'dashboards/server-rack': {
    act: async (a) => { await a.wait(1200); await a.click('.rack-alert button'); await a.wait(3200); await a.click('.rack-unit', 1); await a.wait(1800); await a.click('.rack-unit', 6); await a.wait(1600); },
  },
  'dashboards/smart-home': {
    act: async (a) => { await a.click('[data-room="Kitchen"]', 0, 0.3, 0.6); await a.wait(500); await a.click('[data-room="Bedroom"]', 0, 0.15, 0.5); await a.wait(500); await a.over('.home-dial', 0, 0.5, 0.06); await a.down(); for (const [x, y] of [[0.75, 0.15], [0.92, 0.4], [0.93, 0.6]]) await a.over('.home-dial', 0, x, y, 350); await a.up(); await a.wait(600); await a.click('.home-off'); await a.wait(1100); },
  },
  'templates/desktop-portfolio': {
    pose: async (a) => { await doodle(a, 40); await a.click('#about .win-title span'); await a.wait(200); },
    act: async (a) => { await a.click('#work [data-show="2"]'); await a.wait(900); await a.over('#viewer .win-title span'); await a.down(); await a.to(320, 210, 600); await a.up(); await a.wait(300); await a.click('#viewer .win-title button'); await doodle(a, 220); await a.wait(800); },
  },
  'templates/desk-timer': {
    act: async (a) => { await a.over('.tock-dial', 0, 0.72, 0.83); await a.down(); for (const [x, y] of [[0.5, 0.92], [0.2, 0.8], [0.1, 0.5], [0.22, 0.24]]) await a.over('.tock-dial', 0, x, y, 420); await a.up(); await a.wait(500); await a.click('.tock-colors button', 1); await a.wait(900); await a.click('.tock-colors button', 2); await a.wait(1000); },
  },
  'templates/tin-bar': {
    pose: async (a) => { await a.click('.tin', 1, 0.5, 0.3); await a.wait(900); },
    act: async (a) => { await a.wait(300); await a.click('.tin', 1, 0.5, 0.3); await a.wait(900); await a.click('.tin', 2, 0.5, 0.3); await a.wait(900); await a.page.evaluate(() => scrollTo({ top: 420, behavior: 'smooth' })); await a.wait(1100); await a.click('.tin', 5, 0.5, 0.3); await a.wait(1100); },
  },
  'templates/lights-out-404': {
    noPointer: true,
    pose: (a) => a.to(640, 330, 60),
    act: async (a) => { await a.to(250, 480, 900); await a.wait(300); await a.to(640, 330, 900); await a.to(660, 640, 900); await a.wait(300); await a.to(1060, 480, 900); await a.wait(300); await a.click('.dark-help button'); await a.wait(1700); },
  },
  'animated/pull-lamp': {
    act: async (a) => { await tug(a); await a.wait(1500); await tug(a); await a.wait(1300); },
    pose: async (a) => { await tug(a); await a.wait(700); },
  },
  'animated/foil-card': {
    pose: async (a) => { await a.over('.foil', 0, 0.82, 0.2, 60); await a.wait(400); },
    act: async (a) => { for (const [x, y] of [[0.1, 0.8], [0.15, 0.15], [0.9, 0.12], [0.88, 0.85], [0.4, 0.5]]) await a.over('.foil', 0, x, y, 800); await a.to(760, 470); await a.wait(700); },
  },
  'animated/scatter-text': {
    pose: async (a) => { await a.wait(900); await a.to(470, 250, 200); await a.wait(400); },
    act: async (a) => { await a.wait(700); await a.to(150, 250, 500); await a.to(640, 260, 1100); await a.page.mouse.down(); await a.page.mouse.up(); await a.to(700, 440, 500); await a.wait(1300); await a.to(200, 230, 800); await a.wait(700); },
  },
  'animated/tablecloth': {
    act: async (a) => { await a.wait(500); await a.to(400, 330, 400); await a.down(); await a.to(650, 180, 500); await a.up(); await a.wait(1300); await a.to(300, 300, 400); await a.down(); await a.to(120, 440, 450); await a.up(); await a.wait(1700); },
  },
  'animated/silk-shader': {
    stillScale: 1, fps: 20, quality: 60,
    act: async (a) => { await a.to(200, 150, 1500); await a.to(620, 330, 1800); await a.wait(1500); },
  },
  'animated/flip-clock': { noPointer: true, act: (a) => a.wait(6000) },
  'animated/postcard-deck': {
    act: async (a) => { for (const x of [660, 140, 640]) { await a.to(400, 260, 350); await a.down(); await a.to(x, 220, 230); await a.up(); await a.wait(950); } },
  },
  'components/fruit-dock': {
    pose: async (a) => { await a.over('.dock a', 3, 0.5, 0.5, 100); await a.wait(400); await a.over('.dock a', 3, 0.5, 0.6, 60); await a.wait(400); },
    act: async (a) => { await a.to(190, 310, 400); await a.to(610, 310, 1500); await a.over('.dock a', 2, 0.5, 0.6, 700); await a.click('.dock a', 2, 0.5, 0.6); await a.wait(1400); await a.to(400, 470, 400); await a.wait(500); },
  },
  'components/toaster': {
    pose: async (a) => { for (const n of [2, 1, 0]) { await a.click('.toaster-buttons button', n); await a.wait(700); } },
    act: async (a) => { for (const n of [0, 1, 2]) { await a.click('.toaster-buttons button', n); await a.wait(800); } await a.click('.toaster li button', 1); await a.wait(1500); },
  },
  'components/loaders': { noPointer: true, pose: (a) => a.wait(700), act: (a) => a.wait(6000) },
  'components/command-menu': {
    pose: async (a) => { await a.click('.command-open'); await a.type('pr', 5); await a.wait(300); },
    act: async (a) => { await a.click('.command-open'); await a.wait(500); for (let i = 0; i < 3; i++) { await a.key('ArrowDown'); await a.wait(220); } await a.type('swg', 260); await a.wait(700); await a.key('Enter'); await a.wait(1200); },
  },
  'components/record-player': {
    pose: async (a) => { await a.click('.record-play'); await a.wait(1100); },
    act: async (a) => { await a.click('.record-play'); await a.wait(3000); await a.over('.record input', 0, 0.02); await a.down(); await a.over('.record input', 0, 0.75, 0.5, 900); await a.up(); await a.wait(1100); await a.click('.record-play'); await a.wait(1200); },
  },
  'components/cookie-bites': {
    pose: async (a) => { await a.click('.cookies input', 1); await a.click('.cookies input', 2); await a.to(300, 490, 60); await a.wait(1000); },
    act: async (a) => { for (const n of [1, 2, 3]) { await a.click('.cookies input', n); await a.wait(850); } await a.click('.cookies input', 1); await a.wait(600); await a.click('[data-save]'); await a.wait(1100); },
  },
  'buttons/zipper': {
    pose: async (a) => { await a.click('.zip'); await a.to(520, 330, 100); await a.wait(1300); },
    act: async (a) => { await a.wait(200); await a.click('.zip'); await a.wait(1700); await a.click('.zip'); await a.wait(1200); },
  },
  'buttons/wax-seal': {
    pose: async (a) => { await a.click('.seal', 0, 0.3); await a.wait(760); },
    act: async (a) => { await a.wait(200); await a.click('.seal', 0, 0.3); await a.wait(2300); },
  },
  'buttons/rocker-switch': {
    pose: async (a) => { await a.click('.rocker'); await a.wait(300); },
    act: async (a) => { await a.wait(300); for (const y of [0.25, 0.75, 0.25]) { await a.click('.rocker', 0, 0.6, y); await a.wait(700); } },
  },
  'buttons/bubble-wrap': {
    pose: async (a) => { for (const n of [3, 4, 13, 14, 15, 22, 24, 26, 37, 41]) await a.click('.wrap-sheet button', n); await a.to(700, 440, 50); await a.wait(200); },
    act: async (a) => { await a.click('.wrap-sheet button', 3); await a.click('.wrap-sheet button', 14); await a.over('.wrap-sheet button', 20); await a.down(); await a.over('.wrap-sheet button', 29, 0.5, 0.5, 900); await a.over('.wrap-sheet button', 45, 0.5, 0.5, 600); await a.up(); await a.wait(500); await a.click('.wrap-new'); await a.wait(700); },
  },
  'buttons/coin-slide': {
    pose: async (a) => { await a.over('.coin', 0, 0.1); await a.down(); await a.over('.coin', 0, 0.55, 0.5, 200); await a.wait(100); },
    act: async (a) => { await a.over('.coin', 0, 0.12); await a.down(); await a.over('.coin', 0, 0.5, 0.5, 500); await a.up(); await a.wait(700); await a.over('.coin', 0, 0.12); await a.down(); await a.over('.coin', 0, 1, 0.5, 900); await a.up(); await a.wait(1300); },
  },
  'buttons/open-door': {
    pose: async (a) => { await a.over('.door', 0, 0.7, 0.8); await a.wait(700); },
    act: async (a) => { await a.wait(300); await a.over('.door', 0, 0.7, 0.7); await a.wait(1200); await a.to(530, 40, 400); await a.wait(900); },
  },
  'buttons/match-strike': {
    quality: 92,
    pose: async (a) => { await a.click('.match', 0, 0.3, 0.3); await a.to(120, 320, 100); await a.wait(1000); },
    act: async (a) => { await a.wait(200); await a.click('.match', 0, 0.3, 0.45); await a.wait(1800); await a.click('.match', 0, 0.3, 0.45); await a.wait(1500); },
  },
  'buttons/share-fan': {
    pose: async (a) => { await a.click('.fan > button'); await a.wait(800); },
    act: async (a) => { await a.wait(200); await a.click('.fan > button'); await a.wait(800); await a.over('.fan a', 0); await a.over('.fan a', 3, 0.5, 0.5, 900); await a.wait(200); await a.click('.fan > button'); await a.wait(800); },
  },
  'buttons/copy-sheet': {
    pose: async (a) => { await a.page.evaluate(() => { document.querySelector('.sheet').classList.add('is-copied'); document.querySelector('.sheet [role]').textContent = 'Copied'; }); await a.wait(700); },
    act: async (a) => { await a.page.evaluate(() => { navigator.clipboard.writeText = async () => {}; }); await a.wait(200); await a.over('.sheet'); await a.wait(400); await a.click('.sheet'); await a.wait(3000); },
  },
  'buttons/spring-launcher': {
    pose: async (a) => { const [x, y] = await a.center('[data-grip]'); await a.to(x, y, 100); await a.down(); await a.to(x, y + 40, 150); await a.wait(150); },
    act: async (a) => { for (const d of [22, 50]) { const [x, y] = await a.center('[data-grip]'); await a.to(x, y); await a.down(); await a.to(x, y + d, 450); await a.wait(150); await a.up(); await a.wait(1500); } },
  },
  'fields/abacus-stepper': {
    act: async (a) => { await a.wait(200); await a.click('.abacus-rod:nth-child(1) button', 5); await a.wait(600); await a.click('.abacus-rod:nth-child(2) button', 7); await a.wait(600); await a.click('.abacus-rod:nth-child(1) button', 2); await a.wait(600); await a.click('.abacus-rod:nth-child(2) button', 1); await a.wait(900); },
  },
  'fields/mood-face': {
    pose: async (a) => { await a.page.locator('.mood input').fill('94'); await a.wait(400); },
    act: async (a) => { await a.over('.mood input', 0, 0.76); await a.down(); await a.over('.mood input', 0, 0.02, 0.5, 1500); await a.wait(400); await a.over('.mood input', 0, 0.36, 0.5, 700); await a.wait(400); await a.over('.mood input', 0, 0.98, 0.5, 1200); await a.up(); await a.wait(800); },
  },
  'fields/luggage-tags': {
    pose: async (a) => { await a.click('#tags-input'); for (const t of ['Swimsuit', 'Sun cream']) { await a.type(t, 5); await a.key('Enter'); } await a.type('Pass', 5); await a.wait(800); },
    act: async (a) => { await a.click('#tags-input'); for (const t of ['Swimsuit', 'Sun cream', 'Torch']) { await a.type(t, 70); await a.key('Enter'); await a.wait(550); } await a.click('.tags-item button', 1); await a.wait(900); },
  },
  'fields/time-zone-picker': {
    pose: async (a) => { await a.click('.zone input'); await a.wait(300); },
    act: async (a) => { await a.click('.zone input'); await a.wait(700); await a.type('united', 110); await a.wait(700); for (let i = 0; i < 4; i++) { await a.key('Backspace'); await a.wait(60); } await a.key('Backspace'); await a.key('Backspace'); await a.type('tok', 160); await a.wait(700); await a.key('Enter'); await a.wait(1000); },
  },
  'fields/stay-dates': {
    pose: async (a) => { await a.click('[data-turn="1"]'); await a.click('.stay-grid button:not(:disabled)', 10); await a.click('.stay-grid button:not(:disabled)', 19); await a.to(480, 580, 50); await a.wait(200); },
    act: async (a) => { await a.click('[data-turn="1"]'); await a.wait(300); await a.click('.stay-grid button:not(:disabled)', 10); await a.over('.stay-grid button:not(:disabled)', 21, 0.5, 0.5, 900); await a.over('.stay-grid button:not(:disabled)', 36, 0.5, 0.5, 900); await a.wait(300); await a.click('.stay-grid button:not(:disabled)', 33); await a.wait(1100); },
  },
  'fields/paint-fan': {
    act: async (a) => { for (const n of [2, 4, 8]) { await a.over('.paint label', n, 0.5, 0.12, 550); await a.wait(200); } await a.click('.paint label', 9, 0.5, 0.12); await a.wait(700); await a.click('.paint label', 1, 0.5, 0.12); await a.wait(900); },
  },
  'fields/bath-thermometer': {
    act: async (a) => { await a.over('.thermo input', 0, 0.5, 0.32); await a.down(); await a.over('.thermo input', 0, 0.5, 0.85, 1100); await a.wait(400); await a.over('.thermo input', 0, 0.5, 0.05, 1300); await a.wait(400); await a.over('.thermo input', 0, 0.5, 0.3, 600); await a.up(); await a.wait(400); await a.click('.thermo button'); await a.wait(900); },
  },
  'fields/clock-hands': {
    act: async (a) => { const [cx, cy] = await a.center('.hands svg'); const at = (deg, r) => [cx + Math.sin((deg * Math.PI) / 180) * r, cy - Math.cos((deg * Math.PI) / 180) * r]; await a.to(...at(120, 105)); await a.down(); for (const d of [160, 200, 240, 285, 330, 375, 420]) await a.to(...at(d, 105), 230); await a.up(); await a.wait(300); await a.to(...at(245, 60)); await a.down(); for (const d of [270, 295]) await a.to(...at(d, 60), 400); await a.up(); await a.wait(300); await a.click('[data-half="12"]'); await a.wait(800); },
  },
  'fields/signature-pad': {
    pose: async (a) => { await scribble(a, 40); },
    act: async (a) => { await a.wait(200); await scribble(a, 70); await a.wait(300); await a.click('[data-save]'); await a.wait(1000); },
  },
  'forms/pizza-order': {
    pose: async (a) => { await a.click('.pizza label', 5); await a.click('.pizza label', 7); await a.click('.pizza label', 2); await a.wait(900); },
    act: async (a) => { await a.wait(300); await a.click('.pizza label', 5); await a.wait(700); await a.click('.pizza label', 7); await a.wait(700); await a.click('.pizza label', 2); await a.wait(700); await a.click('.pizza label', 3); await a.wait(400); await a.click('.pizza-pay'); await a.wait(900); },
  },
  'forms/seat-map': {
    pose: async (a) => { await a.click('[data-seat="E5"]'); await a.click('[data-seat="E6"]'); await a.wait(400); },
    act: async (a) => { await a.over('[data-seat="A1"]'); await a.wait(300); await a.over('[data-seat="C13"]', 0, 0.5, 0.5, 900); await a.wait(300); await a.click('[data-seat="E5"]'); await a.wait(200); await a.click('[data-seat="E6"]'); await a.wait(500); await a.click('.seats-book'); await a.wait(1100); },
  },
  'forms/split-bill': {
    pose: async (a) => { await a.click('[data-add="1"]'); await a.to(480, 590, 50); await a.wait(700); },
    act: async (a) => { await a.wait(300); await a.click('[data-add="1"]'); await a.wait(400); await a.click('[data-add="1"]'); await a.wait(600); await a.click('.bill-tips label', 3); await a.wait(700); await a.click('[data-add="-1"]'); await a.wait(200); await a.click('[data-add="-1"]'); await a.wait(900); },
  },
  'forms/growing-password': {
    pose: async (a) => { await a.click('#grow-mail'); await a.type('ines@mail.com', 5); await a.click('#grow-pass'); await a.type('teapot canyon 42', 5); await a.wait(1100); },
    act: async (a) => { await a.click('#grow-pass'); await a.type('password', 90); await a.wait(700); await a.page.locator('#grow-pass').fill(''); await a.wait(400); await a.type('teapot canyon 42', 130); await a.wait(1400); },
  },
  'forms/fill-the-gaps': {
    pose: async (a) => { await a.click('.gaps input', 0); await a.type('Marguerite', 5); await a.page.selectOption('.gaps select', 'the trumpet'); await a.click('.gaps input', 1); await a.type('mar@brass.co', 5); await a.wait(200); },
    act: async (a) => { await a.click('.gaps input', 0); await a.type('Marguerite', 100); await a.wait(200); await a.over('.gaps select', 0); await a.page.selectOption('.gaps select', 'the trumpet'); await a.wait(500); await a.click('.gaps input', 1); await a.type('mar@brass.co', 80); await a.wait(200); await a.click('.gaps button'); await a.wait(1200); },
  },
  'forms/bike-repair': {
    pose: async (a) => { await a.click('.repair label', 0); await a.click('[data-part="Chain"] .repair-hit'); await a.click('.repair label', 0); await a.wait(300); },
    act: async (a) => { await a.click('.repair label', 0); await a.wait(300); await a.click('[data-part="Saddle"] .repair-hit'); await a.wait(400); await a.click('.repair label', 1); await a.wait(300); await a.click('[data-part="Chain"] .repair-hit'); await a.wait(400); await a.click('.repair label', 0); await a.wait(300); await a.click('.repair-send'); await a.wait(1000); },
  },
  'tables/league': {
    pose: async (a) => { await a.page.locator('.league input').nth(0).fill('0'); await a.page.locator('.league input').nth(1).fill('2'); await a.wait(800); },
    act: async (a) => { await a.wait(400); for (const [n, v] of [[0, '0'], [1, '2'], [2, '1'], [3, '4'], [4, '2'], [5, '0']]) { await a.click('.league input', n); await a.type(v); await a.wait(n % 2 ? 1100 : 100); } await a.wait(300); },
  },
  'tables/timeline': {
    act: async (a) => { await a.over('.plan-bar', 2); await a.down(); const [x, y] = await a.center('.plan-bar', 2); await a.to(x + 120, y, 800); await a.up(); await a.wait(400); await a.over('.plan-bar', 0, 0.98); await a.down(); const [u, v] = await a.center('.plan-bar', 0, 0.98); await a.to(u + 120, v, 700); await a.up(); await a.wait(400); await a.over('.plan-bar', 5); await a.down(); const [m, n] = await a.center('.plan-bar', 5); await a.to(m - 120, n, 700); await a.up(); await a.wait(800); },
  },
  'tables/mini-sheet': {
    pose: async (a) => { await a.click('[data-cell="F7"]'); await a.to(520, 640, 50); await a.wait(200); },
    act: async (a) => { await a.click('[data-cell="F7"]'); await a.wait(700); await a.click('[data-cell="B2"]'); await a.wait(200); await a.type('180', 160); await a.wait(700); await a.key('Enter'); await a.wait(300); await a.click('[data-cell="F9"]'); await a.type('=F7*0.1', 100); await a.wait(300); await a.key('Enter'); await a.wait(900); },
  },
  'tables/invoice': {
    act: async (a) => { await a.wait(300); await a.click('.invoice [data-add]'); await a.type('Sea urchin sketches', 50); await a.key('Tab'); await a.type('6', 60); await a.wait(400); await a.key('Tab'); await a.type('55', 90); await a.wait(700); await a.click('.invoice td button', 2); await a.wait(1000); },
  },
  'dashboards/beehives': {
    pose: async (a) => { await a.click('[data-hive="4"]'); await a.over('.hives-chart', 0, 0.42, 0.5, 200); await a.wait(200); },
    act: async (a) => { await a.click('[data-hive="4"]'); await a.wait(700); await a.click('[data-hive="0"]'); await a.wait(400); await a.over('.hives-chart', 0, 0.15, 0.5, 600); await a.over('.hives-chart', 0, 0.95, 0.5, 1300); await a.click('[data-hive="9"]'); await a.wait(800); },
  },
  'dashboards/metro': {
    pose: async (a) => { await a.page.locator('.metro-train').nth(12).dispatchEvent('click'); await a.wait(6500); },
    act: async (a) => { await a.wait(1200); const [x, y] = await a.center('.metro-train', 12); await a.to(x, y, 300); await a.page.locator('.metro-train').nth(12).dispatchEvent('click'); await a.wait(6000); await a.click('.metro-held button'); await a.wait(1800); },
  },
  'dashboards/coffee-roast': {
    fps: 15, quality: 65,
    pose: async (a) => { await a.wait(8000); await a.page.locator('#roast-gas').fill('88'); await a.wait(4500); await a.page.locator('#roast-gas').fill('58'); await a.wait(5000); },
    act: async (a) => { await a.wait(3000); await a.over('#roast-gas', 0, 0.66); await a.down(); await a.over('#roast-gas', 0, 0.95, 0.5, 500); await a.up(); await a.wait(3200); await a.down(); await a.over('#roast-gas', 0, 0.3, 0.5, 600); await a.up(); await a.wait(3200); },
  },
  'templates/record-fair': {
    act: async (a) => { await a.wait(500); await scrollBy(a, 1500, 3200); await a.wait(300); await scrollBy(a, 900, 1300); await a.wait(300); await a.page.locator('.tickets input').first().fill('1'); await a.wait(1000); },
  },
  'templates/trail-guide': {
    pose: async (a) => { await a.page.evaluate(() => document.documentElement.style.scrollBehavior = 'auto'); await a.page.evaluate(() => scrollTo(0, 560)); await a.wait(400); },
    act: async (a) => { await a.wait(500); await scrollBy(a, 3000, 6500); await a.wait(900); },
  },
  'templates/eclipse': {
    fps: 18, quality: 62,
    pose: async (a) => { await a.to(947, 460, 200); await a.wait(1800); },
    act: async (a) => { await a.to(640, 420, 50); await a.wait(700); await a.to(860, 420, 1500); await a.to(947, 430, 900); await a.wait(1800); await a.to(1050, 430, 1200); await a.to(1240, 430, 900); await a.wait(700); },
  },
  'templates/vending-links': {
    pose: async (a) => { await a.click('[data-code="B2"]'); await a.wait(1400); },
    act: async (a) => { await a.wait(200); await a.over('[data-code="A1"]'); await a.click('[data-code="B2"]'); await a.wait(1500); await a.click('[data-key="C"]'); await a.wait(200); await a.click('[data-key="1"]'); await a.wait(1700); },
  },
  'animated/koi-pond': {
    fps: 18, quality: 62,
    pose: async (a) => { await a.click('.pond', 0, 0.52, 0.45); await a.wait(1300); },
    act: async (a) => { await a.wait(700); await a.click('.pond', 0, 0.5, 0.42); await a.wait(3000); await a.click('.pond', 0, 0.68, 0.32); await a.wait(2800); },
  },
  'animated/lava-lamp': {
    pose: async (a) => { await a.wait(2500); },
    act: async (a) => { await a.wait(2200); await a.over('.lava input', 0, 0.3); await a.down(); await a.over('.lava input', 0, 0.97, 0.5, 700); await a.up(); await a.wait(4500); },
  },
  'animated/domino-text': {
    pose: async (a) => { await a.click('.domino button'); await a.to(480, 590, 50); await a.wait(480); },
    act: async (a) => { await a.wait(300); await a.click('.domino button'); await a.wait(1900); await a.click('.domino button'); await a.wait(1300); },
  },
  'animated/train-marquee': {
    pose: async (a) => { await a.wait(600); },
    noPointer: true,
    act: async (a) => { await a.wait(6500); },
  },
  'animated/folding-map': {
    pose: async (a) => { await a.click('.map', 0, 0.5, 0.5); await a.to(480, 595, 60); await a.wait(2000); },
    act: async (a) => { await a.wait(400); await a.click('.map', 0, 0.5, 0.5); await a.wait(2600); await a.click('.map', 0, 0.5, 0.5); await a.wait(1900); },
  },
  'animated/starlings': {
    fps: 18, quality: 60,
    pose: async (a) => { await a.wait(1500); },
    act: async (a) => { await a.wait(2400); for (let i = 0; i < 4; i++) { await a.to([420, 560, 380, 640][i], [220, 260, 180, 240][i], 700); } await a.to(940, 20, 400); await a.wait(1600); },
  },
  'animated/spirograph': {
    fps: 18, quality: 62,
    pose: async (a) => { await a.wait(5600); await a.page.locator('.spiro fieldset label').nth(1).click(); await a.page.locator('[name="teeth"]').fill('65'); await a.wait(3300); },
    act: async (a) => { await a.wait(4200); await a.page.locator('[data-clear]').hover(); await a.click('.spiro fieldset label', 1); await a.over('[name="teeth"]', 0, 0.5); await a.down(); await a.over('[name="teeth"]', 0, 0.7, 0.5, 400); await a.up(); await a.wait(3800); },
  },
  'animated/rainy-window': {
    pose: async (a) => { await a.to(300, 330, 60); for (const [x, y] of [[420, 220], [560, 330], [700, 210], [760, 320]]) await a.to(x, y, 260); await a.wait(1300); },
    act: async (a) => { await a.wait(1000); await a.to(250, 330, 500); for (const [x, y] of [[380, 210], [500, 330], [640, 200], [740, 310]]) await a.to(x, y, 450); await a.wait(3200); },
  },
  'animated/kaleidoscope': {
    fps: 16, quality: 50,
    pose: async (a) => { await a.wait(1200); },
    act: async (a) => { await a.wait(800); await a.to(640, 300, 300); await a.down(); for (const d of [40, 80, 120, 160, 200]) await a.to(480 + Math.cos(d / 57.3) * 160, 300 + Math.sin(d / 57.3) * 160, 330); await a.up(); await a.wait(3000); },
  },
  'animated/pluck-strings': {
    fps: 20, quality: 60,
    pose: async (a) => { await a.to(560, 60, 30); await a.to(560, 270, 500); await a.wait(60); await a.page.evaluate(() => document.querySelector('.strings').dispatchEvent(new KeyboardEvent('keydown', { key: '5' }))); await a.wait(90); },
    act: async (a) => { await a.to(560, 60, 100); await a.wait(200); await a.to(600, 560, 1500); await a.wait(600); await a.to(540, 60, 420); await a.wait(500); await a.to(610, 300, 700); await a.wait(1300); },
  },
  'components/photo-wall': {
    act: async (a) => { await a.over('.wall figure', 4); await a.down(); await a.to(470, 420, 800); await a.up(); await a.wait(300); await a.over('.wall figure', 0); await a.down(); await a.to(250, 230, 600); await a.up(); await a.wait(300); await a.click('.wall figure', 2, 0.5, 0.35); await a.wait(1500); await a.key('Escape'); await a.wait(500); },
  },
  'components/filing-tabs': {
    act: async (a) => { await a.wait(200); await a.click('.files [role="tab"]', 1, 0.5, 0.25); await a.wait(1000); await a.click('.files [role="tab"]', 3, 0.5, 0.25); await a.wait(1100); await a.click('.files [role="tab"]', 2, 0.5, 0.25); await a.wait(1000); },
  },
  'components/squeezebox': {
    act: async (a) => { await a.wait(300); await a.click('.squeeze summary', 1); await a.wait(1000); await a.click('.squeeze summary', 3); await a.wait(1000); await a.click('.squeeze summary', 0); await a.wait(1100); },
  },
  'components/roller-blind': {
    pose: async (a) => { await a.page.locator('.blind input').fill('52'); await a.page.evaluate(() => document.activeElement.blur()); await a.wait(100); },
    act: async (a) => { await a.over('.blind', 0, 0.5, 0.46); await a.down(); await a.over('.blind', 0, 0.5, 0.9, 1200); await a.wait(200); await a.over('.blind', 0, 0.5, 0.12, 1500); await a.over('.blind', 0, 0.5, 0.6, 900); await a.up(); await a.wait(700); },
  },
  'components/slide-viewer': {
    act: async (a) => { await a.wait(300); for (let i = 0; i < 4; i++) { await a.click('.viewer-lever', 0, 0.75); await a.wait(1050); } },
  },
  'components/toy-piano': {
    pose: async (a) => { for (const k of ['a', 'd', 'g']) await a.page.keyboard.down(k); await a.wait(150); },
    act: async (a) => { await a.click('.piano header button'); await a.wait(5600); },
  },
  'components/sticky-board': {
    pose: async (a) => { await a.over('.board li', 1); await a.down(); const [x, y] = await a.center('.board ul', 1, 0.6, 0.62); await a.to(x, y, 500); await a.wait(350); },
    act: async (a) => { await a.wait(200); await a.over('.board li', 1); await a.down(); await a.over('.board ul', 1, 0.3, 0.55, 800); await a.up(); await a.wait(500); await a.over('.board ul:nth-of-type(1) li', 0); const [x, y] = await a.center('.board section:nth-child(2) li', 0); await a.to(x, y, 400); await a.down(); await a.over('.board ul', 2, 0.72, 0.16, 800); await a.up(); await a.wait(900); },
  },
  'components/pie-menu': {
    quality: 95,
    pose: async (a) => { await flick(a, 200, 240, -60, 40); await flick(a, 760, 420, 0, -70); await flick(a, 720, 170, 50, 50); await flick(a, 230, 460, 70, -30); await a.wait(400); await a.to(480, 330, 50); await a.down(); await a.to(480, 420, 200); await a.wait(300); },
    act: async (a) => { await flick(a, 260, 240, 0, -80, 700); await flick(a, 680, 200, 0, 90, 600); await flick(a, 640, 420, 78, -44, 450); await flick(a, 300, 430, -78, 44, 350); await a.wait(900); },
  },
  'components/balloon-reactions': {
    pose: async (a) => { for (const [n, t] of [[0, 900], [2, 500]]) { await a.over('.react button', n, 0.5, 0.5, 60); await a.down(); await a.wait(t); await a.up(); await a.wait(250); } await a.over('.react button', 1, 0.5, 0.5, 60); await a.down(); await a.wait(1000); },
    act: async (a) => { await a.over('.react button', 0); await a.down(); await a.wait(1400); await a.up(); await a.click('.react button', 2); await a.click('.react button', 1); await a.click('.react button', 1); await a.click('.react button', 0); await a.over('.react button', 1); await a.down(); await a.wait(900); await a.up(); await a.wait(2300); },
  },
  'components/parcel-tracker': {
    pose: async (a) => { for (let i = 0; i < 3; i++) await a.click('[data-go="1"]'); await a.wait(2400); },
    act: async (a) => { await a.wait(200); for (let i = 0; i < 3; i++) { await a.click('[data-go="1"]'); await a.wait(1450); } await a.wait(900); },
  },
  'buttons/cat-switch': {
    pose: async (a) => { await a.click('.catbox button'); await a.wait(1390); },
    act: async (a) => { await a.wait(200); await a.click('.catbox button'); await a.wait(2700); for (let i = 0; i < 2; i++) { await a.page.click('.catbox button'); await a.wait(1950); } await a.page.click('.catbox button'); await a.wait(1500); },
  },
  'buttons/lift-call': {
    pose: async (a) => { await a.click('.lift button'); await a.page.waitForSelector('.lift.is-open'); await a.wait(420); },
    act: async (a) => { await a.wait(200); await a.click('.lift button'); await a.page.waitForSelector('.lift.is-open'); await a.wait(2300); },
  },
  'buttons/pig-tip': {
    pose: async (a) => { await a.page.click('.pig'); await a.page.evaluate(() => document.getAnimations().forEach((n) => { n.pause(); n.currentTime = 300; })); },
    act: async (a) => { await a.wait(200); await a.click('.pig', 0, .5, .8); await a.wait(1500); await a.click('.pig', 0, .5, .8); await a.wait(700); await a.click('.pig', 0, .5, .8); await a.wait(1700); },
  },
  'buttons/shutter': {
    pose: async (a) => { await a.page.addStyleTag({ content: '.shutter-iris{rotate:22deg!important}.shutter-iris path{--open:46!important}' }); await a.wait(300); },
    act: async (a) => { await a.wait(200); await a.click('.shutter button'); await a.wait(1900); await a.click('.shutter button'); await a.wait(2400); },
  },
  'buttons/nesting-dolls': {
    pose: async (a) => { for (let i = 0; i < 2; i++) { await a.page.click(`.dolls button >> nth=${i}`); await a.wait(1000); } await a.page.evaluate(() => { document.querySelectorAll('.dolls button')[2].click(); document.activeElement.blur(); }); await a.wait(1100); await a.page.evaluate(() => document.activeElement.blur()); await a.wait(300); },
    act: async (a) => { await a.wait(200); for (let i = 0; i < 4; i++) { await a.click('.dolls button', i); await a.wait(i < 3 ? 850 : 2400); } },
  },
  'buttons/rubber-stamps': {
    pose: async (a) => { await a.page.evaluate(() => { Math.random = () => .3; document.querySelector('.desk button').click(); }); await a.wait(870); },
    act: async (a) => { await a.wait(200); await a.click('.desk button', 0); await a.wait(1900); await a.click('.desk button', 1); await a.wait(2100); },
  },
  'buttons/gift-box': {
    pose: async (a) => { await a.page.click('.gift'); await a.wait(640); },
    act: async (a) => { await a.wait(200); await a.over('.gift', 0, .5, .6); await a.wait(400); await a.click('.gift', 0, .5, .6); await a.wait(1900); },
  },
  'buttons/desk-bell': {
    pose: async (a) => { await a.page.evaluate(() => { const b = document.querySelector('.bell'); b.dataset.sound = 'off'; b.click(); b.classList.add('is-down'); document.getAnimations().forEach((n) => { n.pause(); n.currentTime = 300; }); }); await a.wait(200); },
    act: async (a) => { await a.page.evaluate(() => { document.querySelector('.bell').dataset.sound = 'off'; }); await a.wait(200); await a.click('.bell', 0, .5, .25); await a.wait(1300); for (let i = 0; i < 4; i++) { await a.down(); await a.wait(100); await a.up(); await a.wait(650); } await a.wait(700); },
  },
  'buttons/seesaw-vote': {
    pose: async (a) => { await a.page.click('.seesaw button >> nth=1'); await a.page.evaluate(() => document.activeElement.blur()); await a.wait(1100); },
    act: async (a) => { await a.wait(200); await a.click('.seesaw button', 1); await a.wait(1500); await a.click('.seesaw button', 0); await a.wait(1700); },
  },
  'buttons/jelly': {
    pose: async (a) => { await a.page.mouse.move(250, 160); await a.down(); await a.wait(110); await a.up(); },
    act: async (a) => { await a.wait(200); await a.click('.jelly', 0, .3, .4); await a.wait(900); await a.click('.jelly', 0, .8, .6); await a.wait(700); await a.click('.jelly', 1, .6, .3); await a.wait(1700); },
  },
  'fields/tape-measure': {
    pose: async (a) => { await a.page.fill('.tape input', '41.5'); await a.page.evaluate(() => document.activeElement.blur()); },
    act: async (a) => { await a.wait(200); await a.over('.tape-case', 0, .5, .8); await a.down(); await a.to(640, 330, 900); await a.wait(200); await a.to(180, 330, 1000); await a.wait(200); await a.to(470, 330, 700); await a.up(); await a.wait(800); },
  },
  'fields/torch-search': {
    pose: async (a) => { await a.page.fill('.torch input', 'fairy'); await a.wait(1200); },
    act: async (a) => { await a.click('.torch input'); await a.type('ta', 200); await a.wait(900); await a.type('x', 200); await a.wait(900); for (let i = 0; i < 3; i++) await a.key('Backspace'); await a.type('sk', 220); await a.wait(900); await a.key('Backspace'); await a.wait(300); await a.key('ArrowDown'); await a.wait(800); await a.key('ArrowDown'); await a.wait(1000); },
  },
  'fields/scoop-rating': {
    pose: async (a) => { await a.page.check('.scoops [value="4"]', { force: true }); await a.wait(1400); },
    act: async (a) => { await a.wait(200); await a.click('.scoops label', 1); await a.wait(1200); await a.click('.scoops label', 4); await a.wait(1600); await a.click('.scoops label', 2); await a.wait(1100); },
  },
  'fields/giraffe-height': {
    pose: async (a) => { await a.page.fill('.giraffe input', '188'); await a.page.evaluate(() => document.activeElement.blur()); await a.wait(600); },
    act: async (a) => { await a.wait(200); await a.over('.giraffe input', 0, .5, .36); await a.down(); await a.to(475, 100, 800); await a.wait(300); await a.to(475, 400, 900); await a.wait(200); await a.to(475, 200, 700); await a.up(); await a.wait(900); },
  },
  'fields/currency-notes': {
    pose: async (a) => { await a.page.evaluate(() => { document.querySelectorAll('.notes select')[1].value = 'GBP'; document.querySelector('.notes select').dispatchEvent(new Event('change')); }); },
    act: async (a) => { await a.wait(200); await a.click('.notes button'); await a.wait(1000); await a.page.evaluate(() => { document.querySelector('.notes input').focus(); document.querySelector('.notes input').select(); }); await a.type('9000', 130); await a.wait(600); await a.click('.notes button'); await a.wait(900); await a.page.selectOption('.notes select >> nth=1', 'USD'); await a.wait(1000); },
  },
  'fields/plug-checks': {
    pose: async (a) => { for (const v of ['coffee', 'fan']) await a.page.check(`.plugs [value="${v}"]`, { force: true }); await a.wait(500); },
    act: async (a) => { await a.wait(200); for (const i of [3, 1, 2]) { await a.click('.plugs label', i, .5, .5); await a.wait(650); } await a.wait(900); await a.click('.plugs label', 0, .5, .5); await a.wait(1100); },
  },
  'fields/wind-compass': {
    fps: 18, quality: 55,
    pose: async (a) => { await a.wait(600); },
    act: async (a) => { await a.wait(200); const [x, y] = await a.center('.compass svg'); const at = (d) => [x + Math.sin(d * Math.PI / 180) * 138, y - Math.cos(d * Math.PI / 180) * 138]; await a.to(...at(55), 400); await a.down(); for (let d = 55; d <= 290; d += 9) await a.to(...at(d), 34); await a.up(); await a.wait(900); await a.to(...at(200), 300); await a.down(); await a.wait(60); await a.up(); await a.wait(900); },
  },
  'fields/ghost-email': {
    pose: async (a) => { await a.click('.ghost input'); await a.type('milo.stern@g', 5); await a.wait(700); await a.page.addStyleTag({ content: '.ghost-body svg{animation:none!important}' }); },
    act: async (a) => { await a.click('.ghost input', 0, .4); await a.type('milo@', 110); await a.wait(700); await a.type('ou', 200); await a.wait(800); await a.key('Tab'); await a.wait(800); await a.page.fill('.ghost input', 'milo'); await a.type('@gmial.com', 80); await a.wait(900); await a.click('.ghost button'); await a.wait(1000); },
  },
  'fields/paint-mixer': {
    fps: 14, quality: 45,
    act: async (a) => { await a.wait(200); const go = async (n, f) => { const v = await a.page.locator('.mixer [type="range"]').nth(n).inputValue(); await a.over('.mixer [type="range"]', n, .03 + v / 100 * .94, .5); await a.down(); await a.over('.mixer [type="range"]', n, .03 + f * .94, .5, 600); await a.up(); await a.wait(100); }; await go(1, .05); await go(0, .85); await go(1, .6); await a.wait(500); },
  },
  'fields/radio-tuner': {
    fps: 16, quality: 45,
    pose: async (a) => { await a.page.check('.tuner [value="Garage Hour"]', { force: true }); await a.wait(1100); },
    act: async (a) => { await a.wait(200); await a.click('.tuner label', 0); await a.wait(900); await a.click('.tuner label', 4); await a.wait(1400); await a.click('.tuner label', 1); await a.wait(1400); },
  },
  'forms/mailbox-signup': {
    pose: async (a) => { await a.page.fill('.mailbox input', 'nora@mail.com'); await a.page.evaluate(() => { document.querySelector('.mailbox').requestSubmit(); }); await a.wait(100); await a.page.evaluate(() => document.getAnimations().forEach((n) => { n.pause(); n.currentTime = 800; })); },
    act: async (a) => { await a.click('.mailbox input'); await a.type('nora@mail.com', 55); await a.click('.mailbox button'); await a.wait(3000); },
  },
  'forms/table-booking': {
    act: async (a) => { await a.wait(300); await a.click('[data-sizes] label', 6); await a.wait(600); await a.click('.table-spot', 6, .5, .5); await a.wait(800); await a.click('[data-sizes] label', 2); await a.wait(700); await a.click('.is-times label', 0); await a.wait(700); await a.click('.table-spot', 7, .5, .5); await a.wait(600); await a.click('.table-side > button'); await a.wait(1100); },
  },
  'forms/chat-form': {
    pose: async (a) => { await a.page.click('.chat form button'); await a.wait(1200); await a.type('Under the kitchen sink', 2); await a.key('Enter'); await a.wait(1200); await a.type('Sam Okafor', 2); await a.key('Enter'); await a.wait(1300); },
    act: async (a) => { await a.wait(300); await a.click('.chat form button'); await a.wait(1100); await a.type('Under the kitchen sink', 40); await a.key('Enter'); await a.wait(1100); await a.type('Sam', 90); await a.key('Enter'); await a.wait(1100); await a.type('555 0142', 60); await a.key('Enter'); await a.wait(1100); await a.click('.chat form button', 1); await a.wait(2300); },
  },
  'forms/cake-order': {
    pose: async (a) => { await a.page.check('.cake [name="tiers"][value="3"]', { force: true }); await a.wait(700); },
    act: async (a) => { await a.wait(400); await a.click('.cake [name="tiers"]', 2); await a.wait(800); await a.click('.cake-swatch', 1); await a.wait(800); await a.page.focus('.cake [name="candles"]'); for (let i = 0; i < 3; i++) { await a.key('ArrowRight'); await a.wait(130); } await a.page.evaluate(() => { const m = document.querySelector('.cake [type="text"]'); m.focus(); m.select(); }); await a.type('Nine, Ada!', 80); await a.wait(400); await a.click('.cake-swatch', 3); await a.wait(1100); },
  },
  'forms/ballot-box': {
    pose: async (a) => { await a.page.check('.ballot input >> nth=1'); },
    act: async (a) => { await a.wait(200); await a.click('.ballot label', 1, .2); await a.wait(400); await a.click('.ballot button'); await a.wait(3300); },
  },
  'forms/moving-van': {
    pose: async (a) => { for (const i of [3, 5, 2, 4]) { await a.page.locator(`.van fieldset >> nth=${i}`).locator('[data-by="1"]').click(); } await a.page.evaluate(() => document.activeElement.blur()); await a.wait(700); },
    act: async (a) => { await a.wait(300); for (const n of [7, 11, 5, 5, 9]) { await a.click('.van [data-by]', n); await a.wait(420); } await a.wait(300); await a.click('.van-go'); await a.wait(2500); },
  },
  'forms/name-badge': {
    pose: async (a) => { await a.page.fill('.badge [name="name"]', 'Imani'); await a.page.fill('.badge [name="job"]', 'Bridge engineer'); await a.page.fill('.badge [name="ask"]', 'sourdough disasters'); await a.page.check('.badge [value="#ffc531"]', { force: true }); await a.page.evaluate(() => document.activeElement.blur()); await a.wait(500); },
    fps: 15, quality: 50,
    act: async (a) => { await a.click('.badge [name="name"]'); await a.type('Imani', 90); await a.click('.badge [name="job"]'); await a.type('Bridge engineer', 35); await a.click('.badge [name="ask"]'); await a.type('sourdough', 50); await a.click('.badge fieldset label', 2); await a.wait(500); await a.click('.badge button'); await a.wait(1600); },
  },
  'forms/bug-report': {
    pose: async (a) => { await a.page.fill('.bug [name="title"]', 'The save button moos'); await a.page.fill('.bug textarea', 'Saving a photo of a cow, to be fair'); await a.page.evaluate(() => { Math.random = () => .42; }); await a.page.check('.bug [value="4"]', { force: true }); await a.page.evaluate(() => document.activeElement.blur()); await a.wait(1100); },
    act: async (a) => { await a.click('.bug [name="title"]', 0, .4); await a.type('The save button moos', 45); for (const n of [1, 2, 3]) { await a.click('.bug fieldset label', n); await a.wait(650); } await a.click('.bug button', 0, .2); await a.wait(2300); },
  },
  'forms/tip-jar': {
    pose: async (a) => { await a.page.check('.jar [value="60"]', { force: true }); await a.page.evaluate(() => document.querySelector('.jar').requestSubmit()); await a.wait(820); },
    act: async (a) => { await a.wait(200); await a.click('.jar button'); await a.wait(1300); await a.click('.jar fieldset label', 2); await a.wait(300); await a.click('.jar button'); await a.wait(1800); await a.click('.jar-own input'); await a.type('140', 120); await a.click('.jar button'); await a.wait(2700); },
  },
  'forms/receipt-checkout': {
    pose: async (a) => { await a.page.fill('.till [name="name"]', 'Oscar Lindqvist'); await a.page.fill('.till [name="street"]', '14 Mill Lane'); await a.page.fill('.till [name="city"]', 'Malmo'); await a.page.fill('.till [name="code"]', 'TEAPOT'); await a.page.evaluate(() => document.activeElement.blur()); await a.wait(1300); },
    act: async (a) => { await a.wait(700); await a.click('.till [name="name"]'); await a.type('Oscar Lindqvist', 45); await a.click('.till [name="street"]'); await a.type('14 Mill Lane', 45); await a.click('.till [name="city"]'); await a.type('Malmo', 60); await a.click('.till [name="code"]'); await a.type('TEAPOT', 90); await a.wait(300); await a.click('.till button'); await a.wait(1700); },
  },
  'tables/tide-table': {
    fps: 14, quality: 50,
    act: async (a) => { await a.over('.tide-sea', 3, .1); await a.over('.tide-sea', 3, .85, .5, 2200); await a.over('.tide-sea', 5, .6, .5, 500); await a.over('.tide-sea', 5, .12, .5, 1500); await a.over('.tide-sea', 1, .5, .5, 800); await a.wait(500); },
  },
  'tables/periodic-table': {
    fps: 14, quality: 45,
    act: async (a) => { await a.wait(200); for (const n of [28, 78, 91]) { await a.over('.elements-grid button', n, .5, .5, 400); await a.wait(350); } await a.click('.elements-families button', 1); await a.wait(700); await a.over('.elements-grid button', 9, .5, .5, 500); await a.wait(400); await a.click('.elements-families button', 8); await a.wait(900); },
  },
  'tables/kayak-compare': {
    act: async (a) => { await a.wait(200); await a.over('.compare thead th', 1); await a.wait(400); await a.over('.compare thead th', 2, .5, .4, 300); await a.wait(400); await a.over('.compare thead th', 3, .5, .4, 300); await a.wait(300); await a.click('.compare input'); await a.wait(700); await a.click('.compare-pick', 1); await a.wait(800); },
  },
  'tables/week-timetable': {
    pose: async (a) => { for (const n of [0, 6, 13]) await a.page.click(`.week-class >> nth=${n}`); await a.page.evaluate(() => document.activeElement.blur()); await a.to(5, 5, 50); await a.wait(400); },
    act: async (a) => { await a.wait(200); await a.click('.week-top button', 4); await a.wait(700); await a.click('.week-top button', 0); await a.wait(300); await a.click('.week-class', 0); await a.wait(400); await a.click('.week-class', 10); await a.wait(400); await a.click('.week-class', 11); await a.wait(1100); await a.click('.week-class', 11); await a.wait(700); },
  },
  'tables/file-tree': {
    pose: async (a) => { await a.page.click('text=recordings'); await a.page.click('text=photos'); await a.page.evaluate(() => document.activeElement.blur()); await a.to(4, 4, 40); await a.wait(400); },
    act: async (a) => { await a.wait(200); await a.click('.files-tree td >> text=posters'); await a.wait(800); await a.click('.files-tree td >> text=photos'); await a.wait(600); await a.click('.files-tree td >> text=lisbon'); await a.wait(800); await a.click('.files-tree td >> text=posters'); await a.wait(500); await a.click('.files-tree [data-sort="name"]'); await a.wait(1000); },
  },
  'tables/habit-stamps': {
    act: async (a) => { await a.wait(200); await a.click('.habits tbody tr:nth-child(1) label', 15); await a.wait(200); await a.over('.habits tbody tr:nth-child(1) label', 16); await a.down(); await a.over('.habits tbody tr:nth-child(1) label', 18, .5, .5, 500); await a.up(); await a.wait(500); await a.over('.habits tbody tr:nth-child(5) label', 12); await a.down(); await a.over('.habits tbody tr:nth-child(5) label', 15, .5, .5, 700); await a.up(); await a.wait(300); await a.over('.habits tbody tr:nth-child(4) label', 16); await a.down(); await a.wait(60); await a.up(); await a.wait(1000); },
  },
  'tables/log-tail': {
    fps: 12, quality: 45,
    act: async (a) => { await a.wait(900); await a.click('.log input'); await a.type('lamp', 160); await a.wait(1300); for (let i = 0; i < 4; i++) await a.key('Backspace'); await a.click('.log-top button', 0); await a.wait(1100); await a.click('.log-top button', 0); await a.over('.log-scroll', 0, .5, .5); await a.page.mouse.wheel(0, -260); await a.wait(1900); await a.click('.log-jump'); await a.wait(700); },
  },
  'tables/chess-moves': {
    pose: async (a) => { await a.page.click('.chess td [value="33"]'); await a.page.evaluate(() => document.activeElement.blur()); await a.wait(600); },
    act: async (a) => { await a.wait(200); await a.click('[data-play]'); await a.wait(3600); await a.page.evaluate(() => document.querySelector('[data-play]').click()); await a.click('.chess td [value="21"]'); await a.wait(700); for (let i = 0; i < 4; i++) { await a.click('.chess [data-by]', 1); await a.wait(420); } await a.wait(600); },
  },
  'tables/movable-columns': {
    pose: async (a) => { await a.over('.birds th', 3, .3, .5, 50); await a.down(); await a.to(560, 190, 300); await a.wait(400); },
    fps: 16, quality: 55,
    act: async (a) => { await a.over('.birds th', 3, .3); await a.down(); await a.over('.birds th', 1, .4, .6, 900); await a.wait(250); await a.up(); await a.wait(400); await a.over('.birds th', 0, .3); await a.down(); await a.over('.birds th', 4, .6, .6, 900); await a.wait(200); await a.up(); await a.wait(400); await a.click('.birds-top label', 2); await a.wait(600); await a.over('.birds th i', 1); await a.down(); const [x, y] = await a.center('.birds th i', 1); await a.to(x + 110, y, 500); await a.up(); await a.wait(700); },
  },
  'tables/recipe-scaler': {
    pose: async (a) => { for (const i of [0, 2]) await a.page.check(`#recipe-${i}`); await a.wait(1300); },
    act: async (a) => { await a.wait(200); for (let i = 0; i < 4; i++) { await a.click('.recipe [data-by]', 1); await a.wait(300); } await a.wait(400); await a.click('.recipe fieldset label', 1); await a.wait(700); for (let i = 0; i < 3; i++) { await a.click('.recipe [data-by]', 0); await a.wait(280); } await a.click('.recipe td input', 1); await a.wait(900); },
  },
  'dashboards/weather-station': {
    fps: 12, quality: 35,
    pose: async (a) => { await a.to(985, 700, 100); await a.wait(700); },
    act: async (a) => { await a.to(510, 690, 400); await a.to(770, 690, 1400); await a.wait(700); await a.to(1050, 690, 1300); await a.to(1190, 690, 800); await a.wait(700); },
  },
  'dashboards/submarine': {
    fps: 12, quality: 35,
    pose: async (a) => { await a.page.fill('.sub input', '125'); await a.page.evaluate(() => document.activeElement.blur()); await a.wait(6600); },
    act: async (a) => { await a.wait(600); await a.over('.sub input', 0, .28); await a.down(); await a.over('.sub input', 0, .55, .5, 700); await a.up(); await a.wait(3600); await a.over('.sub input', 0, .55); await a.down(); await a.over('.sub input', 0, .15, .5, 500); await a.up(); await a.wait(1800); },
  },
  'dashboards/ski-lifts': {
    fps: 12, quality: 35,
    act: async (a) => { await a.wait(700); await a.to(590, 500, 600); await a.click('.ski-lift .ski-hit', 3, .5, .5); await a.wait(900); await a.click('.ski button'); await a.wait(1500); await a.click('.ski button'); await a.wait(900); await a.click('.ski-lift .ski-hit', 0, .5, .5); await a.wait(1100); },
  },
  'dashboards/bakery': {
    fps: 18, quality: 65,
    act: async (a) => { await a.page.evaluate(() => { let n = 0; Math.random = () => [.1, .4, .9, .7, .2, .55][n++ % 6]; }); await a.wait(1200); await a.click('.bakery-oven button'); await a.wait(4600); await a.click('.bakery-oven button'); await a.wait(1500); },
  },
  'dashboards/money-jars': {
    fps: 14, quality: 45,
    act: async (a) => { await a.wait(200); for (const [n, dy] of [[1, -110], [4, 90], [3, -140]]) { await a.over('.jars-lid', n); await a.down(); const [x, y] = await a.center('.jars-lid', n); await a.to(x, y + dy, 900); await a.up(); await a.wait(400); } await a.wait(600); },
  },
  'dashboards/observatory': {
    fps: 15, quality: 60,
    act: async (a) => { await a.wait(300); await a.click('.stars-names button', 5); await a.wait(700); await a.over('.stars input', 0, .3); await a.down(); await a.over('.stars input', 0, .97, .5, 2600); await a.up(); await a.wait(400); await a.click('.stars-names button', 6); await a.wait(1100); },
  },
  'dashboards/run-log': {
    fps: 20, quality: 65,
    act: async (a) => { await a.wait(200); await a.click('.runs-week button', 2); await a.wait(2300); await a.over('.runs-lines', 0, .75); await a.over('.runs-lines', 0, .25, .5, 1300); await a.wait(200); await a.click('.runs-week button', 6); await a.wait(1900); },
  },
  'dashboards/wind-farm': {
    fps: 12, quality: 30,
    pose: async (a) => { await a.page.fill('.farm input', '10.5'); await a.wait(900); },
    act: async (a) => { await a.wait(500); await a.over('.farm input', 0, .32); await a.down(); await a.over('.farm input', 0, .42, .5, 700); await a.up(); await a.wait(1400); await a.click('.farm-mill', 5, .5, .6); await a.wait(1300); await a.over('.farm input', 0, .42); await a.down(); await a.over('.farm input', 0, .95, .5, 700); await a.up(); await a.wait(1500); },
  },
  'dashboards/aquarium': {
    fps: 15, quality: 45,
    pose: async (a) => { await a.wait(1800); },
    act: async (a) => { await a.wait(500); await a.click('[data-feed]'); await a.wait(3600); await a.page.evaluate(() => document.querySelectorAll('.tank-fish')[2].dispatchEvent(new MouseEvent('click', { bubbles: true }))); await a.wait(700); await a.click('[data-light]'); await a.wait(1600); },
  },
  'dashboards/sound-desk': {
    fps: 12, quality: 40,
    pose: async (a) => { await a.wait(2400); },
    act: async (a) => { await a.wait(900); const v = async (n, from, to) => { const box = await a.page.locator('.desk5-strip input').nth(n).boundingBox(); const y = (p) => box.y + 17 + (box.height - 34) * (1 - p); await a.to(box.x + box.width / 2, y(from), 350); await a.down(); await a.to(box.x + box.width / 2, y(to), 700); await a.up(); }; await v(4, .46, .95); await a.wait(900); await a.click('.desk5-strip button', 0); await a.wait(900); await a.click('.desk5-strip button', 2); await a.wait(800); await a.click('.desk5-strip button', 0); await a.wait(900); },
  },
  'templates/noodle-bar': {
    fps: 18, quality: 60,
    pose: async (a) => { for (const n of [4, 6]) await a.page.check(`.noodle [name="top"] >> nth=${n}`); await a.wait(900); },
    act: async (a) => { await a.wait(300); for (const n of [4, 1, 6]) { await a.click('.noodle [data-tops] label', n); await a.wait(420); } await a.click('.noodle [data-broth] label', 1); await a.wait(800); await a.click('.noodle button'); await a.wait(1300); },
  },
  'templates/barber-shop': {
    fps: 18, quality: 65,
    pose: async (a) => { await a.page.click('.barber [data-beards] label >> nth=1'); await a.wait(1600); },
    act: async (a) => { await a.wait(300); await a.click('.barber [data-cuts] label', 2); await a.wait(900); await a.click('.barber [data-beards] label', 2); await a.wait(900); await a.click('.barber [data-cuts] label', 3); await a.wait(900); await a.click('.barber [data-times] label', 5 - 1); await a.click('.barber button'); await a.wait(900); },
  },
  'templates/lighthouse-stay': {
    fps: 16, quality: 60,
    pose: async (a) => { await a.wait(600); },
    act: async (a) => { await a.wait(500); await a.click('.light [data-go]', 1); await a.wait(1300); await a.click('.light [data-go]', 0); await a.wait(400); await a.click('.light [data-go]', 0); await a.wait(400); await a.click('.light [data-go]', 0); await a.wait(1500); await a.click('.light [data-go]', 1); await a.wait(900); },
  },
  'templates/type-specimen': {
    fps: 18, quality: 65,
    pose: async (a) => { await a.to(330, 220, 100); await a.wait(1200); },
    act: async (a) => { await a.to(160, 220, 300); await a.to(1150, 230, 1700); await a.to(640, 240, 700); await a.over('[data-axis="wdth"]', 0, .66); await a.down(); await a.over('[data-axis="wdth"]', 0, .02, .5, 700); await a.up(); await a.over('[data-axis="wght"]', 0, .77); await a.down(); await a.over('[data-axis="wght"]', 0, .98, .5, 500); await a.up(); await a.click('.specimen-glyphs button', 16); await a.wait(700); },
  },
  'templates/podcast-show': {
    fps: 18, quality: 65,
    act: async (a) => { await a.wait(200); await a.click('.show li button', 1); await a.wait(1300); await a.over('.show canvas', 0, .1); await a.down(); await a.over('.show canvas', 0, .7, .5, 900); await a.up(); await a.wait(500); await a.click('.show li button', 3); await a.wait(1500); await a.click('.show-play'); await a.wait(400); },
  },
  'templates/wedding-invite': {
    fps: 18, quality: 65,
    pose: async (a) => { await a.page.click('.invite-flap'); await a.wait(2400); },
    act: async (a) => { await a.wait(500); await a.click('.invite-flap', 0, .5, .55); await a.wait(2100); await a.click('.invite-many button', 1); await a.wait(300); await a.click('.invite-send'); await a.wait(2200); },
  },
  'templates/museum-walk': {
    fps: 18, quality: 60,
    pose: async (a) => { await a.page.evaluate(() => { document.querySelector('.museum-hall').scrollLeft = 560; }); await a.wait(60); },
    act: async (a) => { await a.to(640, 300, 200); for (let i = 0; i < 20; i++) { await a.page.mouse.wheel(0, 120); await a.wait(120); } await a.wait(900); for (let i = 0; i < 5; i++) { await a.page.mouse.wheel(0, -120); await a.wait(100); } await a.wait(700); },
  },
  'templates/crane-soon': {
    fps: 18, quality: 65,
    pose: async (a) => { await a.to(520, 400, 50); await a.wait(1900); await a.down(); await a.up(); await a.wait(800); await a.to(700, 420, 250); await a.wait(330); },
    act: async (a) => { for (const x of [520, 678, 836, 994]) { await a.to(x, 430, 300); await a.wait(1150); await a.down(); await a.up(); await a.wait(560); } await a.wait(1100); },
  },
  'templates/resume-islands': {
    fps: 18, quality: 65,
    pose: async (a) => { await a.page.click('.isles-stop >> nth=2'); await a.wait(3200); },
    act: async (a) => { await a.wait(300); await a.click('.isles [data-by]', 1); await a.wait(1700); await a.click('.isles [data-by]', 1); await a.wait(1900); await a.click('.isles-stop', 3, .5, .6); await a.wait(2100); },
  },
  'templates/app-landing': {
    fps: 18, quality: 65,
    pose: async (a) => { for (let i = 0; i < 6; i++) await a.page.click('.sprout-water'); await a.wait(4900); },
    act: async (a) => { await a.wait(400); for (let i = 0; i < 6; i++) { await a.click('.sprout-water'); await a.wait(480); } await a.wait(1700); },
  },
  'animated/firefly-jar': {
    fps: 16, quality: 45,
    pose: async (a) => { await a.page.click('.jar7 button'); await a.to(300, 230, 200); await a.wait(3600); },
    act: async (a) => { await a.wait(600); await a.click('.jar7 button'); await a.wait(600); await a.to(240, 230, 900); await a.wait(2600); await a.to(720, 200, 1200); await a.wait(1700); },
  },
  'animated/snow-globe': {
    fps: 18, quality: 60,
    pose: async (a) => { await a.page.focus('.globe-ball'); await a.key('Enter'); await a.page.evaluate(() => document.activeElement.blur()); await a.wait(2800); },
    act: async (a) => { await a.wait(400); await a.over('.globe-ball', 0, .5, .4, 300); await a.down(); for (const dx of [130, -140, 130, -110]) await a.to(480 + dx, 230, 210); await a.to(480, 230, 200); await a.up(); await a.wait(4200); },
  },
  'animated/newtons-cradle': {
    fps: 24, quality: 65,
    pose: async (a) => { await a.over('.cradle-skin', 1, .5, .5, 50); await a.down(); await a.to(170, 300, 200); await a.wait(300); },
    act: async (a) => { await a.wait(2200); await a.over('.cradle-skin', 1, .5, .5, 300); await a.down(); await a.to(190, 330, 600); await a.wait(200); await a.up(); await a.wait(3300); },
  },
  'animated/jellyfish': {
    fps: 12, quality: 28,
    pose: async (a) => { await a.wait(2600); },
    act: async (a) => { await a.to(5, 590, 50); await a.wait(1500); await a.to(430, 330, 1300); await a.to(700, 330, 1300); await a.wait(1700); },
  },
  'animated/marble-run': {
    fps: 22, quality: 65,
    pose: async (a) => { await a.wait(5200); },
    act: async (a) => { await a.wait(3600); const [x, y] = await a.center('.marbles-plank rect', 3); await a.to(x + 65, y + 10, 400); await a.down(); await a.to(x + 62, y - 26, 600); await a.wait(1400); await a.to(x + 65, y + 11, 600); await a.up(); await a.wait(2200); },
  },
  'animated/hourglass': {
    fps: 18, quality: 70,
    pose: async (a) => { await a.wait(6500); },
    act: async (a) => { await a.wait(3600); await a.click('.sandglass button', 0, .5, .4); await a.wait(3600); },
  },
  'animated/neon-sign': {
    fps: 16, quality: 55,
    pose: async (a) => { await a.wait(3600); },
    act: async (a) => { await a.page.reload(); await a.wait(3900); await a.page.locator('.neon [role]').nth(0).dispatchEvent('click'); await a.wait(700); await a.page.locator('.neon [role]').nth(0).dispatchEvent('click'); await a.wait(1600); },
  },
  'animated/ink-water': {
    fps: 12, quality: 28,
    pose: async (a) => { await a.wait(2300); await a.to(200, 420, 50); await a.down(); await a.to(480, 200, 500); await a.to(800, 420, 500); await a.up(); await a.wait(1100); },
    act: async (a) => { await a.wait(500); await a.to(180, 420, 200); await a.down(); await a.to(420, 180, 700); await a.to(760, 400, 800); await a.up(); await a.wait(600); await a.click('.ink label', 1); await a.to(800, 160, 300); await a.down(); await a.to(500, 380, 700); await a.to(260, 200, 700); await a.up(); await a.wait(2400); },
  },
  'animated/dandelion': {
    fps: 12, quality: 30,
    pose: async (a) => { await a.page.click('.clock9 button'); await a.wait(1300); },
    act: async (a) => { await a.wait(600); await a.click('.clock9 button'); await a.wait(3200); await a.to(330, 230, 300); await a.to(640, 280, 260); await a.wait(300); await a.click('.clock9 button'); await a.wait(3300); },
  },
  'animated/pendulum-wave': {
    fps: 13, quality: 35,
    pose: async (a) => { await a.wait(2100); },
    act: async (a) => { await a.to(480, 450, 100); await a.down(); await a.to(260, 420, 500); await a.wait(200); await a.up(); await a.wait(7400); },
  },
  'components/flip-book': {
    fps: 20, quality: 65,
    pose: async (a) => { await a.page.click('.book [aria-label="Next page"]'); await a.wait(900); await a.over('.book-open', 0, .95, .8, 50); await a.down(); await a.over('.book-open', 0, .68, .7, 200); await a.wait(200); },
    act: async (a) => { await a.wait(300); await a.over('.book-open', 0, .95, .8); await a.down(); await a.over('.book-open', 0, .6, .7, 700); await a.over('.book-open', 0, .12, .75, 600); await a.up(); await a.wait(600); await a.click('.book [aria-label="Next page"]'); await a.wait(900); await a.over('.book-open', 0, .1, .8); await a.down(); await a.over('.book-open', 0, .85, .8, 900); await a.up(); await a.wait(700); },
  },
  'components/drum-machine': {
    fps: 18, quality: 65,
    pose: async (a) => { await a.page.click('.beats-play'); await a.wait(1250); },
    act: async (a) => { await a.wait(200); await a.click('.beats-play'); await a.wait(1600); await a.over('.beats-row:nth-child(5) .beats-pad', 10); await a.down(); await a.over('.beats-row:nth-child(5) .beats-pad', 15, .5, .5, 700); await a.up(); await a.wait(1100); await a.click('.beats-row:nth-child(1) .beats-pad', 3); await a.click('.beats-row:nth-child(1) .beats-pad', 11); await a.wait(1300); await a.click('.beats-play'); await a.wait(300); },
  },
  'components/water-bottle': {
    fps: 20, quality: 70,
    pose: async (a) => { await a.wait(1800); await a.page.click('.bottle button >> nth=1'); await a.wait(520); await a.to(5, 5, 20); },
    act: async (a) => { await a.wait(1400); await a.click('.bottle button', 0); await a.wait(1200); await a.click('.bottle button', 1); await a.wait(1600); await a.click('.bottle button', 1); await a.wait(1700); await a.click('.bottle button', 2); await a.wait(2000); },
  },
  'components/spotlight-tour': {
    fps: 18, quality: 70,
    pose: async (a) => { await a.page.click('.tour-start'); for (let i = 0; i < 3; i++) await a.page.click('.tour [data-next]'); await a.wait(800); await a.to(5, 590, 20); },
    act: async (a) => { await a.wait(300); await a.click('.tour-start'); await a.wait(1000); for (let i = 0; i < 5; i++) { await a.click('.tour [data-next]'); await a.wait(1050); } },
  },
  'components/scratch-card': {
    fps: 20, quality: 65,
    pose: async (a) => { await a.wait(300); await a.over('.scratch canvas', 0, .2, .25, 20); await a.down(); for (const [x, y] of [[.45, .3], [.22, .5], [.55, .55], [.25, .75], [.48, .8]]) await a.over('.scratch canvas', 0, x, y, 220); },
    act: async (a) => { await a.wait(400); await a.over('.scratch canvas', 0, .1, .2); await a.down(); for (const [x, y] of [[.6, .15], [.12, .42], [.75, .4], [.14, .68], [.85, .64], [.3, .9], [.9, .85], [.65, .2], [.92, .35]]) await a.over('.scratch canvas', 0, x, y, 420); await a.up(); await a.wait(1700); },
  },
  'components/tear-calendar': {
    fps: 20, quality: 70,
    pose: async (a) => { await a.over('.tearoff-pad', 0, .5, .7, 30); await a.down(); const [x, y] = await a.center('.tearoff-pad'); await a.to(x + 100, y + 160, 170); await a.up(); await a.wait(420); },
    act: async (a) => { await a.wait(300); for (const dx of [70, -90]) { await a.over('.tearoff-pad', 0, .5, .75); await a.down(); const [x, y] = await a.center('.tearoff-pad'); await a.to(x + dx * .4, y + 130, 500); await a.to(x + dx, y + 200, 200); await a.up(); await a.wait(900); } await a.click('.tearoff button'); await a.wait(350); await a.click('.tearoff button'); await a.wait(1500); },
  },
  'components/instant-camera': {
    fps: 16, quality: 65,
    pose: async (a) => { for (let i = 0; i < 4; i++) await a.page.click('.instant-shoot'); await a.wait(11800); await a.page.click('.instant-shoot'); await a.wait(1750); },
    act: async (a) => { await a.wait(200); await a.click('.instant-shoot'); await a.wait(1500); await a.click('.instant-shoot'); await a.wait(3000); await a.click('.instant-shoot'); await a.wait(3300); },
  },
  'components/mega-menu': {
    fps: 20, quality: 70,
    pose: async (a) => { await a.over('.mega-bar button', 0, .5, .5, 50); await a.wait(600); await a.over('.mega-seeds a', 1, .5, .5, 100); await a.wait(400); },
    act: async (a) => { await a.wait(300); await a.over('.mega-bar button', 0); await a.wait(700); await a.over('.mega-seeds a', 2); await a.wait(400); await a.over('.mega-bar button', 1); await a.wait(700); await a.over('.mega-tools a', 1); await a.wait(400); await a.over('.mega-bar button', 2); await a.wait(900); await a.over('.mega-bar button', 0); await a.wait(700); await a.to(900, 560, 300); await a.wait(500); },
  },
  'components/story-cube': {
    fps: 20, quality: 70,
    pose: async (a) => { await a.page.evaluate(() => { document.querySelector('.stories button:last-of-type').click(); document.querySelector('.stories button:last-of-type').click(); }); await a.wait(700); await a.page.evaluate(() => document.querySelector('.stories button:last-of-type').click()); await a.wait(110); },
    act: async (a) => { await a.wait(500); for (let i = 0; i < 3; i++) { await a.over('.stories', 0, .7, .6); await a.down(); await a.up(); await a.wait(800); } const [x, y] = await a.center('.stories'); await a.to(x + 80, y, 200); await a.down(); await a.to(x - 80, y, 200); await a.up(); await a.wait(1000); await a.click('.stories button', 1); await a.wait(600); await a.click('.stories button', 1); await a.wait(1100); },
  },
  'components/page-train': {
    fps: 20, quality: 70,
    pose: async (a) => { await a.page.evaluate(() => document.querySelector('.ptrain [data-page="22"]').click()); await a.wait(3650); },
    act: async (a) => { await a.wait(300); await a.click('.ptrain [data-by]', 1); await a.wait(900); await a.click('.ptrain [data-page="11"]'); await a.wait(1700); await a.page.evaluate(() => document.querySelector('.ptrain [data-page="24"]').click()); await a.wait(3400); await a.click('.ptrain [data-by]', 0); await a.wait(900); },
  },
  'animated/ferris-wheel': {
    fps: 12, quality: 34,
    pose: async (a) => { await a.page.click('.ferris button'); await a.wait(900); },
    act: async (a) => { await a.wait(600); await a.click('.ferris button'); await a.wait(500); await a.to(660, 190, 300); await a.down(); await a.to(690, 330, 170); await a.to(610, 440, 170); await a.up(); await a.wait(3300); },
  },
  'animated/zen-garden': {
    fps: 16, quality: 55, noPointer: true,
    pose: async (a) => { await a.to(120, 440, 30); await a.down(); for (let i = 0; i <= 40; i++) { const t = i / 40; await a.to(120 + t * 420, 440 + Math.sin(t * 9) * 80, 16); } await a.to(620, 220, 300); await a.to(850, 160, 300); },
    act: async (a) => { await a.wait(200); await a.to(120, 440, 200); await a.down(); for (let i = 0; i <= 30; i++) { const t = i / 30; await a.to(120 + t * 420, 440 + Math.sin(t * 9) * 80, 60); } await a.to(600, 200, 500); await a.to(860, 130, 500); await a.up(); await a.wait(400); await a.click('.sand button'); await a.wait(1400); },
  },
  'animated/windmill-hill': {
    fps: 11, quality: 28,
    pose: async (a) => { await a.to(800, 200, 50); await a.wait(1600); },
    act: async (a) => { await a.wait(800); await a.to(900, 260, 900); await a.wait(1200); await a.to(60, 260, 900); await a.wait(1500); await a.over('[data-sheep] > g', 1); await a.down(); await a.up(); await a.wait(900); },
  },
  'animated/clockwork': {
    fps: 13, quality: 30,
    pose: async (a) => { await a.wait(700); },
    act: async (a) => { await a.wait(1100); const [x, y] = await a.center('[data-crank] circle:last-child'); await a.to(x, y, 250); await a.down(); const cx = 190, cy = 392, s = Math.atan2(y - cy, x - cx); for (let i = 1; i <= 26; i++) await a.to(cx + Math.cos(s + i * .5) * 96, cy + Math.sin(s + i * .5) * 96, 60); await a.up(); await a.wait(2600); },
  },
  'animated/pixel-fire': {
    fps: 15, quality: 60,
    pose: async (a) => { await a.wait(1200); await a.page.click('.campfire button'); await a.wait(1500); await a.to(4, 4, 20); },
    act: async (a) => { await a.wait(1500); await a.click('.campfire button'); await a.wait(2200); await a.click('.campfire button'); await a.wait(2600); },
  },
  'buttons/frog-tongue': {
    fps: 24, quality: 70,
    pose: async (a) => { await a.wait(200); await a.page.evaluate(() => { document.querySelector('.frogbtn').click(); }); await a.wait(210); },
    act: async (a) => { await a.wait(1100); await a.click('.frogbtn'); await a.wait(1800); await a.click('.frogbtn'); await a.wait(1100); await a.click('.frogbtn'); await a.wait(1400); },
  },
  'buttons/toast-pop': {
    fps: 24, quality: 70,
    pose: async (a) => { await a.page.click('.toastbtn'); await a.to(5, 5, 20); await a.wait(3100); },
    act: async (a) => { await a.wait(400); await a.click('.toastbtn', 0, .45, .7); await a.wait(6200); },
  },
  'buttons/trapdoor-delete': {
    fps: 22, quality: 70,
    pose: async (a) => { await a.page.click('.trapdoor button'); await a.to(5, 5, 20); await a.wait(260); },
    act: async (a) => { await a.wait(300); await a.click('.trapdoor button'); await a.wait(1900); await a.click('.trapdoor button'); await a.wait(1200); await a.click('.trapdoor button'); await a.wait(5300); },
  },
  'buttons/volcano-hold': {
    fps: 20, quality: 65,
    pose: async (a) => { await a.over('.volcano', 0, .5, .8, 20); await a.down(); await a.wait(2150); },
    act: async (a) => { await a.wait(200); await a.over('.volcano', 0, .5, .8); await a.down(); await a.wait(900); await a.up(); await a.wait(700); await a.down(); await a.wait(2100); await a.up(); await a.wait(2800); },
  },
  'buttons/rocket-top': {
    fps: 20, quality: 65,
    pose: async (a) => { await a.page.evaluate(() => { document.scrollingElement.scrollTop = 1040; }); await a.wait(500); await a.over('.rocket', 0, .5, .5, 100); await a.wait(200); },
    act: async (a) => { await a.to(400, 250, 100); for (let i = 0; i < 14; i++) { await a.page.mouse.wheel(0, 100); await a.wait(120); } await a.wait(400); await a.click('.rocket'); await a.wait(2300); },
  },
  'fields/eye-chart': {
    fps: 24, quality: 70,
    pose: async (a) => { await a.wait(600); },
    act: async (a) => { await a.wait(500); for (const i of [4, 0, 1, 3, 2]) { await a.over('.eyechart label', i); await a.down(); await a.up(); await a.wait(850); } },
  },
  'fields/sock-drawers': {
    fps: 24, quality: 70,
    pose: async (a) => { await a.page.click('.drawers label >> nth=0'); await a.wait(700); },
    act: async (a) => { await a.wait(400); for (const i of [0, 2, 3, 1]) { await a.over('.drawers label', i, .4, .5); await a.down(); await a.up(); await a.wait(900); } },
  },
  'forms/lost-cat': {
    fps: 20, quality: 65,
    pose: async (a) => { await a.wait(200); },
    act: async (a) => { await a.wait(300); for (const s of ['[value="#2f3347"]', '[value="sweet"]', '[value="patches"]', '[value="#93a0b5"]']) { await a.click(`.lostcat ${s}`); await a.wait(520); } await a.click('.lostcat [name="cat"]'); await a.key('Control+a'); await a.type('Susan'); await a.wait(400); await a.click('.lostcat button'); await a.wait(2600); },
  },
  'forms/worry-shredder': {
    fps: 24, quality: 65,
    pose: async (a) => { await a.page.click('.shred button'); await a.to(5, 5, 20); await a.wait(1080); },
    act: async (a) => { await a.wait(700); await a.click('.shred button'); await a.wait(3300); await a.click('.shred textarea'); await a.type('Mondays'); await a.wait(200); await a.click('.shred button'); await a.wait(3200); },
  },
  'tables/sowing-calendar': {
    fps: 18, quality: 70,
    pose: async (a) => { await a.page.click('.sowing button[value="4"]'); await a.wait(400); await a.to(5, 5, 20); },
    act: async (a) => { await a.page.click('.sowing button[value="3"]'); await a.wait(500); for (const m of [4, 6, 8, 10, 1]) { await a.click(`.sowing button[value="${m}"]`); await a.wait(850); } },
  },
  'tables/snail-race': {
    fps: 12, quality: 35,
    pose: async (a) => { await a.wait(700); },
    act: async (a) => { await a.wait(400); await a.click('.snails button'); await a.to(930, 580, 200); await a.wait(9500); },
  },
  'dashboards/control-tower': {
    fps: 12, quality: 45,
    pose: async (a) => { await a.wait(4500); },
    act: async (a) => { await a.wait(900); await a.click('.tower [data-turn="30"]'); await a.wait(700); await a.click('.tower [data-turn="30"]'); await a.wait(900); await a.click('.tower-strip', 2); await a.wait(500); await a.click('.tower [data-climb="1000"]'); await a.wait(600); await a.click('.tower [data-turn="-30"]'); await a.wait(3500); },
  },
  'templates/cinema-night': {
    fps: 16, quality: 60,
    pose: async (a) => { await a.wait(300); },
    act: async (a) => { await a.wait(500); for (const i of [2, 1, 3]) { await a.click('.cinema fieldset label', i); await a.wait(2100); } await a.click('.cinema-times button', 1); await a.wait(1200); },
  },
  'components/shopping-trolley': {
    fps: 20, quality: 65,
    pose: async (a) => { for (const i of [0, 1, 2, 3, 5, 4, 0]) { await a.page.click('.trolley-shelf button >> nth=' + i); await a.wait(90); } await a.wait(800); await a.page.click('.trolley-shelf button >> nth=2'); await a.wait(180); },
    act: async (a) => { await a.wait(200); for (const i of [2, 0, 5, 4, 1, 3]) { await a.click('.trolley-shelf button', i, .5, .4); await a.wait(420); } await a.wait(400); await a.click('.trolley-items button', 2, .4, .4); await a.wait(1000); await a.click('.trolley-sum button'); await a.wait(700); },
  },
  'animated/black-hole': {
    fps: 10, quality: 34, noPointer: true,
    pose: async (a) => { await a.wait(1500); },
    act: async (a) => { await a.wait(1500); await a.to(400, 200, 50); await a.down(); await a.to(620, 330, 1600); await a.up(); await a.wait(1000); await a.down(); await a.to(460, 170, 1600); await a.up(); await a.wait(1200); },
  },
};

async function doodle(a, ms) {
  const line = [[0.12, 0.7], [0.2, 0.25], [0.3, 0.7], [0.42, 0.25], [0.52, 0.7], [0.66, 0.3], [0.82, 0.65]];
  await a.over('.desk canvas', 0, ...line[0], 300);
  await a.down();
  for (const [x, y] of line.slice(1)) await a.over('.desk canvas', 0, x, y, ms);
  await a.up();
}
async function tug(a) {
  const [x, y] = await a.center('.lamp-handle');
  await a.to(x, y, 350);
  await a.down();
  await a.to(x + 24, y + 75, 300);
  await a.up();
}

async function fill(a) {
  await a.page.setInputFiles('.folder input', [
    { name: 'harbour-map.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(2.4e6) },
    { name: 'field-notes.txt', mimeType: 'text/plain', buffer: Buffer.alloc(18e3) },
    { name: 'lighthouse.jpg', mimeType: 'image/jpeg', buffer: Buffer.alloc(840e3) },
  ]);
}
async function card(a, delay) {
  await a.click('.postcard textarea');
  await a.type('Hello! Loved the shop.\nDo you ship to Porto?', delay);
  await a.click('.postcard input');
  await a.type('Teo', delay);
  await a.click('.postcard input', 1);
  await a.type('teo@mail.com', delay);
}
async function scribble(a, ms) {
  const [x, y] = await a.center('.sign canvas', 0, 0.12, 0.62);
  const strokes = [
    [[0, 0], [22, -52], [48, -92], [62, -96], [52, -50], [40, 6], [58, -34], [84, -44], [82, -8], [106, -34], [122, -38], [120, -4], [146, -34], [168, -40], [158, -8], [186, -14], [216, -34]],
    [[246, -92], [240, -40], [236, 6], [252, -30], [280, -42], [284, -14], [262, 4], [300, -10], [330, -34], [336, -6], [366, -22], [430, -44]],
  ];
  for (const [first, ...rest] of strokes) {
    await a.to(x + first[0], y + first[1], 200);
    await a.down();
    for (const [dx, dy] of rest) await a.to(x + dx, y + dy, ms);
    await a.up();
  }
}
async function scrollBy(a, distance, ms) {
  await a.page.evaluate(([distance, ms]) => new Promise((done) => {
    document.documentElement.style.scrollBehavior = 'auto';
    const from = scrollY, started = performance.now();
    requestAnimationFrame(function step(now) {
      const t = Math.min(1, (now - started) / ms);
      scrollTo(0, from + distance * (t * t * (3 - 2 * t)));
      if (t < 1) requestAnimationFrame(step); else done();
    });
  }), [distance, ms]);
}
async function flick(a, x, y, dx, dy, ms = 60) {
  await a.to(x, y, ms);
  await a.down();
  await a.wait(ms / 2);
  await a.to(x + dx, y + dy, ms / 2);
  await a.wait(ms / 3);
  await a.up();
  await a.wait(ms / 4);
}
