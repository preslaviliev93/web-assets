# Train marquee

A marquee that isn't a straight line. Your words ride in wagons along a winding track.

![Train marquee preview](preview.webp)

**Uses:** HTML and CSS only, no libraries and no build step.

**Make it yours:** Add a wagon by adding a list item and give it the next `--i`. The track is a normal SVG path. CSS only.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .train {
    --path: path("M-160 470C120 470 110 130 360 130S560 440 740 440 900 130 1120 130");
    position: relative;
    width: 960px;
    height: 600px;
    zoom: min(1, calc(100vw / 960px));

    & svg { position: absolute; inset: 0; overflow: visible; }
    & .train-ties { fill: none; stroke: #7b5233; stroke-width: 34; stroke-dasharray: 8 14; }
    & .train-rail { fill: none; stroke: #56616b; stroke-width: 22; }
    & .train-bed { fill: none; stroke: #a7d489; stroke-width: 15; }
    & ul { margin: 0; padding: 0; list-style: none; }
    & li {
      position: absolute;
      left: 0;
      top: 0;
      display: grid;
      place-items: center;
      width: 104px;
      height: 56px;
      border-radius: 9px;
      background: var(--c);
      color: #1f2d1a;
      font-size: 21px;
      font-weight: 700;
      box-shadow: inset 0 0 0 5px #0000001f, 0 7px 0 -2px #0000002e;
      offset-path: var(--path);
      offset-rotate: auto;
      animation: train-ride 16s linear infinite;
      animation-delay: calc(var(--i) * -1.29s - .5s);
    }
    & li::after { content: ""; position: absolute; left: 100%; top: 24px; width: 18px; height: 8px; background: #3a434b; z-index: -1; }
    & li.is-engine { width: 124px; border-radius: 9px 28px 28px 9px; background: #d33c2f; color: #fff; }
    & li.is-engine::after { display: none; }
    & li.is-engine::before { content: ""; position: absolute; right: 20px; top: 17px; width: 22px; height: 22px; border-radius: 50%; background: #2a2f33; box-shadow: 0 0 0 4px #ffd24a; }
    & .is-engine span { margin-right: 34px; }
    &:hover li { animation-play-state: paused; }
  }
  @keyframes train-ride { from { offset-distance: 0%; } to { offset-distance: 100%; } }
  @media (prefers-reduced-motion: reduce) { .train li { animation-play-state: paused; } }
</style>

<div class="train">
  <svg viewBox="0 0 960 600" aria-hidden="true">
    <g fill="#7fbb63"><circle cx="150" cy="150" r="54" /><circle cx="204" cy="188" r="38" /><circle cx="560" cy="140" r="46" /><circle cx="840" cy="420" r="60" /><circle cx="900" cy="470" r="40" /><circle cx="390" cy="450" r="50" /></g>
    <ellipse cx="560" cy="250" rx="66" ry="32" fill="#8fd3e8" />
    <path class="train-ties" d="M-160 470C120 470 110 130 360 130S560 440 740 440 900 130 1120 130" /><path class="train-rail" d="M-160 470C120 470 110 130 360 130S560 440 740 440 900 130 1120 130" /><path class="train-bed" d="M-160 470C120 470 110 130 360 130S560 440 740 440 900 130 1120 130" />
  </svg>
  <ul>
    <li style="--i: 0; --c: #ffe08a">cheese</li><li style="--i: 1; --c: #ffb3a7">apples</li><li style="--i: 2; --c: #bfe3ff">letters</li><li style="--i: 3; --c: #ffe08a">pianos</li><li style="--i: 4; --c: #e2c8ff">socks</li><li style="--i: 5; --c: #ffb3a7">bread</li><li style="--i: 6; --c: #bfe3ff">parrots</li><li style="--i: 7; --c: #ffe08a">honey</li>
    <li class="is-engine" style="--i: 8"><span>Daily</span></li>
  </ul>
</div>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/train-marquee/), see [more animated](../README.md) or [everything in the collection](../../README.md)
