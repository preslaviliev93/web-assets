# Donation jar

Choose an amount and that many coins drop into the jar, right up to the goal line.

![Donation jar preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Grandstander.

**Make it yours:** Set `data-goal` and `data-raised` on the form. One coin stands for `data-coin` dollars.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Grandstander:wght@600;800&amp;display=swap">

<style>
  .jar {
    display: grid;
    grid-template-columns: 330px 1fr;
    align-items: center;
    gap: 56px;
    width: min(820px, 92vw);
    color: #3b1230;
    font: 600 19px/1.4 Grandstander, "Trebuchet MS", sans-serif;

    & svg { display: block; width: 100%; overflow: visible; }
    & .jar-coin { transition: transform .5s cubic-bezier(.5, 0, .9, .6); }
    & h2 { margin: 0 0 10px; font-size: 43px; font-weight: 800; line-height: 1.02; }
    & p { margin: 0 0 24px; }
    & fieldset { display: grid; grid-template-columns: repeat(3, 1fr); gap: 11px; margin: 0; padding: 0; border: 0; }
    & fieldset label { position: relative; display: grid; place-items: center; height: 66px; border-radius: 18px; background: #fff; font-size: 25px; font-weight: 800; cursor: pointer; }
    & fieldset label:has(:checked) { background: #3b1230; color: #ffd447; }
    & fieldset label:has(:focus-visible) { outline: 4px solid #3b1230; outline-offset: 3px; }
    & [type="radio"] { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
    & .jar-own { display: flex; align-items: center; gap: 10px; margin: 16px 0; }
    & .jar-own input { width: 110px; padding: 13px 16px; border: 0; border-radius: 14px; background: #fff; color: inherit; font: inherit; }
    & .jar-own input:focus-visible { outline: 4px solid #3b1230; }
    & button { width: 100%; padding: 19px; border: 0; border-radius: 18px; background: #ffd447; color: inherit; font: inherit; font-size: 23px; font-weight: 800; cursor: pointer; box-shadow: 0 6px 0 #c4572d; }
    & button:active { translate: 0 4px; box-shadow: 0 2px 0 #c4572d; } & button:focus-visible { outline: 4px solid #3b1230; outline-offset: 3px; }
    & output { display: block; margin-top: 18px; }
    & text { font-size: 19px; font-weight: 600; fill: #3b1230; }
    @media (max-width: 740px) { grid-template-columns: 1fr; gap: 16px; & svg { width: 220px; margin: auto; } & h2 { font-size: 34px; } }
  }
  @media (prefers-reduced-motion: reduce) { .jar-coin { transition: none !important; } }
</style>

<form class="jar" data-goal="600" data-raised="380" data-coin="5">
  <svg viewBox="0 0 330 420" aria-hidden="true">
    <path d="M40 62q-24 20-24 60v234q0 44 44 44h210q44 0 44-44V122q0-40-24-60z" fill="#fff" fill-opacity=".38" />
    <g class="jar-coins"></g>
    <path d="M40 62q-24 20-24 60v234q0 44 44 44h210q44 0 44-44V122q0-40-24-60z" fill="none" stroke="#fff" stroke-width="9" />
    <path d="M44 128v190" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".7" /><path d="M32 40h266v24H32z" fill="#fff" />
    <g class="jar-line"><path d="M20 0h290" stroke="#3b1230" stroke-width="4" stroke-dasharray="9 8" /><text x="300" y="-10" text-anchor="end"></text></g>
  </svg>
  <div>
    <h2>A new roof for the cat shelter</h2>
    <p>It rains in the kitten room. They have opinions about this.</p>
    <fieldset aria-label="Amount">
      <label><input type="radio" name="amount" value="10">$10</label><label><input type="radio" name="amount" value="25" checked>$25</label><label><input type="radio" name="amount" value="60">$60</label>
    </fieldset>
    <label class="jar-own">Or your own <input inputmode="numeric" name="own" autocomplete="off" aria-label="Your own amount in dollars"></label>
    <button></button>
    <output aria-live="polite"></output>
  </div>
</form>
<script>
  {
    document.querySelectorAll('.jar').forEach((form) => {
      const goal = Number(form.dataset.goal), coin = Number(form.dataset.coin), group = form.querySelector('.jar-coins');
      const button = form.querySelector('button'), output = form.querySelector('output'), own = form.elements.own;
      const perRow = 10, rowHeight = 23;
      let raised = Number(form.dataset.raised), drawn = 0;

      const amount = () => Math.min(5000, Math.round(Number(own.value.replace(/[^\d.]/g, '')) || Number(form.elements.amount.value || 0)));
      // Coins pile up in slightly untidy rows. A fixed formula keeps the pile the same on every visit.
      const spot = (i) => { const row = Math.floor(i / perRow), wobble = Math.sin(i * 12.9) * 5; return [48 + (i % perRow) * 26 + (row % 2) * 9 + wobble, 379 - row * rowHeight + Math.sin(i * 7.3) * 4]; };
      const lineY = 379 - (goal / coin / perRow - .5) * rowHeight;
      form.querySelector('.jar-line').setAttribute('transform', `translate(0 ${lineY})`);
      form.querySelector('.jar-line text').textContent = `$${goal}`;

      function fill(falling) {
        const want = Math.min(Math.round(raised / coin), perRow * 13);
        for (let i = drawn; i < want; i++) {
          const [x, y] = spot(i), node = document.createElementNS('http://www.w3.org/2000/svg', 'g');
          node.setAttribute('class', 'jar-coin');
          node.innerHTML = `<g transform="rotate(${Math.sin(i * 5.1) * 24})"><ellipse rx="19" ry="13" fill="#c98a12"/><ellipse cy="-4" rx="19" ry="13" fill="#ffcf3d"/><ellipse cy="-4" rx="12" ry="7" fill="none" stroke="#c98a12" stroke-width="2.500"/></g>`;
          node.style.transform = `translate(${x}px, ${falling ? -60 : y}px)`;
          node.style.transitionDelay = `${(i - drawn) * Math.min(70, 1400 / (want - drawn))}ms`;
          group.append(node);
          if (falling) { void node.getBoundingClientRect(); node.style.transform = `translate(${x}px, ${y}px)`; }
        }
        drawn = Math.max(drawn, want);
        output.textContent = raised >= goal ? `$${raised} raised. That is a whole roof!` : `$${raised} raised, $${goal - raised} to go.`;
      }
      const label = () => { button.textContent = amount() ? `Give $${amount()}` : 'Choose an amount'; };
      own.addEventListener('input', () => { form.querySelectorAll('[type="radio"]').forEach((r) => { r.checked = !own.value && r.value === '25'; }); label(); });
      form.addEventListener('change', (event) => { if (event.target.type === 'radio') own.value = ''; label(); });
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!amount()) return own.focus();
        // Take the payment here, then drop the coins.
        raised += amount();
        fill(!matchMedia('(prefers-reduced-motion: reduce)').matches);
      });
      fill(false);
      label();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/tip-jar/), see [more forms](../README.md) or [everything in the collection](../../README.md)
