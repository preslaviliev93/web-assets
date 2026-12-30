# Garden mega menu

A big menu where one panel changes shape and slides between topics instead of opening and closing each time.

![Garden mega menu preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Fredoka.

**Make it yours:** Each button opens the panel with the same number. Works with hover, touch and the keyboard, and Escape closes it.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&amp;display=swap">

<style>
  .mega {
    position: relative;
    color: #17382a;
    font: 500 18px/1.35 Fredoka, "Trebuchet MS", sans-serif;

    & .mega-bar { display: flex; align-items: center; gap: 6px; padding: 18px 30px; background: #fff; } & .mega-bar strong { margin-right: 24px; font-size: 27px; font-weight: 600; } & .mega-bar > a { margin-left: auto; padding: 11px 20px; border-radius: 30px; background: #17382a; color: #fff; text-decoration: none; } & .mega-bar > a:hover { background: #d6336c; }
    & .mega-bar button { display: flex; align-items: center; gap: 8px; padding: 11px 16px; border: 0; border-radius: 30px; background: none; color: inherit; font: inherit; cursor: pointer; } & .mega-bar button[aria-expanded="true"] { background: #d9f2d0; } & .mega-bar button::after { content: ""; width: 7px; height: 7px; border: solid; border-width: 0 3px 3px 0; rotate: 45deg; translate: 0 -2px; transition: rotate .25s; } & .mega-bar button[aria-expanded="true"]::after { rotate: 225deg; translate: 0 2px; }
    & .mega-drop { position: absolute; z-index: 5; left: 0; top: calc(100% + 12px); overflow: hidden; border-radius: 26px; background: #fff; box-shadow: 0 18px 0 -6px #17382a2e; transform-origin: 50% 0; transition: transform .3s cubic-bezier(.3, .9, .3, 1), width .3s, height .3s, opacity .18s, visibility 0s .18s; opacity: 0; visibility: hidden; }
    &.is-open .mega-drop { opacity: 1; visibility: visible; transition: transform .3s cubic-bezier(.3, .9, .3, 1), width .3s, height .3s, opacity .18s; } &.is-fresh .mega-drop { transition: opacity .18s; }
    & .mega-panel { position: absolute; left: 0; top: 0; box-sizing: border-box; padding: 24px; opacity: 0; visibility: hidden; translate: calc(var(--side, 0) * 70px); transition: opacity .2s, translate .3s, visibility 0s .2s; } & .mega-panel.is-on { opacity: 1; visibility: visible; translate: 0; transition: opacity .25s .05s, translate .3s; }
    & .mega-panel a { color: inherit; text-decoration: none; } & :is(a, button):focus-visible { outline: 3px solid #d6336c; outline-offset: 2px; }
    & .mega-seeds { width: 610px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; text-align: center; } & .mega-seeds a { border-radius: 18px; padding-bottom: 11px; background: var(--c); } & .mega-seeds svg { display: block; width: 100%; transition: transform .25s; transform-origin: 50% 100%; } & .mega-seeds a:hover svg { transform: scale(1.08) rotate(-2deg); }
    & .mega-tools { width: 390px; display: grid; gap: 5px; } & .mega-tools a { display: grid; grid-template-columns: 56px 1fr; align-items: center; gap: 15px; padding: 10px 12px; border-radius: 16px; } & .mega-tools a:hover { background: #eef7ea; } & .mega-tools svg { width: 56px; } & .mega-tools b { display: block; font-weight: 600; font-size: 20px; }
    & .mega-help { width: 520px; display: grid; grid-template-columns: 1fr 200px; gap: 24px; } & .mega-help ul { margin: 0; padding: 0; list-style: none; } & .mega-help li a { display: block; padding: 11px 13px; border-radius: 13px; } & .mega-help li a:hover { background: #eef7ea; } & .mega-help > a { display: block; padding: 18px; border-radius: 18px; background: #ffd0dd; } & .mega-help > a svg { width: 100%; display: block; margin-bottom: 9px; }
    @media (max-width: 760px) { & .mega-bar { flex-wrap: wrap; padding: 12px 10px; gap: 2px; } & .mega-bar strong { width: 100%; margin: 0 8px 6px; } & .mega-bar button { padding: 10px 11px; } & .mega-bar > a { padding: 10px 14px; } & .mega-seeds, & .mega-tools, & .mega-help { width: calc(100vw - 20px); padding: 14px; } & .mega-seeds { grid-template-columns: 1fr 1fr; } & .mega-help { grid-template-columns: 1fr; } }
    @media (prefers-reduced-motion: reduce) { & * { transition: none !important; } }
  }
</style>

<header class="mega">
  <nav class="mega-bar" aria-label="Main"><strong>Mudpie</strong><button type="button" aria-expanded="false">Seeds</button><button type="button" aria-expanded="false">Tools</button><button type="button" aria-expanded="false">Help</button><a href="#basket">Basket, 3</a></nav>
  <div class="mega-drop">
    <div class="mega-panel mega-seeds">
      <a href="#sunflower" style="--c:#c9ecff"><svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 120V60" stroke="#2f8a4a" stroke-width="8" /><g fill="#ffc21a"><path d="M60 16l10 26H50zM60 96l10-26H50zM20 56l26-10v20zM100 56L74 46v20zM32 28l25 12-14 14zM88 28L63 40l14 14zM32 84l25-12-14-14zM88 84L63 72l14-14z" /></g><circle cx="60" cy="56" r="20" fill="#7a3f1c" /></svg>Sunflowers</a>
      <a href="#peas" style="--c:#e0f5cc"><svg viewBox="0 0 120 120" aria-hidden="true"><path d="M16 50q44 60 90-6 4 64-46 60-40-4-44-54z" fill="#5fb84a" /><g fill="#c5ec8d"><circle cx="40" cy="78" r="10" /><circle cx="61" cy="82" r="11" /><circle cx="82" cy="74" r="10" /></g><path d="M106 44q2-18-10-24" stroke="#2f8a4a" stroke-width="6" fill="none" stroke-linecap="round" /></svg>Peas</a>
      <a href="#beet" style="--c:#ffd9e6"><svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 54q36 0 30 32-6 20-28 30h-4Q36 106 30 86q-6-32 30-32z" fill="#b01e5a" /><path d="M60 58V20M60 54L36 22M60 54l24-32" stroke="#3f9a4d" stroke-width="9" stroke-linecap="round" /></svg>Beetroot</a>
      <a href="#pumpkin" style="--c:#fff0b8"><svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="78" rx="46" ry="32" fill="#f07f1f" /><ellipse cx="60" cy="78" rx="22" ry="32" fill="#ff9d42" /><path d="M60 48q-2-18 12-22" stroke="#2f8a4a" stroke-width="10" fill="none" stroke-linecap="round" /></svg>Pumpkins</a>
    </div>
    <div class="mega-panel mega-tools">
      <a href="#dig"><svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="28" fill="#ffd0dd" /><path d="M36 10L24 32" stroke="#8a5232" stroke-width="6" stroke-linecap="round" /><path d="M14 30l16 9q-4 12-20 10-2-10 4-19z" fill="#5b7fa8" /></svg><span><b>For digging</b>Spades, forks, one good trowel</span></a>
      <a href="#water"><svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="28" fill="#c9ecff" /><path d="M20 24h20v20H20z" fill="#2c9fb8" /><path d="M20 38L8 24M40 28q12 2 0 12" stroke="#2c9fb8" stroke-width="5" fill="none" stroke-linecap="round" /></svg><span><b>For watering</b>Cans, hoses, a rain barrel</span></a>
      <a href="#hands"><svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="28" fill="#fff0b8" /><path d="M18 46V26q0-5 4-5t4 5v-8q0-4 4-4t4 4v8q0-4 4-4t4 4v14q0 6-6 6z" fill="#e0562f" /></svg><span><b>For your hands</b>Gloves and very serious soap</span></a>
    </div>
    <div class="mega-panel mega-help"><ul><li><a href="#when">When should I plant that?</a></li><li><a href="#why">Why is it yellow?</a></li><li><a href="#what">What is eating my lettuce?</a></li><li><a href="#send">Delivery and returns</a></li></ul><a href="#ask"><svg viewBox="0 0 164 100" aria-hidden="true"><path d="M50 100q0-46 32-46t32 46z" fill="#2f8a4a" /><circle cx="82" cy="40" r="23" fill="#f2b48c" /><path d="M46 32q36-18 72 0l-14-6q-4-22-22-22T60 26z" fill="#ffc21a" /><circle cx="74" cy="42" r="3" fill="#17382a" /><circle cx="90" cy="42" r="3" fill="#17382a" /><path d="M74 50q8 7 16 0" stroke="#17382a" stroke-width="3" fill="none" stroke-linecap="round" /></svg>Ask Bram, he has dirt under every nail</a></div>
  </div>
</header>
<script>
  {
    document.querySelectorAll('.mega').forEach((menu) => {
      const buttons = [...menu.querySelectorAll('.mega-bar button')], panels = [...menu.querySelectorAll('.mega-panel')], drop = menu.querySelector('.mega-drop');
      let open = -1, timer;

      function show(i) {
        clearTimeout(timer);
        if (i === open) return;
        const fresh = open < 0;
        if (i >= 0) {
          const panel = panels[i], home = menu.getBoundingClientRect(), box = buttons[i].getBoundingClientRect(), w = panel.offsetWidth;
          const x = Math.max(10, Math.min(home.width - w - 10, box.left - home.left + box.width / 2 - w / 2));
          // Opening from closed should not slide in from the last place.
          menu.classList.toggle('is-fresh', fresh);
          drop.style.transform = `translateX(${x}px)`;
          drop.style.width = `${w}px`;
          drop.style.height = `${panel.offsetHeight}px`;
        }
        panels.forEach((p, k) => { p.classList.toggle('is-on', k === i); p.style.setProperty('--side', fresh || i < 0 ? 0 : Math.sign(k - i)); });
        buttons.forEach((b, k) => b.setAttribute('aria-expanded', k === i));
        menu.classList.toggle('is-open', i >= 0);
        open = i;
      }
      buttons.forEach((button, i) => {
        button.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') show(i); });
        button.addEventListener('click', (event) => { if (open !== i) show(i); else if (event.detail === 0 || event.pointerType !== 'mouse') show(-1); });
        button.addEventListener('keydown', (event) => {
          const next = { ArrowRight: buttons[i + 1], ArrowLeft: buttons[i - 1] }[event.key];
          if (next) { event.preventDefault(); next.focus(); if (open >= 0) show(buttons.indexOf(next)); }
          if (event.key === 'ArrowDown') { event.preventDefault(); show(i); panels[i].querySelector('a').focus(); }
          // Tab goes from the button straight into its own panel.
          if (event.key === 'Tab' && !event.shiftKey && open === i) { event.preventDefault(); panels[i].querySelector('a').focus(); }
        });
        panels[i].addEventListener('keydown', (event) => {
          const links = [...panels[i].querySelectorAll('a')], at = links.indexOf(document.activeElement);
          if (event.key === 'Tab' && (event.shiftKey ? at === 0 : at === links.length - 1)) { event.preventDefault(); if (event.shiftKey) button.focus(); else { show(-1); (buttons[i + 1] ?? menu.querySelector('.mega-bar > a')).focus(); } }
        });
      });
      // A short wait forgives the gap between the button and the panel.
      menu.addEventListener('pointerleave', (event) => { if (event.pointerType === 'mouse') timer = setTimeout(show, 260, -1); });
      menu.addEventListener('pointerenter', () => clearTimeout(timer));
      menu.addEventListener('keydown', (event) => { if (event.key === 'Escape' && open >= 0) { const back = buttons[open]; show(-1); back.focus(); } });
      document.addEventListener('pointerdown', (event) => { if (!menu.contains(event.target)) show(-1); });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/mega-menu/), see [more components](../README.md) or [everything in the collection](../../README.md)
