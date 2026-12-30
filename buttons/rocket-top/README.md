# Rocket to top

A back to top button that shows how far you have read as fuel, then lights the engine and takes you up.

![Rocket to top preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Righteous, Nunito.

**Make it yours:** Put it at the end of any page. It fills as people scroll, stays hidden near the top and moves focus back with you.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Righteous&amp;family=Nunito:wght@600&amp;display=swap">

<style>
  .rocket {
    position: fixed;
    right: 30px;
    bottom: 26px;
    width: 78px;
    height: 134px;
    padding: 0;
    border: 0;
    background: none;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    translate: 0 60px;
    transition: opacity .25s, translate .35s cubic-bezier(.3, 1.500, .5, 1), visibility 0s .3s;

    &.is-ready { opacity: 1; visibility: visible; translate: 0; transition: opacity .25s, translate .35s cubic-bezier(.3, 1.500, .5, 1); }
    & svg { display: block; width: 100%; height: 100%; overflow: visible; } &:focus-visible { outline: 3px dashed #2a2358; outline-offset: 7px; border-radius: 30px; }
    & .rocket-fire { opacity: 0; transform-origin: 39px 106px; } &:hover .rocket-fire { opacity: 1; animation: rocket-fire .1s infinite alternate; }
    &.is-off { transition: none; } &.is-off .rocket-ship { animation: rocket-fly var(--time, 1.1s) cubic-bezier(.6, 0, .9, .5) forwards; } &.is-off .rocket-fire { opacity: 1; animation: rocket-fire .07s infinite alternate; }
    & .rocket-smoke { opacity: 0; } &.is-off .rocket-smoke circle { animation: rocket-smoke 1.100s ease-out both; } &.is-off .rocket-smoke { opacity: 1; }
  }
  @keyframes rocket-fire { from { transform: scaleY(.7); } to { transform: scaleY(1.35); } }
  @keyframes rocket-fly { 14% { transform: translateY(7px); } 100% { transform: translateY(-115vh); } }
  @keyframes rocket-smoke { from { transform: translateY(0) scale(.3); opacity: .9; } to { transform: translate(var(--x), 12px) scale(1.800); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .rocket { transition: none; } .rocket * { animation: none !important; } }
</style>

<article>
  <h2>How to miss a bus</h2><p>Leave the house at a sensible time. Feel good about it. Walk at the speed of a person who feels good about things.</p>
  <svg viewBox="0 0 520 200" aria-hidden="true"><path d="M0 0h520v200H0z" fill="#ff7f66" /><path d="M0 160h520v40H0z" fill="#2a2358" /><rect x="190" y="50" width="250" height="110" rx="18" fill="#ffd23f" /><path d="M210 70h44v36h-44zM266 70h44v36h-44zM322 70h44v36h-44zM378 70h46v36h-46z" fill="#bfe9ff" /><circle cx="240" cy="162" r="19" fill="#17133a" /><circle cx="390" cy="162" r="19" fill="#17133a" /><path d="M20 160h110M50 130h70M10 100h90" stroke="#fff" stroke-width="7" stroke-linecap="round" /></svg>
  <p>Remember the thing you forgot. It does not matter what it is. It is always small, and always upstairs.</p><p>Run. Not the good kind of running, with shoes made for it. The other kind, with a bag.</p><p>See the bus. Wave at the bus. The driver waves back, because the driver is friendly, and the bus leaves.</p>
  <h2>What you have now</h2><p>Eleven minutes. You have eleven whole minutes that nobody knows about. There is a bench, and a pigeon who has seen all this before.</p><p>Read the timetable as if it were a poem. Notice that the 14 and the 41 never meet. Wonder if they mind.</p>
  <svg viewBox="0 0 520 170" aria-hidden="true"><path d="M0 0h520v170H0z" fill="#59c3d9" /><path d="M0 136h520v34H0z" fill="#2f8a64" /><path d="M150 96h190v13H150zM168 109h12v34h-12zM310 109h12v34h-12zM150 70h190v11H150z" fill="#8a4b2a" /><path d="M380 134q-6-34 20-38 6-16 20-10l12 6-12 6q10 30-20 36z" fill="#7a86a8" /><circle cx="416" cy="92" r="3" fill="#17133a" /></svg>
  <p>The next one comes. You get on. You sit down, a little out of breath, and look for all the world like someone who planned it.</p>
</article>
<button type="button" class="rocket" aria-label="Back to top"><svg viewBox="0 0 78 134" aria-hidden="true"><defs><clipPath id="rocket-in"><path d="M39 0q24 26 24 62 0 24-8 42H23q-8-18-8-42Q15 26 39 0z" /></clipPath></defs><g class="rocket-smoke" fill="#fff"><circle style="--x:-46px;transform-origin:26px 120px" cx="26" cy="120" r="14" /><circle style="--x:-14px;transform-origin:36px 124px" cx="36" cy="124" r="15" /><circle style="--x:20px;transform-origin:46px 124px" cx="46" cy="124" r="15" /><circle style="--x:50px;transform-origin:54px 120px" cx="54" cy="120" r="14" /></g><g class="rocket-ship"><path class="rocket-fire" d="M25 104h28q2 18-14 32-16-14-14-32z" fill="#ff9d1c" /><path d="M16 66Q0 76 0 104l20-8zM62 66q16 10 16 38l-20-8z" fill="#e8344e" /><g clip-path="url(#rocket-in)"><path d="M0 0h78v110H0z" fill="#fff" /><path data-fuel d="M0 0h78v110H0z" fill="#4fbf8b" /><path d="M0 0h78v26H0z" fill="#e8344e" /></g><path d="M39 0q24 26 24 62 0 24-8 42H23q-8-18-8-42Q15 26 39 0z" fill="none" stroke="#2a2358" stroke-width="5" /><circle cx="39" cy="48" r="12" fill="#bfe9ff" stroke="#2a2358" stroke-width="5" /></g></svg></button>
<script>
  {
    document.querySelectorAll('.rocket').forEach((rocket) => {
      const page = document.scrollingElement, fuel = rocket.querySelector('[data-fuel]'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let flying = false;
      function read() {
        const share = page.scrollTop / Math.max(1, page.scrollHeight - page.clientHeight);
        fuel.setAttribute('transform', `translate(0 ${104 - share * 80})`);
        if (!flying) rocket.classList.toggle('is-ready', page.scrollTop > 160);
      }
      rocket.addEventListener('click', () => {
        if (flying) return;
        if (calm) { page.scrollTop = 0; return; }
        flying = true;
        const from = page.scrollTop, length = 1100, start = performance.now();
        rocket.style.setProperty('--time', `${length}ms`);
        rocket.classList.add('is-off');
        requestAnimationFrame(function up(now) {
          // Slow lift-off, then fast, then a soft stop at the top.
          const t = Math.max(0, Math.min(1, (now - start - 250) / (length + 100))), ease = t < .6 ? (t / .6) ** 2.400 * .75 : 1 - (1 - (t - .6) / .4) ** 2 * .25;
          page.scrollTo({ top: from * (1 - ease), behavior: 'instant' });
          if (t < 1) return requestAnimationFrame(up);
          flying = false;
          rocket.classList.remove('is-off', 'is-ready');
          // Keyboard users should continue from the top of the page too.
          document.body.tabIndex = -1;
          document.body.focus({ preventScroll: true });
        });
      });
      addEventListener('scroll', read, { passive: true });
      addEventListener('resize', read);
      read();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/buttons/rocket-top/), see [more buttons](../README.md) or [everything in the collection](../../README.md)
