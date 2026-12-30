# Sowing calendar

A year in the vegetable garden. Pick a month and the table shows only what you can do with your hands dirty right now.

![Sowing calendar preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Grandstander.

**Make it yours:** Each plant has three ranges of months: sow, plant and pick. A range may run past December.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Grandstander:wght@500;800&amp;display=swap">

<style>
  .sowing {
    width: min(880px, 96vw);
    color: #29361f;
    font: 500 18px/1.2 Grandstander, "Trebuchet MS", sans-serif;

    & .sowing-top { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 20px; margin-bottom: 12px; } & h2 { margin: 0; font-size: 34px; font-weight: 800; } & ul { display: flex; gap: 18px; margin: 0; padding: 0; list-style: none; } & li::before { content: ""; display: inline-block; width: 17px; height: 17px; margin-right: 7px; border-radius: 5px; background: var(--c); vertical-align: -3px; }
    & .sowing-scroll { position: relative; overflow-x: auto; } & table { width: 100%; border-collapse: separate; border-spacing: 0 5px; table-layout: fixed; min-width: 620px; } & th { font-weight: 500; text-align: left; } & thead th:first-child { width: 184px; }
    & thead button { width: 100%; padding: 9px 0; border: 0; border-radius: 10px 10px 0 0; background: none; color: inherit; font: inherit; cursor: pointer; } & thead button:hover { background: #ffc272; } & thead button[aria-pressed="true"] { background: #29361f; color: #fff; font-weight: 800; } & button:focus-visible { outline: 3px solid #d9480f; outline-offset: -3px; }
    & tbody th { position: sticky; left: 0; z-index: 1; white-space: nowrap; padding: 0 10px; height: 50px; border-radius: 12px 0 0 12px; background: #fff6e6; } & tbody th svg { width: 34px; height: 34px; margin-right: 11px; vertical-align: middle; } & tbody td { padding: 0; background: #fff6e6; } & tbody td:last-child { border-radius: 0 12px 12px 0; }
    & td i { display: block; height: 24px; background: var(--c); transition: transform .2s; } & td i.is-first { border-radius: 9px 0 0 9px; margin-left: 5px; } & td i.is-last { border-radius: 0 9px 9px 0; margin-right: 5px; } & td i.is-first.is-last { border-radius: 9px; } & td.is-now { background: #ffc272; }
    & tr { transition: opacity .25s; } & tbody tr.is-off { opacity: .28; } & p { margin: 12px 0 0; font-size: 21px; min-height: 1.3em; } & small { position: absolute; clip-path: inset(50%); }
  }
  @media (prefers-reduced-motion: reduce) { .sowing * { transition: none !important; } }
</style>

<section class="sowing"><div class="sowing-top"><h2>What to do, and when</h2><ul><li style="--c:#3e8ede">Sow</li><li style="--c:#3faa52">Plant out</li><li style="--c:#f0562f">Pick</li></ul></div><div class="sowing-scroll"><table><thead><tr><th scope="col">Plant</th></tr></thead><tbody></tbody></table></div><p aria-live="polite"></p></section>
<script>
  {
    document.querySelectorAll('.sowing').forEach((box) => {
      const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], kinds = { sow: '#3e8ede', plant: '#3faa52', pick: '#f0562f' }, verbs = { sow: 'sow', plant: 'plant out', pick: 'pick' };
      // Months are counted from 1. [11, 2] means November to February.
      const plants = [
        { name: 'Tomatoes', sow: [2, 4], plant: [5, 6], pick: [7, 10], art: '<circle cx="17" cy="20" r="12" fill="#ec3d3d"/><path d="M17 11l-7-3M17 11l7-3M17 11V4" stroke="#3faa52" stroke-width="4" stroke-linecap="round"/>' }, { name: 'Carrots', sow: [3, 6], pick: [7, 11], art: '<path d="M9 12h16l-8 21z" fill="#f58220"/><path d="M17 12V3M17 12l-7-7M17 12l7-7" stroke="#3faa52" stroke-width="4" stroke-linecap="round"/>' },
        { name: 'Garlic', plant: [10, 12], pick: [6, 7], art: '<path d="M17 4q2 8 9 13 6 14-9 15-15-1-9-15 7-5 9-13z" fill="#fff" stroke="#c9a5d6" stroke-width="3"/><path d="M17 14v16" stroke="#c9a5d6" stroke-width="3"/>' }, { name: 'Peas', sow: [3, 5], plant: [4, 5], pick: [6, 8], art: '<path d="M3 13q14 20 28 0-1 17-14 17T3 13z" fill="#4fb548"/><g fill="#b9ec7f"><circle cx="11" cy="22" r="4"/><circle cx="17" cy="24" r="4"/><circle cx="23" cy="22" r="4"/></g>' },
        { name: 'Pumpkins', sow: [4, 5], plant: [6, 6], pick: [9, 10], art: '<ellipse cx="17" cy="21" rx="15" ry="11" fill="#f0861c"/><ellipse cx="17" cy="21" rx="7" ry="11" fill="#ffa64a"/><path d="M17 11q0-6 5-8" stroke="#3faa52" stroke-width="4" fill="none" stroke-linecap="round"/>' }, { name: 'Leeks', sow: [2, 4], plant: [6, 7], pick: [10, 2], art: '<path d="M13 14h8v18h-8z" fill="#f3f7e4"/><path d="M13 16L5 3M21 16l8-13M17 16V2" stroke="#2f8f4c" stroke-width="6" stroke-linecap="round"/>' },
        { name: 'Strawberries', plant: [8, 9], pick: [5, 7], art: '<path d="M4 13q13-8 26 0-2 15-13 20Q6 28 4 13z" fill="#e8264d"/><path d="M8 11l9 4 9-4-9-6z" fill="#3faa52"/><g fill="#ffe08a"><circle cx="12" cy="19" r="1.500"/><circle cx="20" cy="19" r="1.500"/><circle cx="16" cy="25" r="1.500"/></g>' },
      ];
      const inside = (range, m) => range && (range[0] <= range[1] ? m >= range[0] && m <= range[1] : m >= range[0] || m <= range[1]), head = box.querySelector('thead tr'), body = box.querySelector('tbody');
      let picked = 0;
      head.insertAdjacentHTML('beforeend', months.map((m, i) => `<th scope="col"><button type="button" value="${i + 1}" aria-label="${m}" aria-pressed="false">${m.slice(0, 3)}</button></th>`).join(''));
      body.innerHTML = plants.map((p) => `<tr><th scope="row"><svg viewBox="0 0 34 36" aria-hidden="true">${p.art}</svg>${p.name}</th>${months.map((_, i) => {
        const m = i + 1, here = Object.keys(kinds).filter((k) => inside(p[k], m));
        return `<td>${here.map((k) => `<i style="--c:${kinds[k]};${here.length > 1 ? 'height:12px' : ''}" class="${m === p[k][0] || m === 1 ? 'is-first ' : ''}${m === p[k][1] || m === 12 ? 'is-last' : ''}"></i><small>${verbs[k]}</small>`).join('')}</td>`;
      }).join('')}</tr>`).join('');

      function pick(m) {
        picked = m === picked ? 0 : m;
        head.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', Number(b.value) === picked));
        const jobs = { sow: [], plant: [], pick: [] };
        [...body.rows].forEach((row, r) => {
          const does = Object.keys(kinds).filter((k) => inside(plants[r][k], picked));
          does.forEach((k) => jobs[k].push(plants[r].name.toLowerCase()));
          row.classList.toggle('is-off', picked > 0 && !does.length);
          [...row.cells].forEach((cell, i) => cell.classList.toggle('is-now', i > 0 && i === picked));
        });
        const list = new Intl.ListFormat('en'), say = Object.keys(jobs).filter((k) => jobs[k].length).map((k) => `${verbs[k]} ${list.format(jobs[k])}`).join('; ');
        box.querySelector('p').textContent = !picked ? 'Choose a month to see your jobs.' : say ? `${months[picked - 1]}: ${say}.` : `${months[picked - 1]}: stay inside and read about soil.`;
      }
      head.addEventListener('click', (event) => { const b = event.target.closest('button'); if (b) pick(Number(b.value)); });
      head.addEventListener('keydown', (event) => { const all = [...head.querySelectorAll('button')], next = all[all.indexOf(event.target) + ({ ArrowRight: 1, ArrowLeft: -1 }[event.key] ?? NaN)]; if (next) { event.preventDefault(); next.focus(); } });
      pick(Number(box.dataset.month) || new Date().getMonth() + 1);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/sowing-calendar/), see [more tables](../README.md) or [everything in the collection](../../README.md)
