# Drum machine

Sixteen steps and five sounds made in the browser. Tap or paint a beat, change the tempo and dance on your desk.

![Drum machine preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Rubik.

**Make it yours:** There are no audio files. Each sound is a few lines of Web Audio in `sounds`, ready to be tweaked.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rubik:wght@500;800&amp;display=swap">

<style>
  .beats {
    width: min(840px, 94vw);
    padding: 24px 28px 28px;
    box-sizing: border-box;
    border-radius: 28px;
    background: #ffefc4;
    color: #2d1a47;
    font: 500 18px/1.3 Rubik, "Trebuchet MS", sans-serif;
    box-shadow: 0 14px 0 #0b7d60;

    & header { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 22px; margin-bottom: 20px; }
    & .beats-play { display: grid; place-items: center; width: 70px; height: 70px; padding: 0; border: 0; border-radius: 50%; background: #2d1a47; cursor: pointer; } & .beats-play svg { width: 28px; fill: #ffd23f; } & .beats-play:hover { background: #462a6d; }
    & label { display: flex; align-items: center; gap: 12px; } & input { width: 170px; height: 34px; margin: 0; accent-color: #2d1a47; } & output { font-weight: 800; font-size: 25px; min-width: 3ch; font-variant-numeric: tabular-nums; }
    & .beats-clear { margin-left: auto; padding: 12px 20px; border: 0; border-radius: 30px; background: #f3d68c; color: inherit; font: inherit; cursor: pointer; } & .beats-clear:hover { background: #e9c566; }
    & .beats-grid { display: grid; gap: 9px; touch-action: none; }
    & .beats-row { display: grid; grid-template-columns: 74px repeat(16, 1fr); gap: 7px; align-items: center; font-weight: 800; }
    & .beats-pad { aspect-ratio: 1 / 1.350; padding: 0; border: 0; border-radius: 9px; background: #f3d68c; cursor: pointer; } & .beats-pad:nth-child(8n + 6), & .beats-pad:nth-child(8n + 7), & .beats-pad:nth-child(8n + 8), & .beats-pad:nth-child(8n + 9) { background: #e9c566; } & .beats-pad[aria-pressed="true"] { background: var(--c); } & .beats-pad.is-now { box-shadow: inset 0 0 0 4px #2d1a47; } & .beats-pad.is-hit { animation: beats-hit .22s; }
    & :is(button, input):focus-visible { outline: 3px solid #2d1a47; outline-offset: 2px; }
    @media (max-width: 700px) { padding: 16px 12px; border-radius: 20px; & .beats-row { grid-template-columns: repeat(16, 1fr); gap: 3px; } & .beats-row span { grid-column: 1 / -1; font-size: 15px; } & .beats-pad { border-radius: 5px; aspect-ratio: 1 / 1.800; } & input { width: 100px; } }
  }
  @keyframes beats-hit { 40% { transform: scale(1.25) rotate(5deg); } }
  @media (prefers-reduced-motion: reduce) { .beats .beats-pad.is-hit { animation: none; } }
</style>

<section class="beats" aria-label="Drum machine">
  <header><button type="button" class="beats-play" aria-label="Play"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M7 2l19 12L7 26z" /></svg></button><label>Tempo <input type="range" min="70" max="170" value="112"><output>112</output></label><button type="button" class="beats-clear">Clear</button></header>
  <div class="beats-grid"></div>
</section>
<script>
  {
    document.querySelectorAll('.beats').forEach((box) => {
      let audio, noise;
      const tone = (at, from, to, length, type = 'sine', loud = .8) => { const o = audio.createOscillator(), g = audio.createGain(); o.type = type; o.frequency.setValueAtTime(from, at); o.frequency.exponentialRampToValueAtTime(to, at + length); g.gain.setValueAtTime(loud, at); g.gain.exponentialRampToValueAtTime(.001, at + length); o.connect(g).connect(audio.destination); o.start(at); o.stop(at + length); };
      const hiss = (at, length, high, loud) => { const s = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain(); s.buffer = noise; f.type = 'highpass'; f.frequency.value = high; g.gain.setValueAtTime(loud, at); g.gain.exponentialRampToValueAtTime(.001, at + length); s.connect(f).connect(g).connect(audio.destination); s.start(at, 0, length); };
      const sounds = [
        { name: 'Kick', c: '#ff5a3c', on: [0, 6, 8, 14], play: (t) => tone(t, 160, 42, .32) }, { name: 'Snare', c: '#2f6df0', on: [4, 12], play: (t) => { hiss(t, .18, 1400, .5); tone(t, 210, 120, .12, 'triangle', .4); } }, { name: 'Hat', c: '#0f9d7a', on: [0, 2, 4, 6, 8, 10, 12, 14], play: (t) => hiss(t, .05, 7500, .3) },
        { name: 'Clap', c: '#e0338a', on: [4, 12, 15], play: (t) => { for (const d of [0, .012, .026]) hiss(t + d, .09, 1900, .3); } }, { name: 'Bloop', c: '#8a3fd8', on: [3, 7, 10], play: (t) => tone(t, 420, 860, .14, 'sine', .35) },
      ];
      const $ = (s) => box.querySelector(s), grid = $('.beats-grid'), tempo = $('input');
      let playing = false, step = 0, due = 0, timer;

      grid.innerHTML = sounds.map((s, r) => `<div class="beats-row" style="--c:${s.c}"><span>${s.name}</span>${Array.from({ length: 16 }, (_, i) => `<button type="button" class="beats-pad" data-r="${r}" data-i="${i}" aria-pressed="${s.on.includes(i)}" aria-label="${s.name}, step ${i + 1}"></button>`).join('')}</div>`).join('');
      const pads = sounds.map((_, r) => [...grid.children[r].querySelectorAll('button')]), isOn = (pad) => pad.getAttribute('aria-pressed') === 'true';

      function wake() { // browsers only allow sound after a click
        if (audio) return;
        audio = new AudioContext();
        noise = audio.createBuffer(1, audio.sampleRate / 2, audio.sampleRate);
        const data = noise.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      }
      function show(i) {
        pads.forEach((row) => row.forEach((pad, k) => { pad.classList.toggle('is-now', k === i); pad.classList.toggle('is-hit', k === i && isOn(pad)); }));
      }
      // Sounds are booked a little ahead on the audio clock, so the beat stays steady when the page is busy.
      function plan() {
        while (due < audio.currentTime + .12) {
          const now = step, at = due;
          sounds.forEach((s, r) => { if (isOn(pads[r][now])) s.play(at); });
          setTimeout(() => playing && show(now), Math.max(0, (at - audio.currentTime) * 1000));
          due += 60 / tempo.value / 4;
          step = (step + 1) % 16;
        }
      }
      function toggle() {
        wake();
        audio.resume();
        playing = !playing;
        $('.beats-play').setAttribute('aria-label', playing ? 'Stop' : 'Play');
        $('.beats-play path').setAttribute('d', playing ? 'M4 4h20v20H4z' : 'M7 2l19 12L7 26z');
        clearInterval(timer);
        if (playing) { step = 0; due = audio.currentTime + .06; timer = setInterval(plan, 30); } else show(-1);
      }
      // Press one pad and slide to paint more with the same value.
      let brush = null;
      const paint = (pad) => { if (!pad || isOn(pad) === brush) return; pad.setAttribute('aria-pressed', brush); if (brush && !playing) { wake(); sounds[pad.dataset.r].play(audio.currentTime); } };
      grid.addEventListener('pointerdown', (event) => { const pad = event.target.closest('.beats-pad'); if (pad) { brush = !isOn(pad); paint(pad); } });
      addEventListener('pointermove', (event) => { if (brush !== null) { const pad = document.elementFromPoint(event.clientX, event.clientY)?.closest('.beats-pad'); if (pad && grid.contains(pad)) paint(pad); } });
      for (const name of ['pointerup', 'pointercancel']) addEventListener(name, () => { brush = null; });
      grid.addEventListener('click', (event) => { if (event.detail === 0) { brush = !isOn(event.target); paint(event.target); brush = null; } }); // keyboard
      $('.beats-play').addEventListener('click', toggle);
      $('.beats-clear').addEventListener('click', () => pads.flat().forEach((pad) => pad.setAttribute('aria-pressed', false)));
      tempo.addEventListener('input', () => { $('output').textContent = tempo.value; });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/drum-machine/), see [more components](../README.md) or [everything in the collection](../../README.md)
