# Cat switch

Turn it on and a cat reaches over the box to turn it off again. Insist a few times and the cat gives up.

![Cat switch preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Set `data-patience` to how many times the cat switches it back. Use `0` for a cat that never bothers. Listen for `change` on the box.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .catbox {
    --box: #d9a566;
    position: relative;
    width: 340px;
    padding-top: 120px;
    color: #4a2f12;

    & .cat-head { position: absolute; left: 50%; top: 14px; width: 170px; margin-left: -85px; transform: translateY(118px); transition: transform .35s cubic-bezier(.3, 1.4, .5, 1); }
    &.is-peeking .cat-head { transform: translateY(16px); }
    &.is-calm .cat-head { transform: translateY(58px); }
    & .cat-lid { transform-box: fill-box; transform-origin: 50% 0; transform: scaleY(0); }
    &.is-calm .cat-lid { transform: none; transition: transform .4s; }
    & .cat-front { position: relative; height: 170px; overflow: hidden; background: linear-gradient(#0000 0 0) , linear-gradient(90deg, #0000 47%, #c18a4a 47% 53%, #0000 53%) 0 0 / 100% 22px no-repeat, var(--box); border-top: 7px solid #ecc28b; border-radius: 3px; box-shadow: 0 16px 0 -8px #0002; }
    & button { position: absolute; left: 50%; top: 46px; width: 132px; height: 66px; margin-left: -66px; padding: 0; border: 0; border-radius: 40px; background: #7d5a34; box-shadow: inset 0 5px 0 #0003; cursor: pointer; transition: background .2s; }
    & button::before { content: ""; position: absolute; left: 7px; top: 7px; width: 52px; height: 52px; border-radius: 50%; background: #fff6e6; box-shadow: 0 4px 0 #0003; transition: transform .2s; }
    & button[aria-checked="true"] { background: #2f9e6b; }
    & button[aria-checked="true"]::before { transform: translateX(66px); }
    & button:focus-visible { outline: 4px solid #fff; outline-offset: 4px; }
    & .cat-arm { position: absolute; left: 50%; top: -120px; width: 58px; height: 220px; margin-left: 11px; border-radius: 0 0 30px 30px; background: repeating-linear-gradient(#3d3b4a 0 26px, #57556a 26px 36px); transform: translateY(-110px); transition: transform .28s ease-in; pointer-events: none; }
    & .cat-arm::after { content: ""; position: absolute; inset: auto 0 0; height: 46px; border-radius: 26px; background: linear-gradient(90deg, #0000 31%, #d8d5e3 31% 35%, #0000 35% 65%, #d8d5e3 65% 69%, #0000 69%) 0 100% / 100% 20px no-repeat, #fff; }
    &.is-reaching .cat-arm { transform: none; }
    &.is-swiping .cat-arm { transform: translateX(-68px); transition: transform .2s; }
    & output { position: absolute; inset: auto 0 18px; text-align: center; }
  }
  @media (prefers-reduced-motion: reduce) { .catbox * { transition-duration: .01s !important; } }
</style>

<div class="catbox" data-patience="3">
  <svg class="cat-head" viewBox="0 0 170 130" aria-hidden="true">
    <path d="M20 130V46L14 6l40 24q31-9 62 0l40-24-6 40v84z" fill="#3d3b4a" />
    <path d="M24 18l6 24 16-10zM146 18l-6 24-16-10z" fill="#f3a5a5" />
    <path d="M72 28v16M85 26v22M98 28v16" stroke="#57556a" stroke-width="7" stroke-linecap="round" />
    <circle cx="55" cy="66" r="17" fill="#ffe27a" /><circle cx="115" cy="66" r="17" fill="#ffe27a" />
    <ellipse cx="55" cy="69" rx="6" ry="13" /><ellipse cx="115" cy="69" rx="6" ry="13" />
    <path class="cat-lid" d="M36 47h38v24q-19 12-38 0zM96 47h38v24q-19 12-38 0z" fill="#3d3b4a" />
    <path d="M78 84h14l-7 8z" fill="#f3a5a5" />
  </svg>
  <div class="cat-front">
    <button type="button" role="switch" aria-checked="false" aria-label="Do not disturb"></button>
    <span class="cat-arm"></span>
    <output>Do not disturb is off</output>
  </div>
</div>
<script>
  {
    document.querySelectorAll('.catbox').forEach((box) => {
      const button = box.querySelector('button'), output = box.querySelector('output');
      const wait = (ms) => new Promise((done) => setTimeout(done, ms));
      let tries = 0, turn = 0;

      function set(on, text) {
        button.setAttribute('aria-checked', on);
        output.textContent = text;
        box.dispatchEvent(new CustomEvent('change', { detail: on, bubbles: true }));
      }

      button.addEventListener('click', async () => {
        const mine = ++turn;
        const later = async (ms, step) => { await wait(ms); if (mine === turn) step(); };
        box.classList.remove('is-peeking', 'is-reaching', 'is-swiping', 'is-calm');
        if (button.getAttribute('aria-checked') === 'true') return set(false, 'Do not disturb is off');

        set(true, 'Do not disturb is on');
        if (tries++ >= Number(box.dataset.patience)) return box.classList.add('is-calm');
        await later(450, () => box.classList.add('is-peeking'));
        await later(650, () => box.classList.add('is-reaching'));
        await later(330, () => { box.classList.add('is-swiping'); set(false, ['No.', 'Still no.', 'One more and I nap.'][tries - 1] ?? 'No.'); });
        await later(330, () => box.classList.remove('is-reaching', 'is-swiping'));
        await later(600, () => box.classList.remove('is-peeking'));
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/cat-switch/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
