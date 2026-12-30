# Before and after blind

Pull a roller blind down over one picture to show the other. Made for before and after shots.

![Before and after blind preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Put any two pictures in the slots. It wraps a range input, so keyboards and screen readers can use it.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .blind {
    --v: 45;
    position: relative;
    width: min(760px, 92vw);
    aspect-ratio: 76 / 46;
    border: 16px solid #fff;
    box-sizing: border-box;
    box-shadow: 0 0 0 2px #d9c3ab, 0 26px 30px -18px #6f4f3199;

    & .blind-view { position: absolute; inset: 0; overflow: hidden; }
    & .blind-view svg, & .blind-view img { display: block; width: 100%; height: 100%; object-fit: cover; }
    & .blind-sheet { height: calc(var(--v) * 1%); bottom: auto; filter: drop-shadow(0 6px 5px #0006); overflow: visible; }
    & .blind-sheet > div { height: 100%; overflow: hidden; }
    & .blind-sheet svg, & .blind-sheet img { height: auto; aspect-ratio: 728 / 428; }
    & .blind-bar { position: absolute; left: -5px; right: -5px; top: calc(var(--v) * 1%); height: 15px; margin-top: -7px; border-radius: 8px; background: linear-gradient(#fff, #cdb89f); pointer-events: none; }
    & .blind-bar::after { content: ""; position: absolute; left: 50%; top: 14px; width: 4px; height: 34px; margin-left: -2px; background: #b89a78; box-shadow: 0 34px 0 0 #b89a78; border-radius: 2px; }
    & .blind-bar::before { content: ""; position: absolute; left: 50%; top: 58px; width: 26px; height: 26px; margin-left: -18px; border: 5px solid #e4643c; border-radius: 50%; }
    & .blind-roll { position: absolute; left: -10px; right: -10px; top: -20px; height: calc(38px - var(--v) * .14px); border-radius: 99px; background: linear-gradient(#fff, #c8b094); box-shadow: 0 5px 7px #0003; pointer-events: none; }
    & input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; writing-mode: vertical-lr; cursor: ns-resize; touch-action: none; }
    &:has(input:focus-visible) { outline: 4px solid #e4643c; outline-offset: 10px; }
  }
</style>

<div class="blind">
  <div class="blind-view"><svg viewBox="0 0 728 428" preserveAspectRatio="none"><path fill="#8fd0ea" d="M0 0h728v428H0z" /><circle cx="590" cy="90" r="44" fill="#ffe37a" /><path d="M0 250 130 130l110 104 120-150 160 170 90-70 118 90v204H0z" fill="#8aa7bf" /><path d="M0 300q180-60 364-10t364-20v158H0z" fill="#78b159" /><path d="M250 330V232h170v98z" fill="#fff4dd" /><path d="M232 236 335 160l103 76z" fill="#d1553f" /><path d="M318 330v-54h34v54z" fill="#8a5a33" /><path d="M272 256h28v28h-28zM370 256h28v28h-28z" fill="#5fa8cc" /><path d="M334 330q-10 50 60 98H250q80-40 50-98z" fill="#e8d3a6" /><g fill="#4d8b3d"><path d="M80 340l34-96 34 96zM140 356l28-80 28 80zM560 340l38-110 38 110zM622 360l28-78 28 78z" /></g><g fill="#fff"><ellipse cx="180" cy="66" rx="52" ry="17" /><ellipse cx="220" cy="54" rx="34" ry="17" /></g></svg></div>
  <div class="blind-view blind-sheet"><div><svg viewBox="0 0 728 428" preserveAspectRatio="none"><path fill="#141b3f" d="M0 0h728v428H0z" /><circle cx="590" cy="90" r="38" fill="#f3efdc" /><circle cx="574" cy="82" r="34" fill="#141b3f" /><g fill="#fff"><circle cx="70" cy="50" r="2" /><circle cx="160" cy="96" r="2.500" /><circle cx="250" cy="34" r="2" /><circle cx="330" cy="76" r="2" /><circle cx="430" cy="40" r="2.500" /><circle cx="500" cy="110" r="2" /><circle cx="690" cy="50" r="2" /><circle cx="660" cy="150" r="2" /></g><path d="M0 250 130 130l110 104 120-150 160 170 90-70 118 90v204H0z" fill="#262f5c" /><path d="M0 300q180-60 364-10t364-20v158H0z" fill="#1d3a3d" /><path d="M250 330V232h170v98z" fill="#4a4668" /><path d="M232 236 335 160l103 76z" fill="#5a2a3d" /><path d="M318 330v-54h34v54z" fill="#2d2338" /><path d="M272 256h28v28h-28zM370 256h28v28h-28z" fill="#ffd257" /><path d="M334 330q-10 50 60 98H250q80-40 50-98z" fill="#3a4a52" /><g fill="#12282d"><path d="M80 340l34-96 34 96zM140 356l28-80 28 80zM560 340l38-110 38 110zM622 360l28-78 28 78z" /></g></svg></div></div>
  <div class="blind-bar"></div><div class="blind-roll"></div>
  <input type="range" min="0" max="100" value="45" aria-label="Pull the blind to compare day and night">
</div>
<script>
  {
    document.querySelectorAll('.blind').forEach((blind) => {
      const input = blind.querySelector('input');
      const set = () => blind.style.setProperty('--v', input.value);
      input.addEventListener('input', set);
      // A double click lets the blind snap all the way up.
      input.addEventListener('dblclick', () => {
        const step = () => { input.value -= Math.max(1, input.value * 0.16); set(); if (input.value > 0) requestAnimationFrame(step); };
        step();
      });
      set();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/roller-blind/), see [more components](../README.md) or [everything in the collection](../../README.md)
