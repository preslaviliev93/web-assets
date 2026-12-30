# Spring launcher

Pull the plunger down and let go. A strong enough pull rings the bell.

![Spring launcher preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Listen for `launch`. Its `detail.power` runs from 0 to 1, and `detail.bell` is true on a full hit.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .launch {
    display: flex;
    align-items: center;
    gap: 34px;
    color: #22223b;

    & svg { width: 108px; height: 304px; overflow: visible; touch-action: none; user-select: none; -webkit-user-select: none; }
    & [data-knob] { cursor: grab; outline: 0; }
    & [data-knob]:active { cursor: grabbing; }
    & [data-knob]:focus-visible circle { stroke: #22223b; stroke-width: 4; }
    & p { width: 230px; margin: 0; font-size: 27px; line-height: 1.2; }
    & .is-ringing { animation: launch-ring .09s 9 alternate; transform-box: fill-box; transform-origin: 50% 0; }
  }
  @keyframes launch-ring { from { transform: rotate(-13deg); } to { transform: rotate(13deg); } }
  @media (max-width: 480px) { .launch { gap: 14px; } .launch p { width: 180px; font-size: 22px; } }
</style>

<div class="launch">
  <svg viewBox="0 0 116 326">
    <rect x="34" y="44" width="48" height="204" rx="24" fill="#fff" />
    <rect x="34" y="44" width="48" height="204" rx="24" fill="none" stroke="#22223b" stroke-width="5" />
    <g data-bell><path d="M36 38q2-32 22-32t22 32z" fill="#e63946" stroke="#22223b" stroke-width="5" stroke-linejoin="round" /></g>
    <path data-spring fill="none" stroke="#7d8597" stroke-width="5" stroke-linejoin="round" />
    <circle data-ball cx="58" r="16" fill="#e63946" />
    <g data-knob role="button" tabindex="0" aria-label="Launch"><path data-rod stroke="#22223b" stroke-width="7" /><circle data-grip cx="58" r="21" fill="#457b9d" /><rect data-area x="14" width="88" height="70" fill="#0000" /></g>
  </svg>
  <p role="status">Pull the blue knob, then let go</p>
</div>
<script>
  {
    document.querySelectorAll('.launch').forEach((game) => {
      const $ = (name) => game.querySelector(`[data-${name}]`);
      const text = game.querySelector('p'), knob = $('knob'), bell = $('bell');
      const rest = 180, ceiling = 62, maxPull = 44;
      let pull = 0, velocity = 0, ball = rest - 16, speed = 0, held = null, flying = false, frame = 0;

      function draw() {
        const top = rest + pull, bottom = 240;
        const coils = Array.from({ length: 9 }, (_, i) => `${i % 2 ? 70 : 46} ${top + ((bottom - top) * (i + 0.5)) / 9}`);
        $('spring').setAttribute('d', `M44 ${top}H72M58 ${top}L${coils.join('L')}L58 ${bottom}`);
        $('rod').setAttribute('d', `M58 ${top}V${272 + pull}`);
        $('grip').setAttribute('cy', 278 + pull);
        $('area').setAttribute('y', 244 + pull);
        $('ball').setAttribute('cy', ball);
      }
      function step() {
        if (!held) { velocity = (velocity - pull * 0.5) * 0.72; pull += velocity; }
        const floor = rest + pull - 16;
        if (flying) {
          speed += 0.32;
          ball += speed;
          if (ball < ceiling) {
            ball = ceiling; speed = Math.abs(speed) * 0.35;
            bell.classList.remove('is-ringing'); void game.offsetWidth; bell.classList.add('is-ringing');
            text.textContent = 'Ding! Straight to the top.';
          }
          if (ball > floor && speed > 0) { ball = floor; speed *= -0.35; if (Math.abs(speed) < 0.7) flying = false; }
        } else ball = floor;
        draw();
        frame = held || flying || Math.abs(pull) + Math.abs(velocity) > 0.05 ? requestAnimationFrame(step) : 0;
      }
      const wake = () => { frame ||= requestAnimationFrame(step); };

      function release(amount) {
        const power = amount / maxPull;
        const hit = power > 0.93;
        // Pick the speed that carries the ball exactly this far up.
        speed = -Math.sqrt(0.64 * (hit ? 190 : 20 + power * 115));
        ball = rest + amount - 16;
        flying = true;
        if (!hit) text.textContent = power < 0.4 ? 'A bit shy. Pull further.' : 'So close. Pull all the way.';
        game.dispatchEvent(new CustomEvent('launch', { detail: { power, bell: hit } }));
        wake();
      }

      knob.addEventListener('pointerdown', (e) => { knob.setPointerCapture(e.pointerId); held = e.clientY; wake(); });
      knob.addEventListener('pointermove', (e) => { if (held !== null) pull = Math.max(0, Math.min(maxPull, e.clientY - held)); });
      ['pointerup', 'pointercancel'].forEach((type) => knob.addEventListener(type, () => { if (held === null) return; held = null; release(pull); }));
      knob.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pull = maxPull; release(maxPull); } });
      draw();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/spring-launcher/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
