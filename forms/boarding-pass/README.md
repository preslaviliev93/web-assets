# Boarding pass sign-up

An event registration that prints itself onto a boarding pass while you fill it in.

![Boarding pass sign-up preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Barlow Condensed.

**Make it yours:** Every `<b data-from="field">` on the pass mirrors the field with that name. The bars are generated from the text and are decorative.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&amp;display=swap">

<style>
  .pass {
    --ink: #142a3b;
    --band: #ffd23f;
    width: min(800px, 92vw);
    color: var(--ink);
    font-size: 19px;

    & * { box-sizing: border-box; }

    & .pass-paper { display: grid; grid-template-columns: 1fr 210px; filter: drop-shadow(0 18px 20px #04343b80); }
    & .pass-main, & .pass-stub { background: #fff; border-radius: 16px; overflow: hidden; }
    & .pass-stub { border-left: 3px dashed #0f7c8a; }
    & .pass-band { display: flex; justify-content: space-between; padding: 12px 24px; background: var(--band); font-size: 23px; font-weight: 700; }
    & .pass-body { padding: 18px 24px 22px; }
    & .pass-route { display: flex; align-items: center; gap: 18px; font-size: 62px; font-weight: 700; line-height: 1; }
    & .pass-route svg { flex: 1; height: 26px; max-width: 150px; }
    & dl { display: grid; grid-template-columns: 1.7fr 1fr 1fr; gap: 0 18px; margin: 18px 0 0; }
    & dt { font-size: 16px; color: #587083; }
    & dd { margin: 0; min-height: 30px; font-size: 26px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    & .pass-bars { display: flex; height: 62px; margin-top: 16px; }
    & .pass-bars i { flex: var(--w); background: var(--ink); transition: flex .3s; }
    & .pass-bars i:nth-child(even) { background: none; }
    & .pass-stub dl { grid-template-columns: 1fr; margin: 0; }
    & .pass-stub dd { margin-bottom: 9px; }

    & form { display: grid; grid-template-columns: 1.6fr 1fr 1fr auto; gap: 14px; align-items: end; margin-top: 28px; color: #fff; }
    & label { font-weight: 500; }
    & input, & select {
      display: block;
      width: 100%;
      height: 50px;
      margin-top: 4px;
      padding: 0 13px;
      border: 0;
      border-radius: 8px;
      background: #fff;
      color: var(--ink);
      font: inherit;
      font-size: 21px;
    }
    & :is(input, select, button):focus-visible { outline: 3px solid var(--band); outline-offset: 2px; }
    & button { height: 50px; padding: 0 24px; border: 0; border-radius: 8px; background: var(--band); color: var(--ink); font: inherit; font-size: 21px; font-weight: 700; cursor: pointer; }
    & button:hover { background: #ffe07a; }

    &.is-boarded .pass-stub { animation: pass-tear .8s cubic-bezier(.4, 0, .3, 1) forwards; }

    @media (max-width: 720px) {
      & .pass-paper { grid-template-columns: 1fr; }
      & .pass-stub { border-left: 0; border-top: 3px dashed #0f7c8a; }
      & form { grid-template-columns: 1fr; }
    }
  }

  @keyframes pass-tear { 30% { transform: rotate(5deg); } to { transform: translate(16px, 10px) rotate(4deg); } }
  @media (prefers-reduced-motion: reduce) { .pass * { animation: none !important; transition: none !important; } }
</style>

<section class="pass">
  <div class="pass-paper">
    <div class="pass-main">
      <div class="pass-band"><span>Boarding pass</span><span data-status>Not issued yet</span></div>
      <div class="pass-body">
        <div class="pass-route">
          <span data-code>YOU</span>
          <svg viewBox="0 0 150 26" aria-hidden="true"><path d="M2 13h146" stroke="currentColor" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round" /><path d="M62 13l-6-9h5l10 7h12c5 0 5 4 0 4H71l-10 7h-5z" fill="currentColor" /></svg>
          <span>LIS</span>
        </div>
        <dl>
          <div><dt>Passenger</dt><dd><b data-from="name">Your name</b></dd></div>
          <div><dt>Day</dt><dd><b data-from="day">Friday</b></dd></div>
          <div><dt>Seat</dt><dd data-seat>--</dd></div>
        </dl>
        <div class="pass-bars" aria-hidden="true"></div>
      </div>
    </div>
    <div class="pass-stub">
      <div class="pass-band">Lisbon</div>
      <div class="pass-body">
        <dl>
          <div><dt>Passenger</dt><dd><b data-from="name">Your name</b></dd></div>
          <div><dt>Day</dt><dd><b data-from="day">Friday</b></dd></div>
          <div><dt>Gate opens</dt><dd>9:30</dd></div>
        </dl>
      </div>
    </div>
  </div>
  <form>
    <label>Name<input name="name" required maxlength="24" autocomplete="name"></label>
    <label>Coming from<input name="city" required maxlength="20" autocomplete="address-level2"></label>
    <label>Day<select name="day"><option>Friday</option><option>Saturday</option><option>Sunday</option></select></label>
    <button>Get my pass</button>
  </form>
</section>
<script>
  {
    document.querySelectorAll('.pass').forEach((pass) => {
      const form = pass.querySelector('form');
      const bars = pass.querySelector('.pass-bars');
      bars.innerHTML = '<i></i>'.repeat(79);

      // A small string hash, so the same details always give the same seat and bars.
      const hash = (text) => [...text].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);

      function print() {
        const data = Object.fromEntries(new FormData(form));
        pass.querySelectorAll('[data-from]').forEach((el) => {
          el.textContent = data[el.dataset.from] || 'Your name';
        });
        const letters = data.city.normalize('NFD').replace(/[^a-z]/gi, '').toUpperCase();
        pass.querySelector('[data-code]').textContent = letters.slice(0, 3).padEnd(3, letters ? 'X' : '') || 'YOU';

        const seed = hash(data.name + data.city + data.day);
        pass.querySelector('[data-seat]').textContent = data.name ? `${(seed % 31) + 1}${'ABCDEF'[seed % 6]}` : '--';
        [...bars.children].forEach((bar, i) => bar.style.setProperty('--w', 1 + (hash(`${seed}${i}`) % 4)));
      }

      form.addEventListener('input', print);
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        pass.classList.add('is-boarded');
        pass.querySelector('[data-status]').textContent = 'Ready to board';
        form.querySelector('button').textContent = 'See you there';
      });
      print();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/boarding-pass/), see [more forms](../README.md) or [everything in the collection](../../README.md)
