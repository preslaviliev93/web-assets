# Windmill hill

Sheep, grass and a windmill that all feel the same wind. Move left or right to blow, and let go for a calm day.

![Windmill hill preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Everything reads one number, `wind`, from -1 to 1. Feed it real weather data if you have some.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .breeze { position: relative; height: 100vh; min-height: 420px; overflow: hidden; background: linear-gradient(#66c6f2, #d8f3ff 70%); & svg { display: block; width: 100%; height: 100%; } & [data-sheep] { cursor: pointer; } }
</style>

<section class="breeze"><svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMax slice" role="img" aria-label="A windmill on a grassy hill with three sheep"><circle cx="150" cy="120" r="50" fill="#ffe14a" /><g data-clouds fill="#fff"></g><path d="M0 430q220-120 480-70t480-30v270H0z" fill="#9adf6a" /><path d="M620 380l26-190h84l26 190z" fill="#fff" /><path d="M700 190h30l26 190h-44z" fill="#d7e3ee" /><path d="M636 192q52-74 104 0z" fill="#e2483d" /><path d="M672 380v-44q0-16 16-16t16 16v44z" fill="#7a3b26" /><path d="M678 250h22v24h-22z" fill="#2f5d8a" /><g data-line fill="none" stroke="#7a3b26" stroke-width="3"></g><g data-wash></g><path d="M0 500q260-90 520-44t440-40v184H0z" fill="#6cc84a" /><g data-grass fill="none" stroke-linecap="round"></g><g data-sails></g><g data-sheep></g><g data-bits></g></svg></section>
<script>
  {
    document.querySelectorAll('.breeze').forEach((hill) => {
      const $ = (s) => hill.querySelector(s), svg = $('svg'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let wind = .3, goal = .3, turn = 0, spin = 0, last = 0, drift = 0, touched = false;
      // On a phone, look at the part of the hill around the windmill.
      const narrow = innerWidth < innerHeight;
      if (narrow) svg.setAttribute('viewBox', '526 -120 324 720');
      const ground = (x) => 500 - 62 * Math.sin(x / 330) + x * .02 + (x > 600 ? (x - 600) * .05 : 0);
      $('[data-sails]').innerHTML = `<g>${[0, 90, 180, 270].map((a) => `<g transform="rotate(${a})"><path d="M0 0V-150" stroke="#7a3b26" stroke-width="7"/><path d="M4-34h32v-112H4z" fill="#fff8e0" stroke="#7a3b26" stroke-width="4"/><path d="M4-62h32M4-90h32M4-118h32M20-34v-112" stroke="#7a3b26" stroke-width="2.500"/></g>`).join('')}</g><circle r="10" fill="#e2483d"/>`;
      $('[data-sails]').setAttribute('transform', 'translate(688 196)');
      $('[data-clouds]').innerHTML = Array.from({ length: 5 }, (_, i) => `<path transform="scale(${.7 + i % 3 * .25})" d="M0 40a24 24 0 0 1 12-44 40 40 0 0 1 74-12 30 30 0 0 1 48 24 18 18 0 0 1 2 32z"/>`).join('');
      $('[data-grass]').innerHTML = Array.from({ length: 170 }, (_, i) => `<path stroke="${['#3f9e33', '#57b53c', '#2f8a35'][i % 3]}" stroke-width="${3 + i % 3}"/>`).join('');
      $('[data-wash]').innerHTML = ['#ff6b8a', '#ffd23f', '#4a7dff', '#ffffff', '#ff8a3c'].map((c) => `<path fill="${c}"/>`).join('');
      $('[data-line]').innerHTML = '<path stroke-width="8" d="M296 440V320M520 420V310"/><path data-rope/>';
      $('[data-sheep]').innerHTML = [[narrow ? 590 : 180, 1], [narrow ? 700 : 420, 1.250], [narrow ? 804 : 860, .95]].map(([x, s], i) => `<g data-x="${x}" data-s="${s}"><g><path d="M-20 14v22M-8 16v22M12 16v22M22 14v22" stroke="#2c2436" stroke-width="6" stroke-linecap="round"/><g fill="#fff" data-wool>${[[-24, 0], [-14, -14], [2, -18], [18, -13], [26, 2], [14, 13], [-4, 14], [-18, 11], [0, -2]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="14"/>`).join('')}</g><path d="M28-14q22-6 24 10t-14 18q-14-4-14-16z" fill="#2c2436"/><circle cx="42" cy="-4" r="3" fill="#fff"/><path d="M28-12l-9 8" stroke="#2c2436" stroke-width="7" stroke-linecap="round"/></g></g>`).join('');
      $('[data-bits]').innerHTML = Array.from({ length: 16 }, (_, i) => `<path d="M0 0q7-7 14 0-7 7-14 0z" fill="${i % 2 ? '#ffb7d0' : '#fff'}"/>`).join('');
      const blades = [...$('[data-grass]').children].map((el, i) => ({ el, x: (i * 5.7 + i % 7 * 2) % 965, d: i * 53 % 90, h: 24 + i * 17 % 30 })).sort((a, b) => a.d - b.d), clouds = [...$('[data-clouds]').children], cloth = [...$('[data-wash]').children], sheep = [...$('[data-sheep]').children].map((el) => ({ el, y: 0, v: 0, x: Number(el.dataset.x), s: Number(el.dataset.s) })), bits = [...$('[data-bits]').children].map((el, i) => ({ el, x: i * 61, y: 150 + i * 47 % 330, r: i * 40 }));

      function step(now) {
        const dt = Math.min(.04, (now - last) / 1000 || .016), t = calm ? 0 : now / 1000, gust = calm ? 0 : Math.sin(t * .7) * .1 + Math.sin(t * 1.900) * .05;
        last = now;
        if (!touched) goal = .3 + (calm ? 0 : Math.sin(t * .3) * .2);
        wind += (goal - wind) * dt * 2.200;
        const w = wind + gust * (.4 + Math.abs(wind));
        if (!calm) { spin += (w * 300 - spin) * dt * .8; turn += spin * dt; drift += w * 60 * dt; }
        $('[data-sails]').firstChild.setAttribute('transform', `rotate(${turn})`);
        clouds.forEach((c, i) => { const x = (((i * 260 + drift * (1 + i % 3 * .4)) % 1200) + 1200) % 1200 - 160; c.setAttribute('transform', `translate(${x} ${60 + i * 53 % 130}) scale(${.7 + i % 3 * .25})`); });
        for (const b of blades) { const y = ground(b.x) + b.d + 6, lean = (w * 34 + Math.sin(t * (3 + Math.abs(w) * 5) - b.x / 46) * (3 + Math.abs(w) * 9)) * (b.h / 40); b.el.setAttribute('d', `M${b.x} ${y}q${lean * .2} ${-b.h * .6} ${lean} ${-b.h + Math.abs(lean) * .3}`); }
        $('[data-rope]').setAttribute('d', `M296 326Q408 ${356 + w * 6} 520 316`);
        cloth.forEach((c, i) => {
          const x = 316 + i * 40, u = (x + 15 - 296) / 224, y = 326 + u * -10 + Math.sin(u * Math.PI) * 17, sway = w * 40 + Math.sin(t * 5 + i) * (2 + Math.abs(w) * 8), drop = 44 - Math.abs(sway) * .35;
          c.setAttribute('d', i % 2 ? `M${x} ${y}h30l${sway} ${drop}h-10l-5-16-5 16h-10z` : `M${x} ${y}h30q${sway * .3} ${drop / 2} ${sway} ${drop}h-30q${-sway * .3} ${-drop / 2} ${-sway} ${-drop}z`);
        });
        sheep.forEach((s, i) => {
          s.v += 900 * dt; s.y = Math.min(0, s.y + s.v * dt); if (s.y === 0) s.v = 0;
          s.el.setAttribute('transform', `translate(${s.x} ${ground(s.x) + 32 + i * 9 + s.y}) scale(${s.s * (i === 1 ? -1 : 1)} ${s.s})`);
          s.el.querySelector('[data-wool]').setAttribute('transform', `skewX(${-w * 9 * (i === 1 ? -1 : 1) + Math.sin(t * 6 + i) * Math.abs(w) * 3})`);
        });
        for (const b of bits) { b.x += (w * 330 + 8) * dt * (calm ? 0 : 1); b.y += Math.sin(t * 2 + b.r) * 24 * dt; b.r += w * 260 * dt; if (b.x > 990) b.x = -20; if (b.x < -30) b.x = 980; b.el.setAttribute('transform', `translate(${b.x} ${b.y}) rotate(${b.r})`); }
        requestAnimationFrame(step);
      }
      hill.addEventListener('pointermove', (event) => { const box = hill.getBoundingClientRect(); touched = true; goal = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width - .5) * 2.200)); hill.dataset.wind = goal.toFixed(1); });
      hill.addEventListener('pointerleave', () => { touched = false; });
      // Sheep jump when you poke them.
      $('[data-sheep]').addEventListener('click', (event) => { const s = sheep.find((k) => k.el.contains(event.target)); if (s && s.y === 0) s.v = -330; });
      requestAnimationFrame(step);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/windmill-hill/), see [more animated](../README.md) or [everything in the collection](../../README.md)
