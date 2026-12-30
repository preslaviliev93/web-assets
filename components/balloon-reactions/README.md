# Balloon reactions

Reactions that inflate when you hold them and float away when you let go. The longer you hold, the bigger they get.

![Balloon reactions preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Baloo 2.

**Make it yours:** Each button keeps its own count. Listen for `react` to save it. A quick tap works like a normal reaction.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700&amp;display=swap">

<style>
  .react {
    position: relative;
    width: min(560px, 92vw);
    color: #15304a;

    & .react-post { position: relative; z-index: 1; padding: 28px 32px 22px; border-radius: 26px; background: #fff; }
    & p { margin: 0 0 20px; font-size: 25px; line-height: 1.32; }
    & .react-row { display: flex; gap: 12px; }
    & button { position: relative; display: flex; align-items: center; justify-content: center; gap: 9px; flex: 1; height: 60px; border: 0; border-radius: 16px; background: color-mix(in oklab, var(--c) 26%, white); color: inherit; font: inherit; font-size: 21px; cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none; }
    & button.is-mine { background: color-mix(in oklab, var(--c) 58%, white); }
    & button:focus-visible { outline: 3px solid #15304a; outline-offset: 3px; }
    & button svg { width: 28px; height: 32px; transform-origin: 50% 90%; }
    & .react-balloon { position: absolute; z-index: 0; left: 0; top: 0; width: 60px; margin: -108px 0 0 -30px; overflow: visible; pointer-events: none; transform-origin: 50% 100%; }
    & .react-balloon.is-growing { z-index: 2; }
  }
</style>

<div class="react">
  <div class="react-post">
    <p>We did it. The bridge is open, the mayor cut the ribbon, and the goat ate the ribbon.</p>
    <div class="react-row">
      <button type="button" style="--c: #ff5470" data-shape="heart" data-count="24" aria-label="Love"></button>
      <button type="button" style="--c: #ffb01f" data-shape="round" data-count="9" aria-label="Ha ha"></button>
      <button type="button" style="--c: #2fbf71" data-shape="star" data-count="13" aria-label="Well done"></button>
    </div>
  </div>
</div>
<script>
  {
    document.querySelectorAll('.react').forEach((post) => {
      const shapes = {
        heart: '<path d="M30 58C-14 30 2-2 30 14 58-2 74 30 30 58z" fill="var(--c)"/><path d="M14 18q2-7 9-7" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>',
        round: '<path d="M30 2c38 0 36 56 0 56S-8 2 30 2z" fill="var(--c)"/><path d="M19 24q3-5 6 0M35 24q3-5 6 0" stroke="#5a3500" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M17 33h26q-3 15-13 15T17 33z" fill="#5a3500"/>',
        star: '<path d="M30 1l9 16 19 3-13 14 3 20-18-8-18 8 3-20L2 20l19-3z" fill="var(--c)" stroke="var(--c)" stroke-width="5" stroke-linejoin="round"/><path d="M19 22l6-2" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
      };
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

      post.querySelectorAll('button').forEach((button) => {
        const { shape } = button.dataset, name = button.getAttribute('aria-label');
        button.innerHTML = `<svg viewBox="-2 -2 64 64" aria-hidden="true">${shapes[shape]}</svg><span></span>`;
        const count = () => { button.lastChild.textContent = button.dataset.count; button.setAttribute('aria-label', `${name}, ${button.dataset.count}`); };
        let balloon = null, started = 0, frame = 0;
        const size = () => 0.7 + Math.min(1, (performance.now() - started) / 1300) * 2;

        function inflate() {
          balloon.style.transform = `scale(${size()}) rotate(${size() > 2.6 ? Math.sin(performance.now() / 22) * 3 : 0}deg)`;
          frame = requestAnimationFrame(inflate);
        }
        function start() {
          if (balloon) return;
          started = performance.now();
          balloon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          balloon.setAttribute('viewBox', '0 0 60 108');
          balloon.setAttribute('class', 'react-balloon is-growing');
          balloon.innerHTML = `${shapes[shape]}<path d="M26 60h8l-4-5z" fill="var(--c)"/><path d="M30 60q-7 12 0 24t0 24" fill="none" stroke="#15304a" stroke-width="1.300"/>`;
          balloon.style.setProperty('--c', button.style.getPropertyValue('--c'));
          const a = button.getBoundingClientRect(), b = post.getBoundingClientRect();
          balloon.style.left = `${a.left - b.left + a.width / 2}px`; balloon.style.top = `${a.top - b.top + 12}px`;
          post.append(balloon);
          inflate();
        }
        function letGo() {
          if (!balloon) return;
          cancelAnimationFrame(frame);
          const node = balloon, k = size(), drift = (Math.random() - 0.5) * 240;
          balloon = null;
          button.dataset.count = Number(button.dataset.count) + 1;
          button.classList.add('is-mine');
          count();
          post.dispatchEvent(new CustomEvent('react', { detail: { name, size: k } }));
          if (calm) { node.remove(); return; }
          // Big balloons rise slowly and sway more.
          node.animate([
            { transform: `translate(0, 0) scale(${k})` },
            { transform: `translate(${drift * 0.5}px, -34vh) scale(${k}) rotate(${drift / 16}deg)`, offset: 0.45 },
            { transform: `translate(${drift}px, -115vh) scale(${k}) rotate(${-drift / 14}deg)` },
          ], { duration: 1900 + k * 900, easing: 'cubic-bezier(.4, 0, .8, .7)' }).onfinish = () => node.remove();
        }
        button.addEventListener('pointerdown', (e) => { button.setPointerCapture(e.pointerId); start(); });
        ['pointerup', 'pointercancel'].forEach((type) => button.addEventListener(type, letGo));
        button.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) start(); } });
        button.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') letGo(); });
        button.addEventListener('blur', letGo);
        count();
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/balloon-reactions/), see [more components](../README.md) or [everything in the collection](../../README.md)
