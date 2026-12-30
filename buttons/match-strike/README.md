# Strike a match

Click to drag a match along the box until it catches. Click again to blow it out.

![Strike a match preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** The button has `is-lit` while the flame burns. Good for reminders, streaks or dark mode.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .match {
    position: relative;
    width: 330px;
    height: 128px;
    padding: 0;
    border: 0;
    border-radius: 6px;
    background: linear-gradient(#0000 88px, #4b2f2a 88px), radial-gradient(#0003 1px, #0000 1.5px) 0 0 / 5px 5px, #e9b23f;
    color: #5b1a10;
    font: inherit;
    font-size: 25px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 18px 24px -10px #0009;

    & .match-text { position: absolute; left: 0; right: 0; top: 28px; }
    & .match-stick { position: absolute; left: 18px; top: 58px; width: 128px; height: 80px; overflow: visible; transform: translate(8px, -2px) rotate(38deg); transform-origin: 100% 60%; opacity: 0; }
    & .match-flame { transform: scale(0); transform-origin: 16px 40px; }
    & .match-smoke { opacity: 0; }

    &.is-lit .match-stick { opacity: 1; animation: match-strike .75s cubic-bezier(.5, 0, .3, 1) forwards; }
    &.is-lit .match-flame { animation: match-catch .3s .42s cubic-bezier(.2, 1.8, .4, 1) forwards, match-flicker .13s .72s infinite alternate; }
    &.is-out .match-stick { opacity: 1; transform: translate(150px, -84px) rotate(14deg); animation: match-drop .5s .9s forwards; }
    &.is-out .match-smoke { animation: match-smoke 1.1s forwards; }
    &:focus-visible { outline: 3px solid #e9b23f; outline-offset: 5px; }
  }
  @keyframes match-strike {
    0% { transform: translate(-40px, 6px) rotate(38deg); }
    55% { transform: translate(150px, 6px) rotate(38deg); }
    100% { transform: translate(150px, -84px) rotate(14deg); }
  }
  @keyframes match-catch { to { transform: scale(1); } }
  @keyframes match-flicker { from { transform: scale(1) rotate(-3deg); } to { transform: scale(.94, 1.09) rotate(3deg); } }
  @keyframes match-smoke { 20% { opacity: .8; } to { opacity: 0; transform: translateY(-46px) scale(1.5); } }
  @keyframes match-drop { to { opacity: 0; transform: translate(170px, -30px) rotate(50deg); } }
  @media (prefers-reduced-motion: reduce) { .match * { animation-duration: .01s !important; animation-iteration-count: 1 !important; } }
</style>

<button class="match" aria-pressed="false">
  <span class="match-text">Light a match</span>
  <svg class="match-stick" viewBox="0 0 128 80" aria-hidden="true">
    <path d="M22 40h100" stroke="#f3dcae" stroke-width="7" />
    <ellipse cx="18" cy="40" rx="11" ry="8" fill="#c22f1d" data-head />
    <g class="match-flame"><path d="M16 52Q-6 44 6 22 10 12 14-4q18 18 20 32 0 18-18 24z" fill="#ff9a2e" /><path d="M16 50Q4 44 11 30q3-6 5-13 9 13 9 21 0 10-9 12z" fill="#fff1b0" /></g>
    <path class="match-smoke" d="M16 30q-10-10 0-20t0-22" fill="none" stroke="#cfc9d9" stroke-width="5" stroke-linecap="round" />
  </svg>
</button>
<script>
  {
    document.querySelectorAll('.match').forEach((button) => {
      const text = button.querySelector('.match-text');
      const head = button.querySelector('[data-head]');
      button.addEventListener('click', () => {
        const lit = !button.classList.contains('is-lit');
        button.classList.toggle('is-lit', lit);
        button.classList.toggle('is-out', !lit);
        button.setAttribute('aria-pressed', lit);
        head.setAttribute('fill', lit ? '#c22f1d' : '#2c2323');
        text.textContent = lit ? 'Blow it out' : 'Light a match';
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/match-strike/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
