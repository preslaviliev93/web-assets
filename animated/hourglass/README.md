# Hourglass

Real grains of sand, one by one. Turn the glass over whenever you want and the pile avalanches back down.

![Hourglass preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Forum.

**Make it yours:** The sand is a small grid of falling cells. Read `share()` to use it as a timer or a loading state.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Forum&amp;display=swap">

<style>
  .sandglass {
    display: grid;
    place-items: center;
    align-content: center;
    min-height: 100vh;
    color: #fff;
    font: 400 26px/1.2 Forum, Georgia, serif;

    & button { position: relative; width: 230px; height: 390px; padding: 0; border: 0; background: none; cursor: pointer; transition: transform .7s cubic-bezier(.5, 0, .2, 1); } & button:focus-visible { outline: 4px dashed #ffe9a8; outline-offset: 14px; }
    & canvas, & svg { position: absolute; inset: 0; width: 100%; height: 100%; } & canvas { image-rendering: pixelated; }
    & output { margin-top: 12px; }
  }
</style>

<section class="sandglass"><button type="button" aria-label="Turn the hourglass over"><canvas width="92" height="156" aria-hidden="true"></canvas><svg viewBox="0 0 230 390" aria-hidden="true"><path d="M32 26q0 96 66 150 14 19 0 38-66 54-66 150h166q0-96-66-150-14-19 0-38 66-54 66-150z" fill="#ffffff1f" stroke="#fff" stroke-width="6" stroke-linejoin="round" /><path d="M54 50q6 54 38 90M54 340q6-54 38-90" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".6" /><path d="M10 2h210v26H10zM10 362h210v26H10z" fill="#8a3324" /><path d="M10 2h210v8H10zM10 362h210v8H10z" fill="#b34a35" /></svg></button><output></output></section>
<script>
  {
    document.querySelectorAll('.sandglass').forEach((stage) => {
      const W = 92, H = 156, canvas = stage.querySelector('canvas'), ctx = canvas.getContext('2d'), button = stage.querySelector('button'), output = stage.querySelector('output'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      // 0 is air, 1 is glass, higher numbers are colours of sand.
      let cells = new Uint8Array(W * H), up = false, turning = false, turn = 0, total = 0;
      const tones = [null, null, [255, 214, 92], [255, 196, 64], [247, 178, 48], [255, 228, 138]];

      function inside(x, y) {
        const v = Math.abs(y - H / 2 + .5) / (H / 2 - 12); // 0 at the neck, 1 at the ends
        if (v > 1) return false;
        const half = v < .13 ? 2 : 2 + 29.500 * Math.pow((v - .13) / .87, .62);
        return Math.abs(x - W / 2 + .5) < half;
      }
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!inside(x, y)) cells[y * W + x] = 1;
      for (let y = 26; y < H / 2 - 9; y++) for (let x = 0; x < W; x++) if (!cells[y * W + x]) { cells[y * W + x] = 2 + (x * 7 + y * 13 + (x * y) % 5) % 4; total++; }

      function fall() {
        for (let y = H - 2; y >= 0; y--) {
          const way = Math.random() < .5;
          for (let i = 0; i < W; i++) {
            const x = way ? i : W - 1 - i, at = y * W + x;
            if (cells[at] < 2) continue;
            const under = at + W;
            // Sand passes the neck a few grains at a time.
            if (Math.abs(y - H / 2) < 2 && Math.random() < .45) continue;
            if (!cells[under]) { cells[under] = cells[at]; cells[at] = 0; continue; }
            const side = Math.random() < .5 ? 1 : -1;
            for (const s of [side, -side]) if (!cells[under + s] && !cells[at + s]) { cells[under + s] = cells[at]; cells[at] = 0; break; }
          }
        }
      }
      function share() { let n = 0; for (let i = W * Math.floor(H / 2); i < cells.length; i++) if (cells[i] > 1) n++; return n / total; }
      function paint() {
        const image = ctx.createImageData(W, H);
        cells.forEach((c, i) => { if (c > 1) image.data.set([...tones[c], 255], i * 4); });
        ctx.putImageData(image, 0, 0);
      }
      function step() {
        if (!turning) { fall(); fall(); paint(); const p = Math.round(share() * 100); output.textContent = p > 99 ? 'Time is up. Turn it over' : `${p}% gone`; }
        requestAnimationFrame(step);
      }
      button.addEventListener('click', () => {
        if (turning) return;
        turning = true;
        up = !up;
        turn += 180;
        button.style.transform = `rotate(${turn}deg)`;
        setTimeout(() => {
          // Flip the sand in memory and undo the visual turn, so down is down again.
          cells = cells.reverse();
          button.style.transition = 'none';
          button.style.transform = 'none';
          turn = 0;
          paint();
          button.offsetWidth;
          button.style.transition = '';
          turning = false;
        }, calm ? 0 : 720);
      });
      paint();
      requestAnimationFrame(step);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/hourglass/), see [more animated](../README.md) or [everything in the collection](../../README.md)
