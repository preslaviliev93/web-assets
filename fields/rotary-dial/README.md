# Rotary phone input

Enter a phone number the slow way. Drag a finger hole to the stop, let go, and it winds back.

![Rotary phone input preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Dragging, clicking a hole and typing digits all work. Read the number from the hidden input named `phone`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .rotary {
    --body: #1f6f63;
    --dial: #f6efe0;
    --ink: #17302b;
    display: grid;
    grid-template-columns: 370px 280px;
    gap: 36px;
    align-items: center;
    color: var(--ink);

    & svg { width: 100%; border-radius: 50%; touch-action: none; user-select: none; -webkit-user-select: none; filter: drop-shadow(0 18px 18px #6b2c1b55); }
    & text { font-size: 27px; font-weight: 700; text-anchor: middle; dominant-baseline: central; fill: var(--ink); }
    & .rotary-hole { fill: #0000; cursor: grab; }
    & .rotary-hole:hover { fill: #17302b1f; }
    & .rotary-hole:active { cursor: grabbing; }

    & .rotary-number { min-height: 48px; font-size: 36px; line-height: 48px; letter-spacing: .02em; font-variant-numeric: tabular-nums; }
    & .rotary-number:empty::before { content: attr(data-empty); opacity: .55; }
    & label { display: block; font-size: 18px; margin-bottom: 4px; }
    & button {
      margin-top: 18px;
      padding: 12px 20px;
      border: 2px solid var(--ink);
      border-radius: 99px;
      background: none;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    & button:hover { background: var(--ink); color: #fff; }
    &:focus-visible { outline: 3px solid var(--ink); outline-offset: 16px; border-radius: 20px; }

    @media (max-width: 740px) { grid-template-columns: min(330px, 86vw); text-align: center; }
  }
</style>

<div class="rotary" tabindex="0" role="group" aria-label="Phone number. Type digits or use the dial.">
  <svg viewBox="-200 -200 400 400" aria-hidden="true">
    <defs><mask id="rotary-mask"><circle r="176" fill="#fff" /><g class="rotary-cutouts"></g></mask></defs>
    <circle r="199" fill="var(--body)" />
    <circle r="184" fill="#0003" />
    <circle r="176" fill="var(--dial)" />
    <g class="rotary-digits"></g>
    <g class="rotary-plate">
      <circle r="176" fill="var(--body)" mask="url(#rotary-mask)" />
      <circle r="176" fill="none" stroke="#fff3" stroke-width="3" />
      <g class="rotary-holes"></g>
    </g>
    <circle r="66" fill="var(--dial)" />
    <circle r="66" fill="none" stroke="#17302b40" stroke-width="3" />
    <text class="rotary-center">Ring ring</text>
    <path d="M0 -196V-116" stroke="#c9ced1" stroke-width="13" stroke-linecap="round" transform="rotate(112)" />
  </svg>
  <div>
    <label>Your phone number</label>
    <div class="rotary-number" data-empty="Dial a digit" aria-live="polite"></div>
    <input type="hidden" name="phone">
    <button type="button">Erase last digit</button>
  </div>
</div>
<script>
  {
    document.querySelectorAll('.rotary').forEach((phone) => {
      const svg = phone.querySelector('svg');
      const plate = phone.querySelector('.rotary-plate');
      const display = phone.querySelector('.rotary-number');
      const input = phone.querySelector('input');
      const center = phone.querySelector('.rotary-center');
      const stop = 112, first = 60, gap = 30, maxDigits = 10;
      const holes = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((digit, i) => {
        const angle = first - i * gap;
        const rad = ((angle - 90) * Math.PI) / 180;
        return { digit, x: Math.cos(rad) * 124, y: Math.sin(rad) * 124, travel: stop - angle - 10 };
      });

      center.style.fontSize = '19px';
      phone.querySelector('.rotary-cutouts').innerHTML = holes.map((h) => `<circle cx="${h.x}" cy="${h.y}" r="27" />`).join('');
      phone.querySelector('.rotary-digits').innerHTML = holes.map((h) => `<text x="${h.x}" y="${h.y}">${h.digit}</text>`).join('');
      phone.querySelector('.rotary-holes').innerHTML = holes.map((h, i) => `<circle class="rotary-hole" data-i="${i}" cx="${h.x}" cy="${h.y}" r="27" />`).join('');

      let turn = 0, drag = null, busy = false;
      const queue = [];
      const setTurn = (value) => plate.setAttribute('transform', `rotate(${(turn = value)})`);

      function glide(to, speed) {
        return new Promise((done) => {
          let last = performance.now();
          const step = (now) => {
            const move = speed * Math.min(40, now - last);
            last = now;
            setTurn(turn < to ? Math.min(to, turn + move) : Math.max(to, turn - move));
            turn === to ? done() : requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      }

      function show() {
        const n = input.value;
        display.textContent = [n.slice(0, 3), n.slice(3, 6), n.slice(6)].filter(Boolean).join(' ');
      }
      function add(digit) {
        if (input.value.length < maxDigits) input.value += digit;
        show();
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }

      async function dial(digit) {
        queue.push(digit);
        if (busy) return;
        busy = true;
        while (queue.length) {
          const hole = holes.find((h) => h.digit === queue[0]);
          await glide(hole.travel, 0.75);
          add(queue.shift());
          await glide(0, 0.5);
        }
        busy = false;
      }

      const angleAt = (e) => {
        const box = svg.getBoundingClientRect();
        return (Math.atan2(e.clientY - box.top - box.height / 2, e.clientX - box.left - box.width / 2) * 180) / Math.PI;
      };

      svg.addEventListener('pointerdown', (e) => {
        const hole = holes[e.target.dataset.i];
        if (!hole || busy) return;
        svg.setPointerCapture(e.pointerId);
        drag = { hole, last: angleAt(e), moved: 0 };
      });
      svg.addEventListener('pointermove', (e) => {
        if (!drag) return;
        const now = angleAt(e);
        const delta = ((now - drag.last + 540) % 360) - 180;
        drag.last = now;
        drag.moved += Math.abs(delta);
        setTurn(Math.max(0, Math.min(drag.hole.travel, turn + delta)));
      });
      ['pointerup', 'pointercancel'].forEach((type) => svg.addEventListener(type, async () => {
        if (!drag) return;
        const { hole, moved } = drag;
        drag = null;
        if (moved < 4) return dial(hole.digit);
        if (turn > hole.travel - 6) add(hole.digit);
        busy = true;
        await glide(0, 0.5);
        busy = false;
      }));

      phone.addEventListener('keydown', (e) => {
        if (/^\d$/.test(e.key)) dial(Number(e.key));
        if (e.key === 'Backspace') erase();
      });
      const erase = () => { input.value = input.value.slice(0, -1); show(); };
      phone.querySelector('button').addEventListener('click', erase);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/rotary-dial/), see [more fields](../README.md) or [everything in the collection](../../README.md)
