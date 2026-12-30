# Cookie consent with a cookie

Each category you switch off takes a bite out of the cookie. Saying no is as easy as saying yes.

![Cookie consent with a cookie preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Read the choice from the `consent` event. Both buttons have the same size and weight on purpose, which many privacy laws expect.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .cookies {
    --ink: #3c2415;
    display: grid;
    grid-template-columns: 210px 1fr;
    gap: 30px;
    align-items: center;
    box-sizing: border-box;
    width: min(680px, 94vw);
    padding: 32px 36px;
    border-radius: 26px;
    background: #fff;
    color: var(--ink);
    box-shadow: 0 26px 36px -20px #1c4a74a6;
    transition: transform .5s cubic-bezier(.6, -.2, .7, .4), opacity .4s .1s;

    & svg { width: 100%; overflow: visible; transition: rotate .4s cubic-bezier(.3, 1.6, .5, 1); }
    & .cookies-bite { scale: 0; transform-box: fill-box; transform-origin: center; transition: scale .22s cubic-bezier(.3, 1.5, .5, 1); }
    & .cookies-bite.is-bitten { scale: 1; }
    & .cookies-crumb { fill: #c9853f; }
    & h2 { margin: 0 0 7px; font-size: 26px; }
    & p { margin: 0 0 14px; font-size: 16px; line-height: 1.45; }
    & label { display: flex; align-items: center; gap: 12px; padding: 7px 0; font-size: 17px; cursor: pointer; }
    & label:has(:disabled) { cursor: default; color: #7a6555; }
    & input { appearance: none; position: relative; flex: none; width: 48px; height: 28px; margin: 0; border-radius: 99px; background: #b9a898; cursor: inherit; transition: background .2s; }
    & input::before { content: ""; position: absolute; left: 3px; top: 3px; width: 22px; height: 22px; border-radius: 50%; background: #fff; transition: transform .25s cubic-bezier(.3, 1.5, .5, 1); }
    & input:checked { background: #2c7a4b; }
    & input:checked::before { transform: translateX(20px); }
    & input:disabled { opacity: .55; }
    & .cookies-buttons { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 16px; }
    & button { height: 50px; border: 2px solid var(--ink); border-radius: 12px; background: var(--ink); color: #fff; font: 700 17px/1 sans-serif; font-family: inherit; cursor: pointer; }
    & button:hover { background: #63402a; }
    & :focus-visible { outline: 3px solid #e0862f; outline-offset: 2px; }
    &.is-done { transform: translateY(110vh) rotate(6deg); opacity: 0; }
    @media (max-width: 600px) { grid-template-columns: 1fr; & svg { width: 130px; } }
  }
  @media (prefers-reduced-motion: reduce) { .cookies, .cookies * { transition: none !important; } }
</style>

<form class="cookies" aria-label="Cookie choices">
  <svg viewBox="0 0 210 210" aria-hidden="true">
    <defs><mask id="cookies-mask">
      <path fill="#fff" d="M0 0h210v210H0z" />
      <g class="cookies-bite" data-bite="stats"><circle cx="182" cy="42" r="27" /><circle cx="150" cy="22" r="23" /><circle cx="196" cy="76" r="22" /><circle cx="162" cy="50" r="16" /></g>
      <g class="cookies-bite" data-bite="ads"><circle cx="190" cy="152" r="29" /><circle cx="160" cy="184" r="27" /><circle cx="202" cy="116" r="20" /><circle cx="158" cy="150" r="17" /></g>
      <g class="cookies-bite" data-bite="maps"><circle cx="24" cy="164" r="29" /><circle cx="56" cy="192" r="25" /><circle cx="6" cy="128" r="22" /><circle cx="54" cy="158" r="16" /></g>
    </mask></defs>
    <g mask="url(#cookies-mask)">
      <circle cx="105" cy="105" r="98" fill="#b8722f" /><circle cx="105" cy="101" r="94" fill="#dd9f55" />
      <g fill="#e9b673"><circle cx="70" cy="60" r="9" /><circle cx="128" cy="92" r="7" /><circle cx="88" cy="142" r="8" /><circle cx="44" cy="112" r="6" /></g>
      <g fill="#4a2a18"><circle cx="98" cy="46" r="12" /><circle cx="54" cy="84" r="13" /><circle cx="104" cy="104" r="14" /><circle cx="150" cy="70" r="12" /><circle cx="152" cy="126" r="13" /><circle cx="112" cy="160" r="12" /><circle cx="62" cy="138" r="13" /></g>
      <g fill="#7a4a2e"><circle cx="94" cy="42" r="3.5" /><circle cx="50" cy="80" r="3.5" /><circle cx="99" cy="99" r="4" /><circle cx="146" cy="66" r="3.5" /><circle cx="148" cy="122" r="3.5" /><circle cx="108" cy="156" r="3.5" /><circle cx="58" cy="134" r="3.5" /></g>
    </g>
  </svg>
  <div>
    <h2>Pick your cookies</h2>
    <p>Switch off what you don’t want. The site works either way.</p>
    <label><input type="checkbox" checked disabled>Needed to run the site</label>
    <label><input type="checkbox" name="stats" checked>Visitor counts</label>
    <label><input type="checkbox" name="ads" checked>Personal ads</label>
    <label><input type="checkbox" name="maps" checked>Embedded maps</label>
    <div class="cookies-buttons">
      <button type="button" data-none>Only needed</button>
      <button data-save>Accept all</button>
    </div>
  </div>
</form>
<script>
  {
    document.querySelectorAll('.cookies').forEach((form) => {
      const options = [...form.querySelectorAll('input[name]')];
      const svg = form.querySelector('svg');
      const save = form.querySelector('[data-save]');

      function crumble(bite) {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const spot = bite.querySelector('circle');
        for (let i = 0; i < 9; i++) {
          const crumb = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          crumb.setAttribute('class', 'cookies-crumb');
          crumb.setAttribute('cx', spot.getAttribute('cx'));
          crumb.setAttribute('cy', spot.getAttribute('cy'));
          crumb.setAttribute('r', 2 + Math.random() * 4);
          svg.append(crumb);
          const x = (Math.random() - 0.5) * 80;
          crumb.animate([
            { transform: 'none' },
            { transform: `translate(${x * 0.6}px, ${-10 - Math.random() * 26}px)`, offset: 0.35, easing: 'ease-in' },
            { transform: `translate(${x}px, 90px)`, opacity: 0 },
          ], { duration: 700 + Math.random() * 300, easing: 'ease-out' }).finished.then(() => crumb.remove());
        }
      }

      function update() {
        options.forEach((option) => {
          const bite = form.querySelector(`[data-bite="${option.name}"]`);
          const was = bite.classList.contains('is-bitten');
          bite.classList.toggle('is-bitten', !option.checked);
          if (!option.checked && !was) crumble(bite);
        });
        svg.style.rotate = `${options.filter((o) => !o.checked).length * -9}deg`;
        save.textContent = options.every((o) => o.checked) ? 'Accept all' : 'Save choice';
      }

      function finish() {
        const detail = Object.fromEntries(options.map((o) => [o.name, o.checked]));
        form.dispatchEvent(new CustomEvent('consent', { detail, bubbles: true }));
        form.classList.add('is-done');
      }

      form.addEventListener('change', update);
      form.addEventListener('submit', (e) => { e.preventDefault(); finish(); });
      form.querySelector('[data-none]').addEventListener('click', () => {
        options.forEach((o) => { o.checked = false; });
        update();
        setTimeout(finish, 750);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/cookie-bites/), see [more components](../README.md) or [everything in the collection](../../README.md)
