# Wind compass

Turn the arrow to set a direction. The boat leans, the waves follow and the label names the wind.

![Wind compass preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Righteous.

**Make it yours:** The angle is kept in a hidden input named `wind`, in degrees. Arrow keys turn it by 5, Page Up and Page Down by 45.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Righteous&amp;display=swap">

<style>
  .compass {
    display: grid;
    grid-template-columns: 350px 1fr;
    align-items: center;
    gap: 44px;
    width: min(680px, 94vw);
    color: #fff;
    font: 21px/1.3 Righteous, "Trebuchet MS", sans-serif;

    & svg { display: block; width: 100%; overflow: visible; cursor: grab; touch-action: none; border-radius: 50%; }
    & svg:active { cursor: grabbing; }
    & svg:focus-visible { outline: 4px solid #ffd447; outline-offset: 6px; }
    & text { fill: #0c4a55; font-size: 27px; text-anchor: middle; dominant-baseline: central; user-select: none; -webkit-user-select: none; }
    & h3 { margin: 0 0 6px; font: inherit; }
    & output { display: block; font-size: 43px; line-height: 1.08; }
    & p { margin: 12px 0 0; }
    @media (max-width: 640px) { grid-template-columns: min(320px, 86vw); justify-content: center; gap: 24px; & output { font-size: 34px; min-height: 2.2em; } }
  }
</style>

<div class="compass">
  <svg viewBox="-150 -150 300 300" role="slider" tabindex="0" aria-label="Wind direction" aria-valuemin="0" aria-valuemax="359">
    <circle r="146" fill="#ffd447" /><circle r="126" fill="#fff7de" /><circle r="84" fill="#48c2d6" />
    <path class="compass-ticks" stroke="#0c4a55" stroke-width="3" />
    <g class="compass-names"></g>
    <clipPath id="compass-sea"><circle r="84" /></clipPath>
    <g clip-path="url(#compass-sea)"><path class="compass-waves" fill="none" stroke="#8fe3ee" stroke-width="5" stroke-linecap="round" /></g>
    <g class="compass-boat"><path d="M0-44q22 26 17 62H-17q-5-36 17-62z" fill="#a5481c" /><path d="M0-32q14 20 11 42H-11q-3-22 11-42z" fill="#e58a46" /><path class="compass-sail" fill="#fff" stroke="#0c4a55" stroke-width="3" stroke-linejoin="round" /><circle cy="-12" r="4" fill="#0c4a55" /></g>
    <g class="compass-arrow"><path d="M0-90-19-134Q0-126 19-134z" fill="#e6344a" /><circle cy="-120" r="24" fill="#0000" /></g>
  </svg>
  <div><h3>Wind from the</h3><output></output><p></p></div>
  <input type="hidden" name="wind" value="55">
</div>
<script>
  {
    document.querySelectorAll('.compass').forEach((compass) => {
      const dial = compass.querySelector('svg'), field = compass.querySelector('input');
      const part = (name) => compass.querySelector(`.compass-${name}`);
      const names = ['North', 'North-east', 'East', 'South-east', 'South', 'South-west', 'West', 'North-west'];
      let angle = Number(field.value), shown = angle, running = 0;

      part('ticks').setAttribute('d', Array.from({ length: 72 }, (_, i) => {
        const a = i * Math.PI / 36, long = i % 9 ? 7 : 0;
        return long ? `M${Math.sin(a) * 126} ${-Math.cos(a) * 126}L${Math.sin(a) * (126 - long)} ${-Math.cos(a) * (126 - long)}` : '';
      }).join(''));
      part('names').innerHTML = ['N', 'E', 'S', 'W'].map((n, i) => `<text x="${[0, 106, 0, -106][i]}" y="${[-106, 0, 106, 0][i]}">${n}</text>`).join('');

      function draw(time) {
        const turn = ((angle - shown + 540) % 360) - 180;
        shown += turn * .2;
        part('arrow').setAttribute('transform', `rotate(${shown})`);
        // Waves roll away from the wind.
        let d = '';
        for (let row = -5; row < 6; row++) for (let i = -3; i < 4; i++) d += `M${i * 52 + (row & 1) * 26 - 12} ${row * 26 + (time / 34) % 52}q12-9 24 0`;
        part('waves').setAttribute('d', d);
        part('waves').setAttribute('transform', `rotate(${shown})`);
        // The boat heads north. The sail swings to the side away from the wind and fills.
        const side = Math.sin(shown * Math.PI / 180), swing = side * 62, belly = side * -15;
        part('boat').setAttribute('transform', `translate(${side * -5} 4) rotate(${side * -6 + Math.sin(time / 600) * 2})`);
        part('sail').setAttribute('d', `M0-12Q${belly} 14 0 40L0-12`);
        part('sail').setAttribute('transform', `rotate(${swing} 0 -12)`);
        running = requestAnimationFrame(draw);
      }
      function set(next) {
        angle = (Math.round(next) + 360) % 360;
        const name = names[Math.round(angle / 45) % 8];
        field.value = angle;
        dial.setAttribute('aria-valuenow', angle);
        dial.setAttribute('aria-valuetext', `${name}, ${angle} degrees`);
        compass.querySelector('output').textContent = name;
        compass.querySelector('p').textContent = `${angle}\u00b0`;
        field.dispatchEvent(new Event('change', { bubbles: true }));
      }
      const point = (event) => {
        const box = dial.getBoundingClientRect();
        set(Math.atan2(event.clientX - box.left - box.width / 2, box.top + box.height / 2 - event.clientY) * 180 / Math.PI);
      };
      dial.addEventListener('pointerdown', (event) => { dial.setPointerCapture(event.pointerId); point(event); });
      dial.addEventListener('pointermove', (event) => { if (dial.hasPointerCapture(event.pointerId)) point(event); });
      dial.addEventListener('keydown', (event) => {
        const by = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5, PageUp: 45, PageDown: -45 }[event.key];
        if (by) { event.preventDefault(); set(angle + by); }
      });
      set(angle);
      draw(0);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cancelAnimationFrame(running); dial.addEventListener('pointermove', () => { shown = angle; draw(0); cancelAnimationFrame(running); }); }
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/wind-compass/), see [more fields](../README.md) or [everything in the collection](../../README.md)
