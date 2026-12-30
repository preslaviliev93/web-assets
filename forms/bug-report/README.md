# Bug report

A report form with the bug crawling on it. The worse you say it is, the bigger it gets, until you send it and a jar comes down.

![Bug report preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Chivo.

**Make it yours:** Swap the questions for yours. The bug avoids the pointer and grows with the `severity` radio group.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chivo:wght@500;800&amp;display=swap">

<style>
  .bug {
    position: relative;
    width: min(560px, 90vw);
    color: #1d2b0a;
    font: 500 18px/1.4 Chivo, "Trebuchet MS", sans-serif;

    & .bug-paper { display: grid; gap: 18px; padding: 32px 36px; background: #fff; }
    & h2 { margin: 0; font-size: 34px; font-weight: 800; line-height: 1.05; }
    & label > span, & legend { display: block; margin-bottom: 7px; padding: 0; font-weight: 800; }
    & input[type="text"], & textarea { width: 100%; box-sizing: border-box; padding: 13px 15px; border: 2px solid #1d2b0a; border-radius: 0; background: #fff; color: inherit; font: inherit; resize: vertical; }
    & :is(input[type="text"], textarea):focus-visible { outline: 3px solid #6da11a; outline-offset: 2px; }
    & fieldset { display: grid; grid-template-columns: repeat(4, 1fr); margin: 0; padding: 0; border: 0; }
    & fieldset label { position: relative; padding: 13px 6px; border: 2px solid #1d2b0a; margin-left: -2px; text-align: center; cursor: pointer; }
    & fieldset label:first-of-type { margin-left: 0; }
    & fieldset label:has(:checked) { background: #1d2b0a; color: #fff; }
    & fieldset label:has(:focus-visible) { outline: 3px solid #6da11a; outline-offset: 3px; z-index: 1; }
    & fieldset input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
    & button { padding: 16px; border: 0; background: #6b2ed1; color: #fff; font: inherit; font-weight: 800; cursor: pointer; }
    & button:hover { background: #5620b0; } & button:focus-visible { outline: 3px solid #1d2b0a; outline-offset: 3px; }
    & .bug-crawler, & .bug-jar { position: absolute; left: 0; top: 0; pointer-events: none; overflow: visible; }
    & .bug-crawler { width: 90px; margin: -45px; }
    & .bug-legs { animation: bug-walk .16s infinite alternate; }
    & .bug-legs + .bug-legs { animation-direction: alternate-reverse; }
    &.is-caught .bug-legs { animation-play-state: paused; }
    & .bug-jar { width: 230px; margin: -170px -115px; opacity: 0; }
  }
  @keyframes bug-walk { from { transform: rotate(-9deg); } to { transform: rotate(9deg); } }
  @media (max-width: 480px) { .bug .bug-paper { padding: 24px 20px; } .bug fieldset { font-size: 16px; } }
  @media (prefers-reduced-motion: reduce) { .bug-legs { animation: none !important; } }
</style>

<form class="bug">
  <div class="bug-paper">
    <h2>Found a bug?</h2>
    <label><span>What went wrong?</span><input type="text" name="title" required autocomplete="off"></label>
    <label><span>What were you doing?</span><textarea name="steps" rows="2"></textarea></label>
    <fieldset><legend>How bad is it?</legend>
      <label><input type="radio" name="severity" value="1" checked>Cute</label><label><input type="radio" name="severity" value="2">Annoying</label><label><input type="radio" name="severity" value="3">Nasty</label><label><input type="radio" name="severity" value="4">Monster</label>
    </fieldset>
    <button>Catch it</button>
  </div>
  <svg class="bug-crawler" viewBox="-45 -45 90 90" aria-hidden="true">
    <g class="bug-legs" fill="none" stroke="#1d2b0a" stroke-width="4" stroke-linecap="round"><path d="M-12-10-30-22l-4-10M14 0h20l8 8M-12 14l-18 10-2 10" /></g>
    <g class="bug-legs" fill="none" stroke="#1d2b0a" stroke-width="4" stroke-linecap="round"><path d="M12-10 30-22l4-10M-14 0h-20l-8 8M12 14l18 10 2 10" /></g>
    <path d="M-5-30q-6-8-12-9M5-30q6-8 12-9" fill="none" stroke="#1d2b0a" stroke-width="3" stroke-linecap="round" /><circle cy="-22" r="11" fill="#1d2b0a" />
    <ellipse cy="6" rx="19" ry="25" fill="#e8372c" /><path d="M0-19v50" stroke="#1d2b0a" stroke-width="3" /><g fill="#1d2b0a"><circle cx="-9" cy="-3" r="4" /><circle cx="9" cy="-3" r="4" /><circle cx="-10" cy="12" r="4" /><circle cx="10" cy="12" r="4" /></g><circle cx="-4" cy="-26" r="3" fill="#fff" /><circle cx="4" cy="-26" r="3" fill="#fff" />
  </svg>
  <svg class="bug-jar" viewBox="0 0 230 270" aria-hidden="true"><path d="M40 28h150v12q26 10 26 40v182H14V80q0-30 26-40z" fill="#d9f3ff" fill-opacity=".55" stroke="#4e8ba8" stroke-width="6" /><path d="M34 6h162v28H34z" fill="#f2b632" /><path d="M36 90v110" stroke="#fff" stroke-width="12" stroke-linecap="round" /></svg>
</form>
<script>
  {
    document.querySelectorAll('.bug').forEach((form) => {
      const bug = form.querySelector('.bug-crawler'), jar = form.querySelector('.bug-jar'), button = form.querySelector('button');
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let x = 470, y = 60, turn = 2.2, goal = 2.2, size = .6, caught = false, away = null, change = 0;

      function place() { bug.style.transform = `translate(${x}px, ${y}px) rotate(${turn + Math.PI / 2}rad) scale(${size})`; }
      function crawl(now) {
        if (caught) return;
        const w = form.clientWidth, h = form.clientHeight, level = Number(form.elements.severity.value);
        if (now > change) { goal = Math.random() * Math.PI * 2; change = now + 600 + Math.random() * 1500; }
        if (x < 10 || x > w - 10 || y < 10 || y > h - 10) goal = Math.atan2(h / 2 - y, w / 2 - x);
        let pace = 1.1 + level * .25;
        if (away && Math.hypot(away.x - x, away.y - y) < 110) { goal = Math.atan2(y - away.y, x - away.x); pace *= 3; }
        turn += (((goal - turn) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI) * .09;
        x = Math.max(-20, Math.min(w + 20, x + Math.cos(turn) * pace));
        y = Math.max(-20, Math.min(h + 20, y + Math.sin(turn) * pace));
        size += ((.35 + level * .33) - size) * .1;
        place();
        requestAnimationFrame(crawl);
      }
      form.addEventListener('pointermove', (event) => { const box = form.getBoundingClientRect(); away = { x: event.clientX - box.left, y: event.clientY - box.top }; });
      form.addEventListener('pointerleave', () => { away = null; });

      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (caught) return;
        // Send new FormData(form) to your tracker here.
        caught = true;
        form.classList.add('is-caught');
        const fit = Math.max(.8, size * .95), spot = `translate(${x}px, ${y}px) scale(${fit})`;
        await jar.animate([{ opacity: 1, transform: `translate(${x}px, ${y - 520}px) scale(${fit})` }, { opacity: 1, transform: spot }], { duration: calm ? 1 : 480, easing: 'cubic-bezier(.5, 0, .9, .5)', fill: 'forwards' }).finished;
        if (!calm) form.animate([{ transform: 'translateY(7px)' }, { transform: 'none' }], 150);
        button.textContent = 'Got it. This is bug 482';
      });
      place();
      if (!calm) requestAnimationFrame(crawl);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/bug-report/), see [more forms](../README.md) or [everything in the collection](../../README.md)
