# Radio buttons

Radio buttons on an actual radio. Pick a station and the needle glides across the dial to it.

![Radio buttons preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Yellowtail, Barlow Condensed.

**Make it yours:** Place each station with `--at`, from 0 to 100. It is a real radio group named `station`, so arrow keys tune it.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Yellowtail&amp;family=Barlow+Condensed:wght@500;600&amp;display=swap">

<style>
  .tuner {
    width: min(760px, 94vw);
    margin: 0;
    padding: 0;
    border: 0;
    color: #fff2d8;
    font: 600 21px/1.2 "Barlow Condensed", "Arial Narrow", sans-serif;

    & .tuner-body { position: relative; display: grid; grid-template-columns: 210px 1fr; gap: 30px; padding: 30px; border-radius: 34px; background: #8d2b20; box-shadow: inset 0 -12px 0 #6d1d14, 0 18px 0 -4px #b96d0d; }
    & .tuner-body::before { content: ""; position: absolute; left: 60px; right: 60px; top: -40px; height: 40px; box-sizing: border-box; border: 10px solid #6d1d14; border-bottom: 0; border-radius: 18px 18px 0 0; }
    & .tuner-speaker { border-radius: 50%; aspect-ratio: 1; background: radial-gradient(circle, #3a0f0a 0 3px, #0000 4px) 0 0 / 15px 15px, radial-gradient(#d9a04f, #b67c2e); border: 9px solid #ffe0a3; box-sizing: border-box; }
    &.is-playing .tuner-speaker { animation: tuner-thump .35s infinite alternate; }
    & .tuner-dial { position: relative; height: 150px; border-radius: 14px; background: #fff0c7; box-shadow: inset 0 0 0 7px #ffe0a3, inset 0 10px 18px #a0621c66; color: #4e1a10; }
    & .tuner-scale { position: absolute; left: 34px; right: 34px; top: 0; bottom: 0; }
    & .tuner-scale::before { content: ""; position: absolute; left: 0; right: 0; bottom: 24px; height: 20px; background: repeating-linear-gradient(90deg, #4e1a10 0 2px, #0000 2px 5%); border-right: 2px solid; }
    & label { position: absolute; left: calc(var(--at) * 1%); top: var(--row, 26px); padding: 4px 6px; transform: translateX(-50%); white-space: nowrap; cursor: pointer; }
    & label:has(:checked) { color: #d0261a; }
    & label:has(:focus-visible) { outline: 3px solid #d0261a; }
    & input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
    & .tuner-needle { position: absolute; left: calc(var(--to, 10) * 1%); top: 12px; bottom: 12px; width: 5px; margin-left: -2px; border-radius: 3px; background: #e2321f; box-shadow: 3px 0 5px #0003; transition: left .9s cubic-bezier(.4, 0, .2, 1); }
    & legend { padding: 0; font: 40px/1 Yellowtail, "Brush Script MT", cursive; white-space: nowrap; float: left; margin: 20px 0 0; }
    & .tuner-foot { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
    & output { text-align: right; font-size: 20px; font-weight: 500; }
    & .tuner-knob { width: 62px; height: 62px; flex: none; margin-top: 14px; border-radius: 50%; background: linear-gradient(90deg, #0000 46%, #4e1a10 46% 54%, #0000 54%) 50% 0 / 100% 46% no-repeat, #ffe0a3; box-shadow: 0 5px 0 #4e1a10; transform: rotate(calc(var(--to, 10) * 5.4deg - 270deg)); transition: transform .9s cubic-bezier(.4, 0, .2, 1); }
    @media (max-width: 640px) { & .tuner-body { grid-template-columns: 1fr; padding: 22px; gap: 20px; } & .tuner-speaker { width: 130px; justify-self: center; } & label { font-size: 16px; padding: 4px 2px; } & legend { font-size: 27px; } }
  }
  @keyframes tuner-thump { to { transform: scale(1.025); } }
  @media (prefers-reduced-motion: reduce) { .tuner * { animation: none !important; transition: none !important; } }
</style>

<fieldset class="tuner">
  <div class="tuner-body">
    <div class="tuner-speaker"></div>
    <div>
      <div class="tuner-dial"><div class="tuner-scale">
        <span class="tuner-needle"></span>
        <label style="--at: 10"><input type="radio" name="station" value="Harbour Jazz" data-now="Slow Boat, all night">Jazz</label>
        <label style="--at: 28; --row: 60px"><input type="radio" name="station" value="Kitchen News" data-now="The price of onions">News</label>
        <label style="--at: 49"><input type="radio" name="station" value="Garage Hour" data-now="Three chords, no manners">Garage</label>
        <label style="--at: 70; --row: 60px"><input type="radio" name="station" value="Radio Static" data-now="Two hours of rain">Rain</label>
        <label style="--at: 90"><input type="radio" name="station" value="Disco 99" data-now="Glitter Traffic Jam">Disco</label>
      </div></div>
      <div class="tuner-foot"><legend>Pick a station</legend><output>Switched off</output><span class="tuner-knob"></span></div>
    </div>
  </div>
</fieldset>
<script>
  {
    document.querySelectorAll('.tuner').forEach((tuner) => {
      tuner.addEventListener('change', ({ target }) => {
        tuner.style.setProperty('--to', target.parentElement.style.getPropertyValue('--at'));
        tuner.classList.add('is-playing');
        const output = tuner.querySelector('output');
        output.innerHTML = '';
        output.append(target.value, document.createElement('br'), target.dataset.now);
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/fields/radio-tuner/), see [more fields](../README.md) or [everything in the collection](../../README.md)
