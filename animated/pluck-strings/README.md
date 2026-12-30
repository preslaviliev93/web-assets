# Pluck the strings

Six strings that bend, snap back and ring with a real synthesised sound. Strum across them all.

![Pluck the strings preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** The notes are in `notes`. The sound is made in the browser from a burst of noise, so there are no audio files.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .strings { position: relative; overflow: hidden; background: radial-gradient(circle at 62% 50%, #2a120a 0 21vh, #7a3d17 21vh 21.7vh, #f0b35c 21.7vh 23vh, #7a3d17 23vh 23.6vh, #0000 23.7vh), repeating-linear-gradient(2deg, #0000 0 9px, #9b4f1a1f 9px 11px), #dd8a3b; touch-action: none; }
  .strings canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .strings p { position: absolute; left: 34px; bottom: 26px; margin: 0; padding: 9px 15px; border-radius: 8px; background: #2a120a; color: #ffe3bd; font: 18px/1.3 "Trebuchet MS", system-ui, sans-serif; pointer-events: none; }
  .strings:focus-visible { outline: 5px solid #2a120a; outline-offset: -8px; }
</style>

<div class="strings" tabindex="0" role="application" aria-label="Six guitar strings. Press 1 to 6 to pluck them."><canvas></canvas><p>Strum across, or press 1 to 6</p></div>
<script>
  {
    document.querySelectorAll('.strings').forEach((guitar) => {
      const canvas = guitar.querySelector('canvas'), ctx = canvas.getContext('2d');
      const notes = [82.41, 110, 146.83, 196, 246.94, 329.63]; // E A D G B E
      const strings = notes.map((hz, i) => ({ hz, thick: 7.5 - i * 1.05, bend: 0, at: 0.5, speed: 0, grabbed: false }));
      let w, h, audio, last = null;

      function resize() {
        const ratio = Math.min(2, devicePixelRatio);
        w = guitar.clientWidth; h = guitar.clientHeight;
        canvas.width = w * ratio; canvas.height = h * ratio; ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      }
      const top = (i) => h * (0.2 + (i / (strings.length - 1)) * 0.6);

      // Karplus-Strong: a burst of noise goes round a short loop and softens on every pass.
      function sound(string, force) {
        try {
          audio ??= new AudioContext();
          const rate = audio.sampleRate, loop = Math.round(rate / string.hz), buffer = audio.createBuffer(1, rate * 2.2, rate), data = buffer.getChannelData(0);
          for (let i = 0; i < data.length; i++) data[i] = i < loop ? Math.random() * 2 - 1 : (data[i - loop] + data[i - loop + 1]) * 0.4985;
          const source = audio.createBufferSource(), gain = audio.createGain();
          gain.gain.setValueAtTime(0.1 + force * 0.2, audio.currentTime);
          gain.gain.linearRampToValueAtTime(0, audio.currentTime + 2.2);
          source.buffer = buffer; source.connect(gain).connect(audio.destination); source.start();
        } catch { /* No sound on this device. The strings still move. */ }
      }
      function pluck(i, at = 0.55, bend = 26) {
        const s = strings[i];
        s.grabbed = false; s.bend = bend; s.at = at; s.speed = 0; s.since = performance.now(); s.start = Math.abs(bend);
        sound(s, Math.min(1, Math.abs(bend) / 40));
        guitar.dataset.last = i + 1;
      }
      function draw(now) {
        ctx.clearRect(0, 0, w, h);
        ctx.lineCap = 'round';
        strings.forEach((s, i) => {
          const y = top(i), x = s.at * w;
          let bend = s.bend, blur = 0;
          if (!s.grabbed && s.start) {
            const age = (now - s.since) / 1000, power = s.start * Math.exp(-age * (1.5 + i * 0.25));
            bend = power * Math.cos(age * (52 + i * 9)) * Math.sign(s.bend); blur = power;
            if (power < 0.3) { s.start = 0; s.bend = 0; }
          }
          const path = (b, sharp) => { ctx.beginPath(); ctx.moveTo(-10, y); if (sharp) { ctx.lineTo(x, y + b); ctx.lineTo(w + 10, y); } else ctx.quadraticCurveTo(w * 0.5, y + b * 2, w + 10, y); ctx.stroke(); };
          ctx.strokeStyle = '#3b160a40'; ctx.lineWidth = s.thick; ctx.save(); ctx.translate(3, 9); path(bend, s.grabbed); ctx.restore();
          // A fast string looks like a soft band, so draw both edges faintly.
          if (blur > 1) { ctx.strokeStyle = '#ffe9c266'; for (const edge of [-blur, -blur / 2, blur / 2, blur]) path(edge); }
          ctx.strokeStyle = i < 3 ? '#e8c48a' : '#f3f1ec'; path(bend, s.grabbed);
          if (i < 3) { ctx.save(); ctx.strokeStyle = '#a8773a'; ctx.setLineDash([1.5, 3]); ctx.lineCap = 'butt'; path(bend, s.grabbed); ctx.restore(); }
        });
        requestAnimationFrame(draw);
      }

      guitar.addEventListener('pointermove', (e) => {
        const box = guitar.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
        strings.forEach((s, i) => {
          const line = top(i);
          if (s.grabbed) {
            s.bend = y - line; s.at = Math.max(0.04, Math.min(0.96, x / w));
            if (Math.abs(s.bend) > 38) pluck(i, s.at, s.bend); // pulled too far, so it slips off the finger
          } else if (last && (last[1] - line) * (y - line) <= 0 && last[1] !== y) {
            if (Math.abs(y - last[1]) > 26) pluck(i, x / w, (y - last[1]) * 0.5); // a quick strum
            else { s.grabbed = true; s.bend = y - line; s.at = x / w; s.start = 0; }
          }
        });
        last = [x, y];
      });
      guitar.addEventListener('pointerleave', () => { last = null; strings.forEach((s, i) => s.grabbed && pluck(i, s.at, s.bend)); });
      guitar.addEventListener('keydown', (e) => { const i = Number(e.key) - 1; if (strings[i]) pluck(i); });
      guitar.addEventListener('pointerdown', () => { audio ??= new AudioContext(); audio.resume(); });
      new ResizeObserver(resize).observe(guitar);
      resize(); requestAnimationFrame(draw);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/pluck-strings/), see [more animated](../README.md) or [everything in the collection](../../README.md)
