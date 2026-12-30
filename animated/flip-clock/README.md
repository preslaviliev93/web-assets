# Flip clock

Hinged cards that fall one over the other. Works as a clock or as a countdown to a date.

![Flip clock preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Leave `data-until` off for a clock, or set it to a date such as `2027-06-01T09:00` for a countdown.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .flip {
    --size: 118px;
    display: flex;
    gap: calc(var(--size) * .2);

    & .flip-group { display: flex; gap: calc(var(--size) * .06); }
    & .flip-digit { position: relative; width: calc(var(--size) * .78); height: calc(var(--size) * 1.2); perspective: 500px; font-size: var(--size); font-weight: 700; line-height: calc(var(--size) * 1.2); text-align: center; color: #fff3e4; filter: drop-shadow(0 10px 8px #7a1f0b66); }
    & .flip-half { position: absolute; left: 0; right: 0; height: 50%; overflow: hidden; background: #2d2523; backface-visibility: hidden; }
    & .flip-top { top: 0; border-radius: calc(var(--size) * .09) calc(var(--size) * .09) 0 0; background: #372d2a; box-shadow: inset 0 -2px 0 #1a1413; }
    & .flip-bottom { bottom: 0; border-radius: 0 0 calc(var(--size) * .09) calc(var(--size) * .09); }
    & .flip-bottom span { display: block; margin-top: calc(var(--size) * -.6); }
    & .flip-top span { display: block; }
    & .flip-leaf.flip-top { transform-origin: 50% 100%; animation: flip-down .28s ease-in forwards; }
    & .flip-leaf.flip-bottom { transform-origin: 50% 0; transform: rotateX(90deg); animation: flip-land .34s .28s cubic-bezier(.3, 1.7, .6, 1) forwards; }
    @media (max-width: 760px) { --size: 13vw; }
  }
  @keyframes flip-down { to { transform: rotateX(-90deg); filter: brightness(.5); } }
  @keyframes flip-land { from { transform: rotateX(90deg); } to { transform: none; } }
  @media (prefers-reduced-motion: reduce) { .flip .flip-leaf { animation-duration: .01s !important; animation-delay: 0s !important; } }
</style>

<div class="flip" role="timer"></div>
<script>
  {
    document.querySelectorAll('.flip').forEach((clock) => {
      const until = clock.dataset.until && new Date(clock.dataset.until);
      const two = (n) => String(n).padStart(2, '0');
      let digits = [];

      function read() {
        if (!until) { const now = new Date(); return [now.getHours(), now.getMinutes(), now.getSeconds()].map(two); }
        const left = Math.max(0, Math.floor((until - Date.now()) / 1000));
        return [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60].map(two);
      }

      const half = (side, value, extra = '') => `<div class="flip-half flip-${side} ${extra}"><span>${value}</span></div>`;

      function turn(digit, next) {
        const now = digit.dataset.value;
        if (now === next) return;
        digit.dataset.value = next;
        // New number waits behind. The old top falls, then the new bottom lands.
        digit.innerHTML = half('top', next) + half('bottom', now) + half('top', now, 'flip-leaf') + half('bottom', next, 'flip-leaf');
        digit.lastElementChild.addEventListener('animationend', () => { digit.innerHTML = half('top', next) + half('bottom', next); });
      }

      function tick() {
        const groups = read();
        const text = groups.join('');
        if (digits.length !== text.length) {
          clock.innerHTML = groups.map((g) => `<div class="flip-group">${[...g].map((d) => `<div class="flip-digit" data-value="${d}">${half('top', d)}${half('bottom', d)}</div>`).join('')}</div>`).join('');
          digits = [...clock.querySelectorAll('.flip-digit')];
        }
        digits.forEach((digit, i) => turn(digit, text[i]));
        clock.setAttribute('aria-label', groups.join(':'));
        setTimeout(tick, 1000 - (Date.now() % 1000));
      }
      tick();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/flip-clock/), see [more animated](../README.md) or [everything in the collection](../../README.md)
