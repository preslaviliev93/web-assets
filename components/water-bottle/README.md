# Water bottle

A progress bar you can drink. Add a glass and the water pours in, sloshes about and tells you how the day is going.

![Water bottle preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Baloo Chettan 2.

**Make it yours:** Call `set(value)` with any number up to `goal` to use it for downloads, savings or anything else that fills up.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+Chettan+2:wght@500;800&amp;display=swap">

<style>
  .bottle {
    display: flex;
    align-items: center;
    gap: 44px;
    color: #10314f;
    font: 500 19px/1.35 "Baloo Chettan 2", "Trebuchet MS", sans-serif;

    & svg { width: 170px; height: 350px; overflow: visible; flex: none; }
    & h2 { margin: 0; font-size: 68px; font-weight: 800; line-height: .9; font-variant-numeric: tabular-nums; } & p { margin: 8px 0 20px; min-height: 2.700em; max-width: 21ch; font-size: 21px; }
    & .bottle-add { display: flex; gap: 9px; } & button { padding: 13px 18px; border: 0; border-radius: 15px; background: #10314f; color: #fff; font: inherit; font-weight: 800; cursor: pointer; } & button:hover { background: #1f77d0; } & button:last-child { background: #f3c51c; color: #10314f; } & button:last-child:hover { background: #e2b306; } & button:focus-visible { outline: 3px solid #10314f; outline-offset: 3px; }
    @media (max-width: 480px) { gap: 18px; & svg { width: 118px; } & h2 { font-size: 46px; } & p { font-size: 18px; } & .bottle-add { flex-wrap: wrap; } & button { padding: 11px 14px; } }
  }
</style>

<section class="bottle">
  <svg viewBox="0 0 170 350" aria-hidden="true"><defs><clipPath id="bottle-in"><path d="M56 44h58v22q0 12 16 22 22 14 22 40v176q0 30-30 30H48q-30 0-30-30V128q0-26 22-40 16-10 16-22z" /></clipPath></defs>
    <path d="M56 44h58v22q0 12 16 22 22 14 22 40v176q0 30-30 30H48q-30 0-30-30V128q0-26 22-40 16-10 16-22z" fill="#fff" /><g clip-path="url(#bottle-in)"><path data-far fill="#79c8f5" /><path data-near fill="#2a94ea" /><g data-bubbles fill="#fff" opacity=".65"></g></g>
    <path d="M56 44h58v22q0 12 16 22 22 14 22 40v176q0 30-30 30H48q-30 0-30-30V128q0-26 22-40 16-10 16-22z" fill="none" stroke="#10314f" stroke-width="8" /><path d="M36 136v96" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".8" /><path d="M106 150h26M116 190h16M106 230h26M116 270h16" stroke="#10314f" stroke-width="5" stroke-linecap="round" opacity=".45" /><path data-stream d="M85-60V320" stroke="#2a94ea" stroke-width="13" stroke-linecap="round" opacity="0" clip-path="url(#bottle-in)" /><g data-cap><path d="M50 14h70v28H50z" fill="#f0523d" /><path d="M62 14v28M76 14v28M90 14v28M104 14v28" stroke="#c43825" stroke-width="4" /></g></svg>
  <div><h2 role="progressbar" aria-label="Water today" aria-valuemin="0"></h2><p aria-live="polite"></p><div class="bottle-add"><button type="button" value="250">+ Glass</button><button type="button" value="500">+ Pint</button><button type="button" value="0">Empty</button></div></div>
</section>
<script>
  {
    document.querySelectorAll('.bottle').forEach((box) => {
      const goal = 2000, top = 66, bottom = 336, $ = (s) => box.querySelector(s), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let value = 750, level = 0, tilt = 0, spin = 0, wave = 0, pouring = 0, last = 0;
      $('[data-bubbles]').innerHTML = Array.from({ length: 8 }, (_, i) => `<circle r="${2 + i % 4}"/>`).join('');

      function set(next) {
        if (next > value) { pouring = 1; spin += 1.600; wave = 1; } else spin -= 2.200;
        value = Math.max(0, Math.min(goal, next));
        const share = value / goal;
        $('h2').textContent = `${(value / 1000).toFixed(2).replace(/0$/, '')} L`;
        $('h2').setAttribute('aria-valuemax', goal);
        $('h2').setAttribute('aria-valuenow', value);
        $('p').textContent = share >= 1 ? 'Full. Your kidneys send flowers.' : share > .7 ? 'Nearly there. One more pint.' : share > .35 ? 'Going well. The plants are jealous.' : share > 0 ? 'A start. Your coffee does not count.' : 'Bone dry. Go and find a tap.';
      }
      function step(now) {
        const dt = Math.min(.04, (now - last) / 1000 || .016), t = now / 1000;
        last = now;
        const want = value / goal;
        level += Math.max(-dt * .5, Math.min(dt * .3, want - level));
        if (calm) level = want;
        pouring = Math.max(0, level < want - .004 ? 1 : pouring - dt * 4);
        // The surface behaves like a spring that tips from side to side.
        spin += (-tilt * 70 - spin * 1.900) * dt; tilt += spin * dt; wave *= 1 - dt * .7;
        const y = bottom - (bottom - top) * level, high = 2.500 + wave * 7;
        const surface = (shift, lean) => { let d = `M0 350V${y - 85 * lean}`; for (let x = 0; x <= 170; x += 10) d += `L${x} ${y + (x - 85) * lean + Math.sin(x / 24 + t * 3 + shift) * high * (level > .01 ? 1 : 0)}`; return `${d}V350z`; };
        $('[data-near]').setAttribute('d', surface(0, calm ? 0 : tilt));
        $('[data-far]').setAttribute('d', surface(2.400, calm ? 0 : -tilt * .7));
        $('[data-stream]').setAttribute('opacity', pouring); $('[data-stream]').setAttribute('d', `M85-60V${y + 10}`);
        $('[data-cap]').setAttribute('transform', `translate(${pouring * 62} ${pouring * -26}) rotate(${pouring * 34} 85 28)`);
        [...$('[data-bubbles]').children].forEach((b, i) => { const rise = (t * (.16 + i % 3 * .06) + i * .31) % 1, by = bottom - rise * (bottom - y); b.setAttribute('cx', 34 + i * 41 % 104 + Math.sin(t * 2 + i) * 4); b.setAttribute('cy', by); b.setAttribute('opacity', level > .06 ? .3 + wave * .7 : 0); });
        requestAnimationFrame(step);
      }
      $('.bottle-add').addEventListener('click', ({ target }) => { if (target.value) set(Number(target.value) ? value + Number(target.value) : 0); });
      set(value);
      requestAnimationFrame(step);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/water-bottle/), see [more components](../README.md) or [everything in the collection](../../README.md)
