# Flip book

A picture book with pages you can take hold of and turn. Drag a corner, press the arrows or just click a page.

![Flip book preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Chelsea Market, Nunito.

**Make it yours:** Each spread is a left and a right page in the `pages` list. Put any HTML or picture on them.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chelsea+Market&amp;family=Nunito:wght@600&amp;display=swap">

<style>
  .book {
    display: grid;
    justify-items: center;
    gap: 46px;
    color: #fff;
    font: 600 19px/1.45 Nunito, "Trebuchet MS", sans-serif;

    & .book-open { position: relative; width: min(720px, 92vw); aspect-ratio: 720 / 440; perspective: 1900px; touch-action: pan-y; user-select: none; cursor: grab; } & .book-open:active { cursor: grabbing; }
    & .book-open::before { content: ""; position: absolute; inset: -10px -13px -14px; border-radius: 10px; background: #a3273f; box-shadow: 0 16px 0 #1b7d93; }
    & .book-leaf, & .book-page { position: absolute; top: 0; height: 100%; } & .book-leaf { left: 50%; width: 50%; transform-style: preserve-3d; transform-origin: 0 50%; }
    & .book-page { width: 100%; left: 0; box-sizing: border-box; overflow: hidden; background: #fff; color: #2b2140; backface-visibility: hidden; } & .book-page.is-back { transform: rotateY(180deg); }
    & .book-page::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, #2b214047, #2b21400f 9%, #0000 24%), rgb(43 33 64 / var(--shade, 0)); pointer-events: none; } & .book-page.is-back::after { scale: -1 1; }
    & .book-page svg { display: block; width: 100%; height: 72%; } & .book-page p { margin: 0; padding: 12px 24px; font: 22px/1.25 "Chelsea Market", "Trebuchet MS", sans-serif; }
    & .book-turn { display: flex; align-items: center; gap: 18px; } & button { width: 52px; height: 52px; border: 0; border-radius: 50%; background: #ffd23f; cursor: pointer; } & button svg { width: 24px; fill: none; stroke: #2b2140; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; display: block; margin: auto; } & button:disabled { opacity: .4; cursor: default; } & button:focus-visible { outline: 3px solid #fff; outline-offset: 3px; } & output { min-width: 8ch; text-align: center; }
    @media (max-width: 600px) { & .book-page p { font-size: 14px; padding: 8px 12px; } & .book-page svg { height: 62%; } }
  }
</style>

<section class="book" aria-label="Picture book">
  <div class="book-open"></div>
  <div class="book-turn"><button type="button" aria-label="Page back"><svg viewBox="0 0 24 24"><path d="M15 4L7 12l8 8" /></svg></button><output></output><button type="button" aria-label="Next page"><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8" /></svg></button></div>
</section>
<script>
  {
    document.querySelectorAll('.book').forEach((book) => {
      const art = (body) => `<svg viewBox="0 0 360 316" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}</svg>`;
      const whale = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-90 0q4-56 80-56 66 0 90 40l26-30q22 12 6 40 14 24-10 34l-24-14Q50 50-12 50q-72 0-78-50z" fill="#3b63c9"/><path d="M-86 14q40 26 118 18-16 20-60 18-44-4-58-36z" fill="#fff"/><circle cx="-52" cy="-10" r="6" fill="#2b2140"/><path d="M-64 8q12 10 24 2" stroke="#2b2140" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
      const pages = [
        [art(`<path d="M0 0h360v316H0z" fill="#ffd23f"/><circle cx="180" cy="150" r="104" fill="#ff6b4a"/>${whale(176, 160, .95)}`) + '<p>The whale who wanted a hat</p>', art(`<path d="M0 0h360v316H0z" fill="#8fdcef"/><path d="M0 170q45-24 90 0t90 0 90 0 90 0v146H0z" fill="#2f86c9"/>${whale(180, 226, 1)}`) + '<p>Odette was a whale. She was cold on top.</p>'],
        [art('<path d="M0 0h360v316H0z" fill="#ffb3c7"/><path d="M70 250h220v20H70z" fill="#a3273f"/><path d="M116 250V96h128v154z" fill="#2b2140"/><path d="M116 200h128v28H116z" fill="#ff6b4a"/>') + '<p>She tried a top hat. It filled with fish.</p>', art('<path d="M0 0h360v316H0z" fill="#a9e6b1"/><path d="M60 216q120-60 240 0-120 50-240 0z" fill="#ffd23f"/><path d="M112 200q0-92 68-92t68 92q-66 28-136 0z" fill="#ffe48a"/><path d="M113 186q66 26 134 0" stroke="#ff6b4a" stroke-width="15" fill="none"/>') + '<p>She tried a straw hat. A goat swam out and ate it.</p>'],
        [art('<path d="M0 0h360v316H0z" fill="#3a2f78"/><g fill="#fff"><circle cx="60" cy="60" r="3"/><circle cx="130" cy="34" r="4"/><circle cx="300" cy="70" r="3"/><circle cx="240" cy="40" r="4"/><circle cx="330" cy="130" r="3"/></g><path d="M0 210q45-22 90 0t90 0 90 0 90 0v106H0z" fill="#1f4b9e"/><path d="M176 210q-6-46 8-82" stroke="#fff" stroke-width="5" fill="none"/>') + '<p>&ldquo;Never mind,&rdquo; said Odette, and she sighed out of the top of her head.</p>', art(`<path d="M0 0h360v316H0z" fill="#8fdcef"/><path d="M0 220q45-24 90 0t90 0 90 0 90 0v96H0z" fill="#2f86c9"/>${whale(186, 226, .9)}<path d="M176 172v-60M176 118q-10-44-54-30M176 118q10-44 54-30M176 112q0-40-22-56M176 112q0-40 22-56" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/>`) + '<p>Up it went, whoosh, and stayed. It fitted perfectly.</p>'],
        [art(`<path d="M0 0h360v316H0z" fill="#ff6b4a"/><circle cx="180" cy="140" r="76" fill="#ffd23f"/><path d="M0 214q45-24 90 0t90 0 90 0 90 0v102H0z" fill="#a3273f"/>${whale(180, 226, .55)}`) + '<p>The end, until the tide turns.</p>', '<p style="padding-top:44%;text-align:center">For anyone who is cold on top.</p>'],
      ];
      const $ = (s) => book.querySelector(s), open = $('.book-open'), [back, next] = book.querySelectorAll('button'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      // Leaf 1 has page 1 right on its front and page 2 left on its back, and so on.
      open.innerHTML = `<div class="book-leaf" style="left:0;transform:none"><div class="book-page">${pages[0][0]}</div></div>${pages.slice(0, -1).map((p, i) => `<div class="book-leaf" data-leaf><div class="book-page">${p[1]}</div><div class="book-page is-back">${pages[i + 1][0]}</div></div>`).join('')}<div class="book-leaf"><div class="book-page">${pages.at(-1)[1]}</div></div>`;
      const leaves = [...open.querySelectorAll('[data-leaf]')], last = open.lastElementChild, turned = leaves.map(() => 0), goal = leaves.map(() => 0);
      let at = 0, held = null, running = false;

      function paint() {
        leaves.forEach((leaf, i) => {
          const t = turned[i];
          leaf.style.transform = `rotateY(${-180 * t}deg) skewY(${Math.sin(t * Math.PI) * -3}deg)`;
          leaf.style.zIndex = t > .5 ? 10 + i : 40 - i;
          leaf.style.setProperty('--shade', Math.sin(t * Math.PI) * .2);
        });
        last.style.zIndex = 1;
      }
      function glide() {
        running = false;
        leaves.forEach((_, i) => {
          if (held?.i === i) return;
          const gap = goal[i] - turned[i];
          turned[i] = calm || Math.abs(gap) < .002 ? goal[i] : turned[i] + gap * .11;
          if (turned[i] !== goal[i]) running = true;
        });
        paint();
        if (running) requestAnimationFrame(glide);
      }
      function go(to) {
        at = Math.max(0, Math.min(leaves.length, to));
        leaves.forEach((_, i) => { goal[i] = i < at ? 1 : 0; });
        $('output').textContent = `${at + 1} of ${pages.length}`;
        back.disabled = !at;
        next.disabled = at === leaves.length;
        if (!running) requestAnimationFrame(glide);
      }
      open.addEventListener('pointerdown', (event) => {
        const box = open.getBoundingClientRect(), right = event.clientX > box.left + box.width / 2, i = right ? at : at - 1;
        if (!leaves[i]) return;
        open.setPointerCapture(event.pointerId);
        const from = event.clientX, share = (e) => { const x = (e.clientX - box.left - box.width / 2) / (box.width / 2); return Math.acos(Math.max(-1, Math.min(1, x))) / Math.PI; };
        held = { i, right, moved: false };
        const move = (e) => { if (Math.abs(e.clientX - from) > 6) held.moved = true; if (held.moved) { turned[i] = share(e); paint(); } };
        open.addEventListener('pointermove', move);
        open.addEventListener('lostpointercapture', () => {
          open.removeEventListener('pointermove', move);
          const over = held.moved ? turned[i] > .5 : right;
          held = null;
          go(over ? i + 1 : i);
        }, { once: true });
      });
      back.addEventListener('click', () => go(at - 1));
      next.addEventListener('click', () => go(at + 1));
      book.addEventListener('keydown', (event) => { const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key]; if (by) { event.preventDefault(); go(at + by); } });
      paint();
      go(0);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/flip-book/), see [more components](../README.md) or [everything in the collection](../../README.md)
