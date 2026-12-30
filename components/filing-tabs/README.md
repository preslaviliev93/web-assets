# Filing cabinet tabs

Tabs as paper folders. The one you pick slides up out of the drawer.

![Filing cabinet tabs preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** It follows the standard tab pattern, so arrow keys, Home and End work and screen readers announce each folder.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .files {
    position: relative;
    width: min(740px, 94vw);
    height: 500px;
    color: #33291b;

    & [role="tabpanel"], & [role="tab"] { background: var(--paper); }
    & [role="tab"] { position: absolute; left: calc(var(--i) * 25%); top: 0; z-index: 1; width: 23%; height: 54px; border: 0; border-radius: 14px 14px 0 0; color: inherit; font: inherit; font-size: 19px; cursor: pointer; translate: 0 15px; transition: translate .3s cubic-bezier(.3, 1.4, .5, 1); }
    & [role="tab"]:hover { translate: 0 9px; }
    & [role="tab"][aria-selected="true"] { translate: 0 3px; font-weight: 700; z-index: 3; height: 60px; }
    & [role="tab"]:focus-visible { outline: 3px solid #33291b; outline-offset: -7px; }
    & [role="tabpanel"] { position: absolute; left: 0; right: 0; top: 60px; z-index: 2; height: 330px; box-sizing: border-box; padding: 32px 36px; border-radius: 4px 14px 0 0; box-shadow: 0 -5px 12px -4px #33291b40; animation: files-lift .38s cubic-bezier(.3, 1.3, .5, 1); }
    & [role="tabpanel"][hidden] { display: none; }
    & h2 { margin: 0 0 12px; font-size: 32px; }
    & p { max-width: 54ch; margin: 0 0 14px; font: 18px/1.55 Georgia, serif; }
    & .files-drawer { position: absolute; left: -16px; right: -16px; bottom: 0; z-index: 4; height: 142px; border-radius: 6px 6px 12px 12px; background: linear-gradient(#5d717d, #465763); box-shadow: inset 0 4px 0 #8298a5, 0 22px 24px -14px #22303a99; }
    & .files-drawer::before { content: "Fernside allotments"; position: absolute; left: 50%; top: 24px; width: 230px; padding: 7px 0; background: #fff; border: 5px solid #c5ced4; translate: -50% 0; text-align: center; font-size: 17px; }
    & .files-drawer::after { content: ""; position: absolute; left: 50%; bottom: 20px; width: 128px; height: 17px; border-radius: 9px; background: linear-gradient(#e6ecef, #93a3ad); translate: -50% 0; box-shadow: 0 5px 5px #0004; }
    @media (max-width: 600px) { width: 86vw; & [role="tab"] { font-size: 15px; } & [role="tabpanel"] { padding: 20px; } & h2 { font-size: 24px; } & p { font-size: 16px; } }
  }
  @keyframes files-lift { from { translate: 0 70px; } }
  @media (prefers-reduced-motion: reduce) { .files * { animation: none !important; transition: none !important; } }
</style>

<div class="files">
  <div role="tablist" aria-label="Files">
    <button role="tab" style="--i: 0; --paper: #f2d18b" aria-controls="files-plots">Plots</button>
    <button role="tab" style="--i: 1; --paper: #e9b7a0" aria-controls="files-water">Water</button>
    <button role="tab" style="--i: 2; --paper: #c4d6a4" aria-controls="files-tools">Tools</button>
    <button role="tab" style="--i: 3; --paper: #efe6d2" aria-controls="files-gripes">Gripes</button>
  </div>
  <section role="tabpanel" id="files-plots" style="--paper: #f2d18b"><h2>Plots</h2><p>There are 46 plots and nine people waiting. A half plot costs $32 a year and a full one $58.</p><p>Plots 12 and 30 come free in March. If yours has been under brambles for a season, we will knock on your door before anyone else’s.</p></section>
  <section role="tabpanel" id="files-water" style="--paper: #e9b7a0"><h2>Water</h2><p>The taps run from April to October. Fill a can, not a paddling pool.</p><p>Tap 3 drips. We know. The part is on its way from Leeds and has been since June.</p></section>
  <section role="tabpanel" id="files-tools" style="--paper: #c4d6a4"><h2>Tools</h2><p>The shed code changes on the first of each month and is written on the back of your key tag.</p><p>Sign out the strimmer and the big wheelbarrow. Everything else just needs to come back clean.</p></section>
  <section role="tabpanel" id="files-gripes" style="--paper: #efe6d2"><h2>Gripes</h2><p>Bonfires only after six, please. Whoever is feeding the fox, the fox now expects it.</p><p>The scarecrow on plot 21 has been reported to the police twice. It has been asked to wear a hat.</p></section>
  <div class="files-drawer"></div>
</div>
<script>
  {
    document.querySelectorAll('.files').forEach((cabinet) => {
      const tabs = [...cabinet.querySelectorAll('[role="tab"]')], panels = [...cabinet.querySelectorAll('[role="tabpanel"]')];
      function select(i, focus) {
        tabs.forEach((tab, n) => { tab.setAttribute('aria-selected', n === i); tab.tabIndex = n === i ? 0 : -1; panels[n].hidden = n !== i; });
        if (focus) tabs[i].focus();
      }
      tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => select(i));
        tab.addEventListener('keydown', (e) => {
          const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: -1 }[e.key];
          if (to !== undefined) { e.preventDefault(); select((to + tabs.length) % tabs.length, true); }
        });
      });
      select(0);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/filing-tabs/), see [more components](../README.md) or [everything in the collection](../../README.md)
