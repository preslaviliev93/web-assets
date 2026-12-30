# Drag-and-drop timeline

A project plan where you drag bars to move them and pull the ends to change their length.

![Drag-and-drop timeline preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: DM Sans.

**Make it yours:** Each task is `[name, person, start, days]`. Listen for `plan` to save the new dates.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&amp;display=swap">

<style>
  .plan {
    --day: 40px;
    --row: 62px;
    width: min(1030px, 94vw);
    color: #26232e;

    & .plan-top { display: flex; justify-content: space-between; align-items: end; margin-bottom: 18px; }
    & h2 { margin: 0; font-size: 34px; letter-spacing: -.02em; }
    & output { font-size: 17px; }
    & .plan-scroll { overflow-x: auto; border-radius: 16px; background: #fff; }
    & .plan-grid { position: relative; display: grid; grid-template-columns: 190px calc(var(--day) * var(--days)); width: max-content; }
    & .plan-names { position: sticky; left: 0; z-index: 3; padding-top: 54px; background: #fff; border-right: 2px solid #ece7dc; }
    & .plan-names div { display: flex; flex-direction: column; justify-content: center; height: var(--row); padding-left: 20px; font-size: 17px; font-weight: 500; }
    & .plan-names small { font-size: 14px; font-weight: 400; color: #6d6878; }
    & .plan-days { display: grid; grid-template-columns: repeat(var(--days), var(--day)); height: 54px; }
    & .plan-days span { display: grid; place-content: center; text-align: center; font-size: 15px; font-variant-numeric: tabular-nums; }
    & .plan-days span small { display: block; font-size: 12px; color: #6d6878; }
    & .plan-area { position: relative; background: repeating-linear-gradient(90deg, #0000 0 calc(var(--day) * 5), #f3efe6 calc(var(--day) * 5) calc(var(--day) * 7)); }
    & .plan-today { position: absolute; top: 0; bottom: 0; width: 3px; background: #ff5c39; pointer-events: none; }
    & .plan-bar { position: absolute; left: calc(var(--start) * var(--day) + 3px); top: calc(var(--i) * var(--row) + 9px); width: calc(var(--length) * var(--day) - 6px); height: 44px; display: flex; align-items: center; box-sizing: border-box; padding: 0 16px; border: 0; border-radius: 10px; background: var(--c); color: #26232e; font: inherit; font-size: 15px; font-weight: 500; white-space: nowrap; cursor: grab; touch-action: none; transition: left .15s, width .15s, box-shadow .15s; }
    & .plan-bar.is-held { cursor: grabbing; box-shadow: 0 10px 18px -4px #26232e59; z-index: 1; }
    & .plan-bar::before, & .plan-bar::after { content: ""; position: absolute; top: 12px; width: 4px; height: 20px; border-radius: 2px; background: #26232e59; }
    & .plan-bar::before { left: 5px; }
    & .plan-bar::after { right: 5px; }
    & .plan-bar:focus-visible { outline: 3px solid #26232e; outline-offset: 2px; }
    @media (max-width: 700px) { & .plan-grid { grid-template-columns: 118px auto; } & .plan-names div { padding-left: 10px; font-size: 14px; } & .plan-top { display: block; } & h2 { font-size: 26px; } }
  }
</style>

<div class="plan">
  <div class="plan-top"><h2>Opening the bakery</h2><output aria-live="polite">Drag a bar to move it, or pull an end to change its length.</output></div>
  <div class="plan-scroll"><div class="plan-grid"><div class="plan-names"></div><div><div class="plan-days"></div><div class="plan-area"><div class="plan-today" style="left: calc(var(--day) * 8.5)"></div></div></div></div></div>
</div>
<script>
  {
    document.querySelectorAll('.plan').forEach((plan) => {
      const days = 21, first = new Date(2027, 2, 1);
      const tasks = [
        ['Paint the walls', 'Ines', 0, 4], ['Fit the oven', 'Jonas', 3, 5], ['Test the sourdough', 'Mara', 7, 6], ['Hire two bakers', 'Priya', 4, 7],
        ['Print the menus', 'Teo', 11, 3], ['Hang the sign', 'Jonas', 14, 2], ['Opening day', 'Everyone', 18, 1],
      ];
      const colors = ['#ffc6b3', '#bfe3c8', '#ffe08a', '#c9d6ff', '#f5c2e0', '#b8e4ea', '#ffa38c'];
      const area = plan.querySelector('.plan-area'), output = plan.querySelector('output');
      const date = (n) => new Date(first.getFullYear(), first.getMonth(), first.getDate() + n);
      const pretty = (n) => date(n).toLocaleDateString('en', { day: 'numeric', month: 'short' });

      plan.style.setProperty('--days', days);
      plan.querySelector('.plan-names').innerHTML = tasks.map(([name, who]) => `<div>${name}<small>${who}</small></div>`).join('');
      plan.querySelector('.plan-days').innerHTML = Array.from({ length: days }, (_, i) => `<span><small>${date(i).toLocaleDateString('en', { weekday: 'short' }).slice(0, 2)}</small>${date(i).getDate()}</span>`).join('');
      area.style.height = `calc(var(--row) * ${tasks.length})`;

      tasks.forEach((task, i) => {
        const bar = document.createElement('button');
        bar.className = 'plan-bar';
        bar.style.cssText = `--i:${i};--c:${colors[i]}`;
        area.append(bar);
        let held = null;

        function set(start, length, say = true) {
          length = Math.max(1, Math.min(days, length));
          start = Math.max(0, Math.min(days - length, start));
          task[2] = start; task[3] = length;
          bar.style.setProperty('--start', start);
          bar.style.setProperty('--length', length);
          const text = `${length} day${length > 1 ? 's' : ''}`;
          bar.textContent = length > 1 ? text : '';
          bar.setAttribute('aria-label', `${task[0]}, ${pretty(start)}, ${text}`);
          if (say) { output.textContent = `${task[0]}: ${pretty(start)} to ${pretty(start + length - 1)}`; plan.dispatchEvent(new CustomEvent('plan', { detail: tasks })); }
        }
        bar.addEventListener('pointerdown', (e) => {
          const box = bar.getBoundingClientRect();
          const grip = Math.min(16, box.width / 4);
          bar.setPointerCapture(e.pointerId);
          bar.classList.add('is-held');
          held = { x: e.clientX, start: task[2], length: task[3], mode: e.clientX < box.left + grip ? 'left' : e.clientX > box.right - grip ? 'right' : 'move' };
        });
        bar.addEventListener('pointermove', (e) => {
          const box = bar.getBoundingClientRect();
          if (!held) { bar.style.cursor = e.clientX < box.left + 14 || e.clientX > box.right - 14 ? 'ew-resize' : ''; return; }
          const by = Math.round((e.clientX - held.x) / (area.offsetWidth / days));
          if (held.mode === 'move') set(held.start + by, held.length);
          if (held.mode === 'right') set(held.start, Math.min(days - held.start, held.length + by));
          if (held.mode === 'left') { const shift = Math.max(-held.start, Math.min(held.length - 1, by)); set(held.start + shift, held.length - shift); }
        });
        ['pointerup', 'pointercancel'].forEach((type) => bar.addEventListener(type, () => { held = null; bar.classList.remove('is-held'); }));
        // Arrow keys move the bar. With Shift they change its length.
        bar.addEventListener('keydown', (e) => {
          const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
          if (!step) return;
          e.preventDefault();
          e.shiftKey ? set(task[2], Math.min(days - task[2], task[3] + step)) : set(task[2] + step, task[3]);
        });
        set(task[2], task[3], false);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/timeline/), see [more tables](../README.md) or [everything in the collection](../../README.md)
