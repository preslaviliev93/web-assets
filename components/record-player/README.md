# Record player

A music player with a real turntable. The arm swings onto the record and tracks across it as the song plays.

![Record player preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** The demo plays a silent clock. Put your file in `new Audio('song.mp3')` and use its `currentTime` in place of `position`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .record {
    --wood: #a4502f;
    --ink: #2c1a14;
    display: grid;
    grid-template-columns: 370px 220px;
    gap: 34px;
    align-items: center;
    color: var(--ink);

    & * { box-sizing: border-box; }
    & .record-deck { position: relative; height: 330px; border-radius: 20px; background: var(--wood); box-shadow: inset 0 0 0 9px #00000014, inset 0 3px 0 #ffffff4d, 0 26px 30px -18px #6b3c08; }
    & .record-disc {
      position: absolute;
      left: 24px;
      top: 24px;
      width: 282px;
      height: 282px;
      border-radius: 50%;
      background: radial-gradient(circle, #f4c95d 0 5px, #0000 6px), radial-gradient(circle, #1f8a8c 0 46px, #0000 47px), repeating-radial-gradient(circle, #191414 0 2px, #2b2424 3px 4px);
      box-shadow: 0 0 0 7px #7d3a20;
      animation: record-spin 1.8s linear infinite paused;
    }
    /* Light stays still while the disc turns, so it sits on its own layer. */
    & .record-light { position: absolute; left: 24px; top: 24px; width: 282px; height: 282px; border-radius: 50%; pointer-events: none; background: conic-gradient(from 20deg, #fff0, #ffffff30 8%, #fff0 16% 50%, #ffffff30 58%, #fff0 66%); }
    & .record-disc svg { position: absolute; inset: 0; width: 100%; height: 100%; }
    & .record-arm { position: absolute; right: 22px; top: 20px; width: 60px; height: 250px; transform-origin: 30px 30px; transform: rotate(var(--arm, -6deg)); transition: transform .8s cubic-bezier(.5, 0, .2, 1); }
    &.is-playing .record-disc { animation-play-state: running; }
    &.is-playing.is-settled .record-arm { transition: transform .3s linear; }

    & h2 { margin: 0 0 4px; font-size: 30px; line-height: 1.1; }
    & p { margin: 0 0 24px; font-size: 18px; }
    & input { width: 100%; height: 26px; margin: 0; accent-color: var(--wood); }
    & .record-time { display: flex; justify-content: space-between; font-size: 16px; font-variant-numeric: tabular-nums; }
    & .record-keys { display: flex; align-items: center; gap: 14px; margin-top: 20px; }
    & button { display: grid; place-items: center; width: 50px; height: 50px; padding: 0; border: 3px solid var(--ink); border-radius: 50%; background: none; color: inherit; cursor: pointer; }
    & button svg { width: 24px; fill: currentColor; }
    & button:hover { background: #ffffff70; }
    & .record-play { width: 68px; height: 68px; background: var(--ink); color: #f4c95d; }
    & .record-play:hover { background: var(--wood); border-color: var(--wood); }
    & :focus-visible { outline: 3px solid var(--wood); outline-offset: 3px; }
    @media (max-width: 680px) { grid-template-columns: min(370px, 92vw); }
  }
  @keyframes record-spin { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) { .record .record-disc { animation: none; } }
</style>

<section class="record" aria-label="Music player">
  <div class="record-deck">
    <div class="record-disc"><svg viewBox="0 0 282 282" aria-hidden="true"><defs><path id="record-ring" d="M141 141m-32 0a32 32 0 1 1 64 0a32 32 0 1 1-64 0" /></defs><text font-size="13" fill="#fff" font-weight="700"><textPath href="#record-ring">Side A, The Slow Ferries</textPath></text></svg></div>
    <div class="record-light"></div>
    <svg class="record-arm" viewBox="0 0 60 250" aria-hidden="true"><circle cx="30" cy="30" r="24" fill="#7d3a20" /><circle cx="30" cy="30" r="15" fill="#efe6da" /><path d="M30 30v150l-13 36" fill="none" stroke="#efe6da" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" /><path d="m22 206-14 32 13 6 14-32z" fill="#2c1a14" /></svg>
  </div>
  <div>
    <h2></h2>
    <p></p>
    <input type="range" min="0" step="1" aria-label="Position in song">
    <div class="record-time"><span></span><span></span></div>
    <div class="record-keys">
      <button data-skip="-1" aria-label="Previous song"><svg viewBox="0 0 24 24"><path d="M19 5v14L8 12zM5 5h3v14H5z" /></svg></button>
      <button class="record-play" aria-label="Play"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" /></svg></button>
      <button data-skip="1" aria-label="Next song"><svg viewBox="0 0 24 24"><path d="M5 5v14l11-7zM16 5h3v14h-3z" /></svg></button>
    </div>
  </div>
</section>
<script>
  {
    document.querySelectorAll('.record').forEach((player) => {
      const songs = [['Harbour lights', 214], ['Salt on the window', 187], ['Last bus to Izola', 246]];
      const $ = (selector) => player.querySelector(selector);
      const play = $('.record-play'), bar = $('input');
      const icons = { play: '<path d="M7 4l13 8-13 8z"/>', pause: '<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>' };
      const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
      let track = 0, position = 0, playing = false, last = 0;

      function render() {
        const [name, length] = songs[track];
        $('h2').textContent = name;
        $('p').textContent = 'The Slow Ferries';
        bar.max = length;
        bar.value = position;
        const [now, total] = $('.record-time').children;
        now.textContent = clock(position);
        total.textContent = clock(length);
        // The arm rests at -6 degrees and plays from 13 at the rim to 33 near the label.
        player.style.setProperty('--arm', playing ? `${13 + (position / length) * 20}deg` : '-6deg');
      }

      function setPlaying(on) {
        playing = on;
        last = performance.now();
        player.classList.toggle('is-playing', on);
        player.classList.remove('is-settled');
        if (on) setTimeout(() => player.classList.toggle('is-settled', playing), 850);
        play.setAttribute('aria-label', on ? 'Pause' : 'Play');
        play.firstElementChild.innerHTML = on ? icons.pause : icons.play;
        render();
      }
      function skip(step) { track = (track + step + songs.length) % songs.length; position = 0; render(); }

      play.addEventListener('click', () => setPlaying(!playing));
      player.querySelectorAll('[data-skip]').forEach((b) => b.addEventListener('click', () => skip(Number(b.dataset.skip))));
      bar.addEventListener('input', () => { position = Number(bar.value); render(); });

      setInterval(() => {
        const now = performance.now();
        if (playing) {
          position += (now - last) / 1000;
          if (position >= songs[track][1]) skip(1);
          render();
        }
        last = now;
      }, 250);
      render();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/record-player/), see [more components](../README.md) or [everything in the collection](../../README.md)
