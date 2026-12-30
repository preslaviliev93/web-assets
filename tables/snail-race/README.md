# Snail race

A live ranking where the rows overtake each other. Six snails, one lettuce and absolutely no hurry.

![Snail race preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Chango, Nunito.

**Make it yours:** Call `race.set(name, metres)` with your own numbers and the rows sort themselves with the same smooth move.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chango&amp;family=Nunito:wght@700&amp;display=swap">

<style>
  .snails {
    width: min(860px, 96vw);
    color: #2c2150;
    font: 700 19px/1.2 Nunito, "Trebuchet MS", sans-serif;

    & header { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 14px; } & h2 { margin: 0; color: #fff; font: 400 35px/1.05 Chango, "Arial Black", sans-serif; } & button { padding: 13px 24px; border: 0; border-radius: 40px; background: #ffd83d; color: inherit; font: 400 19px/1.1 Chango, "Arial Black", sans-serif; cursor: pointer; } & button:hover:enabled { background: #fff; } & button:disabled { opacity: .6; cursor: default; } & button:focus-visible { outline: 3px solid #2c2150; outline-offset: 3px; }
    & table { width: 100%; border-collapse: separate; border-spacing: 0 7px; } & thead { position: absolute; clip-path: inset(50%); } & tr { transition: transform .5s cubic-bezier(.4, 1.200, .5, 1); position: relative; } & td, & tbody th { padding: 0 12px; height: 62px; background: #eafbd9; text-align: left; font-weight: 700; } & tr > :first-child { width: 34px; border-radius: 16px 0 0 16px; font: 400 25px/1 Chango, "Arial Black", sans-serif; text-align: center; } & tr > :last-child { width: 88px; border-radius: 0 16px 16px 0; text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; } & tbody th { width: 118px; }
    & tr.is-first > * { background: #ffd83d; } & .snails-lane { position: relative; height: 46px; margin-right: 34px; border-bottom: 4px dotted #2c215045; } & .snails-slime { position: absolute; left: 0; bottom: -4px; height: 6px; border-radius: 6px; background: var(--c); opacity: .5; } & .snails-lane svg { position: absolute; bottom: -4px; width: 62px; height: 46px; margin-left: -18px; overflow: visible; } & .snails-lane::after { content: ""; position: absolute; right: -36px; bottom: -4px; width: 32px; height: 28px; border-radius: 50% 50% 42% 42%; background: radial-gradient(circle at 34% 45%, #a5e05c 0 7px, #0000 8px), radial-gradient(circle at 66% 50%, #a5e05c 0 7px, #0000 8px), #4a9e3c; }
    @media (max-width: 640px) { font-size: 16px; & h2 { font-size: 23px; } & button { font-size: 15px; padding: 11px 15px; } & td, & tbody th { padding: 0 6px; } & tbody th { width: 62px; } & tr > :last-child { width: 58px; } & .snails-lane svg { width: 46px; height: 34px; } & tr > :first-child { width: 24px; font-size: 19px; } }
    @media (prefers-reduced-motion: reduce) { & tr { transition: none; } }
  }
</style>

<section class="snails"><header><h2>The Lettuce Cup</h2><button type="button">Start</button></header><table><thead><tr><th scope="col">Place</th><th scope="col">Snail</th><th scope="col">Track</th><th scope="col">Distance</th></tr></thead><tbody></tbody></table></section>
<script>
  {
    document.querySelectorAll('.snails').forEach((box) => {
      const length = 90, body = box.querySelector('tbody'), start = box.querySelector('button'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const racers = [['Turbo', '#e8425a', 31], ['Sheila', '#3d7de8', 24], ['Gary', '#f08a1f', 36], ['Lady Goo', '#9b4fd8', 19], ['Dot', '#14a08c', 28], ['Big Al', '#d94fa0', 12]].map(([name, c, cm], i) => {
        const row = body.insertRow();
        row.innerHTML = `<td></td><th scope="row">${name}</th><td><div class="snails-lane" style="--c:${c}"><div class="snails-slime"></div><svg viewBox="0 0 62 46" aria-hidden="true"><g data-body><path d="M2 46q2-9 14-9h28q0-14 7-19 9 1 8 13 0 15-13 15z" fill="#f3c98b"/><path d="M52 20l-2-13M57 21l5-11" stroke="#f3c98b" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="6" r="3.500" fill="#2c2150"/><circle cx="62" cy="9" r="3.500" fill="#2c2150"/><path d="M50 34q4 3 7-1" stroke="#2c2150" stroke-width="2" fill="none" stroke-linecap="round"/></g><circle cx="25" cy="24" r="18" fill="${c}"/><path d="M25 24q0-6 5-5 7 3 4 10-5 7-13 3-8-6-3-15 7-8 16-3" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg></div></td><td></td>`;
        return { name, cm, row, home: i, speed: 0, mood: i * 1.700, place: 0, end: 0 };
      });
      let running = false, last = 0, sorted = 0, finished = 0;

      function show() {
        for (const r of racers) {
          const share = r.cm / length * 100;
          r.row.querySelector('.snails-slime').style.width = `${share}%`;
          r.row.querySelector('svg').style.left = `calc(${share}% - ${share * .3}px)`;
          r.row.cells[3].textContent = `${r.cm.toFixed(1)} cm`;
          const s = calm || !running || r.end ? 0 : Math.sin(performance.now() / 160 + r.home);
          r.row.querySelector('[data-body]').setAttribute('transform', `translate(${s} 0) scale(${1 + s * .035} 1)`);
        }
      }
      function rank() {
        // Rows never leave their place in the page. They are only moved with a transform.
        const order = [...racers].sort((a, b) => (a.end || 99) - (b.end || 99) || b.cm - a.cm), step = body.rows[1].offsetTop - body.rows[0].offsetTop;
        order.forEach((r, i) => {
          r.place = i;
          r.row.style.transform = `translateY(${(i - r.home) * step}px)`;
          r.row.cells[0].textContent = i + 1;
          r.row.classList.toggle('is-first', i === 0);
          r.row.setAttribute('aria-label', `Place ${i + 1}, ${r.name}`);
        });
      }
      function step(now) {
        const dt = Math.min(.05, (now - last) / 1000 || .016);
        last = now;
        for (const r of racers) {
          if (r.end) continue;
          // Snails at the back get a little braver, which keeps it exciting.
          const want = Math.max(1, 8 + Math.sin(now / 900 + r.mood) * 6 + Math.sin(now / 370 + r.mood * 3) * 3 + r.place * 1.300);
          r.speed += (want - r.speed) * dt * 2;
          r.cm = Math.min(length, r.cm + r.speed * dt);
          if (r.cm === length) r.end = ++finished;
        }
        if (now - sorted > 250) { sorted = now; rank(); }
        show();
        if (finished < racers.length) return requestAnimationFrame(step);
        running = false;
        rank();
        show();
        start.disabled = false;
        start.textContent = 'Race again';
      }
      start.addEventListener('click', () => {
        if (running) return;
        running = true; finished = 0; last = 0;
        racers.forEach((r) => { r.cm = 0; r.end = 0; r.speed = 0; r.mood = Math.random() * 9; });
        start.disabled = true;
        start.textContent = 'Go, go, go';
        requestAnimationFrame(step);
      });
      box.race = { set(name, cm) { const r = racers.find((x) => x.name === name); if (r) { r.cm = Math.max(0, Math.min(length, cm)); rank(); show(); } } };
      addEventListener('resize', rank);
      rank();
      show();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/snail-race/), see [more tables](../README.md) or [everything in the collection](../../README.md)
