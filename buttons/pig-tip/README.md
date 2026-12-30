# Piggy bank tip

A tip button with a pig on it. The coin drops through the slot, the pig hops and the total goes up.

![Piggy bank tip preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Baloo 2.

**Make it yours:** Set the amount with `data-tip` in cents. Listen for `tip` to take the actual payment before the coin drops.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&amp;display=swap">

<style>
  .pig {
    display: grid;
    justify-items: center;
    padding: 0;
    border: 0;
    background: none;
    color: #5b1437;
    font: 800 27px/1 "Baloo 2", "Trebuchet MS", sans-serif;
    cursor: pointer;

    & svg { width: 270px; overflow: visible; }
    & .pig-body { transform-box: fill-box; transform-origin: 50% 100%; transition: transform .2s; }
    &:hover .pig-body { transform: scale(1.02, .98); }
    &:active .pig-body { transform: scale(1.05, .93); }
    & .pig-coin { opacity: 0; }
    &.is-fed .pig-coin { animation: pig-coin .55s cubic-bezier(.5, 0, .9, .6); }
    &.is-fed .pig-body { animation: pig-hop .6s .5s; }
    & .pig-tail { transform-box: fill-box; transform-origin: 0 100%; }
    &.is-fed .pig-tail { animation: pig-tail .25s .5s 4 alternate; }
    & .pig-label { margin-top: -8px; padding: 17px 34px 13px; border-radius: 40px; background: #5b1437; color: #fff; }
    & .pig-total { margin-top: 15px; font-size: 19px; font-weight: 600; }
    &:focus-visible { outline: none; }
    &:focus-visible .pig-label { outline: 4px solid #fff; outline-offset: 3px; }
  }
  @keyframes pig-coin { 0% { opacity: 1; transform: translateY(-74px) rotate(0) } 90% { opacity: 1; } 100% { opacity: 1; transform: translateY(22px); } }
  @keyframes pig-hop { 0% { transform: scale(1.08, .88); } 35% { transform: translateY(-20px) scale(.96, 1.06); } 70% { transform: scale(1.06, .92); } }
  @keyframes pig-tail { to { transform: rotate(28deg); } }
  @media (prefers-reduced-motion: reduce) { .pig * { animation: none !important; } }
</style>

<button class="pig" type="button" data-tip="200">
  <svg viewBox="0 0 270 200" aria-hidden="true">
    <ellipse cx="138" cy="190" rx="92" ry="9" fill="#e0aa12" />
    <clipPath id="pig-slot"><path d="M0-90h270V43H0z" /></clipPath>
    <g class="pig-body">
      <path class="pig-tail" d="M226 98q24-4 18-18t-14 0 20 6" fill="none" stroke="#e8688f" stroke-width="7" stroke-linecap="round" />
      <path d="M82 150h28v36H82zM172 150h28v36h-28z" fill="#e8688f" />
      <ellipse cx="142" cy="106" rx="92" ry="68" fill="#ff8fb0" />
      <path d="M62 62 54 24l36 20z" fill="#e8688f" />
      <path d="M118 41q24-6 48 0" fill="none" stroke="#5b1437" stroke-width="8" stroke-linecap="round" />
      <ellipse cx="50" cy="114" rx="21" ry="26" fill="#ffb3c8" />
      <ellipse cx="44" cy="112" rx="4" ry="7" fill="#5b1437" /><ellipse cx="57" cy="112" rx="4" ry="7" fill="#5b1437" />
      <circle cx="86" cy="84" r="7" fill="#5b1437" /><circle cx="88" cy="82" r="2.500" fill="#fff" />
      <path d="M76 138q12 12 26 4" fill="none" stroke="#5b1437" stroke-width="5" stroke-linecap="round" />
      <path d="M180 70q26 14 26 42" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5" />
    </g>
    <g clip-path="url(#pig-slot)"><g class="pig-coin"><ellipse cx="142" cy="30" rx="19" ry="21" fill="#fff3b0" stroke="#c98a00" stroke-width="5" /><path d="M142 20v20" stroke="#c98a00" stroke-width="5" stroke-linecap="round" /></g></g>
  </svg>
  <span class="pig-label"></span>
  <span class="pig-total" aria-live="polite">$48 so far this week</span>
</button>
<script>
  {
    document.querySelectorAll('.pig').forEach((pig) => {
      const tip = Number(pig.dataset.tip), dollars = (cents) => `$${cents % 100 ? (cents / 100).toFixed(2) : cents / 100}`;
      const total = pig.querySelector('.pig-total');
      let sum = 4800;
      pig.querySelector('.pig-label').textContent = `Tip ${dollars(tip)}`;

      pig.addEventListener('click', () => {
        pig.classList.remove('is-fed');
        void pig.offsetWidth; // restarts the animation
        pig.classList.add('is-fed');
        sum += tip;
        pig.dispatchEvent(new CustomEvent('tip', { detail: tip, bubbles: true }));
        setTimeout((now) => { total.textContent = `${dollars(now)} so far this week`; }, 520, sum);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/pig-tip/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
