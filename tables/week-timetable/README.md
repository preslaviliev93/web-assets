# Week timetable

A class schedule laid out by the hour, with overlaps side by side. Pick a teacher or build your own week.

![Week timetable preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Unbounded, Manrope.

**Make it yours:** Add classes as `[day, start, end, name, teacher]`. Overlapping classes share the column width by themselves.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;800&amp;family=Manrope:wght@500;700&amp;display=swap">

<style>
  .week {
    --hour: 72px;
    width: min(1140px, 95vw);
    color: #2a0a3d;
    font: 500 16px/1.25 Manrope, "Trebuchet MS", sans-serif;

    & .week-top { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 9px; margin-bottom: 18px; }
    & h2 { margin: 0 auto 0 0; font: 800 32px/1.1 Unbounded, "Arial Black", sans-serif; }
    & .week-top button { padding: 11px 18px; border: 0; border-radius: 30px; background: #fff; color: inherit; font: inherit; font-weight: 700; cursor: pointer; }
    & .week-top button[aria-pressed="true"] { background: #2a0a3d; color: #fff; }
    & .week-scroll { overflow-x: auto; }
    & .week-table { display: grid; grid-template-columns: 58px repeat(5, minmax(150px, 1fr)); min-width: 830px; }
    & .week-day { padding: 0 0 11px 10px; font-size: 19px; font-weight: 700; }
    & .week-hours, & .week-column { position: relative; height: calc(var(--hour) * 8); }
    & .week-hours span { position: absolute; right: 12px; translate: 0 -50%; font-variant-numeric: tabular-nums; }
    & .week-column { background: repeating-linear-gradient(#0000 0 calc(var(--hour) - 2px), #f7c6d6 0 var(--hour)), #fff; border-left: 5px solid #ffe9f0; }
    & .week-class { position: absolute; top: calc((var(--from) - 9) * var(--hour) + 1px); height: calc((var(--to) - var(--from)) * var(--hour) - 5px); left: calc(var(--i) / var(--n) * 100% + 3px); width: calc(100% / var(--n) - 6px); padding: 9px 10px; box-sizing: border-box; overflow: hidden; border: 0; border-radius: 9px; background: var(--c); color: #2a0a3d; font: inherit; line-height: 1.2; text-align: left; cursor: pointer; transition: opacity .2s, transform .2s cubic-bezier(.3, 1.6, .5, 1); }
    & .week-class b { display: block; }
    & .week-class.is-dim { opacity: .2; }
    & .week-class[aria-pressed="true"] { background: #2a0a3d; color: #fff; transform: scale(1.03); z-index: 1; }
    & .week-class.is-clash { box-shadow: inset 0 0 0 4px #ff2e63; }
    & button:focus-visible { outline: 3px solid #ff2e63; outline-offset: 2px; }
    & .week-now { position: absolute; z-index: 2; left: 0; right: 0; height: 4px; background: #ff2e63; pointer-events: none; }
    & .week-now::before { content: ""; position: absolute; left: -7px; top: -5px; width: 14px; height: 14px; border-radius: 50%; background: inherit; }
    & output { display: block; margin-top: 14px; min-height: 1.3em; font-weight: 700; }
  }
</style>

<section class="week" aria-label="Class timetable">
  <div class="week-top"><h2>Hall 4 dance school</h2></div>
  <div class="week-scroll"><div class="week-table"></div></div>
  <output>Pick the classes you want to join.</output>
</section>
<script>
  {
    document.querySelectorAll('.week').forEach((week) => {
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], first = 9, last = 17;
      const colours = { Yara: '#ffb3c8', Tomas: '#9fe3d1', Bea: '#ffd36b', Kofi: '#b9b4ff' };
      const classes = [
        [0, 9.5, 11, 'Ballet basics', 'Yara'], [0, 11.5, 12.5, 'Tap for two', 'Tomas'], [0, 14, 16, 'Street', 'Kofi'], [1, 9, 10.5, 'Swing', 'Tomas'], [1, 10, 11.5, 'Stretch', 'Bea'], [1, 13, 14.5, 'Contemporary', 'Yara'],
        [2, 10, 11.5, 'Ballet basics', 'Yara'], [2, 12, 13, 'Lunch salsa', 'Bea'], [2, 14.5, 16.5, 'Breaking', 'Kofi'], [3, 9, 11, 'Pointe', 'Yara'], [3, 11.5, 13, 'Swing', 'Tomas'], [3, 12, 13.5, 'House', 'Kofi'], [3, 15, 16, 'Stretch', 'Bea'],
        [4, 10, 11, 'Tap for two', 'Tomas'], [4, 12, 13.5, 'Salsa partners', 'Bea'], [4, 14, 17, 'Open floor', 'Kofi'],
      ].map(([day, from, to, name, teacher]) => ({ day, from, to, name, teacher }));
      const now = { day: 2, hour: 11.2 }; // use the real clock here
      const table = week.querySelector('.week-table'), top = week.querySelector('.week-top'), output = week.querySelector('output');
      const clock = (h) => `${Math.floor(h)}:${h % 1 ? '30' : '00'}`, meets = (a, b) => a.day === b.day && a.from < b.to && b.from < a.to;

      table.innerHTML = `<div></div>${days.map((d) => `<div class="week-day">${d}</div>`).join('')}<div class="week-hours">${Array.from({ length: last - first }, (_, i) => `<span style="top:calc(${i} * var(--hour))">${first + i}:00</span>`).join('')}</div>${days.map((d) => `<div class="week-column" role="group" aria-label="${d}"></div>`).join('')}`;
      const columns = [...table.querySelectorAll('.week-column')];
      classes.forEach((c) => {
        const group = classes.filter((o) => meets(o, c)), button = document.createElement('button');
        button.type = 'button';
        button.className = 'week-class';
        button.setAttribute('aria-pressed', 'false');
        button.style.cssText = `--from:${c.from};--to:${c.to};--i:${group.indexOf(c)};--n:${group.length};--c:${colours[c.teacher]}`;
        button.innerHTML = `<b>${c.name}</b>${clock(c.from)} to ${clock(c.to)}${group.length > 1 ? '' : `<br>${c.teacher}`}`;
        c.button = button;
        columns[c.day].append(button);
        button.addEventListener('click', () => {
          button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') !== 'true');
          const mine = classes.filter((o) => o.button.getAttribute('aria-pressed') === 'true'), clash = mine.filter((a) => mine.some((b) => a !== b && meets(a, b)));
          classes.forEach((o) => o.button.classList.toggle('is-clash', clash.includes(o)));
          const hours = mine.reduce((sum, o) => sum + o.to - o.from, 0);
          output.textContent = !mine.length ? 'Pick the classes you want to join.' : clash.length ? `${clash[0].name} and ${clash[1].name} are at the same time.` : `${mine.length} ${mine.length === 1 ? 'class' : 'classes'}, ${hours} hours a week.`;
        });
      });
      columns[now.day].insertAdjacentHTML('beforeend', `<i class="week-now" style="top:calc(${now.hour - first} * var(--hour))"></i>`);
      top.insertAdjacentHTML('beforeend', ['Everyone', ...Object.keys(colours)].map((name, i) => `<button type="button" aria-pressed="${!i}" value="${i ? name : ''}">${name}</button>`).join(''));
      top.addEventListener('click', ({ target }) => {
        if (!target.matches('button')) return;
        top.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === target));
        classes.forEach((c) => c.button.classList.toggle('is-dim', target.value !== '' && c.teacher !== target.value));
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/week-timetable/), see [more tables](../README.md) or [everything in the collection](../../README.md)
