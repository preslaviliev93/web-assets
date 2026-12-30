# Squeezebox accordion

An FAQ that opens and closes like the bellows of a real accordion, with a note for each fold.

![Squeezebox accordion preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Built on native `details`, so it works without JavaScript. The script only adds the notes and closes the others.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .squeeze {
    width: min(660px, 92vw);
    color: #2b0f16;
    filter: drop-shadow(0 16px 14px #8a6a0a59);

    & h2 { margin: 0; padding: 20px 28px; border-radius: 22px 22px 0 0; background: radial-gradient(circle, #f4d35e 4px, #0000 4.5px) calc(100% - 24px) 50% / 19px 19px no-repeat, radial-gradient(circle, #f4d35e 4px, #0000 4.5px) calc(100% - 50px) 50% / 19px 19px no-repeat, radial-gradient(circle, #f4d35e 4px, #0000 4.5px) calc(100% - 76px) 50% / 19px 19px no-repeat, #9b1b30; color: #fff; font-size: 29px; }
    & details { interpolate-size: allow-keywords; }
    & summary { position: relative; display: flex; align-items: center; min-height: 58px; padding: 0 28px; background: linear-gradient(#0000 44%, #0002 50%, #0000 56%), #d64045; color: #fff; font-size: 21px; list-style: none; cursor: pointer; clip-path: polygon(0 0, 100% 0, calc(100% - 12px) 50%, 100% 100%, 0 100%, 12px 50%); }
    & details:nth-of-type(even) summary { background-color: #bf2f3a; }
    & summary::-webkit-details-marker { display: none; }
    & summary:hover { background-color: #e5565a; }
    & summary:focus-visible { outline: 3px solid #fff; outline-offset: -8px; }
    & details::details-content { height: 0; overflow: clip; transition: height .5s cubic-bezier(.3, 1.35, .5, 1), content-visibility .5s allow-discrete; }
    & details[open]::details-content { height: auto; }
    & .squeeze-fold { padding: 20px 40px 24px; background: linear-gradient(90deg, #e8cfae, #fff3dc 5% 95%, #e8cfae); clip-path: polygon(0 0, 100% 0, calc(100% - 9px) 16.6%, 100% 33.3%, calc(100% - 9px) 50%, 100% 66.6%, calc(100% - 9px) 83.3%, 100% 100%, 0 100%, 9px 83.3%, 0 66.6%, 9px 50%, 0 33.3%, 9px 16.6%); }
    & p { margin: 0; font-size: 19px; line-height: 1.55; }
    & .squeeze-end { height: 42px; border-radius: 0 0 22px 22px; background: repeating-linear-gradient(90deg, #fff 0 32px, #2b0f16 32px 34px) 28px 0 / calc(100% - 56px) 28px no-repeat, #9b1b30; }
  }
  @media (prefers-reduced-motion: reduce) { .squeeze details::details-content { transition: none; } }
</style>

<div class="squeeze">
  <h2>Accordion lessons</h2>
  <details name="squeeze" open><summary>Do I need my own accordion?</summary><div class="squeeze-fold"><p>Not for the first month. We have eight to borrow, including a small red one that everybody wants. After that, a used one costs about as much as a decent bicycle.</p></div></details>
  <details name="squeeze"><summary>Will my neighbours hate me?</summary><div class="squeeze-fold"><p>For six weeks, perhaps. Then you will know a waltz, and people forgive a lot for a waltz.</p></div></details>
  <details name="squeeze"><summary>How long until I can play a song?</summary><div class="squeeze-fold"><p>One evening for the right hand. Two weeks until the left hand agrees to join in.</p></div></details>
  <details name="squeeze"><summary>Is it heavy?</summary><div class="squeeze-fold"><p>A full-size one weighs nine kilos. You sit down, it sits on your knee, and you both get used to it.</p></div></details>
  <div class="squeeze-end"></div>
</div>
<script>
  {
    document.querySelectorAll('.squeeze').forEach((box) => {
      const folds = [...box.querySelectorAll('details')], notes = [261.63, 329.63, 392, 523.25];
      let audio;
      folds.forEach((fold, i) => fold.querySelector('summary').addEventListener('click', () => {
        // Two slightly different reeds make the wobbly accordion sound.
        try {
          audio ??= new AudioContext();
          const now = audio.currentTime, gain = audio.createGain();
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(0.045, now + 0.08);
          gain.gain.linearRampToValueAtTime(0, now + 0.55);
          gain.connect(audio.destination);
          [0, 9].forEach((detune) => { const reed = audio.createOscillator(); reed.type = 'sawtooth'; reed.frequency.value = notes[i % notes.length] * (fold.open ? 0.75 : 1); reed.detune.value = detune; reed.connect(gain); reed.start(now); reed.stop(now + 0.6); });
        } catch { /* Silent is fine too. */ }
        // Older browsers ignore the shared name, so close the others here.
        if (!fold.open) folds.forEach((other) => { if (other !== fold) other.open = false; });
      }));
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/squeezebox/), see [more components](../README.md) or [everything in the collection](../../README.md)
