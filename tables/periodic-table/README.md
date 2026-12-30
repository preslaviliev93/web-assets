# Periodic table

All 118 elements. Move over one to read it up close, or pick a family and the rest of the table steps back.

![Periodic table preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Lexend.

**Make it yours:** Each element is a real button, so arrow keys walk the grid. Family colours are the `--f` values in the CSS.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;700&amp;display=swap">

<style>
  .elements {
    width: min(1200px, 97vw);
    color: #fff;
    font: 400 15px/1.2 Lexend, "Trebuchet MS", sans-serif;

    & .elements-grid { position: relative; display: grid; grid-template-columns: repeat(18, 1fr); gap: 4px; }
    & .elements-grid button { position: relative; aspect-ratio: .9; min-width: 0; padding: 0; border: 0; border-radius: 5px; background: var(--f); color: #10131c; font: 700 clamp(9px, 1.9vw, 25px)/1 Lexend, sans-serif; cursor: pointer; transition: opacity .25s, scale .15s; }
    & .elements-grid button small { position: absolute; left: 5px; top: 5px; font-size: clamp(6px, .85vw, 11px); font-weight: 400; }
    & .elements-grid button:hover, & .elements-grid button.is-on { z-index: 1; scale: 1.18; }
    & .elements-grid button:focus-visible { outline: 3px solid #fff; outline-offset: 1px; }
    & .elements-grid button.is-dim { opacity: .13; }
    & .elements-gap { grid-column: 1 / -1; height: 10px; }
    & .elements-card { grid-area: 1 / 3 / 4 / 13; display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 24px; padding: 4px 26px 10px; }
    & .elements-card b { display: grid; place-items: center; width: 150px; aspect-ratio: 1; border-radius: 13px; background: var(--f); color: #10131c; font-size: 78px; line-height: 1; transition: background .2s; }
    & .elements-card h2 { margin: 0 0 7px; font-size: 38px; line-height: 1; }
    & .elements-card p { margin: 0; color: #c3c9da; font-size: 18px; line-height: 1.45; }
    & .elements-families { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }
    & .elements-families button { padding: 9px 14px; border: 2px solid var(--f); border-radius: 30px; background: none; color: #fff; font: inherit; cursor: pointer; }
    & .elements-families button[aria-pressed="true"] { background: var(--f); color: #10131c; }
    & .elements-families button:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
    & [data-f="n"] { --f: #5ee6a8; } & [data-f="g"] { --f: #b59bff; } & [data-f="a"] { --f: #ff7a70; } & [data-f="e"] { --f: #ffb35c; } & [data-f="t"] { --f: #ffe27a; }
    & [data-f="p"] { --f: #8fd0ff; } & [data-f="m"] { --f: #4fd3d9; } & [data-f="h"] { --f: #f7a6e0; } & [data-f="l"] { --f: #f3c1a0; } & [data-f="c"] { --f: #c8d667; }
    @media (max-width: 760px) { & .elements-grid { gap: 1px; } & .elements-grid button { border-radius: 2px; } & .elements-grid button { align-self: end; } & .elements-card { grid-area: auto; grid-column: 1 / -1; grid-row: 1; padding: 0 0 34px; min-height: 100px; } & .elements-card b { width: 84px; font-size: 42px; } & .elements-card h2 { font-size: 27px; } }
  }
</style>

<section class="elements" aria-label="Periodic table">
  <div class="elements-grid"><div class="elements-card" aria-live="polite"><b></b><div><h2></h2><p></p></div></div></div>
  <div class="elements-families" role="group" aria-label="Families"></div>
</section>
<script>
  {
    document.querySelectorAll('.elements').forEach((section) => {
      const families = { n: 'Nonmetal', g: 'Noble gas', a: 'Alkali metal', e: 'Alkaline earth', t: 'Transition metal', p: 'Other metal', m: 'Metalloid', h: 'Halogen', l: 'Lanthanide', c: 'Actinide' };
      // Symbol, name, atomic mass and family, in order. Brackets mark the most stable isotope.
      const data = `H Hydrogen 1.008 n,He Helium 4.003 g,Li Lithium 6.94 a,Be Beryllium 9.012 e,B Boron 10.81 m,C Carbon 12.011 n,N Nitrogen 14.007 n,O Oxygen 15.999 n,F Fluorine 18.998 h,Ne Neon 20.180 g,Na Sodium 22.990 a,Mg Magnesium 24.305 e,Al Aluminium 26.982 p,Si Silicon 28.085 m,P Phosphorus 30.974 n,S Sulfur 32.06 n,Cl Chlorine 35.45 h,Ar Argon 39.95 g,K Potassium 39.098 a,Ca Calcium 40.078 e,Sc Scandium 44.956 t,Ti Titanium 47.867 t,V Vanadium 50.942 t,Cr Chromium 51.996 t,Mn Manganese 54.938 t,Fe Iron 55.845 t,Co Cobalt 58.933 t,Ni Nickel 58.693 t,Cu Copper 63.546 t,Zn Zinc 65.38 t,Ga Gallium 69.723 p,Ge Germanium 72.630 m,As Arsenic 74.922 m,Se Selenium 78.971 n,Br Bromine 79.904 h,Kr Krypton 83.798 g,Rb Rubidium 85.468 a,Sr Strontium 87.62 e,Y Yttrium 88.906 t,Zr Zirconium 91.224 t,Nb Niobium 92.906 t,Mo Molybdenum 95.95 t,Tc Technetium [97] t,Ru Ruthenium 101.07 t,Rh Rhodium 102.91 t,Pd Palladium 106.42 t,Ag Silver 107.87 t,Cd Cadmium 112.41 t,In Indium 114.82 p,Sn Tin 118.71 p,Sb Antimony 121.76 m,Te Tellurium 127.60 m,I Iodine 126.90 h,Xe Xenon 131.29 g,Cs Caesium 132.91 a,Ba Barium 137.33 e,La Lanthanum 138.91 l,Ce Cerium 140.12 l,Pr Praseodymium 140.91 l,Nd Neodymium 144.24 l,Pm Promethium [145] l,Sm Samarium 150.36 l,Eu Europium 151.96 l,Gd Gadolinium 157.25 l,Tb Terbium 158.93 l,Dy Dysprosium 162.50 l,Ho Holmium 164.93 l,Er Erbium 167.26 l,Tm Thulium 168.93 l,Yb Ytterbium 173.05 l,Lu Lutetium 174.97 l,Hf Hafnium 178.49 t,Ta Tantalum 180.95 t,W Tungsten 183.84 t,Re Rhenium 186.21 t,Os Osmium 190.23 t,Ir Iridium 192.22 t,Pt Platinum 195.08 t,Au Gold 196.97 t,Hg Mercury 200.59 t,Tl Thallium 204.38 p,Pb Lead 207.2 p,Bi Bismuth 208.98 p,Po Polonium [209] p,At Astatine [210] h,Rn Radon [222] g,Fr Francium [223] a,Ra Radium [226] e,Ac Actinium [227] c,Th Thorium 232.04 c,Pa Protactinium 231.04 c,U Uranium 238.03 c,Np Neptunium [237] c,Pu Plutonium [244] c,Am Americium [243] c,Cm Curium [247] c,Bk Berkelium [247] c,Cf Californium [251] c,Es Einsteinium [252] c,Fm Fermium [257] c,Md Mendelevium [258] c,No Nobelium [259] c,Lr Lawrencium [262] c,Rf Rutherfordium [267] t,Db Dubnium [268] t,Sg Seaborgium [269] t,Bh Bohrium [270] t,Hs Hassium [269] t,Mt Meitnerium [278] t,Ds Darmstadtium [281] t,Rg Roentgenium [282] t,Cn Copernicium [285] t,Nh Nihonium [286] p,Fl Flerovium [289] p,Mc Moscovium [290] p,Lv Livermorium [293] p,Ts Tennessine [294] h,Og Oganesson [294] g`.split(',').map((line, i) => { const [symbol, name, mass, family] = line.split(' '); return { n: i + 1, symbol, name, mass, family }; });
      const grid = section.querySelector('.elements-grid'), card = section.querySelector('.elements-card'), filters = section.querySelector('.elements-families');

      function place(n) { // Column and row in the usual 18-wide layout, with the two long rows below.
        if (n === 1) return [1, 1];
        if (n === 2) return [18, 1];
        if (n <= 18) { const i = (n - 3) % 8, row = n <= 10 ? 2 : 3; return [i < 2 ? i + 1 : i + 11, row]; }
        if (n <= 54) return [(n - 19) % 18 + 1, n <= 36 ? 4 : 5];
        const heavy = n > 86, i = n - (heavy ? 87 : 55), row = heavy ? 7 : 6;
        if (i >= 2 && i <= 16) return [i + 1, row + 3];
        return [i < 2 ? i + 1 : i - 13, row];
      }
      const at = new Map();
      const cells = data.map((element) => {
        const [column, row] = place(element.n), button = document.createElement('button');
        button.type = 'button';
        button.innerHTML = `<small>${element.n}</small>${element.symbol}`;
        button.dataset.f = element.family;
        button.style.gridArea = `${row} / ${column}`;
        button.setAttribute('aria-label', element.name);
        button.tabIndex = -1;
        at.set(`${column},${row}`, button);
        Object.assign(button, { element, column, row });
        button.addEventListener('pointerenter', () => show(button));
        button.addEventListener('focus', () => show(button));
        grid.append(button);
        return button;
      });
      const gap = document.createElement('div');
      gap.className = 'elements-gap';
      gap.style.gridRow = 8;
      grid.append(gap);

      function show(button) {
        const { n, symbol, name, mass, family } = button.element;
        section.querySelector('.is-on')?.classList.remove('is-on');
        button.classList.add('is-on');
        cells.forEach((cell) => { cell.tabIndex = cell === button ? 0 : -1; });
        card.dataset.f = family;
        card.querySelector('b').textContent = symbol;
        card.querySelector('h2').textContent = name;
        card.querySelector('p').innerHTML = `Number ${n}, ${families[family].toLowerCase()}<br>Atomic mass ${mass}`;
      }
      grid.addEventListener('keydown', (event) => {
        const [dx, dy] = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[event.key] ?? [];
        if (dx === undefined) return;
        event.preventDefault();
        let { column, row } = event.target;
        for (let i = 0; i < 18; i++) { column += dx; row += dy; const next = at.get(`${column},${row}`); if (next) return next.focus(); }
      });
      filters.innerHTML = Object.entries(families).map(([id, name]) => `<button type="button" data-f="${id}" aria-pressed="false">${name}</button>`).join('');
      filters.addEventListener('click', ({ target }) => {
        if (!target.dataset.f) return;
        const on = target.getAttribute('aria-pressed') !== 'true';
        filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', on && b === target));
        cells.forEach((cell) => cell.classList.toggle('is-dim', on && cell.dataset.f !== target.dataset.f));
      });
      show(cells[28]);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/periodic-table/), see [more tables](../README.md) or [everything in the collection](../../README.md)
