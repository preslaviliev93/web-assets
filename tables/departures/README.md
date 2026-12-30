# Split-flap departures

A railway departure board whose letters flip through the alphabet to reach the next one.

![Split-flap departures preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Oswald.

**Make it yours:** Call `board.update(rows)` with your own data. Only the characters that changed will flip.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500&amp;display=swap">

<style>
  .flaps {
    padding: 26px 30px 32px;
    border-radius: 12px;
    background: #2b3338;
    color: #f7f4e9;
    box-shadow: inset 0 0 0 5px #3c464c, 0 26px 40px -20px #26313a;

    & caption { padding: 0 14px 14px; text-align: left; font-size: 34px; font-weight: 500; }
    & table { border-spacing: 14px 7px; margin: 0 -14px; }
    & th { padding: 0; text-align: left; font-size: 19px; font-weight: 400; color: #b6c2c8; }
    & td { padding: 0; white-space: nowrap; }
    & i {
      position: relative;
      display: inline-block;
      width: 27px;
      height: 42px;
      margin-right: 2px;
      border-radius: 4px;
      background: linear-gradient(#13181b 50%, #1b2226 50%);
      font: 400 27px/42px sans-serif;
      font-family: inherit;
      text-align: center;
      vertical-align: top;
    }
    & i::after { content: ""; position: absolute; left: 0; right: 0; top: 50%; height: 2px; margin-top: -1px; background: #2b3338; }
    & td:first-child i { color: #ffc93c; }
    @media (max-width: 1000px) { zoom: .5; }
    @media (max-width: 520px) { zoom: .36; }
  }
</style>

<div class="flaps">
  <table>
    <caption>Departures</caption>
    <thead><tr><th>Time</th><th>Destination</th><th>Track</th><th>Status</th></tr></thead>
    <tbody></tbody>
  </table>
</div>
<script>
  {
    document.querySelectorAll('.flaps').forEach((board) => {
      const widths = [5, 15, 2, 9];
      const reel = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:';
      const body = board.querySelector('tbody');
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Steps one flap forward through the reel until it shows the wanted character.
      async function flip(flap, goal, wait) {
        flap.goal = goal;
        if (flap.busy) return;
        flap.busy = true;
        await new Promise((done) => setTimeout(done, wait));
        while (flap.textContent !== flap.goal) {
          if (calm || !reel.includes(flap.goal)) { flap.textContent = flap.goal; break; }
          // Skip ahead when the target is far, so long names still settle quickly.
          const from = reel.indexOf(flap.textContent);
          const distance = (reel.indexOf(flap.goal) - from + reel.length) % reel.length;
          flap.textContent = reel[(from + Math.min(distance, distance > 9 ? 3 : 1)) % reel.length];
          await flap.animate({ transform: ['scaleY(.15)', 'scaleY(1)'], filter: ['brightness(1.8)', 'none'] }, 52).finished;
        }
        flap.busy = false;
      }

      board.update = (rows) => rows.forEach((cells, r) => {
        const row = body.rows[r] ?? body.insertRow();
        cells.forEach((text, c) => {
          const cell = row.cells[c] ?? row.insertCell();
          if (!cell.children.length) cell.innerHTML = '<i> </i>'.repeat(widths[c]);
          cell.setAttribute('aria-label', text);
          const padded = text.toUpperCase().padEnd(widths[c]).slice(0, widths[c]);
          [...cell.children].forEach((flap, i) => flap.goal !== padded[i] && flip(flap, padded[i], r * 70 + i * 26));
        });
      });

      // Demo data. The first train leaves every nine seconds.
      const trains = [
        ['09:14', 'Ljubljana', '4', 'Boarding'], ['09:22', 'Trieste', '11', 'On time'], ['09:31', 'Bar', '2', 'Late 12'],
        ['09:47', 'Vienna', '7', 'On time'], ['09:58', 'Sofia Central', '3', 'On time'], ['10:05', 'Thessaloniki', '9', 'On time'],
        ['10:20', 'Budapest', '1', 'On time'], ['10:36', 'Zagreb', '6', 'Late 5'], ['10:41', 'Bucharest', '12', 'On time'],
      ];
      const show = () => board.update(trains.slice(0, 7).map((t, i) => (i === 0 ? [...t.slice(0, 3), 'Boarding'] : t)));
      show();
      setInterval(() => { trains.push(trains.shift()); show(); }, 9000);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/departures/), see [more tables](../README.md) or [everything in the collection](../../README.md)
