# Folding map

A paper map that opens panel by panel in 3D, then folds itself away again.

![Folding map preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** It is one inline SVG shown across six panels, so any artwork works. Click, tap or press Enter.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .map {
    --w: 128px;
    --h: 420px;
    position: relative;
    width: calc(var(--w) * 6);
    height: var(--h);
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    perspective: 1700px;
    cursor: pointer;
    zoom: min(1, calc(100vw / 830px));

    & .map-panel { position: absolute; left: calc(100% - 1px); top: 0; width: var(--w); height: var(--h); transform-style: preserve-3d; transform-origin: 0 50%; transition: transform 1s calc(var(--late) * 90ms) cubic-bezier(.45, .05, .3, 1); }
    & > .map-panel { left: 0; transform: translateX(calc(var(--w) * 2.5)) rotateY(0deg); }
    & .map-panel .map-panel { transform: rotateY(var(--fold)); }
    & .map-panel.is-odd { --fold: 178deg; }
    & .map-panel.is-even { --fold: -178deg; }
    & i { position: absolute; inset: 0; overflow: hidden; background: #e9dfc4; backface-visibility: hidden; }
    & i svg { position: absolute; left: calc(var(--n) * var(--w) * -1); top: 0; width: calc(var(--w) * 6); height: var(--h); }
    & i::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, #0003, #0000 30%, #fff3); opacity: .9; }
    & .map-panel.is-odd > i::after { background: linear-gradient(90deg, #fff4, #0000 40%, #00000038); }
    & .map-back { transform: rotateY(180deg); background: #f7efd9; }
    & .map-back::after { display: none; }
    & .map-cover { position: absolute; inset: 0; z-index: 1; display: grid; align-content: space-between; padding: 24px 16px; box-sizing: border-box; background: #22577a; color: #fff; font-size: 17px; text-align: left; backface-visibility: hidden; transform: translateZ(8px); transition: opacity .25s .75s; }
    & .map-cover b { font-size: 33px; line-height: 1; }

    &[aria-expanded="true"] > .map-panel { transform: translateX(0) rotateY(12deg); }
    &[aria-expanded="true"] .map-panel .map-panel { --fold: -24deg; }
    &[aria-expanded="true"] .map-panel .map-panel.is-even { --fold: 24deg; }
    &[aria-expanded="true"] .map-cover { opacity: 0; transition: opacity .2s; }
    &:focus-visible { outline: 3px solid #22577a; outline-offset: 24px; border-radius: 6px; }
  }
  @media (prefers-reduced-motion: reduce) { .map .map-panel { transition-duration: .01s; transition-delay: 0s; } }
</style>

<button class="map" aria-expanded="false" aria-label="Map of Gull Island">
  <template>
    <svg viewBox="0 0 768 420">
      <rect width="768" height="420" fill="#8fcfe0" />
      <path d="M0 90q60 20 120 0t120 0 120 0 120 0 120 0 168 0M0 350q60 20 120 0t120 0 120 0 120 0 120 0 168 0" fill="none" stroke="#a9deeb" stroke-width="5" />
      <path d="M92 214C70 120 190 60 300 84s120-34 226-20 176 92 152 190-130 108-226 92-122 40-216 20S112 300 92 214z" fill="#f4e3a8" />
      <path d="M118 214c-14-74 84-118 184-98s128-32 216-18 146 72 128 148-108 78-198 64-124 36-204 18-114-54-126-114z" fill="#9cc87a" />
      <path d="M210 236l52-84 40 58 34-46 58 84z" fill="#7d8f8a" /><path d="M262 152l-17 27 13 8 9-9 13 8zM336 164l-12 17 10 7 8-8 10 7z" fill="#fff" />
      <path d="M394 248q50 26 92-2t132 16" fill="none" stroke="#6ab7d6" stroke-width="10" stroke-linecap="round" />
      <path d="M150 262q90 60 190 20t140-90 132 4" fill="none" stroke="#c4412f" stroke-width="5" stroke-dasharray="13 9" stroke-linecap="round" />
      <g fill="#4d8a51"><path d="M470 130l15 34h-30zM498 122l17 40h-34zM530 134l14 32h-28zM448 296l14 30h-28zM480 290l16 36h-32z" /></g>
      <g fill="#c4412f"><circle cx="150" cy="262" r="10" /><path d="M612 170l12 12m0-12-12 12" stroke="#c4412f" stroke-width="8" stroke-linecap="round" /></g>
      <g font-size="19" font-family="Georgia, serif" font-style="italic" fill="#22343a"><text x="118" y="304">Ferry</text><text x="226" y="268">Old Tom</text><text x="548" y="222">Smuggler’s Cove</text><text x="440" y="106">Pine Wood</text></g>
      <g transform="translate(700 70)"><circle r="33" fill="#fff" opacity=".6" /><path d="M0-29 8 0 0 29-8 0z" fill="#22577a" /><path d="M0-29 8 0H-8z" fill="#c4412f" /></g>
    </svg>
  </template>
</button>
<script>
  {
    document.querySelectorAll('.map').forEach((map) => {
      const art = map.querySelector('template').innerHTML;
      // Each panel sits inside the one before it, so a fold carries the rest along.
      let parent = map;
      for (let n = 0; n < 6; n++) {
        const panel = document.createElement('span');
        panel.className = `map-panel ${n % 2 ? 'is-odd' : 'is-even'}`;
        panel.style.cssText = `--n:${n};--late:${n}`;
        panel.innerHTML = `<i>${art}</i><i class="map-back"></i>`;
        if (n === 0) panel.insertAdjacentHTML('beforeend', '<span class="map-cover"><b>Gull Island</b><span>Walks, ferries and one ghost</span></span>');
        parent.append(panel);
        parent = panel;
      }
      map.addEventListener('click', () => map.setAttribute('aria-expanded', map.getAttribute('aria-expanded') !== 'true'));
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/folding-map/), see [more animated](../README.md) or [everything in the collection](../../README.md)
