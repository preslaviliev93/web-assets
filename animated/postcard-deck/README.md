# Throwable card deck

Flick the top card away with real momentum and it slides back under the pile.

![Throwable card deck preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Each `<article>` is a card and can hold anything. The deck sends a `next` event after every throw.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .deck {
    position: relative;
    width: 300px;
    height: 384px;

    & article {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      border: 11px solid #fff;
      border-radius: 14px;
      overflow: hidden;
      background: #fff;
      color: #2a2420;
      box-shadow: 0 14px 22px -12px #4a34187a;
      transform: translateY(calc(var(--i) * -11px)) rotate(calc(var(--i) * var(--lean, 2deg))) scale(calc(1 - var(--i) * .03));
      z-index: calc(10 - var(--i));
      cursor: grab;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      transition: transform .45s cubic-bezier(.3, 1.4, .5, 1);
    }
    & article:nth-child(even) { --lean: -2.5deg; }
    & article:active { cursor: grabbing; }
    & article svg { flex: 1; width: 100%; min-height: 0; border-radius: 4px; pointer-events: none; }
    & article h3 { margin: 0; padding: 14px 4px 6px; font-size: 24px; font-weight: 600; }
    &:focus-visible { outline: 3px solid #2a2420; outline-offset: 34px; border-radius: 14px; }
  }
  @media (prefers-reduced-motion: reduce) { .deck article { transition-duration: .01s; } }
</style>

<div class="deck" tabindex="0" aria-label="Postcards. Press the left or right arrow for the next one.">
  <article><svg viewBox="0 0 278 300" preserveAspectRatio="xMidYMid slice"><path fill="#ffb46b" d="M0 0h278v300H0z" /><circle cx="139" cy="150" r="62" fill="#ff5b45" /><path fill="#7a2e5d" d="M0 190 70 96l58 82 44-52 106 92v82H0z" /><path fill="#43173f" d="M0 246q70-40 139-12t139-10v76H0z" /></svg><h3>Dusk, Sahara</h3></article>
  <article><svg viewBox="0 0 278 300" preserveAspectRatio="xMidYMid slice"><path fill="#bfe7f5" d="M0 0h278v300H0z" /><path fill="#fff" d="M30 300V170h70v130zM100 300V120h84v180zM184 300V160h64v140z" /><path fill="#1b6fc2" d="M100 120a42 42 0 0 1 84 0zM30 170a35 35 0 0 1 70 0z" /><path fill="#1b6fc2" d="M128 210h28v50h-28zM52 220h26v34H52zM204 200h24v34h-24z" /><path fill="#1579b8" d="M0 268h278v32H0z" /><path fill="#ff6fa3" d="M250 160q-40-30-70 0 20 24 70 0z" /></svg><h3>Noon, Santorini</h3></article>
  <article><svg viewBox="0 0 278 300" preserveAspectRatio="xMidYMid slice"><path fill="#142850" d="M0 0h278v300H0z" /><path d="M-10 110q70-80 140-20t160-50" stroke="#53e0b0" stroke-width="34" fill="none" opacity=".55" stroke-linecap="round" /><path d="M-10 140q80-60 150-10t150-40" stroke="#a9f5d0" stroke-width="12" fill="none" opacity=".7" stroke-linecap="round" /><path fill="#eaf2fb" d="M0 246q80-36 278-8v62H0z" /><path fill="#b8342c" d="M150 214h64v44h-64z" /><path fill="#401512" d="m142 216 40-32 40 32z" /><path fill="#ffd86b" d="M172 226h18v18h-18z" /></svg><h3>Midnight, Tromsø</h3></article>
  <article><svg viewBox="0 0 278 300" preserveAspectRatio="xMidYMid slice"><path fill="#f9c9d6" d="M0 0h278v300H0z" /><path fill="#8fa6cf" d="m139 60 116 180H23z" /><path fill="#fff" d="m139 60 40 62-18 14-22-14-24 16-16-14z" /><path fill="#4b8b6f" d="M0 230h278v70H0z" /><path stroke="#5e3b36" stroke-width="9" fill="none" d="M44 300q0-100-20-170M40 210q30-30 34-60" /><circle cx="24" cy="112" r="34" fill="#f27a9b" /><circle cx="76" cy="136" r="27" fill="#f799b3" /><circle cx="50" cy="82" r="24" fill="#f799b3" /></svg><h3>Morning, Fuji</h3></article>
</div>
<script>
  {
    document.querySelectorAll('.deck').forEach((deck) => {
      let order = [...deck.querySelectorAll('article')];
      let drag = null, busy = false;

      const stack = () => order.forEach((card, i) => { card.style.setProperty('--i', i); card.inert = i > 0; });

      async function toss(card, x, y, vx, vy) {
        busy = true;
        const side = Math.sign(vx || x) || 1;
        const from = `translate(${x}px, ${y}px) rotate(${x * 0.06}deg)`;
        const out = `translate(${side * 380 + vx * 60}px, ${y + vy * 120}px) rotate(${side * 26}deg)`;
        card.style.transition = 'none';
        await card.animate([{ transform: from }, { transform: out }], { duration: 260, easing: 'ease-out', fill: 'forwards' }).finished;
        order = [...order.slice(1), card];
        stack();
        const last = order.length - 1;
        card.style.transform = '';
        card.getAnimations().forEach((a) => a.cancel());
        await card.animate([{ transform: out }, { transform: `translateY(${last * -11}px)` }], { duration: 340, easing: 'cubic-bezier(.3, 0, .2, 1)' }).finished;
        card.style.transition = '';
        busy = false;
        deck.dispatchEvent(new CustomEvent('next', { detail: order[0], bubbles: true }));
      }

      deck.addEventListener('pointerdown', (e) => {
        const card = e.target.closest('article');
        if (busy || card !== order[0]) return;
        card.setPointerCapture(e.pointerId);
        card.style.transition = 'none';
        drag = { card, x: e.clientX, y: e.clientY, dx: 0, dy: 0, vx: 0, vy: 0, t: e.timeStamp };
      });
      deck.addEventListener('pointermove', (e) => {
        if (!drag) return;
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y, dt = Math.max(1, e.timeStamp - drag.t);
        Object.assign(drag, { vx: (dx - drag.dx) / dt, vy: (dy - drag.dy) / dt, dx, dy, t: e.timeStamp });
        drag.card.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx * 0.06}deg)`;
      });
      ['pointerup', 'pointercancel'].forEach((type) => deck.addEventListener(type, () => {
        if (!drag) return;
        const { card, dx, dy, vx, vy } = drag;
        drag = null;
        // Far enough or fast enough counts as a throw.
        if (Math.abs(dx) > 110 || Math.abs(vx) > 0.6) return toss(card, dx, dy, vx, vy);
        card.style.transition = '';
        card.style.transform = '';
      }));
      deck.addEventListener('keydown', (e) => {
        const side = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
        if (side && !busy) toss(order[0], 0, 0, side, 0);
      });
      stack();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/postcard-deck/), see [more animated](../README.md) or [everything in the collection](../../README.md)
