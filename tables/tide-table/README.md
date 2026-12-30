# Tide table

A week of tides with the water drawn in every row. Slide across to float the boat and read the depth at any hour.

![Tide table preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Overpass.

**Make it yours:** Give each day its first high tide and range in the `days` list. The curve, times and swim marks are worked out from those.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Overpass:wght@500;800&amp;display=swap">

<style>
  .tide {
    width: min(980px, 94vw);
    color: #0b2a3c;
    font: 500 17px/1.3 Overpass, "Trebuchet MS", sans-serif;

    & .tide-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 6px 30px; margin-bottom: 20px; }
    & h2 { margin: 0; font-size: 42px; font-weight: 800; line-height: 1; letter-spacing: -.02em; }
    & output { font-size: 20px; font-variant-numeric: tabular-nums; }
    & table { width: 100%; border-collapse: separate; border-spacing: 0 6px; }
    & th { padding: 0 14px 4px; text-align: left; font-weight: 800; }
    & td, & tbody th { padding: 0 14px; background: #fff; white-space: nowrap; font-variant-numeric: tabular-nums; }
    & tbody th { width: 92px; padding: 0 14px; font-size: 21px; }
    & tbody th small { display: block; font-size: 15px; font-weight: 500; }
    & .tide-sea { width: 58%; padding: 0; cursor: ew-resize; touch-action: pan-y; }
    & .tide-sea svg { display: block; width: 100%; height: 66px; }
    & tr.is-today :is(th, td) { background: #0b2a3c; color: #fff; }
    & .tide-sea:focus-visible { outline: 4px solid #e4572e; }
    & .tide-hours { display: flex; justify-content: space-between; font-weight: 500; }
    @media (max-width: 760px) { font-size: 15px; & td, & th, & tbody th { padding: 0 7px; } & tbody th { width: 52px; font-size: 17px; } & h2 { font-size: 32px; } & .tide-sea { width: 48%; } & .tide-hours span:not(:first-child, :last-child) { display: none; } }
  }
</style>

<div class="tide">
  <div class="tide-top"><h2>Tides at Pebble Cove</h2><output></output></div>
  <table>
    <thead><tr><th scope="col">Day</th><th scope="col"><span class="tide-hours"><span>0:00</span><span>6:00</span><span>12:00</span><span>18:00</span><span>24:00</span></span></th><th scope="col">High</th><th scope="col">Low</th></tr></thead>
    <tbody></tbody>
  </table>
</div>
<script>
  {
    document.querySelectorAll('.tide').forEach((tide) => {
      // First high tide in hours, and the height in metres between low and high water.
      const days = [['Mon', '3 Aug', 2.1, 3.2], ['Tue', '4 Aug', 2.9, 3.6], ['Wed', '5 Aug', 3.7, 4.1], ['Thu', '6 Aug', 4.5, 4.5], ['Fri', '7 Aug', 5.3, 4.6], ['Sat', '8 Aug', 6.2, 4.3], ['Sun', '9 Aug', 7.1, 3.8]];
      const period = 12.42, low = .4, output = tide.querySelector('output'), body = tide.querySelector('tbody');
      const depth = ([, , high, range], hour) => low + range * (.5 + .5 * Math.cos((hour - high) / period * Math.PI * 2));
      const clock = (hour) => { const m = Math.round(hour * 60); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
      const y = (metres) => 62 - metres * 10.5;
      const times = (first) => [first, first + period].filter((h) => h >= 0 && h < 24).map(clock).join(', ');
      let hour = 14.5, row = 3;

      body.innerHTML = days.map((day, i) => {
        let d = 'M0 66';
        for (let h = 0; h <= 24; h += .5) d += `L${h * 25} ${y(depth(day, h)).toFixed(1)}`;
        const lowTide = day[2] + period / 2 > period ? day[2] - period / 2 : day[2] + period / 2;
        return `<tr class="${i === 3 ? 'is-today' : ''}"><th scope="row">${day[0]}<small>${day[1]}</small></th>
          <td class="tide-sea" data-i="${i}" ${i === 3 ? 'tabindex="0" role="slider" aria-label="Time on Thursday" aria-valuemin="0" aria-valuemax="24"' : ''}><svg viewBox="0 0 600 66" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h600v66H0z" fill="${i === 3 ? '#134561' : '#d9f0f7'}"/><path d="${d}L600 66z" fill="${i === 3 ? '#38b6d8' : '#5cc3dd'}"/><path data-line d="M0 0v66" stroke="#e4572e" stroke-width="2" vector-effect="non-scaling-stroke"/></svg></td>
          <td>${times(day[2])}</td><td>${times(lowTide)}</td></tr>`;
      }).join('');
      const seas = [...tide.querySelectorAll('.tide-sea')];
      // The boat lives in its own unstretched drawing on top of the row.
      seas.forEach((sea) => { sea.style.position = 'relative'; sea.insertAdjacentHTML('beforeend', '<svg data-boat viewBox="-17 -26 34 32" style="position:absolute;left:0;top:0;width:34px;height:32px;margin:-26px -17px;overflow:visible" aria-hidden="true"><path d="M-16-7h32L10 4H-9z" fill="#e4572e"/><path d="M-1-9v-17L13-9zM-4-9v-13L-13-9z" fill="#fff" stroke="#0b2a3c" stroke-width="1.500"/></svg>'); });

      function draw() {
        seas.forEach((sea, i) => {
          const day = days[i], at = depth(day, hour), slope = (depth(day, hour + .2) - depth(day, hour - .2)) * -14, boat = sea.querySelector('[data-boat]');
          sea.querySelector('[data-line]').setAttribute('transform', `translate(${hour * 25})`);
          boat.style.left = `${hour / 24 * 100}%`;
          boat.style.top = `${y(at)}px`;
          boat.style.transform = `rotate(${slope}deg)`;
          boat.style.opacity = i === row ? 1 : .25;
        });
        const day = days[row], at = depth(day, hour), rising = depth(day, hour + .1) > at;
        output.textContent = `${day[0]} ${clock(hour)}: ${at.toFixed(1)} m and ${rising ? 'rising' : 'falling'}${at > 2.6 ? ', good for a swim' : ''}`;
        seas[3].setAttribute('aria-valuenow', hour.toFixed(1));
        seas[3].setAttribute('aria-valuetext', output.textContent);
      }
      body.addEventListener('pointermove', (event) => {
        const sea = event.target.closest('.tide-sea');
        if (!sea) return;
        const box = sea.getBoundingClientRect();
        hour = Math.max(0, Math.min(23.99, (event.clientX - box.left) / box.width * 24));
        row = Number(sea.dataset.i);
        draw();
      });
      body.addEventListener('keydown', (event) => {
        const by = { ArrowRight: .25, ArrowLeft: -.25 }[event.key], down = { ArrowDown: 1, ArrowUp: -1 }[event.key];
        if (!by && !down) return;
        event.preventDefault();
        hour = Math.max(0, Math.min(23.75, hour + (by ?? 0)));
        row = Math.max(0, Math.min(6, row + (down ?? 0)));
        draw();
      });
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/tide-table/), see [more tables](../README.md) or [everything in the collection](../../README.md)
