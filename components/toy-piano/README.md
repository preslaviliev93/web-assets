# Toy piano

A playable piano for mouse, touch and keyboard. It can play you a tune and light up the keys.

![Toy piano preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Notes are made with the Web Audio API. Write your own tune in the `tune` list as note numbers and beats.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .piano {
    width: min(780px, 94vw);
    padding: 22px 26px 0;
    box-sizing: border-box;
    border-radius: 26px 26px 10px 10px;
    background: #6a4fd8;
    color: #fff;
    box-shadow: inset 0 6px 0 #9780f2, 0 30px 30px -18px #7a2f6a80;
    user-select: none;
    -webkit-user-select: none;

    & header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; font-size: 25px; }
    & header button { height: 48px; padding: 0 22px; border: 0; border-radius: 99px; background: #ffd84d; color: #3a2494; font: inherit; font-size: 18px; cursor: pointer; }
    & .piano-keys { position: relative; display: flex; height: 312px; padding: 0 8px; border-radius: 10px 10px 0 0; background: #2d1a78; touch-action: none; }
    & .piano-keys button { position: relative; padding: 0; border: 0; font: inherit; cursor: pointer; }
    & .is-white { flex: 1; min-width: 0; margin: 10px 2px 0; border-radius: 0 0 11px 11px; background: linear-gradient(#e9e2f5, #fff 12%); color: #6a4fd8; box-shadow: 0 9px 0 #c6b9e6; height: 280px; }
    & .is-white span { position: absolute; left: 0; right: 0; bottom: 15px; font-size: 18px; }
    & .is-black { z-index: 1; flex: 0 0 7%; margin: 10px -3.500% 0; height: 176px; border-radius: 0 0 8px 8px; background: linear-gradient(#4a4164, #1b142e); box-shadow: 0 7px 0 #0d0818; }
    & .is-black span { position: absolute; left: 0; right: 0; bottom: 12px; color: #cfc4ee; font-size: 14px; }
    & .is-white.is-down { transform: translateY(7px); box-shadow: 0 2px 0 #c6b9e6; background: var(--c); color: #2d1a78; }
    & .is-black.is-down { transform: translateY(5px); box-shadow: 0 2px 0 #0d0818; background: var(--c); }
    & button:focus-visible { outline: 3px solid #ffd84d; outline-offset: 2px; }
    @media (max-width: 560px) { padding: 16px 12px 0; & .piano-keys { height: 232px; padding: 0 3px; } & .is-white { height: 200px; margin-inline: 1px; } & .is-black { height: 124px; } & .piano-keys span { display: none; } }
  }
</style>

<div class="piano">
  <header><span>Tiny grand</span><button type="button">Play a tune</button></header>
  <div class="piano-keys" role="group" aria-label="Piano keys"></div>
</div>
<script>
  {
    document.querySelectorAll('.piano').forEach((piano) => {
      const keys = piano.querySelector('.piano-keys'), button = piano.querySelector('header button');
      const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
      const letters = 'awsedftgyhujkolp;'; // computer keys, left to right
      // Beethoven's Ode to Joy: [note, beats]
      const tune = [[4, 1], [4, 1], [5, 1], [7, 1], [7, 1], [5, 1], [4, 1], [2, 1], [0, 1], [0, 1], [2, 1], [4, 1], [4, 1.5], [2, 0.5], [2, 2]];
      let audio, held = null, playing = 0;

      keys.innerHTML = Array.from({ length: 17 }, (_, n) => {
        const name = names[n % 12];
        return `<button type="button" class="${name.includes('#') ? 'is-black' : 'is-white'}" data-n="${n}" style="--c:hsl(${n * 22} 90% 68%)" aria-label="${name}"><span>${letters[n].toUpperCase()}</span></button>`;
      }).join('');
      const key = (n) => keys.children[n];

      function sound(n) {
        try {
          audio ??= new AudioContext();
          audio.resume();
          const now = audio.currentTime, out = audio.createGain();
          out.gain.setValueAtTime(0.0001, now);
          out.gain.exponentialRampToValueAtTime(0.22, now + 0.008);
          out.gain.exponentialRampToValueAtTime(0.0001, now + 1.3);
          out.connect(audio.destination);
          // A few overtones make it sound like a small metal bar.
          [[1, 1], [2, 0.35], [3.98, 0.16]].forEach(([times, level]) => {
            const tone = audio.createOscillator(), gain = audio.createGain();
            tone.type = 'triangle'; tone.frequency.value = 261.63 * 2 ** (n / 12) * times; gain.gain.value = level;
            tone.connect(gain).connect(out); tone.start(now); tone.stop(now + 1.4);
          });
        } catch { /* The keys still move without sound. */ }
      }
      function press(n) { if (!key(n) || key(n).classList.contains('is-down')) return; key(n).classList.add('is-down'); piano.dataset.last = n; sound(n); }
      function release(n) { key(n)?.classList.remove('is-down'); }

      keys.addEventListener('pointerdown', (e) => { const k = e.target.closest('[data-n]'); if (!k) return; held = k.dataset.n; press(held); e.target.releasePointerCapture?.(e.pointerId); });
      keys.addEventListener('pointermove', (e) => { // slide along the keys
        if (held === null) return;
        const k = document.elementFromPoint(e.clientX, e.clientY)?.closest('.piano-keys [data-n]');
        if (k && k.dataset.n !== held) { release(held); held = k.dataset.n; press(held); }
      });
      ['pointerup', 'pointercancel'].forEach((type) => addEventListener(type, () => { if (held !== null) release(held); held = null; }));
      keys.addEventListener('click', (e) => { if (e.detail === 0) { const n = e.target.closest('[data-n]').dataset.n; press(n); setTimeout(release, 160, n); } });
      addEventListener('keydown', (e) => { if (e.repeat || e.ctrlKey || e.metaKey || e.target.matches('input, textarea')) return; const n = letters.indexOf(e.key.toLowerCase()); if (n >= 0) press(n); });
      addEventListener('keyup', (e) => { const n = letters.indexOf(e.key.toLowerCase()); if (n >= 0) release(n); });

      button.addEventListener('click', async () => {
        const run = ++playing, stop = button.textContent === 'Stop';
        button.textContent = stop ? 'Play a tune' : 'Stop';
        if (stop) return;
        for (const [n, beats] of tune) {
          if (run !== playing) return;
          press(n);
          await new Promise((done) => setTimeout(done, beats * 340 - 60));
          release(n);
          await new Promise((done) => setTimeout(done, 60));
        }
        if (run === playing) button.textContent = 'Play a tune';
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/toy-piano/), see [more components](../README.md) or [everything in the collection](../../README.md)
