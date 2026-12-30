# Pixel campfire

A crackling fire made of a few hundred square pixels. Throw on a log and it roars, or let it burn down to a glow.

![Pixel campfire preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Pixelify Sans.

**Make it yours:** The whole fire is one small grid where heat rises and cools. Change `colours` for blue, green or pink flames.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500&amp;display=swap">

<style>
  .campfire {
    position: relative;
    display: grid;
    place-items: end center;
    height: 100vh;
    min-height: 420px;
    overflow: hidden;
    background: #28306e;
    color: #fff;
    font: 500 22px/1.2 "Pixelify Sans", "Courier New", monospace;

    & canvas { position: absolute; left: 50%; bottom: 0; width: max(100%, 720px); aspect-ratio: 160 / 100; translate: -50%; image-rendering: pixelated; }
    & button { position: relative; margin-bottom: 24px; padding: 12px 24px; border: 0; background: #ffcf3f; color: #28306e; font: inherit; cursor: pointer; box-shadow: 0 6px 0 #c98a12; } & button:active { translate: 0 6px; box-shadow: none; } & button:focus-visible { outline: 4px solid #fff; outline-offset: 4px; }
  }
</style>

<section class="campfire"><canvas width="160" height="100" role="img" aria-label="A campfire with a small bear beside it"></canvas><button type="button">Throw on a log</button></section>
<script>
  {
    document.querySelectorAll('.campfire').forEach((camp) => {
      const colours = ['#0000', '#7a1f3d', '#b32a34', '#e2492a', '#f5781f', '#ffa52b', '#ffd04a', '#fff0a0', '#ffffff'], W = 160, H = 100, fw = 46, fh = 58, left = 57, base = 67;
      const canvas = camp.querySelector('canvas'), ctx = canvas.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const heat = new Float32Array(fw * fh), sparks = [];
      let fuel = .66, last = 0, logs = [], tick = 0;
      const dot = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
      // Little pictures written as text. Each letter is a colour.
      const bear = ['..bb....bb..', '.bbbbbbbbbb.', '.bbbbbbbbbb.', '.bbkbbbbkbb.', '.bbbbttbbbb.', '.bbbtkktbbb.', '..bbbttbbb..', '..bbbbbbbb..', '.rrrrrrrrrr.', '.bbbttttbbb.', '.bbtttttt.bb', '.bbttttttbbb', '.bbbttttbbb.', '.bbbbbbbbbb.', '.bbb....bbb.'], ink = { b: '#8a4b2a', k: '#1d1838', t: '#d99a63', r: '#3fc4b0' };

      function scene(now) {
        dot(0, 0, W, H, '#28306e');
        for (let i = 0; i < 34; i++) { const on = Math.sin(now / 700 + i * 2) > -.6; if (on) dot(i * 47 % W, i * 23 % 48, 1, 1, i % 3 ? '#b9c4ff' : '#fff'); }
        dot(128, 10, 12, 12, '#fff3c4'); dot(126, 12, 16, 8, '#fff3c4'); dot(131, 8, 6, 16, '#fff3c4'); dot(132, 12, 3, 3, '#e2d39b'); dot(136, 17, 2, 2, '#e2d39b');
        for (const [x, h] of [[4, 40], [20, 52], [34, 34], [112, 36], [126, 50], [146, 42]]) for (let k = 0; k < 4; k++) for (let r = 0; r < h / 4; r++) dot(x - r / 2 - k, base + 1 - h + k * h / 5 + r, r + k * 2 + 1, 1, '#1b4a52');
        const glow = .5 + fuel * .5;
        dot(0, base, W, H - base, '#24603f'); dot(80 - 52 * glow, base + 1, 104 * glow, 13, '#4d8a3a'); dot(80 - 36 * glow, base + 2, 72 * glow, 10, '#a8a23a');
        const bob = Math.sin(now / 600) > 0 ? 1 : 0;
        bear.forEach((line, y) => [...line].forEach((c, x) => { if (ink[c]) dot(28 + x, base - 11 + y + (y < 8 ? bob : 0), 1, 1, ink[c]); }));
        dot(41, base - 1, 15, 1, '#c98a4e'); dot(55, base - 3, 4, 4, '#fff'); if (fuel > .8) dot(55, base - 4, 4, 2, '#c9782e');
        dot(108, base + 2, 26, 6, '#7a4524'); dot(108, base + 2, 26, 2, '#a0602f'); dot(132, base + 2, 3, 6, '#e0b07a');
      }
      function burn() {
        for (let x = 0; x < fw; x++) { const mid = 1 - Math.abs(x - fw / 2) / (fw / 2); heat[(fh - 1) * fw + x] = mid > .22 ? Math.min(1.5, (.3 + mid) * (.6 + fuel * .6) * (Math.random() < .5 ? .5 : 1.7)) : 0; }
        // Each cell takes the heat from below, a little mixed and slightly cooler.
        const cool = .034 - fuel * .017, at = (x, y) => (x < 0 || x >= fw ? 0 : heat[Math.min(fh - 1, y) * fw + x]);
        for (let y = 0; y < fh - 1; y++) for (let x = 0; x < fw; x++) heat[y * fw + x] = Math.max(0, (at(x - 1, y + 1) + at(x, y + 1) * 1.2 + at(x + 1, y + 1) + at(x, y + 2) * .8) / 4 - Math.random() * cool * 2 + (Math.random() - .5) * .05);
      }
      function step(now) {
        if (now - last > 50) {
          last = now;
          tick++;
          fuel = Math.max(.14, fuel - .0011);
          if (!calm || tick < 60) burn();
          scene(calm ? 0 : now);
          for (const [x, y, w] of [[62, 3, 36], [66, 0, 28]]) { dot(x, base + y, w, 5, '#5b2f1c'); dot(x, base + y, w, 1, '#8a4b2a'); dot(x + w - 3, base + y, 3, 5, '#d99a63'); }
          for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) { const c = Math.min(8, Math.floor(heat[y * fw + x] * 9)); if (c > 0) dot(left + x, base + 4 - fh + y, 1, 1, colours[c]); }
          logs = logs.filter((l) => { l.v += .5; l.y += l.v; l.x += (80 - l.x) * .16; dot(l.x - 11, l.y, 22, 5, '#7a4524'); dot(l.x + 8, l.y, 3, 5, '#e0b07a'); if (l.y < base - 4) return true; fuel = Math.min(1.150, fuel + .42); for (let i = 0; i < 34; i++) sparks.push({ x: 68 + Math.random() * 24, y: base - 6, vx: (Math.random() - .5) * 2.400, vy: -1.400 - Math.random() * 2.600, life: 20 + Math.random() * 26 }); return false; });
          if (Math.random() < fuel * .3 && !calm) sparks.push({ x: 70 + Math.random() * 20, y: base - 20, vx: (Math.random() - .5), vy: -1 - Math.random(), life: 30 });
          for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.x += s.vx + Math.sin(s.life / 4) * .3; s.y += s.vy; s.vy *= .97; if (--s.life < 0) sparks.splice(i, 1); else dot(s.x, s.y, 1, 1, s.life > 14 ? '#ffe48a' : '#f5781f'); }
        }
        requestAnimationFrame(step);
      }
      camp.querySelector('button').addEventListener('click', () => { if (logs.length < 3) logs.push({ x: 112, y: 30, v: -1 }); });
      requestAnimationFrame(step);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/pixel-fire/), see [more animated](../README.md) or [everything in the collection](../../README.md)
