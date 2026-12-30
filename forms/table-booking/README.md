# Table booking

Choose a time and party size, then pick your own table on the floor plan. Your guests sit down as you add them.

![Table booking preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Fraunces, Karla.

**Make it yours:** Tables are data in the script: seats, position and the times they are taken. The choice ends up in a hidden `table` input.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600;800&amp;family=Karla:wght@500;700&amp;display=swap">

<style>
  .table-plan {
    display: grid;
    grid-template-columns: 300px 1fr;
    width: min(980px, 94vw);
    color: #2b1614;
    font: 500 18px/1.4 Karla, "Trebuchet MS", sans-serif;

    & .table-side { display: grid; align-content: start; gap: 24px; padding: 34px 30px; background: #fff; }
    & h2 { margin: 0; font: 800 37px/1.05 Fraunces, Georgia, serif; }
    & fieldset { margin: 0; padding: 0; border: 0; }
    & legend { margin-bottom: 9px; padding: 0; font-weight: 700; }
    & .table-pick { display: grid; grid-template-columns: repeat(4, 1fr); gap: 7px; }
    & .table-pick.is-times { grid-template-columns: repeat(3, 1fr); }
    & .table-pick label { position: relative; padding: 11px 0; background: #f3eceb; text-align: center; font-weight: 700; cursor: pointer; }
    & .table-pick label:has(:checked) { background: #2b1614; color: #fff; }
    & .table-pick label:has(:focus-visible) { outline: 3px solid #c8352b; outline-offset: 2px; }
    & .table-pick input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
    & .table-side > button { padding: 17px; border: 0; background: #1f7a4d; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
    & .table-side > button:hover { background: #17633d; }
    & .table-side > button:focus-visible { outline: 3px solid #2b1614; outline-offset: 3px; }
    & output { min-height: 2.8em; }
    & .table-floor { background: conic-gradient(#e7e2da 25%, #f8f5f0 0 50%, #e7e2da 0 75%, #f8f5f0 0) 0 0 / 74px 74px; }
    & .table-floor svg { display: block; width: 100%; height: 100%; min-height: 420px; }
    & .table-spot { cursor: pointer; outline: none; }
    & .table-spot .table-cloth { fill: #fff; stroke: #c8352b; stroke-width: 5; transition: fill .2s; }
    & .table-spot:hover .table-cloth { fill: #ffd9d2; }
    & .table-spot[aria-checked="true"] .table-cloth { fill: #ffc94d; }
    & .table-spot:focus-visible .table-cloth { stroke: #2b1614; stroke-width: 9; }
    & .table-spot[aria-disabled="true"] { opacity: .32; cursor: not-allowed; }
    & .table-chair { fill: #8a4a33; }
    & .table-guest { fill: #1f7a4d; transform-box: fill-box; transform-origin: center; animation: table-sit .3s cubic-bezier(.3, 1.8, .5, 1); }
    & .table-floor text { font-weight: 700; font-size: 21px; text-anchor: middle; dominant-baseline: central; fill: #2b1614; pointer-events: none; }
    & .table-floor .table-wall { font-size: 17px; fill: #7a6a5a; }
    @media (max-width: 800px) { grid-template-columns: 1fr; & .table-floor svg { min-height: 0; } }
  }
  @keyframes table-sit { from { transform: scale(0); } }
</style>

<form class="table-plan">
  <div class="table-side">
    <h2>Trattoria Nove</h2>
    <fieldset><legend>Friday evening</legend><div class="table-pick is-times">
      <label><input type="radio" name="time" value="18:00">18:00</label><label><input type="radio" name="time" value="19:30" checked>19:30</label><label><input type="radio" name="time" value="21:00">21:00</label>
    </div></fieldset>
    <fieldset><legend>How many of you?</legend><div class="table-pick" data-sizes></div></fieldset>
    <output aria-live="polite"></output>
    <button>Book the table</button>
    <input type="hidden" name="table">
  </div>
  <div class="table-floor"><svg viewBox="0 0 680 590" role="radiogroup" aria-label="Tables"></svg></div>
</form>
<script>
  {
    document.querySelectorAll('.table-plan').forEach((form) => {
      const tables = [
        { name: 'Window 1', x: 110, y: 110, seats: 2, taken: ['19:30'] }, { name: 'Window 2', x: 300, y: 110, seats: 2, taken: [] }, { name: 'Window 3', x: 490, y: 110, seats: 4, taken: ['21:00'] },
        { name: 'Corner', x: 125, y: 300, seats: 4, taken: ['18:00'] }, { name: 'Fireplace', x: 345, y: 300, seats: 6, taken: ['21:00'] }, { name: 'Bar', x: 570, y: 300, seats: 2, taken: ['19:30', '21:00'] },
        { name: 'Long table', x: 245, y: 480, seats: 8, taken: ['18:00'] }, { name: 'Kitchen', x: 540, y: 480, seats: 4, taken: [] },
      ];
      const svg = form.querySelector('svg'), output = form.querySelector('output'), field = form.querySelector('[name="table"]');
      let chosen = tables[4];

      form.querySelector('[data-sizes]').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<label><input type="radio" name="size" value="${n}"${n === 5 ? ' checked' : ''}>${n}</label>`).join('');
      svg.innerHTML = '<text class="table-wall" x="300" y="26">Windows to the square</text><text class="table-wall" x="540" y="566">Kitchen door</text>' + tables.map((t, i) => `<g class="table-spot" role="radio" tabindex="-1" data-i="${i}" transform="translate(${t.x} ${t.y})"><g data-seats></g></g>`).join('');
      const spots = [...svg.querySelectorAll('.table-spot')];

      function shape(table, guests) {
        const across = Math.ceil(table.seats / 2), w = table.seats === 2 ? 74 : across * 58, h = 74;
        let seats = '';
        for (let i = 0; i < table.seats; i++) {
          const x = table.seats === 2 ? 0 : (Math.floor(i / 2) - (across - 1) / 2) * 56, y = i % 2 ? h / 2 + 19 : -h / 2 - 19;
          seats += `<rect class="table-chair" x="${x - 19}" y="${y - 15}" width="38" height="30" rx="9"/>`;
          if (i < guests) seats += `<circle class="table-guest" cx="${x}" cy="${y}" r="14"/>`;
        }
        return `${seats}<rect class="table-cloth" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${table.seats === 2 ? 37 : 10}"/><text>${table.seats}</text>`;
      }
      function draw() {
        const { time, size } = Object.fromEntries(new FormData(form)), people = Number(size);
        const fits = (t) => t.seats >= people && !t.taken.includes(time);
        if (chosen && !fits(chosen)) chosen = undefined;
        const free = tables.filter(fits);
        spots.forEach((spot, i) => {
          const table = tables[i], mine = table === chosen, open = fits(table);
          spot.setAttribute('aria-checked', mine);
          spot.setAttribute('aria-disabled', !open);
          spot.setAttribute('aria-label', `${table.name}, seats ${table.seats}${open ? '' : table.taken.includes(time) ? ', taken' : ', too small'}`);
          spot.tabIndex = open && (mine || (!chosen && table === free[0])) ? 0 : -1;
          const look = `${mine ? people : 0}`;
          if (spot.dataset.look !== look) { spot.dataset.look = look; spot.querySelector('[data-seats]').innerHTML = shape(table, mine ? people : 0); }
        });
        field.value = chosen?.name ?? '';
        output.textContent = chosen ? `${chosen.name} for ${people} at ${time}.` : free.length ? `${free.length} ${free.length === 1 ? 'table fits' : 'tables fit'} you at ${time}. Pick one on the plan.` : `Nothing big enough at ${time}. Try another time.`;
      }
      function choose(spot) {
        if (!spot || spot.getAttribute('aria-disabled') === 'true') return;
        chosen = tables[spot.dataset.i];
        draw();
        spot.focus({ preventScroll: true });
      }
      form.addEventListener('change', draw);
      svg.addEventListener('click', (event) => choose(event.target.closest('.table-spot')));
      svg.addEventListener('keydown', (event) => {
        const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1, Enter: 0, ' ': 0 }[event.key];
        if (by === undefined) return;
        event.preventDefault();
        const open = spots.filter((s) => s.getAttribute('aria-disabled') === 'false');
        choose(open[(open.indexOf(event.target) + by + open.length) % open.length]);
      });
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!chosen) return draw();
        // Send new FormData(form) to your server here.
        output.textContent = `Booked: ${output.textContent} See you Friday!`;
      });
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/table-booking/), see [more forms](../README.md) or [everything in the collection](../../README.md)
