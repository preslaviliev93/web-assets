# Eye chart

A text size picker for people who forgot their glasses. Choose the line you can read and the page follows.

![Eye chart preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Bitter.

**Make it yours:** It sets `--text` on the whole page, so use `font-size: var(--text)` wherever your words should grow.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bitter:wght@500;800&amp;display=swap">

<style>
  .eyechart {
    display: flex;
    align-items: center;
    gap: 38px;
    margin: 0;
    padding: 0;
    border: 0;
    color: #1c2c5b;
    font: 500 18px/1.4 Bitter, Rockwell, serif;

    & legend { position: absolute; clip-path: inset(50%); }
    & .eyechart-card { position: relative; width: 280px; padding: 18px 0 22px; background: #fff; box-shadow: 10px 10px 0 #e2718d; }
    & label { position: relative; display: block; cursor: pointer; text-align: center; font-size: var(--s); font-weight: 800; line-height: 1.32; letter-spacing: .24em; text-indent: .24em; } & label:hover { background: #ffe9ee; } & input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; } & label:has(:focus-visible) { outline: 3px solid #1c2c5b; }
    & .eyechart-glasses { position: absolute; z-index: 1; left: -26px; top: 0; width: 332px; height: 88px; margin-top: -44px; overflow: visible; pointer-events: none; transition: transform .45s cubic-bezier(.4, 1.400, .5, 1); }
    & output { width: 270px; font-size: var(--text, 22px); line-height: 1.35; transition: font-size .3s; }
    @media (max-width: 640px) { flex-direction: column; gap: 24px; & output { min-height: 150px; } }
    @media (prefers-reduced-motion: reduce) { & * { transition: none !important; } }
  }
</style>

<fieldset class="eyechart"><legend>Text size</legend><div class="eyechart-card"></div><output>I can read this without holding it at the end of my arm.</output></fieldset>
<script>
  {
    document.querySelectorAll('.eyechart').forEach((chart) => {
      const lines = [['E', 84, 34, 'Huge'], ['FP', 56, 28, 'Large'], ['TOZ', 40, 22, 'Medium'], ['LPED', 28, 18, 'Normal'], ['PECFD', 18, 14, 'Small']], first = 2;
      const card = chart.querySelector('.eyechart-card');
      card.innerHTML = `${lines.map(([letters, s, size, name], i) => `<label style="--s:${s}px"><input type="radio" name="text-size" value="${size}" aria-label="${name}"${i === first ? ' checked' : ''}><span aria-hidden="true">${letters}</span></label>`).join('')}<svg class="eyechart-glasses" viewBox="0 0 332 88" aria-hidden="true"><path d="M8 34Q0 14 22 12M324 34q8-20-14-22" stroke="#e23a4e" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="18" y="8" width="134" height="72" rx="34" fill="#7fd0ff" fill-opacity=".28" stroke="#e23a4e" stroke-width="10"/><rect x="180" y="8" width="134" height="72" rx="34" fill="#7fd0ff" fill-opacity=".28" stroke="#e23a4e" stroke-width="10"/><path d="M152 34q14-14 28 0" stroke="#e23a4e" stroke-width="10" fill="none"/><path d="M42 36q4-12 16-14M204 36q4-12 16-14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`;
      function look() {
        const row = card.querySelector(':checked').parentElement;
        card.querySelector('svg').style.transform = `translateY(${row.offsetTop + row.offsetHeight / 2}px)`;
        document.documentElement.style.setProperty('--text', `${row.firstChild.value}px`);
      }
      chart.addEventListener('change', look);
      document.fonts?.ready.then(look);
      look();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/eye-chart/), see [more fields](../README.md) or [everything in the collection](../../README.md)
