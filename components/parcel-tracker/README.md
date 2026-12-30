# Parcel tracker

A progress tracker where the parcel rides a conveyor belt from the shop to your door.

![Parcel tracker preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Lexend.

**Make it yours:** Set the step with `data-step` and the parcel travels there. Steps are a normal ordered list underneath.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;600&amp;display=swap">

<style>
  .parcel {
    --at: 0;
    width: min(840px, 92vw);
    color: #3a1f3d;

    & h2 { margin: 0 0 6px; font-size: 38px; font-weight: 600; letter-spacing: -.02em; }
    & > p { min-height: 28px; margin: 0; font-size: 19px; }
    & .parcel-belt { position: relative; height: 218px; margin: 0 3%; }
    & .parcel-belt::before { content: ""; position: absolute; left: -3%; right: -3%; bottom: 0; height: 38px; border-radius: 19px; background: radial-gradient(circle at 50% 50%, #ffe9d6 5px, #8a5a8f 5.500px 12px, #0000 12.500px) 0 0 / 42px 38px round, #3a1f3d; }
    & .parcel-belt::after { content: ""; position: absolute; left: -2%; right: -2%; bottom: 35px; height: 7px; border-radius: 3px; background: repeating-linear-gradient(90deg, #e8743b 0 22px, #f39a63 22px 44px); background-size: 44px 7px; }
    &.is-moving .parcel-belt::after { animation: parcel-belt .4s linear infinite; }
    & .parcel-box { position: absolute; left: calc(var(--at) * 100%); bottom: 40px; width: 104px; margin-left: -52px; transition: left var(--time, 1.4s) cubic-bezier(.5, 0, .3, 1); }
    & .parcel-box svg { display: block; width: 100%; overflow: visible; transform-origin: 50% 100%; }
    &.is-moving .parcel-box svg { animation: parcel-shake .22s infinite alternate; }
    & [data-flap] { transition: transform .5s cubic-bezier(.3, 1.5, .5, 1); transform-box: fill-box; }
    & [data-flap="left"] { transform-origin: 0 100%; }
    & [data-flap="right"] { transform-origin: 100% 100%; }
    &[data-step="4"]:not(.is-moving) [data-flap="left"] { transform: rotate(-128deg); }
    &[data-step="4"]:not(.is-moving) [data-flap="right"] { transform: rotate(128deg); }
    & [data-gift] { transform: translateY(44px); transition: transform .5s .15s cubic-bezier(.3, 1.6, .5, 1); }
    &[data-step="4"]:not(.is-moving) [data-gift] { transform: translateY(0); }
    & [data-label], & [data-stamp] { opacity: 0; transition: opacity .2s; }
    &:is([data-step="1"], [data-step="2"], [data-step="3"], [data-step="4"]) [data-label] { opacity: 1; }
    &:is([data-step="2"], [data-step="3"], [data-step="4"]) [data-stamp] { opacity: 1; }

    & ol { display: flex; justify-content: space-between; margin: 16px 0 34px; padding: 0; list-style: none; }
    & li { width: 20%; text-align: center; font-size: 17px; line-height: 1.3; opacity: .72; }
    & li:first-child { text-align: left; } & li:last-child { text-align: right; }
    & li small { display: block; margin-top: 2px; font-size: 14px; }
    & li.is-done { opacity: 1; }
    & li[aria-current] { font-weight: 600; opacity: 1; }
    & button { height: 52px; margin-right: 8px; padding: 0 24px; border: 2px solid #3a1f3d; border-radius: 12px; background: none; color: inherit; font: inherit; font-size: 17px; cursor: pointer; }
    & button:last-child { background: #3a1f3d; color: #fff; }
    & button:disabled { opacity: .4; cursor: default; }
    & button:focus-visible { outline: 3px solid #e8743b; outline-offset: 3px; }
    @media (max-width: 640px) { & h2 { font-size: 27px; } & .parcel-box { width: 78px; margin-left: -39px; } & li { font-size: 13px; } & li small { font-size: 12px; } }
  }
  @keyframes parcel-belt { to { background-position-x: 44px; } }
  @keyframes parcel-shake { from { transform: rotate(-1.5deg); } to { transform: rotate(1.5deg) translateY(-2px); } }
  @media (prefers-reduced-motion: reduce) { .parcel, .parcel * { animation: none !important; --time: .01s; } }
</style>

<div class="parcel" data-step="1">
  <h2>Your teapot is on its way</h2><p role="status"></p>
  <div class="parcel-belt"><div class="parcel-box"><svg viewBox="0 0 104 92" aria-hidden="true">
    <g data-gift><path d="M36 20q0-20 18-20t18 20v14H36z" fill="#3aa7a3" /><path d="M72 10q16 2 10 18l-10 2M36 14 20 8" fill="none" stroke="#3aa7a3" stroke-width="6" stroke-linecap="round" /><circle cx="54" cy="-4" r="5" fill="#f2c14e" /></g>
    <path data-flap="left" d="M4 28h48v-8H4z" fill="#d79a5b" /><path data-flap="right" d="M52 28h48v-8H52z" fill="#d79a5b" />
    <path d="M4 26h96v66H4z" fill="#c98947" /><path d="M46 26h12v66H46z" fill="#e6b97f" />
    <g data-label><path d="M12 56h30v26H12z" fill="#fff" /><path d="M17 63h20M17 69h20M17 75h12" stroke="#3a1f3d" stroke-width="2.500" /></g>
    <g data-stamp transform="rotate(-12 80 54)"><circle cx="80" cy="52" r="13" fill="none" stroke="#a8322a" stroke-width="3" /><path d="M73 52h14" stroke="#a8322a" stroke-width="3" /></g>
  </svg></div></div>
  <ol><li>Packed<small>Mon 9:12</small></li><li>Labelled<small>Mon 11:40</small></li><li>Sorted<small>Tue 3:05</small></li><li>In the van<small>Wed 8:20</small></li><li>With you<small>Wed 14:00</small></li></ol>
  <button type="button" data-go="-1">Back</button><button type="button" data-go="1">Next stop</button>
</div>
<script>
  {
    document.querySelectorAll('.parcel').forEach((tracker) => {
      const steps = [...tracker.querySelectorAll('li')], status = tracker.querySelector('[role="status"]');
      const words = ['Wrapped twice, because it is a teapot.', 'It has your name on it now.', 'Passed through the big hall in Graz overnight.', 'Out with Mirela, who knows about your dog.', 'Delivered. Put the kettle on.'];
      let timer;

      function go(step, travel = true) {
        step = Math.max(0, Math.min(steps.length - 1, step));
        tracker.dataset.step = step;
        tracker.style.setProperty('--at', 0.06 + (step / (steps.length - 1)) * 0.88);
        steps.forEach((li, i) => { li.classList.toggle('is-done', i < step); i === step ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current'); });
        tracker.querySelector('[data-go="-1"]').disabled = step === 0;
        tracker.querySelector('[data-go="1"]').disabled = step === steps.length - 1;
        status.textContent = words[step];
        if (!travel) return;
        tracker.classList.add('is-moving');
        clearTimeout(timer);
        timer = setTimeout(() => tracker.classList.remove('is-moving'), 1350);
      }
      tracker.addEventListener('click', ({ target }) => { if (target.dataset.go) go(Number(tracker.dataset.step) + Number(target.dataset.go)); });
      go(Number(tracker.dataset.step), false);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/parcel-tracker/), see [more components](../README.md) or [everything in the collection](../../README.md)
