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
