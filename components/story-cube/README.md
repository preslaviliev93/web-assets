# Story cube

Short stories on the faces of a turning cube. Tap to go on, hold to read in peace, swipe to visit the next person.

![Story cube preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Poetsen One.

**Make it yours:** Every person has a list of slides. A slide is a colour, a drawing and a sentence, or any HTML you like.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poetsen+One&amp;display=swap">

<style>
  .stories {
    position: relative;
    width: 260px;
    height: 416px;
    perspective: 1000px;
    touch-action: pan-y;
    user-select: none;
    color: #fff;
    font: 400 26px/1.15 "Poetsen One", "Arial Black", sans-serif;

    & .stories-cube { position: absolute; inset: 0; transform-style: preserve-3d; }
    & article { position: absolute; inset: 0; overflow: hidden; border-radius: 20px; background: var(--c); backface-visibility: hidden; cursor: pointer; }
    & article > svg { position: absolute; inset: auto 0 0; width: 100%; height: 72%; } & article p { position: absolute; left: 18px; right: 18px; top: 76px; margin: 0; }
    & .stories-bars { position: absolute; z-index: 2; left: 12px; right: 12px; top: 12px; display: flex; gap: 5px; } & .stories-bars i { flex: 1; height: 5px; border-radius: 5px; background: #ffffff59; overflow: hidden; } & .stories-bars i::before { content: ""; display: block; height: 100%; background: #fff; transform-origin: 0 0; transform: scaleX(var(--v, 0)); }
    & .stories-who { position: absolute; z-index: 2; left: 14px; top: 27px; display: flex; align-items: center; gap: 9px; font-size: 17px; } & .stories-who span { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: #fff; color: #1d2b4f; }
    & button { position: absolute; top: 50%; width: 54px; height: 54px; margin-top: -27px; border: 0; border-radius: 50%; background: #1d2b4f; cursor: pointer; } & button:first-of-type { left: -86px; } & button:last-of-type { right: -86px; } & button svg { display: block; width: 24px; margin: auto; fill: none; stroke: #fff; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; } & button:hover { background: #e63e62; } & button:focus-visible { outline: 3px solid #e63e62; outline-offset: 3px; }
    @media (max-width: 480px) { & button { top: auto; bottom: -76px; } & button:first-of-type { left: 60px; } & button:last-of-type { right: 60px; } }
  }
</style>

<section class="stories" aria-roledescription="carousel" aria-label="Stories"><div class="stories-cube"></div><button type="button" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 4L7 12l8 8" /></svg></button><button type="button" aria-label="Next"><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8" /></svg></button></section>
<script>
  {
    document.querySelectorAll('.stories').forEach((box) => {
      const length = 3600; // milliseconds for each slide
      const people = [
        { name: 'Mo', slides: [['#e63e62', 'Found a chair', '<path d="M80 40h24v150H80zM80 110h96v26H80zM152 136h24v104h-24zM80 180h24v60H80z" fill="#ffd34d"/><path d="M0 240h260v60H0z" fill="#b82647"/>'], ['#d12f86', 'It is too small', '<path d="M116 170h9v50h-9zM116 194h30v8h-30zM138 200h8v40h-8zM116 214h9v26h-9z" fill="#ffd34d"/><path d="M40 240V96q0-40 34-40t34 40v144z" fill="#1d2b4f"/><circle cx="74" cy="36" r="26" fill="#f2b48c"/><path d="M0 240h260v60H0z" fill="#a51d66"/>'], ['#8a3bd1', 'Now it is a hat', '<path d="M86 300V170q0-40 44-40t44 40v130z" fill="#1d2b4f"/><circle cx="130" cy="108" r="34" fill="#f2b48c"/><path d="M104 16h10v66h-10zM104 46h50v9h-50zM146 54h9v28h-9z" fill="#ffd34d"/><path d="M118 116q12 10 24 0" stroke="#1d2b4f" stroke-width="5" fill="none" stroke-linecap="round"/>']] },
        { name: 'Ines', slides: [['#1d8ed6', 'Day one of the big walk', '<path d="M0 220l70-90 50 50 60-110 80 130v100H0z" fill="#0f5f96"/><path d="M0 250h260v50H0z" fill="#ffd34d"/><circle cx="200" cy="40" r="24" fill="#fff"/>'], ['#0f9d86', 'Day one, still', '<path d="M0 230q130-60 260 0v70H0z" fill="#0a6b5b"/><path d="M130 236v-60" stroke="#fff" stroke-width="8"/><path d="M84 140h92v40H84z" fill="#fff"/><path d="M98 160h54M140 150l14 10-14 10" stroke="#0f9d86" stroke-width="7" fill="none" stroke-linecap="round"/>']] },
        { name: 'Dex', slides: [['#f07a1c', 'My bread has a face', '<path d="M40 250q-14-120 90-130 104 10 90 130z" fill="#a85a1c"/><circle cx="98" cy="190" r="9" fill="#1d2b4f"/><circle cx="162" cy="190" r="9" fill="#1d2b4f"/><path d="M104 220q26 18 52 0" stroke="#1d2b4f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 250h260v50H0z" fill="#c2590a"/>'], ['#d43d2a', 'I ate its face', '<path d="M40 250q-14-120 90-130 34 4 54 22-26 6-20 30-30 0-22 32 6 16 30 20 4 20 24 26z" fill="#a85a1c"/><path d="M0 250h260v50H0z" fill="#a32515"/>']] },
        { name: 'Nan', slides: [['#1f9d4d', 'How do I post this', '<path d="M60 90h140v210H60z" fill="#1d2b4f"/><path d="M74 108h112v170H74z" fill="#bff0cf"/><path d="M92 300q-10-90 44-96 20 4 14 24l-14 40v32z" fill="#f2b48c"/>'], ['#2f6fd8', 'It is working. Hello Nan here', '<circle cx="130" cy="180" r="84" fill="#f2b48c"/><path d="M46 170q-10-90 84-92 94 2 84 92-20-44-84-46-64 2-84 46z" fill="#e8ecf6"/><g fill="none" stroke="#1d2b4f" stroke-width="6"><circle cx="100" cy="178" r="22"/><circle cx="160" cy="178" r="22"/><path d="M122 178h16"/></g><path d="M106 224q24 18 48 0" stroke="#1d2b4f" stroke-width="6" fill="none" stroke-linecap="round"/>']] },
      ];
      const cube = box.querySelector('.stories-cube'), n = people.length, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let who = 0, slide = 0, face = 0, turn = 0, spent = 0, paused = false, last = 0;

      cube.innerHTML = people.map((p, i) => `<article data-i="${i}" aria-label="${p.name}"><div class="stories-bars">${p.slides.map(() => '<i></i>').join('')}</div><div class="stories-who"><span>${p.name[0]}</span>${p.name}</div><p></p><svg viewBox="0 0 260 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true"></svg></article>`).join('');
      const faces = [...cube.children], seen = people.map(() => 0);

      function fill(i) {
        const [c, line, art] = people[i].slides[seen[i]], el = faces[i];
        el.style.setProperty('--c', c);
        el.querySelector('p').textContent = line;
        el.querySelector('svg').innerHTML = art;
      }
      function step(by) {
        slide += by;
        spent = 0;
        if (slide >= people[who].slides.length || slide < 0) {
          const dir = Math.sign(by);
          face += dir;
          who = ((face % n) + n) % n;
          slide = dir > 0 ? 0 : people[who].slides.length - 1;
        }
        seen[who] = slide;
        fill(who);
        faces.forEach((f, i) => f.setAttribute('aria-hidden', i !== who));
      }
      function draw(now) {
        const dt = Math.min(60, now - last || 0);
        last = now;
        turn += (face - turn) * (calm ? 1 : .14);
        if (!paused && !document.hidden && Math.abs(face - turn) < .05) spent += dt;
        if (spent > length) step(1);
        const half = box.clientWidth / 2;
        cube.style.transform = `translateZ(${-half}px) rotateY(${turn * -90}deg)`;
        faces.forEach((f, i) => {
          // Every person sits on the side of the cube nearest to the one we look at.
          const spot = i + Math.round((turn - i) / n) * n, off = spot - turn;
          f.style.visibility = Math.abs(off) < 1.01 ? 'visible' : 'hidden';
          f.style.transform = `rotateY(${spot * 90}deg) translateZ(${half}px)`;
          f.style.filter = `brightness(${1 - Math.min(1, Math.abs(off)) * .45})`;
          [...f.querySelectorAll('.stories-bars i')].forEach((bar, k) => bar.style.setProperty('--v', k < seen[i] ? 1 : k > seen[i] || i !== who ? 0 : spent / length));
        });
        requestAnimationFrame(draw);
      }
      let from = null;
      cube.addEventListener('pointerdown', (event) => { from = { x: event.clientX, t: performance.now() }; paused = true; });
      addEventListener('pointerup', (event) => {
        if (!from) return;
        const dx = event.clientX - from.x, quick = performance.now() - from.t < 280, box2 = box.getBoundingClientRect();
        paused = false;
        from = null;
        // Swipe changes the person, a quick tap changes the slide, a long press only pauses.
        if (Math.abs(dx) > 45) { slide = dx < 0 ? people[who].slides.length - 1 : 0; step(dx < 0 ? 1 : -1); } else if (quick) step(event.clientX > box2.left + box2.width * .35 ? 1 : -1);
      });
      addEventListener('pointercancel', () => { from = null; paused = false; });
      const [back, next] = box.querySelectorAll('button');
      back.addEventListener('click', () => step(-1));
      next.addEventListener('click', () => step(1));
      box.addEventListener('keydown', (event) => { const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key]; if (by) { event.preventDefault(); step(by); } });
      box.addEventListener('focusin', () => { paused = box.matches(':has(:focus-visible)'); });
      box.addEventListener('focusout', () => { paused = false; });
      people.forEach((_, i) => fill(i));
      step(0);
      requestAnimationFrame(draw);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/story-cube/), see [more components](../README.md) or [everything in the collection](../../README.md)
