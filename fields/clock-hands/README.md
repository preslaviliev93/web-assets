# Clock hands time picker

Set a time by turning the hands of a clock. The hour hand follows the minutes, as it should.

![Clock hands time picker preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** The native time input is the source of truth, so you can type into it as well.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .hands {
    display: grid;
    grid-template-columns: 360px 240px;
    gap: 40px;
    align-items: center;
    color: #264653;

    & svg { width: 100%; overflow: visible; touch-action: none; user-select: none; -webkit-user-select: none; filter: drop-shadow(0 16px 14px #7a5a1266); }
    & text { font-size: 27px; font-weight: 700; text-anchor: middle; dominant-baseline: central; fill: #264653; }
    & [data-hand] { cursor: grab; stroke-linecap: round; outline: 0; }
    & [data-hand]:active { cursor: grabbing; }
    & label { display: block; font-size: 23px; }
    & input { box-sizing: border-box; width: 100%; height: 76px; margin: 8px 0 14px; padding: 0 14px; border: 4px solid #264653; border-radius: 16px; background: #fff; color: inherit; font: inherit; font-size: 30px; }
    & input:focus-visible, & button:focus-visible { outline: 3px solid #264653; outline-offset: 3px; }
    & div { display: flex; gap: 8px; }
    & button { flex: 1; height: 46px; border: 3px solid #264653; border-radius: 12px; background: none; color: inherit; font: inherit; font-size: 18px; cursor: pointer; }
    & button[aria-pressed="true"] { background: #264653; color: #fff; }
    @media (max-width: 700px) { grid-template-columns: min(300px, 80vw); gap: 20px; }
  }
</style>

<section class="hands">
  <svg viewBox="-180 -180 360 360" aria-hidden="true">
    <circle r="176" fill="#264653" /><circle r="158" fill="#fffaf0" />
    <g data-face></g>
    <g data-hand="hour"><path d="M0 14V-78" stroke="#264653" stroke-width="15" /><path d="M0 14V-88" stroke="#0000" stroke-width="44" /></g>
    <g data-hand="minute"><path d="M0 18V-122" stroke="#e76f51" stroke-width="9" /><path d="M0-50V-134" stroke="#0000" stroke-width="40" /></g>
    <circle r="12" fill="#264653" />
  </svg>
  <section>
    <label for="hands-input">Wake me at</label>
    <input id="hands-input" type="time" value="07:20">
    <div><button type="button" data-half="0">Morning</button><button type="button" data-half="12">Evening</button></div>
  </section>
</section>
<script>
  {
    document.querySelectorAll('section.hands').forEach((picker) => {
      const input = picker.querySelector('input'), svg = picker.querySelector('svg');
      const [hour, minute] = picker.querySelectorAll('[data-hand]');
      let total = 0, drag = null; // minutes since midnight

      picker.querySelector('[data-face]').innerHTML = Array.from({ length: 60 }, (_, i) => {
        const a = (i * Math.PI) / 30;
        return i % 5 ? `<path d="M0-150v6" stroke="#264653" stroke-width="2" transform="rotate(${i * 6})"/>` : `<text x="${Math.sin(a) * 130}" y="${-Math.cos(a) * 130}">${i / 5 || 12}</text>`;
      }).join('');

      function render() {
        hour.setAttribute('transform', `rotate(${total / 2})`);
        minute.setAttribute('transform', `rotate(${total * 6})`);
        input.value = `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
        picker.querySelectorAll('[data-half]').forEach((b) => b.setAttribute('aria-pressed', (total >= 720) === (b.dataset.half === '12')));
      }
      function read() { if (input.value) { const [h, m] = input.value.split(':').map(Number); total = h * 60 + m; render(); } }

      const angle = (e) => { const b = svg.getBoundingClientRect(); return (Math.atan2(e.clientX - b.left - b.width / 2, b.top + b.height / 2 - e.clientY) * 180) / Math.PI; };
      svg.addEventListener('pointerdown', (e) => {
        const hand = e.target.closest('[data-hand]');
        if (!hand) return;
        svg.setPointerCapture(e.pointerId);
        drag = { last: angle(e), rate: hand === minute ? 1 / 6 : 2, exact: total };
      });
      svg.addEventListener('pointermove', (e) => {
        if (!drag) return;
        const now = angle(e);
        drag.exact += (((now - drag.last + 540) % 360) - 180) * drag.rate;
        drag.last = now;
        // Snap to five minutes and stay inside one day.
        total = ((Math.round(drag.exact / 5) * 5) % 1440 + 1440) % 1440;
        render();
      });
      ['pointerup', 'pointercancel'].forEach((type) => svg.addEventListener(type, () => { if (drag) { drag = null; input.dispatchEvent(new Event('change', { bubbles: true })); } }));
      input.addEventListener('input', read);
      picker.addEventListener('click', ({ target }) => { if (target.dataset.half) { total = (total % 720) + Number(target.dataset.half) * 60; render(); } });
      read();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/clock-hands/), see [more fields](../README.md) or [everything in the collection](../../README.md)
