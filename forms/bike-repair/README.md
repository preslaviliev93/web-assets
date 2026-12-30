# Point at the problem

Instead of a long dropdown, click the part of the bike that is broken. The questions follow.

![Point at the problem preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Outfit.

**Make it yours:** Each clickable group has `data-part` and `data-ask`. Swap the drawing for any product you repair.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&amp;display=swap">

<style>
  .repair {
    display: grid;
    grid-template-columns: 560px 330px;
    gap: 40px;
    align-items: center;
    color: #22194d;

    & svg { width: 100%; overflow: visible; }
    & [data-part] { cursor: pointer; outline: 0; fill: none; stroke: #22194d; stroke-width: 9; stroke-linecap: round; stroke-linejoin: round; transition: stroke .15s; }
    & [data-part] .repair-hit { stroke: #0000; stroke-width: 34; }
    & [data-part]:hover { stroke: #7a5cff; }
    & [data-part]:focus-visible { stroke: #7a5cff; }
    & [data-part].is-broken { stroke: #ff4d3d; animation: repair-rattle .3s; }
    & .repair-solid { fill: #efe9ff; }
    & h2 { margin: 0 0 8px; font-size: 38px; line-height: 1.05; }
    & .repair-lead { margin: 0 0 20px; font-size: 18px; line-height: 1.5; }
    & fieldset { margin: 0; padding: 0; border: 0; min-height: 292px; }
    & legend { padding: 0 0 12px; font-size: 21px; font-weight: 600; }
    & label { display: flex; align-items: center; gap: 12px; min-height: 48px; font-size: 18px; cursor: pointer; }
    & input[type="checkbox"] { width: 24px; height: 24px; margin: 0; accent-color: #7a5cff; }
    & .repair-send { width: 100%; height: 58px; margin-top: 16px; border: 0; border-radius: 14px; background: #22194d; color: #fff; font: inherit; font-size: 19px; font-weight: 600; cursor: pointer; }
    & .repair-send:hover { background: #38298a; }
    & .repair-send:focus-visible, & input:focus-visible { outline: 3px solid #7a5cff; outline-offset: 3px; }
    @media (max-width: 980px) { grid-template-columns: min(350px, 90vw); gap: 20px; padding: 24px 0; & h2 { font-size: 31px; } }
  }
  @keyframes repair-rattle { 25%, 75% { translate: -4px 2px; } 50% { translate: 4px -2px; } }
  @media (prefers-reduced-motion: reduce) { .repair .is-broken { animation: none; } }
</style>

<form class="repair">
  <svg viewBox="0 0 560 360">
    <g data-part="Back wheel" data-ask="Flat tyre,Wobbles,Broken spoke"><circle cx="120" cy="240" r="96" /><path stroke-width="3" d="M120 144v192M24 240h192M52 172l136 136M188 172 52 308" /><circle class="repair-hit" cx="120" cy="240" r="96" /></g>
    <g data-part="Front wheel" data-ask="Flat tyre,Wobbles,Broken spoke"><circle cx="440" cy="240" r="96" /><path stroke-width="3" d="M440 144v192M344 240h192M372 172l136 136M508 172 372 308" /><circle class="repair-hit" cx="440" cy="240" r="96" /></g>
    <g data-part="Frame" data-ask="Bent,Cracked,Needs paint"><path d="M120 240 206 112h178L268 240zM206 112l62 128M196 88l10 24M384 112l56 128M372 78l12 34" stroke-width="13" /><path class="repair-hit" d="M206 112h178L268 240z" /></g>
    <g data-part="Saddle" data-ask="Too low,Torn,Tilts"><path class="repair-solid" d="M150 74q46-14 88 6-34 12-70 18-20-8-18-24z" /><path class="repair-hit" d="M160 82h64" /></g>
    <g data-part="Handlebar" data-ask="Loose,Bell is silent,Grip is worn"><path d="M340 60q34-8 34 16M374 76q44-6 44 22t-26 22" stroke-width="12" /><path class="repair-hit" d="M344 62q74 10 66 50" /></g>
    <g data-part="Chain" data-ask="Falls off,Rusty,Skips gears"><path stroke-dasharray="7 7" d="M120 224 264 208M120 256l148 14" /><circle class="repair-solid" cx="268" cy="240" r="31" /><circle class="repair-solid" cx="120" cy="240" r="16" /><path d="M268 240l24 48M276 290h34" /><path class="repair-hit" d="M150 240h140" /></g>
  </svg>
  <div>
    <h2>What’s wrong with your bike?</h2>
    <p class="repair-lead">Point at the part that needs help. You can pick more than one thing.</p>
    <fieldset><legend></legend><div data-asks></div></fieldset>
  </div>
</form>
<script>
  {
    document.querySelectorAll('.repair').forEach((form) => {
      const parts = [...form.querySelectorAll('[data-part]')];
      const legend = form.querySelector('legend'), asks = form.querySelector('[data-asks]');
      const answers = {}; // { Saddle: ['Torn'] }

      parts.forEach((part) => { part.setAttribute('role', 'button'); part.setAttribute('tabindex', 0); part.setAttribute('aria-label', part.dataset.part); });

      function select(part) {
        const name = part.dataset.part;
        parts.forEach((p) => p.classList.toggle('is-broken', p === part || Boolean(answers[p.dataset.part]?.length)));
        legend.textContent = name;
        asks.innerHTML = `${part.dataset.ask.split(',').map((ask) => `<label><input type="checkbox" name="${name}" value="${ask}" ${answers[name]?.includes(ask) ? 'checked' : ''}>${ask}</label>`).join('')}<button class="repair-send"></button>`;
        count();
      }
      function count() {
        const n = Object.values(answers).flat().length;
        asks.querySelector('.repair-send').textContent = n ? `Book a repair for ${n} thing${n > 1 ? 's' : ''}` : 'Book a repair';
      }
      form.querySelector('svg').addEventListener('click', (e) => { const part = e.target.closest('[data-part]'); if (part) select(part); });
      form.querySelector('svg').addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault(); select(e.target.closest('[data-part]')); asks.querySelector('input').focus();
      });
      asks.addEventListener('change', () => { answers[legend.textContent] = [...asks.querySelectorAll(':checked')].map((i) => i.value); count(); });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        form.dispatchEvent(new CustomEvent('repair', { detail: answers }));
        asks.querySelector('.repair-send').textContent = Object.values(answers).flat().length ? 'Booked. Bring it in any time.' : 'Tick what is wrong first';
      });
      select(parts[0]);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/bike-repair/), see [more forms](../README.md) or [everything in the collection](../../README.md)
