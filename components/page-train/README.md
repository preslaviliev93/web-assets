# Page train

Page numbers as wagons. Pick a page and the train steams along the track until your wagon is under the lamp.

![Page train preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Bagel Fat One.

**Make it yours:** Set `data-pages` to your number of pages and listen for the `page` event. Every wagon is a real link.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&amp;display=swap">

<style>
  .ptrain {
    position: relative;
    width: 100%;
    height: 300px;
    overflow: hidden;
    color: #1d2547;
    font: 400 26px/1 "Bagel Fat One", "Arial Black", sans-serif;

    & .ptrain-track { position: absolute; left: 0; right: 0; bottom: 74px; height: 20px; background: linear-gradient(#5a4a5e 0 6px, #0000 6px), repeating-linear-gradient(90deg, #8a5a3c 0 16px, #0000 16px 38px) var(--x, 0) 0; }
    & .ptrain-scroll { position: absolute; left: 50%; bottom: 92px; display: flex; align-items: flex-end; gap: 9px; will-change: transform; }
    & .ptrain-scroll a { position: relative; flex: none; display: grid; place-items: center; width: 74px; height: 60px; margin-bottom: 11px; border-radius: 9px 9px 5px 5px; background: var(--c); color: #fff; text-decoration: none; transition: height .25s; } & .ptrain-scroll a:hover { height: 66px; } & .ptrain-scroll a[aria-current] { height: 78px; } & .ptrain-scroll a:focus-visible { outline: 3px solid #1d2547; outline-offset: 3px; }
    & .ptrain-scroll a::before { content: ""; position: absolute; left: 100%; bottom: 8px; width: 9px; height: 5px; background: #1d2547; } & .ptrain-scroll a::after { content: ""; position: absolute; left: 6px; right: 6px; bottom: -11px; height: 22px; background: radial-gradient(circle at 50% 50%, #aebadb 0 3px, #1d2547 4px 10px, #0000 11px) 0 0 / 50% 100%; }
    & .ptrain-engine { position: relative; flex: none; width: 126px; height: 112px; overflow: visible; margin-left: 2px; } & .ptrain-wheel { transform-box: fill-box; transform-origin: center; rotate: var(--spin, 0deg); }
    & .ptrain-lamp { position: absolute; left: 50%; top: 0; width: 120px; height: 226px; margin-left: -60px; pointer-events: none; overflow: visible; }
    & .ptrain-puff { position: absolute; width: 30px; height: 30px; border-radius: 50%; background: #fff; animation: ptrain-puff 1.500s ease-out forwards; pointer-events: none; }
    & .ptrain-ends { position: absolute; left: 0; right: 0; bottom: 6px; display: flex; justify-content: center; gap: 12px; } & button { padding: 13px 22px; border: 0; border-radius: 30px; background: #1d2547; color: #fff; font: inherit; font-size: 20px; cursor: pointer; } & button:hover:enabled { background: #d4304b; } & button:disabled { opacity: .45; cursor: default; } & button:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
  }
  @keyframes ptrain-puff { from { transform: scale(.4); opacity: .95; } to { transform: translate(-46px, -92px) scale(2.1); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .ptrain .ptrain-puff { display: none; } }
</style>

<nav class="ptrain" aria-label="Pages" data-pages="24" data-page="7">
  <svg class="ptrain-lamp" viewBox="0 0 120 226" aria-hidden="true"><path d="M60 26L8 210h104z" fill="#fff4a3" opacity=".75" /><path d="M60 0v18" stroke="#1d2547" stroke-width="6" /><path d="M36 32q4-18 24-18t24 18z" fill="#d4304b" /><circle cx="60" cy="34" r="8" fill="#fff" /></svg>
  <div class="ptrain-track"></div><div class="ptrain-scroll"></div>
  <div class="ptrain-ends"><button type="button" data-by="-1">Back</button><button type="button" data-by="1">Next</button></div>
</nav>
<script>
  {
    document.querySelectorAll('.ptrain').forEach((nav) => {
      const pages = Number(nav.dataset.pages), row = nav.querySelector('.ptrain-scroll'), track = nav.querySelector('.ptrain-track'), wide = 83, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const colours = ['#d4304b', '#e8741a', '#1e88c9', '#7a45c4', '#12856c'];
      let page = Number(nav.dataset.page) || 1, at = page, goal = page, speed = 0, last = 0, puffed = 0, running = false;

      // The engine pulls to the right, so page 1 is the wagon at the back.
      row.innerHTML = `${Array.from({ length: pages }, (_, i) => `<a href="?page=${i + 1}" data-page="${i + 1}" style="--c:${colours[i % 5]}" aria-label="Page ${i + 1}">${i + 1}</a>`).join('')}<svg class="ptrain-engine" viewBox="0 0 126 112" aria-hidden="true"><path d="M8 14h46v12H8z" fill="#d4304b"/><path d="M12 26h40v66H12z" fill="#1d2547"/><path d="M20 34h24v22H20z" fill="#bfe9ff"/><path d="M50 46h56q14 0 14 22t-14 24H50z" fill="#12856c"/><path d="M84 46V18h-6v-8h28v8h-6v28z" fill="#1d2547"/><path d="M62 46q0-13 9-13t9 13z" fill="#ffc21a"/><path d="M106 92l18 12H98z" fill="#d4304b"/><circle cx="112" cy="58" r="7" fill="#fff4a3"/><g class="ptrain-wheel"><circle cx="32" cy="94" r="17" fill="#1d2547"/><circle cx="32" cy="94" r="10" fill="#d4304b"/><path d="M32 80v28M18 94h28" stroke="#1d2547" stroke-width="4"/></g><g class="ptrain-wheel"><circle cx="72" cy="98" r="13" fill="#1d2547"/><circle cx="72" cy="98" r="7" fill="#d4304b"/><path d="M72 88v20M62 98h20" stroke="#1d2547" stroke-width="3"/></g><g class="ptrain-wheel"><circle cx="100" cy="98" r="13" fill="#1d2547"/><circle cx="100" cy="98" r="7" fill="#d4304b"/><path d="M100 88v20M90 98h20" stroke="#1d2547" stroke-width="3"/></g></svg>`;
      const wagons = [...row.querySelectorAll('a')], engine = row.lastElementChild;

      function draw() {
        const x = -(at - 1) * wide - 37;
        row.style.transform = `translateX(${x}px)`;
        track.style.setProperty('--x', `${x}px`);
        engine.style.setProperty('--spin', `${x * 3.300}deg`);
      }
      function step(now) {
        const dt = Math.min(.04, (now - last) / 1000 || .016), gap = goal - at;
        last = now;
        // Trains start slowly and brake in time.
        const want = Math.sign(gap) * Math.min(13, Math.sqrt(Math.abs(gap) * 26));
        speed += Math.max(-22 * dt, Math.min(22 * dt, want - speed));
        at += speed * dt;
        if (Math.abs(goal - at) < .012 && Math.abs(speed) < .9) { at = goal; speed = 0; running = false; } else requestAnimationFrame(step);
        draw();
        if (Math.abs(speed) > .8 && now - puffed > 260 - Math.min(150, Math.abs(speed) * 14)) {
          puffed = now;
          const box = engine.getBoundingClientRect(), home = nav.getBoundingClientRect(), puff = document.createElement('i');
          if (box.left > home.right) return;
          puff.className = 'ptrain-puff';
          puff.style.cssText = `left:${box.left - home.left + 77}px;top:${box.top - home.top - 14}px`;
          puff.addEventListener('animationend', () => puff.remove());
          nav.append(puff);
        }
      }
      function roll(to) {
        goal = to;
        if (calm) { at = goal; return draw(); }
        if (!running) { running = true; last = 0; requestAnimationFrame(step); }
      }
      function go(next, quiet) {
        page = goal = Math.max(1, Math.min(pages, next));
        wagons.forEach((w, i) => { if (i + 1 === page) w.setAttribute('aria-current', 'page'); else w.removeAttribute('aria-current'); });
        nav.querySelector('[data-by="-1"]').disabled = page === 1;
        nav.querySelector('[data-by="1"]').disabled = page === pages;
        if (quiet) return draw();
        nav.dispatchEvent(new CustomEvent('page', { bubbles: true, detail: page }));
        roll(page);
      }
      nav.addEventListener('click', (event) => {
        const wagon = event.target.closest('a'), by = event.target.dataset.by;
        // Remove preventDefault to load the page with a normal link.
        if (wagon) { event.preventDefault(); go(Number(wagon.dataset.page)); }
        if (by) go(page + Number(by));
      });
      // Tabbing through the wagons brings each one into view.
      row.addEventListener('focusin', ({ target }) => { nav.scrollLeft = 0; if (target.matches(':focus-visible')) roll(Number(target.dataset.page)); });
      go(page, true);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/page-train/), see [more components](../README.md) or [everything in the collection](../../README.md)
