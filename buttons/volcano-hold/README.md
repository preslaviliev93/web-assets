# Volcano launch

Hold the button to build up pressure. Let go early and it rumbles down, hold on and the mountain goes off.

![Volcano launch preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Rammetto One.

**Make it yours:** Listen for the `launch` event. Holding Space or Enter works the same way as holding the mouse.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rammetto+One&amp;display=swap">

<style>
  .volcano {
    position: relative;
    width: 330px;
    padding: 0;
    border: 0;
    background: none;
    font: 400 25px/1.1 "Rammetto One", "Arial Black", sans-serif;
    cursor: pointer;
    touch-action: none;
    user-select: none;
    -webkit-touch-callout: none;

    & svg { display: block; width: 100%; overflow: visible; } & text { fill: #fff; text-anchor: middle; } &:focus-visible { outline: 4px dashed #4a1d5c; outline-offset: 10px; border-radius: 24px; }
    & .volcano-hill { transform-origin: 165px 230px; }
  }
</style>

<button type="button" class="volcano" aria-label="Hold to launch"><svg viewBox="0 0 330 250" aria-hidden="true"><defs><clipPath id="volcano-in"><path d="M124 60q41 14 82 0 22 90 118 172 4 14-12 14H18q-16 0-12-14Q102 150 124 60z" /></clipPath></defs><g data-sky></g><g class="volcano-hill"><path d="M124 60q41 14 82 0 22 90 118 172 4 14-12 14H18q-16 0-12-14Q102 150 124 60z" fill="#6a2f86" /><g clip-path="url(#volcano-in)"><path data-lava fill="#ff5a2b" /><path d="M206 60q22 90 118 172v20h-70Q190 160 180 66z" fill="#4a1d5c" opacity=".35" /></g><ellipse cx="165" cy="61" rx="41" ry="10" fill="#4a1d5c" /><ellipse data-pool cx="165" cy="62" rx="33" ry="6" fill="#ffb52b" opacity="0" /><circle cx="140" cy="142" r="8" fill="#fff" /><circle cx="190" cy="142" r="8" fill="#fff" /><circle data-eye cx="142" cy="142" r="4" fill="#2a0f36" /><circle data-eye cx="188" cy="142" r="4" fill="#2a0f36" /><path data-mouth stroke="#2a0f36" stroke-width="6" stroke-linecap="round" fill="none" /><text x="165" y="222" data-word>Hold on</text></g></svg><span role="status" style="position:absolute;clip-path:inset(50%)"></span></button>
<script>
  {
    document.querySelectorAll('.volcano').forEach((button) => {
      const need = 1500, $ = (s) => button.querySelector(s), sky = $('[data-sky]'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let load = 0, held = false, last = 0, blast = 0, rocks = [], running = false;
      function say(t) { $('[data-word]').textContent = t; $('[role="status"]').textContent = t; }
      function rock(big) {
        const el = document.createElementNS('http://www.w3.org/2000/svg', 'circle'), smoke = !big && Math.random() < .35;
        el.setAttribute('fill', smoke ? '#8d6a9c' : ['#ff5a2b', '#ffb52b', '#ffe45c', '#e0338a'][rocks.length % 4]);
        sky.append(el);
        rocks.push({ el, x: 165 + (Math.random() - .5) * 50, y: 60, vx: (Math.random() - .5) * (big ? 420 : 110), vy: -(big ? 260 + Math.random() * 380 : 90 + Math.random() * 90), r: smoke ? 9 + Math.random() * 9 : 4 + Math.random() * (big ? 9 : 4), smoke, life: smoke ? 1.200 : 3 });
      }
      function step(now) {
        const dt = Math.min(.04, (now - last) / 1000 || .016);
        last = now;
        if (blast > 0) {
          blast -= dt;
          if (blast > 1.700 && !calm) for (let i = 0; i < 4; i++) rock(true);
          load = Math.max(0, blast / 2.800);
          if (blast <= 0) say('Again?');
        } else {
          load = Math.max(0, Math.min(1, load + (held ? dt * 1000 / need : -dt * 1.400)));
          if (held && !calm && Math.random() < load * .5) rock(false);
          if (load >= 1) { blast = 2.800; held = false; say('Boom'); button.dispatchEvent(new CustomEvent('launch', { bubbles: true })); }
        }
        const shake = calm ? 0 : (blast > 1.500 ? 5 : load ** 2 * 5) * (blast > 0 || held ? 1 : .3), top = 246 - load * 188;
        $('.volcano-hill').style.transform = `translate(${(Math.random() - .5) * shake}px, ${(Math.random() - .5) * shake}px) scale(${1 + load * .04}, ${1 - load * .03 + (blast > 2.400 ? .1 : 0)})`;
        let d = 'M0 250';
        for (let x = 0; x <= 330; x += 15) d += `L${x} ${top + Math.sin(x / 22 + now / 170) * 5 * (load > 0 ? 1 : 0)}`;
        $('[data-lava]').setAttribute('d', load > 0 ? `${d}L330 250z` : '');
        $('[data-pool]').setAttribute('opacity', load > .85 || blast > 0 ? 1 : 0);
        button.querySelectorAll('[data-eye]').forEach((e, i) => { e.setAttribute('cy', 142 - load * 4); e.setAttribute('r', 4 + load * 1.500); e.setAttribute('cx', (i ? 188 : 142)); });
        $('[data-mouth]').setAttribute('d', blast > 0 ? 'M150 164q15 26 30 0z' : load > .5 ? 'M150 170l7-6 8 6 8-6 7 6' : `M152 166q13 ${10 - load * 22} 26 0`);
        rocks = rocks.filter((r) => { r.life -= dt; r.vy += (r.smoke ? -30 : 620) * dt; r.x += r.vx * dt; r.y += r.vy * dt; if (r.life < 0 || r.y > 330) { r.el.remove(); return false; } r.el.setAttribute('cx', r.x); r.el.setAttribute('cy', r.y); r.el.setAttribute('r', r.r * (r.smoke ? 2 - r.life : 1)); r.el.setAttribute('opacity', Math.min(1, r.life)); return true; });
        if (held || load > 0 || blast > 0 || rocks.length) requestAnimationFrame(step); else running = false;
      }
      function press() { if (blast > 0 || held) return; held = true; say('Keep going'); if (!running) { running = true; last = 0; requestAnimationFrame(step); } }
      function free() { if (!held) return; held = false; if (blast <= 0) say('Hold on'); }
      button.addEventListener('pointerdown', press);
      for (const name of ['pointerup', 'pointerleave', 'pointercancel', 'blur']) button.addEventListener(name, free);
      button.addEventListener('keydown', (event) => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); if (!event.repeat) press(); } });
      button.addEventListener('keyup', (event) => { if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); free(); } });
      button.addEventListener('contextmenu', (event) => event.preventDefault());
      step(performance.now());
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/volcano-hold/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
