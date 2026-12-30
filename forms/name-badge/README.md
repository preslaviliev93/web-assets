# Name badge

An event sign-up that writes your badge while you type. The badge hangs from a lanyard and swings with every key.

![Name badge preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Bagel Fat One, Space Grotesk.

**Make it yours:** Add your own colours as radio inputs with a `--c` value. Long names shrink to fit on their own.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bagel+Fat+One&amp;family=Space+Grotesk:wght@500;700&amp;display=swap">

<style>
  .badge {
    --c: #ff5d5d;
    display: grid;
    grid-template-columns: 1fr 330px;
    align-items: center;
    gap: 70px;
    width: min(830px, 90vw);
    min-height: 600px;
    color: #fff;
    font: 500 18px/1.4 "Space Grotesk", "Trebuchet MS", sans-serif;

    & h2 { margin: 0 0 8px; font: 45px/1.02 "Bagel Fat One", "Arial Black", sans-serif; }
    & .badge-fields { display: grid; gap: 14px; }
    & .badge-fields > label { display: grid; gap: 6px; }
    & [type="text"] { padding: 8px 0 10px; border: 0; border-bottom: 3px solid #5a5a75; background: none; color: #fff; font: inherit; font-size: 22px; outline: none; }
    & [type="text"]:focus { border-color: var(--c); }
    & fieldset { display: flex; gap: 12px; margin: 0; padding: 0; border: 0; }
    & legend { margin-bottom: 9px; padding: 0; }
    & fieldset label { position: relative; width: 44px; height: 44px; border-radius: 50%; background: var(--c); }
    & fieldset input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
    & fieldset label:has(:checked) { box-shadow: 0 0 0 4px #1c1c28, 0 0 0 7px #fff; }
    & fieldset label:has(:focus-visible) { outline: 3px dashed #fff; outline-offset: 9px; }
    & button { justify-self: start; margin-top: 8px; padding: 15px 28px; border: 0; border-radius: 40px; background: #fff; color: #1c1c28; font: inherit; font-weight: 700; cursor: pointer; }
    & button:focus-visible { outline: 4px solid var(--c); outline-offset: 3px; }
    & .badge-hang { position: relative; align-self: start; transform-origin: 50% -60px; padding-top: 190px; }
    & .badge-hang::before { content: ""; position: absolute; left: 50%; top: -80px; height: 252px; width: 118px; margin-left: -59px; clip-path: polygon(0 0, 24% 0, 60% 100%, 40% 100%, 76% 0, 100% 0, 60% 100%, 40% 100%); background: var(--c); }
    & .badge-hang::after { content: ""; position: absolute; left: 50%; top: 163px; width: 34px; height: 38px; margin-left: -17px; border-radius: 7px; background: #c9ccd8; }
    & .badge-card { position: relative; overflow: hidden; height: 330px; padding: 104px 22px 20px; box-sizing: border-box; border-radius: 20px; background: linear-gradient(var(--c) 0 82px, #fff 82px); color: #1c1c28; text-align: center; }
    & .badge-card::before { content: "Hello, I am"; position: absolute; inset: 38px 0 auto; color: #1c1c28; font-weight: 700; font-size: 20px; }
    & .badge-name { display: grid; place-items: center; height: 88px; font: 60px/1 "Bagel Fat One", "Arial Black", sans-serif; overflow-wrap: anywhere; }
    & .badge-job { min-height: 1.4em; font-size: 20px; }
    & .badge-ask { position: absolute; inset: auto 0 0; padding: 14px 18px; background: #f0f0f5; }
    @media (max-width: 760px) { grid-template-columns: 1fr; gap: 6px; & .badge-hang { order: -1; width: 270px; margin: auto; padding-top: 90px; } & .badge-hang::before { top: -180px; } & .badge-hang::after { top: 64px; } & .badge-card { height: 290px; } & h2 { margin-top: 24px; font-size: 34px; } padding-bottom: 30px; }
  }
</style>

<form class="badge">
  <div class="badge-fields">
    <h2>Make your badge</h2>
    <label>Name<input type="text" name="name" maxlength="22" autocomplete="off" required></label>
    <label>What do you do?<input type="text" name="job" maxlength="30" autocomplete="off"></label>
    <label>Ask me about<input type="text" name="ask" maxlength="34" autocomplete="off"></label>
    <fieldset><legend>Colour</legend>
      <label style="--c: #ff5d5d"><input type="radio" name="colour" value="#ff5d5d" aria-label="Red" checked></label><label style="--c: #ffc531"><input type="radio" name="colour" value="#ffc531" aria-label="Yellow"></label><label style="--c: #4bd6a0"><input type="radio" name="colour" value="#4bd6a0" aria-label="Green"></label><label style="--c: #6fb7ff"><input type="radio" name="colour" value="#6fb7ff" aria-label="Blue"></label><label style="--c: #d58bff"><input type="radio" name="colour" value="#d58bff" aria-label="Purple"></label>
    </fieldset>
    <button>Print my badge</button>
  </div>
  <div class="badge-hang" aria-hidden="true"><div class="badge-card"><div class="badge-name"></div><div class="badge-job"></div><div class="badge-ask"></div></div></div>
</form>
<script>
  {
    document.querySelectorAll('.badge').forEach((form) => {
      const hang = form.querySelector('.badge-hang'), name = form.querySelector('.badge-name');
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let angle = 0, speed = 0, running = 0;

      function swing() {
        speed = (speed - angle * .018) * .972;
        angle += speed;
        hang.style.transform = `rotate(${angle}deg)`;
        running = Math.abs(speed) + Math.abs(angle) > .02 ? requestAnimationFrame(swing) : 0;
      }
      function push(force) {
        if (calm) return;
        speed += force * (speed < 0 ? -1 : 1);
        running ||= requestAnimationFrame(swing);
      }
      function draw() {
        const data = Object.fromEntries(new FormData(form));
        form.style.setProperty('--c', data.colour);
        name.textContent = data.name || 'You';
        name.style.fontSize = '';
        let size = 60;
        while (size > 20 && (name.scrollWidth > name.clientWidth || name.scrollHeight > 92)) name.style.fontSize = `${size -= 3}px`;
        form.querySelector('.badge-job').textContent = data.job;
        form.querySelector('.badge-ask').textContent = data.ask ? `Ask me about ${data.ask}` : 'Ask me anything';
      }
      form.addEventListener('input', () => { draw(); push(.13); });
      hang.addEventListener('pointerenter', () => push(.5));
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        // Send new FormData(form) to your server here.
        form.querySelector('button').textContent = 'Pick it up at the door';
        push(1.1);
      });
      draw();
      document.fonts?.ready.then(draw);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/name-badge/), see [more forms](../README.md) or [everything in the collection](../../README.md)
