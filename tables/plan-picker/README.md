# Plan comparison

A pricing table where the whole column lifts when you choose it. The monthly and yearly prices roll over.

![Plan comparison preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Gabarito.

**Make it yours:** Column highlighting is CSS `:has()`. The script only changes the prices.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gabarito:wght@400;600;800&amp;display=swap">

<style>
  .plans {
    --ink: #24123a;
    --pick: #6a35d0;
    width: min(980px, 94vw);
    color: var(--ink);
    font-size: 18px;

    & * { box-sizing: border-box; }
    & .plans-top { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-bottom: 18px; }
    & h2 { margin: 0; font-size: 36px; font-weight: 800; letter-spacing: -.01em; }
    & .plans-period { display: flex; padding: 5px; border-radius: 99px; background: #fff; }
    & .plans-period label { padding: 10px 20px; border-radius: 99px; cursor: pointer; }
    & .plans-period label:has(:checked) { background: var(--ink); color: #fff; }
    & .plans-period input { position: absolute; opacity: 0; }
    & label:has(:focus-visible) { outline: 3px solid var(--pick); outline-offset: 2px; }

    & .plans-scroll { position: relative; overflow-x: auto; margin: 0 -10px; padding: 14px 10px; }
    & table { width: 100%; min-width: 760px; table-layout: fixed; border-collapse: separate; border-spacing: 0; background: #fff; border-radius: 20px; }
    & th, & td { padding: 14px 20px; text-align: center; border-top: 1px solid #ece6f3; transition: background .2s, color .2s; }
    & tbody th { text-align: left; font-weight: 400; }
    & thead :is(th, td) { padding: 24px 20px 18px; border: 0; }
    & thead td { text-align: left; vertical-align: bottom; color: #6b5a80; }
    & .plans-name { display: block; font-size: 22px; font-weight: 600; }
    & .plans-price { display: flex; justify-content: center; align-items: baseline; gap: 4px; height: 54px; font-size: 46px; font-weight: 800; overflow: hidden; font-variant-numeric: tabular-nums; }
    & .plans-price small { font-size: 16px; font-weight: 400; }
    & tfoot :is(th, td) { padding: 18px 20px 22px; }
    & .plans-choose { display: block; padding: 13px 0; border: 2px solid var(--ink); border-radius: 12px; font-weight: 600; cursor: pointer; }
    & .plans-choose:hover { background: #f1eafd; }
    & .plans-choose input { position: absolute; opacity: 0; }
    & .plans-choose::before { content: "Choose"; }
    & .plans-choose:has(:checked)::before { content: "Selected"; }
    & .plans-no { color: #6b5a80; }

    /* Paint the chosen column. */
    &:has([value="2"]:checked) :is(td, th):nth-child(2),
    &:has([value="3"]:checked) :is(td, th):nth-child(3),
    &:has([value="4"]:checked) :is(td, th):nth-child(4) {
      background: var(--pick);
      color: #fff;
      border-color: #ffffff30;
      & .plans-choose { border-color: #fff; background: #fff; color: var(--pick); }
      & .plans-no { color: #dccbff; }
    }
    &:has([value="2"]:checked) thead :nth-child(2):is(th),
    &:has([value="3"]:checked) thead :nth-child(3):is(th),
    &:has([value="4"]:checked) thead :nth-child(4):is(th) { border-radius: 18px 18px 0 0; box-shadow: 0 -12px 0 var(--pick); }
    &:has([value="2"]:checked) tfoot :nth-child(2):is(td),
    &:has([value="3"]:checked) tfoot :nth-child(3):is(td),
    &:has([value="4"]:checked) tfoot :nth-child(4):is(td) { border-radius: 0 0 18px 18px; box-shadow: 0 12px 0 var(--pick); }
  }
  @media (prefers-reduced-motion: reduce) { .plans * { transition: none !important; } }
</style>

<section class="plans">
  <div class="plans-top">
    <h2>Pick a desk</h2>
    <div class="plans-period" role="radiogroup" aria-label="Billing period">
      <label><input type="radio" name="period" value="month" checked>Monthly</label>
      <label><input type="radio" name="period" value="year">Yearly, 2 months free</label>
    </div>
  </div>
  <div class="plans-scroll">
    <table>
      <thead><tr>
        <td>Prices per person</td>
        <th scope="col"><span class="plans-name">Drop-in</span><span class="plans-price" data-month="90" data-year="75"></span></th>
        <th scope="col"><span class="plans-name">Resident</span><span class="plans-price" data-month="240" data-year="200"></span></th>
        <th scope="col"><span class="plans-name">Studio</span><span class="plans-price" data-month="420" data-year="350"></span></th>
      </tr></thead>
      <tbody>
        <tr><th scope="row">Days a week</th><td>2</td><td>Every day</td><td>Every day</td></tr>
        <tr><th scope="row">Your own desk</th><td class="plans-no">No, sit anywhere</td><td>Yes</td><td>Yes, with a door</td></tr>
        <tr><th scope="row">Meeting room</th><td>1 hour</td><td>8 hours</td><td>No limit</td></tr>
        <tr><th scope="row">Guests</th><td class="plans-no">None</td><td>2 a week</td><td>10 a week</td></tr>
        <tr><th scope="row">Opening hours</th><td>8:00 to 18:00</td><td>Day and night</td><td>Day and night</td></tr>
      </tbody>
      <tfoot><tr>
        <td></td>
        <td><label class="plans-choose"><input type="radio" name="plan" value="2" aria-label="Drop-in"></label></td>
        <td><label class="plans-choose"><input type="radio" name="plan" value="3" aria-label="Resident" checked></label></td>
        <td><label class="plans-choose"><input type="radio" name="plan" value="4" aria-label="Studio"></label></td>
      </tr></tfoot>
    </table>
  </div>
</section>
<script>
  {
    document.querySelectorAll('.plans').forEach((plans) => {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

      function show(period) {
        plans.querySelectorAll('.plans-price').forEach((price, i) => {
          price.innerHTML = `<span>$${price.dataset[period]}</span><small>a month</small>`;
          if (!calm) price.firstChild.animate({ transform: ['translateY(100%)', 'none'] }, { duration: 380, delay: i * 60, easing: 'cubic-bezier(.2, 1.3, .5, 1)', fill: 'backwards' });
        });
      }

      plans.addEventListener('change', (e) => e.target.name === 'period' && show(e.target.value));
      show('month');
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/plan-picker/), see [more tables](../README.md) or [everything in the collection](../../README.md)
