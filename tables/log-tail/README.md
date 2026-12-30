# Live log

A log that keeps arriving. Filter by level or text, scroll up to hold it still, and jump back to the newest line.

![Live log preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: JetBrains Mono.

**Make it yours:** Call `add({ level, source, text })` with your own events. Old rows are dropped after `keep` lines so it stays quick.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&amp;display=swap">

<style>
  .log {
    position: relative;
    display: grid;
    grid-template-rows: auto 1fr;
    width: min(1000px, 95vw);
    height: 600px;
    background: #fffbea;
    color: #2a2a22;
    font: 400 15px/1.45 "JetBrains Mono", Consolas, monospace;

    & .log-top { display: flex; flex-wrap: wrap; gap: 8px; padding: 14px; background: #ffd900; }
    & .log-top input { flex: 1 1 190px; min-width: 0; padding: 11px 14px; border: 0; background: #fff; color: inherit; font: inherit; }
    & .log-top button { display: flex; align-items: center; gap: 9px; padding: 9px 13px; border: 2px solid #2a2a22; background: none; color: inherit; font: inherit; font-weight: 700; cursor: pointer; }
    & .log-top button[aria-pressed="false"] { text-decoration: line-through; opacity: .5; }
    & .log-top b { font-weight: 400; font-variant-numeric: tabular-nums; }
    & :is(button, input, .log-scroll):focus-visible { outline: 3px solid #1257e6; outline-offset: 2px; }
    & .log-scroll { overflow-y: auto; }
    & table { width: 100%; border-collapse: collapse; }
    & td { padding: 6px 7px; vertical-align: top; border-bottom: 1px solid #efe6bf; }
    & td:first-child { padding-left: 16px; width: 88px; font-variant-numeric: tabular-nums; }
    & td:nth-child(2) { width: 60px; font-weight: 700; } & td:nth-child(3) { width: 100px; }
    & td:last-child { overflow-wrap: anywhere; }
    & tr[data-level="warn"] { background: #ffe9a8; } & tr[data-level="error"] { background: #e23c2a; color: #fff; }
    & tr.is-new { animation: log-in .3s; }
    & mark { background: #1257e6; color: #fff; }
    & .log-jump { position: absolute; left: 50%; bottom: 18px; padding: 12px 20px; border: 0; background: #1257e6; color: #fff; font: inherit; font-weight: 700; cursor: pointer; translate: -50%; }
    @media (max-width: 600px) { font-size: 13px; & td:nth-child(3) { display: none; } & td:first-child { width: 70px; padding-left: 9px; } }
  }
  @keyframes log-in { from { opacity: 0; transform: translateX(-14px); } }
  @media (prefers-reduced-motion: reduce) { .log tr { animation: none !important; } }
</style>

<section class="log" aria-label="Lighthouse log">
  <div class="log-top"><input type="search" placeholder="Find in the log" aria-label="Find in the log"></div>
  <div class="log-scroll" tabindex="0" role="log" aria-live="off"><table><tbody></tbody></table></div>
  <button type="button" class="log-jump" hidden></button>
</section>
<script>
  {
    document.querySelectorAll('.log').forEach((log) => {
      const keep = 400, levels = { info: true, warn: true, error: true }, counts = { info: 0, warn: 0, error: 0 };
      const scroll = log.querySelector('.log-scroll'), body = log.querySelector('tbody'), search = log.querySelector('input'), jump = log.querySelector('.log-jump');
      let missed = 0, time = new Date(2026, 9, 3, 22, 14, 6);

      log.querySelector('.log-top').insertAdjacentHTML('beforeend', Object.keys(levels).map((l) => `<button type="button" aria-pressed="true" data-level="${l}">${l} <b>0</b></button>`).join(''));
      const buttons = [...log.querySelectorAll('[data-level][aria-pressed]')];

      const atEnd = () => scroll.scrollHeight - scroll.scrollTop - scroll.clientHeight < 30;
      function filter(row) {
        const words = search.value.trim().toLowerCase(), cell = row.lastChild, text = row.text;
        const at = words ? text.toLowerCase().indexOf(words) : -1;
        row.hidden = !levels[row.dataset.level] || (words !== '' && at < 0 && !row.dataset.source.includes(words));
        cell.textContent = text;
        if (at >= 0) { const range = document.createRange(); range.setStart(cell.firstChild, at); range.setEnd(cell.firstChild, at + words.length); range.surroundContents(document.createElement('mark')); }
      }
      function add({ level, source, text }) {
        const follow = atEnd(), row = body.insertRow();
        row.className = 'is-new';
        row.text = text;
        row.dataset.level = level;
        row.dataset.source = source;
        [time.toTimeString().slice(0, 8), level, source, text].forEach((value) => { row.insertCell().textContent = value; });
        filter(row);
        counts[level]++;
        buttons.forEach((b) => { b.querySelector('b').textContent = counts[b.dataset.level]; });
        if (body.rows.length > keep) body.rows[0].remove();
        if (follow) scroll.scrollTop = scroll.scrollHeight;
        else if (!row.hidden) { missed++; jump.hidden = false; jump.textContent = `${missed} new, jump down`; }
      }
      scroll.addEventListener('scroll', () => { if (atEnd()) { missed = 0; jump.hidden = true; } });
      jump.addEventListener('click', () => { scroll.scrollTop = scroll.scrollHeight; });
      function refresh() { for (const row of body.rows) filter(row); scroll.scrollTop = scroll.scrollHeight; }
      search.addEventListener('input', refresh);
      log.querySelector('.log-top').addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button) return;
        levels[button.dataset.level] = !levels[button.dataset.level];
        button.setAttribute('aria-pressed', levels[button.dataset.level]);
        refresh();
      });

      // Pretend events from a lighthouse. Replace this part with your own source.
      const story = [['info', 'lamp', 'Rotation steady at 4.0 rpm'], ['info', 'radio', 'Trawler Maren checked in, all well'], ['info', 'weather', 'Wind 14 knots from the south-west'], ['warn', 'weather', 'Fog bank 2 miles out and closing'], ['info', 'horn', 'Fog horn armed'], ['info', 'keeper', 'Kettle on'], ['error', 'lamp', 'Bulb B failed, switching to bulb C'], ['info', 'lamp', 'Bulb C warm after 3.2 s'], ['info', 'gull', 'Gull on the railing again'], ['warn', 'power', 'Battery at 38 percent, generator standing by'], ['info', 'radio', 'Ferry 7 asks if the light is on. It is'], ['info', 'horn', 'One long blast'], ['warn', 'gull', 'Two gulls now'], ['info', 'power', 'Generator started on the first pull'], ['error', 'keeper', 'Kettle boiled dry']];
      let n = 0;
      const next = () => { const [level, source, text] = story[n++ % story.length]; time = new Date(time.getTime() + 1000 * (3 + n % 9)); add({ level, source, text }); };
      for (let i = 0; i < 24; i++) next();
      setInterval(() => { if (!document.hidden) next(); }, 900);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/log-tail/), see [more tables](../README.md) or [everything in the collection](../../README.md)
