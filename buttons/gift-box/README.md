# Gift box

Pull the bow and the lid jumps off to show a discount code, ready to copy.

![Gift box preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Fredoka.

**Make it yours:** Put your own code in `data-code`. The box stays open, so the same button copies the code on the next press.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;700&amp;display=swap">

<style>
  .gift {
    --paper: #ff4f79;
    --bow: #ffe14d;
    position: relative;
    width: 230px;
    height: 300px;
    padding: 0;
    border: 0;
    background: none;
    color: #3a1240;
    font: 700 21px/1.2 Fredoka, "Trebuchet MS", sans-serif;
    cursor: pointer;

    & > * { position: absolute; }
    & .gift-box { inset: 130px 12px 0; border-radius: 0 0 10px 10px; background: linear-gradient(90deg, #0000 41%, var(--bow) 41% 59%, #0000 59%), radial-gradient(circle, #ff86a3 0 6px, #0000 7px) 0 0 / 34px 34px, var(--paper); box-shadow: inset 0 14px 0 #0002; }
    & .gift-card { left: 26px; right: 26px; bottom: 20px; height: 118px; padding: 18px 8px 0; box-sizing: border-box; border-radius: 10px; background: #fff; transition: transform .6s .28s cubic-bezier(.3, 1.5, .5, 1); }
    & .gift-card b { display: block; margin-top: 4px; font-size: 29px; }
    &.is-open .gift-card { transform: translateY(-136px) rotate(-3deg); }
    & .gift-lid { inset: 88px 0 auto; height: 48px; border-radius: 9px; background: linear-gradient(90deg, #0000 42%, var(--bow) 42% 58%, #0000 58%), var(--paper); box-shadow: 0 5px 0 #0002; transition: transform .7s .22s cubic-bezier(.2, .9, .4, 1), opacity .3s .6s; }
    & .gift-lid svg { position: absolute; left: 50%; bottom: 40px; width: 150px; margin-left: -75px; overflow: visible; }
    & .gift-lid path { transform-box: fill-box; transition: transform .25s, opacity .2s; }
    & .gift-lid path:nth-child(1) { transform-origin: 100% 80%; } & .gift-lid path:nth-child(2) { transform-origin: 0 80%; }
    &:hover:not(.is-open) .gift-lid { transform: translateY(-6px) rotate(-1.500deg); transition: transform .2s; }
    &.is-open .gift-lid { transform: translate(130px, -96px) rotate(74deg); opacity: 0; }
    &.is-open .gift-lid path:nth-child(1) { transform: scaleX(.1) rotate(-40deg); } &.is-open .gift-lid path:nth-child(2) { transform: scaleX(.1) rotate(40deg); }
    & .gift-label { left: 50%; bottom: 40px; width: max-content; padding: 10px 19px 11px; border-radius: 30px; background: #3a1240; color: #fff; transform: translateX(-50%); }
    & i { left: 50%; top: 130px; width: 11px; height: 17px; border-radius: 3px; background: var(--c); opacity: 0; }
    &.is-open i { animation: gift-bits 1.3s .3s cubic-bezier(.1, .7, .5, 1); }
    &:focus-visible { outline: 4px dashed #3a1240; outline-offset: 12px; border-radius: 10px; }
  }
  @keyframes gift-bits { 0% { opacity: 1; transform: none; } 70% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--x), var(--y)) rotate(var(--r)); } }
  @media (prefers-reduced-motion: reduce) { .gift * { transition-duration: .01s !important; transition-delay: 0s !important; animation: none !important; } }
</style>

<button class="gift" type="button" data-code="SOCKS15">
  <span class="gift-card">15% off socks <b>SOCKS15</b></span>
  <span class="gift-box"></span>
  <span class="gift-lid"><svg viewBox="0 0 150 74" aria-hidden="true"><path d="M75 62C20 74-4 44 14 20S66 22 75 62z" fill="#ffe14d" stroke="#e3a91b" stroke-width="4" /><path d="M75 62c55 12 79-18 61-42S84 22 75 62z" fill="#ffe14d" stroke="#e3a91b" stroke-width="4" /><circle cx="75" cy="61" r="13" fill="#ffc928" /></svg></span>
  <span class="gift-label" aria-live="polite">Open me</span>
</button>
<script>
  {
    document.querySelectorAll('.gift').forEach((gift) => {
      const label = gift.querySelector('.gift-label'), code = gift.dataset.code;
      gift.querySelector('.gift-card b').textContent = code;
      for (let i = 0; i < 22; i++) {
        const bit = document.createElement('i'), angle = Math.PI * (1.1 + .8 * (i / 21));
        const far = 130 + Math.random() * 130;
        bit.style.cssText = `--c:${['#ffe14d', '#fff', '#ff4f79', '#7b4fe0'][i % 4]};--x:${Math.cos(angle) * far}px;--y:${Math.sin(angle) * far * .8 + 40}px;--r:${Math.random() * 900}deg`;
        gift.append(bit);
      }

      gift.addEventListener('click', async () => {
        if (!gift.classList.contains('is-open')) {
          gift.classList.add('is-open');
          return setTimeout(() => { label.textContent = 'Copy the code'; }, 500);
        }
        try { await navigator.clipboard.writeText(code); label.textContent = 'Copied'; } catch { label.textContent = code; }
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/gift-box/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
