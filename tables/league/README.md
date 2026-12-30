# League table

Type a score and the teams climb or drop to their new place, with points and goal difference worked out.

![League table preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Barlow Condensed.

**Make it yours:** Results live in the `results` array. Standings are always calculated from it, so they can't drift.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&amp;display=swap">

<style>
  .league {
    display: grid;
    grid-template-columns: 570px 340px;
    gap: 44px;
    align-items: start;
    color: #fff;

    & table { width: 100%; border-collapse: collapse; font-size: 25px; font-weight: 600; font-variant-numeric: tabular-nums; }
    & th { height: 44px; font-size: 18px; font-weight: 500; text-align: right; }
    & td { height: 62px; text-align: right; border-top: 2px solid #ffffff2e; }
    & tr > :first-child { width: 34px; text-align: left; }
    & tr > :nth-child(2) { text-align: left; }
    & tbody tr { background: #1f7a4d; }
    & tbody tr:first-child { background: #ffe14a; color: #17351f; }
    & tbody td:first-child { padding-left: 14px; }
    & tr > :last-child { padding-right: 16px; font-weight: 700; }
    & i { display: inline-block; width: 24px; height: 28px; margin-right: 12px; vertical-align: -5px; background: linear-gradient(90deg, var(--a) 50%, var(--b) 50%); clip-path: polygon(0 0, 100% 0, 100% 62%, 50% 100%, 0 62%); }
    & h2 { margin: 0 0 12px; font-size: 32px; font-weight: 700; line-height: 1; }
    & .league-game { display: grid; grid-template-columns: 1fr 48px 48px 1fr; gap: 8px; align-items: center; min-height: 62px; border-top: 2px solid #ffffff2e; font-size: 21px; font-weight: 600; }
    & .league-game span:first-child { text-align: right; }
    & input { width: 48px; height: 46px; box-sizing: border-box; border: 0; border-radius: 5px; background: #fff; color: #17351f; font: inherit; font-size: 27px; text-align: center; appearance: textfield; -moz-appearance: textfield; }
    & input::-webkit-inner-spin-button { display: none; }
    & input:focus-visible { outline: 3px solid #ffe14a; outline-offset: 2px; }
    @media (max-width: 980px) { grid-template-columns: min(350px, 92vw); padding: 24px 0; & table { font-size: 19px; } & i { width: 16px; height: 19px; margin-right: 7px; } & .league-wide { display: none; } }
  }
</style>

<div class="league">
  <table><thead><tr><th></th><th>Team</th><th>Played</th><th class="league-wide">Won</th><th class="league-wide">Drawn</th><th class="league-wide">Lost</th><th>+/-</th><th>Points</th></tr></thead><tbody></tbody></table>
  <section><h2>Today’s games</h2><div data-games></div></section>
</div>
<script>
  {
    document.querySelectorAll('.league').forEach((league) => {
      const teams = {
        Harbour: ['#e63946', '#ffffff'], Millside: ['#3a86ff', '#0b2e6b'], Northgate: ['#111111', '#f7f7f7'],
        Orchard: ['#8ac926', '#2b5a12'], Quarry: ['#ff9f1c', '#8f4a00'], Riverbank: ['#9b5de5', '#f1c0ff'],
      };
      // Home, away, home goals, away goals
      const results = [
        ['Harbour', 'Millside', 2, 1], ['Northgate', 'Orchard', 0, 0], ['Quarry', 'Riverbank', 1, 3], ['Millside', 'Northgate', 3, 1], ['Orchard', 'Quarry', 2, 2], ['Riverbank', 'Harbour', 1, 1],
        ['Harbour', 'Northgate', 0, 2], ['Millside', 'Riverbank', 2, 2], ['Orchard', 'Harbour', 1, 0], ['Quarry', 'Millside', 0, 1],
      ];
      const today = results.length;
      results.push(['Riverbank', 'Orchard', null, null], ['Northgate', 'Quarry', null, null], ['Millside', 'Harbour', null, null]);
      const body = league.querySelector('tbody'), games = league.querySelector('[data-games]');

      function standings() {
        const table = Object.keys(teams).map((name) => ({ name, played: 0, won: 0, drawn: 0, lost: 0, diff: 0, points: 0 }));
        const find = (name) => table.find((t) => t.name === name);
        for (const [home, away, a, b] of results) {
          if (a === null || b === null) continue;
          for (const [team, gap] of [[find(home), a - b], [find(away), b - a]]) {
            team.played++; team.diff += gap;
            if (gap > 0) { team.won++; team.points += 3; } else if (gap < 0) team.lost++; else { team.drawn++; team.points++; }
          }
        }
        return table.sort((x, y) => y.points - x.points || y.diff - x.diff || x.name.localeCompare(y.name));
      }
      function render() {
        const before = new Map([...body.rows].map((row) => [row.dataset.team, row.getBoundingClientRect().top]));
        standings().forEach((t, i) => {
          let row = [...body.rows].find((r) => r.dataset.team === t.name);
          if (!row) { row = document.createElement('tr'); row.dataset.team = t.name; }
          const [a, b] = teams[t.name];
          row.innerHTML = `<td>${i + 1}</td><td><i style="--a:${a};--b:${b}"></i>${t.name}</td><td>${t.played}</td><td class="league-wide">${t.won}</td><td class="league-wide">${t.drawn}</td><td class="league-wide">${t.lost}</td><td>${t.diff > 0 ? '+' : ''}${t.diff}</td><td>${t.points}</td>`;
          body.append(row);
        });
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        // Slide every row from where it was to where it is now.
        [...body.rows].forEach((row) => {
          const move = before.get(row.dataset.team) - row.getBoundingClientRect().top;
          if (move) row.animate([{ transform: `translateY(${move}px)` }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.3, 1.2, .4, 1)' });
        });
      }

      games.innerHTML = results.slice(today).map(([home, away], i) => `<div class="league-game"><span>${home}</span><input type="number" min="0" max="99" data-game="${today + i}" data-side="2" aria-label="${home} goals"><input type="number" min="0" max="99" data-game="${today + i}" data-side="3" aria-label="${away} goals"><span>${away}</span></div>`).join('');
      games.addEventListener('input', ({ target }) => { results[target.dataset.game][target.dataset.side] = target.value === '' ? null : Number(target.value); render(); });
      render();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/league/), see [more tables](../README.md) or [everything in the collection](../../README.md)
