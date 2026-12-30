# Spotlight tour

A guided tour that turns the lights off and shines a torch on one thing at a time, with a small guide holding it.

![Spotlight tour preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Onest.

**Make it yours:** Give any element a `data-tour` text and a `data-tour-title`. The tour visits them in the order they appear.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@500;800&amp;display=swap">

<style>
  .tour {
    position: relative;
    min-height: 100vh;
    overflow: hidden;
    background: #fff;
    color: #1b2340;
    font: 500 17px/1.45 Onest, "Trebuchet MS", sans-serif;

    & .tour-hole { position: absolute; z-index: 10; border-radius: 22px; box-shadow: 0 0 0 5px #ffe45c, 0 0 0 3000px #161b45e0; transition: left .45s, top .45s, width .45s, height .45s, border-radius .45s; pointer-events: none; }
    & .tour-note { position: absolute; z-index: 11; width: 300px; max-width: calc(100vw - 24px); box-sizing: border-box; padding: 20px 22px; border-radius: 20px; background: #ffe45c; transition: left .45s, top .45s; } & .tour-note h2 { margin: 0; font-size: 23px; font-weight: 800; line-height: 1.15; } & .tour-note p { margin: 7px 0 15px; }
    & .tour-nav { display: flex; gap: 9px; align-items: center; } & .tour-nav span { margin-right: auto; font-weight: 800; white-space: nowrap; }
    & .tour-note button, & .tour-start { padding: 10px 17px; border: 0; border-radius: 12px; background: #1b2340; color: #fff; font: inherit; font-weight: 800; cursor: pointer; } & .tour-note button[data-end] { background: #0000; color: inherit; padding: 10px 6px; } & button:focus-visible { outline: 3px solid #ff4e6a; outline-offset: 3px; }
    & .tour-guide { position: absolute; z-index: 12; width: 82px; height: 82px; transition: left .5s cubic-bezier(.4, 1.300, .6, 1), top .5s cubic-bezier(.4, 1.300, .6, 1); pointer-events: none; overflow: visible; }
    &:not(.is-on) :is(.tour-hole, .tour-note, .tour-guide) { display: none; }
    & .tour-app { display: grid; grid-template-columns: 200px 1fr; min-height: 100vh; } & nav { padding: 28px 20px; background: #dff4e6; } & nav b { display: block; margin-bottom: 24px; font-size: 25px; font-weight: 800; } & nav a { display: block; padding: 10px 13px; margin: 0 -8px; color: inherit; text-decoration: none; border-radius: 11px; } & nav a:first-of-type { background: #fff; font-weight: 800; }
    & .tour-main { padding: 26px 30px; display: grid; align-content: start; gap: 20px; } & .tour-bar { display: flex; gap: 14px; align-items: center; } & .tour-bar input { flex: 1; min-width: 0; padding: 13px 18px; border: 2px solid #cdd8ea; border-radius: 14px; font: inherit; } & .tour-add { width: 50px; height: 50px; border: 0; border-radius: 50%; background: #ff4e6a; color: #fff; font: 800 28px/1 Onest, sans-serif; }
    & .tour-beds { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; } & .tour-bed { border-radius: 18px; overflow: hidden; background: #f2f6ff; } & .tour-bed svg { display: block; width: 100%; } & .tour-bed div { padding: 11px 15px 14px; } & .tour-bed b { display: block; font-weight: 800; } & .tour-week { display: flex; gap: 8px; padding: 17px; border-radius: 18px; background: #dbeeff; } & .tour-week i { flex: 1; height: calc(24px + var(--h) * 1px); align-self: end; border-radius: 8px; background: #3f8cf0; }
    @media (max-width: 700px) { & .tour-app { grid-template-columns: minmax(0, 1fr); align-content: start; } & nav { display: flex; gap: 6px; padding: 14px 12px; align-items: center; } & nav b { margin: 0 8px 0 0; font-size: 20px; } & nav a { margin: 0; padding: 8px 10px; } & .tour-main { grid-template-columns: minmax(0, 1fr); padding: 18px 14px; } & .tour-beds { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; font-size: 14px; } & .tour-bed div { padding: 9px 9px 11px; } & .tour-guide { width: 60px; height: 60px; } }
    @media (prefers-reduced-motion: reduce) { & * { transition: none !important; } }
  }
</style>

<section class="tour">
  <div class="tour-app">
    <nav data-tour-title="Your garden map" data-tour="Beds, tasks and the seed box all live here. Beds is where you will spend your summer."><b>Allotment</b><a href="#beds">Beds</a><a href="#tasks">Tasks</a><a href="#seeds">Seeds</a></nav>
    <div class="tour-main">
      <div class="tour-bar"><input aria-label="Search plants" placeholder="Search 900 plants" data-tour-title="Not sure what that is?" data-tour="Type a colour, a leaf shape or a swear word. We will work out which plant you mean."><button type="button" class="tour-start">Show me around</button><button type="button" class="tour-add" aria-label="Add a bed" data-tour-title="Dig a new bed" data-tour="Give it a size and we will tell you what fits. No spade needed for this part.">+</button></div>
      <div class="tour-beds">
        <div class="tour-bed"><svg viewBox="0 0 200 110" aria-hidden="true"><path d="M0 0h200v110H0z" fill="#a5e0ff" /><path d="M0 78h200v32H0z" fill="#8a5232" /><g fill="#ff8b2b"><path d="M34 66h22l-11 40zM89 66h22l-11 40zM144 66h22l-11 40z" /></g><g stroke="#2f9d4a" stroke-width="7" stroke-linecap="round"><path d="M45 66V36M45 60L32 40M45 60l13-20M100 66V36M100 60L87 40M100 60l13-20M155 66V36M155 60l-13-20M155 60l13-20" /></g></svg><div><b>Carrots</b>Water on Friday</div></div>
        <div class="tour-bed" data-tour-title="One card for each bed" data-tour="The picture grows as your plants do. If it looks sad, so do they."><svg viewBox="0 0 200 110" aria-hidden="true"><path d="M0 0h200v110H0z" fill="#ffe08a" /><path d="M0 88h200v22H0z" fill="#8a5232" /><path d="M60 90V20M140 90V16M60 50q26-6 34 12M140 46q-26-6-34 12" stroke="#2f9d4a" stroke-width="7" fill="none" stroke-linecap="round" /><g fill="#ee3d42"><circle cx="48" cy="44" r="14" /><circle cx="94" cy="72" r="14" /><circle cx="152" cy="42" r="14" /><circle cx="130" cy="72" r="12" /></g></svg><div><b>Tomatoes</b>Tie up today</div></div>
        <div class="tour-bed"><svg viewBox="0 0 200 110" aria-hidden="true"><path d="M0 0h200v110H0z" fill="#ffc2d4" /><path d="M0 84h200v26H0z" fill="#8a5232" /><g fill="#3aa655"><circle cx="56" cy="72" r="26" /><circle cx="144" cy="72" r="26" /></g><g fill="#86d67f"><circle cx="56" cy="72" r="15" /><circle cx="144" cy="72" r="15" /></g></svg><div><b>Cabbages</b>Check for snails</div></div>
      </div>
      <div class="tour-week" role="img" aria-label="Rain this week" data-tour-title="Rain, from the sky" data-tour="We count it, so you do not water twice. Tuesday was a big one."><i style="--h:16"></i><i style="--h:92"></i><i style="--h:40"></i><i style="--h:4"></i><i style="--h:0"></i><i style="--h:28"></i><i style="--h:60"></i></div>
    </div>
  </div>
  <div class="tour-hole"></div>
  <div class="tour-note" role="dialog" aria-modal="true" aria-live="polite"><h2></h2><p></p><div class="tour-nav"><span></span><button type="button" data-end>Skip</button><button type="button" data-next></button></div></div>
  <svg class="tour-guide" viewBox="0 0 82 82" aria-hidden="true"><path d="M20 60q-6-38 21-38t21 38q0 16-21 16T20 60z" fill="#8b5a3c" /><path d="M26 58q-2-26 15-26t15 26q0 12-15 12T26 58z" fill="#e9c9a6" /><circle cx="33" cy="42" r="5" fill="#1b2340" /><circle cx="49" cy="42" r="5" fill="#1b2340" /><circle cx="35" cy="40" r="1.600" fill="#fff" /><circle cx="51" cy="40" r="1.600" fill="#fff" /><ellipse cx="41" cy="50" rx="6" ry="4.500" fill="#ff8fa3" /><circle cx="24" cy="24" r="6" fill="#8b5a3c" /><circle cx="58" cy="24" r="6" fill="#8b5a3c" /><path d="M58 60l16-10" stroke="#8b5a3c" stroke-width="8" stroke-linecap="round" /><path d="M68 44l10 12 4-14-6-6z" fill="#ff4e6a" /></svg>
</section>
<script>
  {
    document.querySelectorAll('.tour').forEach((page) => {
      const $ = (s) => page.querySelector(s), stops = [...page.querySelectorAll('[data-tour]')], note = $('.tour-note'), hole = $('.tour-hole'), guide = $('.tour-guide'), start = $('.tour-start'), app = $('.tour-app');
      let at = -1;

      function place() {
        if (at < 0) return;
        const home = page.getBoundingClientRect(), box = stops[at].getBoundingClientRect(), pad = 8, x = box.left - home.left, y = box.top - home.top;
        Object.assign(hole.style, { left: `${x - pad}px`, top: `${y - pad}px`, width: `${box.width + pad * 2}px`, height: `${box.height + pad * 2}px`, borderRadius: `${Math.min(box.height / 2 + pad, parseFloat(getComputedStyle(stops[at]).borderTopLeftRadius) + pad || 14)}px` });
        // Try right, then below, then above, and stay inside the page.
        const w = note.offsetWidth, h = note.offsetHeight, gap = 26;
        let left = x + box.width + gap, top = y + 10;
        if (left + w > home.width - 8) { left = x + box.width / 2 - w / 2; top = y + box.height + gap; if (top + h > home.height - 8) top = y - h - gap; }
        left = Math.max(12, Math.min(home.width - w - 12, left));
        top = Math.max(12, Math.min(home.height - h - 12, top));
        Object.assign(note.style, { left: `${left}px`, top: `${top}px` });
        Object.assign(guide.style, { left: `${left + w - guide.clientWidth * .8}px`, top: `${top - guide.clientHeight * .78}px` });
      }
      function go(i) {
        at = i < stops.length ? i : -1;
        page.classList.toggle('is-on', at >= 0);
        app.inert = at >= 0;
        if (at < 0) { start.textContent = 'Show me again'; start.focus({ preventScroll: true }); return; }
        note.querySelector('h2').textContent = stops[at].dataset.tourTitle;
        note.querySelector('p').textContent = stops[at].dataset.tour;
        note.querySelector('span').textContent = `${at + 1} of ${stops.length}`;
        $('[data-next]').textContent = at === stops.length - 1 ? 'Start digging' : 'Next';
        note.setAttribute('aria-label', stops[at].dataset.tourTitle);
        place();
        $('[data-next]').focus({ preventScroll: true });
      }
      start.addEventListener('click', () => go(0));
      $('[data-next]').addEventListener('click', () => go(at + 1));
      $('[data-end]').addEventListener('click', () => go(stops.length));
      page.addEventListener('keydown', (event) => {
        if (at < 0) return;
        if (event.key === 'Escape') go(stops.length);
        if (event.key === 'ArrowRight') go(at + 1);
        if (event.key === 'ArrowLeft' && at) go(at - 1);
      });
      new ResizeObserver(place).observe(page);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/spotlight-tour/), see [more components](../README.md) or [everything in the collection](../../README.md)
