# Signature pad

Sign with a mouse, finger or pen. Quick strokes run thin and slow ones thick, like real ink.

![Signature pad preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** `pad.toDataURL()` gives you a transparent PNG. The saved image goes into the hidden input named `signature`.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .sign {
    width: min(600px, 92vw);
    padding: 24px 28px;
    box-sizing: border-box;
    border-radius: 6px;
    background: #fff;
    color: #251c3f;
    box-shadow: 0 24px 34px -18px #2c1f57cc;

    & p { margin: 0 0 4px; font-size: 19px; line-height: 1.45; }
    & .sign-area { position: relative; }
    & canvas { position: relative; display: block; width: 100%; height: 210px; touch-action: none; cursor: crosshair; }
    & .sign-area::before { content: "×"; position: absolute; left: 4px; bottom: 44px; font-size: 27px; }
    & .sign-area::after { content: ""; position: absolute; left: 0; right: 0; bottom: 42px; border-bottom: 2px solid #251c3f; }
    & .sign-row { display: flex; align-items: center; gap: 12px; }
    & output { margin-right: auto; font-size: 17px; color: #5f5680; }
    & button { height: 46px; padding: 0 20px; border: 2px solid #251c3f; border-radius: 6px; background: #fff; color: inherit; font: inherit; font-size: 18px; cursor: pointer; }
    & button[data-save] { background: #251c3f; color: #fff; }
    & button:disabled { opacity: .4; cursor: default; }
    & button:focus-visible { outline: 3px solid #8e7cc3; outline-offset: 3px; }
  }
</style>

<div class="sign">
  <p>I have read the house rules and will water the plants.</p>
  <div class="sign-area"><canvas aria-label="Sign here"></canvas></div>
  <div class="sign-row"><output>Sign above the line</output><button type="button" data-undo disabled>Undo</button><button type="button" data-save disabled>Save</button></div>
  <input type="hidden" name="signature">
</div>
<script>
  {
    document.querySelectorAll('.sign').forEach((form) => {
      const pad = form.querySelector('canvas'), ctx = pad.getContext('2d');
      const undo = form.querySelector('[data-undo]'), save = form.querySelector('[data-save]'), output = form.querySelector('output');
      let strokes = [], current = null;

      function segment(a, b, c) {
        // Curves run through the midpoints, which hides the corners between samples.
        ctx.lineWidth = b.w;
        ctx.beginPath();
        ctx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
        ctx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
        ctx.stroke();
      }
      function redraw() {
        pad.width = pad.clientWidth * devicePixelRatio;
        pad.height = pad.clientHeight * devicePixelRatio;
        ctx.scale(devicePixelRatio, devicePixelRatio);
        ctx.strokeStyle = ctx.fillStyle = '#1b2a6b';
        ctx.lineCap = 'round';
        strokes.forEach((s) => s.forEach((p, i) => i > 1 && segment(s[i - 2], s[i - 1], p)));
      }
      function state() { undo.disabled = save.disabled = !strokes.length; output.textContent = strokes.length ? '' : 'Sign above the line'; }

      function sample(e) {
        const box = pad.getBoundingClientRect(), last = current.at(-1);
        const p = { x: e.clientX - box.left, y: e.clientY - box.top, t: e.timeStamp, w: 3.4 };
        if (last) {
          const speed = Math.hypot(p.x - last.x, p.y - last.y) / Math.max(1, p.t - last.t);
          const goal = e.pointerType === 'pen' && e.pressure ? 1 + e.pressure * 5 : Math.max(1.3, 5 - speed * 2.6);
          p.w = last.w + (goal - last.w) * 0.3;
        }
        current.push(p);
        if (current.length > 2) segment(...current.slice(-3));
      }
      pad.addEventListener('pointerdown', (e) => { pad.setPointerCapture(e.pointerId); current = []; strokes.push(current); sample(e); });
      pad.addEventListener('pointermove', (e) => { if (current) (e.getCoalescedEvents?.() ?? [e]).forEach(sample); });
      ['pointerup', 'pointercancel'].forEach((type) => pad.addEventListener(type, () => { if (current && current.length < 3) strokes.pop(); current = null; state(); }));

      undo.addEventListener('click', () => { strokes.pop(); redraw(); state(); });
      save.addEventListener('click', () => { form.querySelector('input').value = pad.toDataURL(); output.textContent = 'Saved. Thank you.'; });
      new ResizeObserver(redraw).observe(pad);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/signature-pad/), see [more fields](../README.md) or [everything in the collection](../../README.md)
