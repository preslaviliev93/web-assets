# Editable invoice

Change a line and the totals follow. It prints on one clean page or saves as a PDF.

![Editable invoice preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Libre Franklin.

**Make it yours:** Everything is a real input, so it also posts as a form. The print styles hide the buttons.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400;600;800&amp;display=swap">

<style>
  .invoice {
    width: min(800px, 94vw);
    box-sizing: border-box;
    padding: 36px 44px 30px;
    background: #fff;
    color: #1b1b1b;

    & header { display: flex; justify-content: space-between; align-items: start; margin-bottom: 26px; }
    & h2 { margin: 0; font-size: 46px; font-weight: 800; letter-spacing: -.04em; line-height: 1; }
    & header p { margin: 0; font-size: 16px; line-height: 1.5; text-align: right; }
    & table { width: 100%; border-collapse: collapse; font-size: 17px; font-variant-numeric: tabular-nums; }
    & th { padding: 8px 0; border-bottom: 3px solid; font-size: 15px; font-weight: 600; text-align: right; }
    & th:first-child { text-align: left; }
    & td { height: 50px; border-bottom: 1px solid #dcdcdc; text-align: right; }
    & td:first-child { width: 44%; }
    & td:nth-child(4) { width: 20%; }
    & input { box-sizing: border-box; width: 100%; height: 40px; padding: 0 8px; border: 0; border-radius: 4px; background: none; color: inherit; font: inherit; text-align: right; appearance: textfield; -moz-appearance: textfield; }
    & input::-webkit-inner-spin-button { display: none; }
    & td:first-child input { margin-left: -8px; text-align: left; }
    & input:hover { background: #ffeee6; }
    & input:focus { outline: 2px solid #ff8552; background: #fff; }
    & td:last-child { width: 40px; }
    & td button { width: 36px; height: 36px; border: 0; border-radius: 50%; background: none; color: #6a6a6a; font: inherit; font-size: 21px; cursor: pointer; }
    & td button:hover { background: #ffeee6; color: #1b1b1b; }
    & footer { display: flex; justify-content: space-between; align-items: end; margin-top: 20px; }
    & .invoice-buttons { display: flex; gap: 10px; }
    & .invoice-buttons button { height: 48px; padding: 0 20px; border: 2px solid #1b1b1b; border-radius: 8px; background: #fff; color: inherit; font: inherit; font-size: 16px; font-weight: 600; cursor: pointer; }
    & .invoice-buttons button + button { background: #1b1b1b; color: #fff; }
    & button:focus-visible { outline: 3px solid #ff8552; outline-offset: 2px; }
    & dl { display: grid; grid-template-columns: auto auto; gap: 7px 30px; margin: 0; font-size: 17px; text-align: right; font-variant-numeric: tabular-nums; }
    & dd { margin: 0; }
    & dl .is-total { font-size: 27px; font-weight: 800; }
    @media (max-width: 640px) { padding: 22px 16px; & h2 { font-size: 32px; } & table { font-size: 14px; } & td:first-child { width: 36%; } & input { padding: 0 3px; } & footer { flex-direction: column-reverse; align-items: stretch; gap: 20px; } & dl { justify-content: end; } }
    @media print { width: 100%; & .invoice-buttons, & td button { display: none; } }
  }
</style>

<form class="invoice">
  <header><h2>Invoice 0117</h2><p>Paper Kite Studio<br>For the City Aquarium<br><time></time></p></header>
  <table><thead><tr><th>What</th><th>Hours</th><th>Rate</th><th>Amount</th><th></th></tr></thead><tbody></tbody></table>
  <footer>
    <div class="invoice-buttons"><button type="button" data-add>Add a line</button><button type="button" data-print>Print or save</button></div>
    <dl><dt>Subtotal</dt><dd data-sub></dd><dt>Tax, 20%</dt><dd data-tax></dd><dt class="is-total">To pay</dt><dd class="is-total" data-total></dd></dl>
  </footer>
</form>
<script>
  {
    document.querySelectorAll('.invoice').forEach((form) => {
      const body = form.querySelector('tbody'), tax = 0.2;
      const money = (cents) => (cents / 100).toLocaleString('en', { style: 'currency', currency: 'EUR' });
      form.querySelector('time').textContent = `Due ${new Date(Date.now() + 14 * 864e5).toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' })}`;

      function add(what = '', hours = 1, rate = 60) {
        const row = body.insertRow();
        row.innerHTML = '<td><input name="what" aria-label="What" placeholder="Describe the work"></td><td><input name="hours" type="number" min="0" step="0.25" aria-label="Hours"></td><td><input name="rate" type="number" min="0" step="0.01" aria-label="Rate"></td><td data-amount></td><td><button type="button" aria-label="Remove line">×</button></td>';
        [what, hours, rate].forEach((value, i) => { row.querySelectorAll('input')[i].value = value; });
        return row;
      }
      function update() {
        let sub = 0;
        [...body.rows].forEach((row) => {
          const [, hours, rate] = row.querySelectorAll('input');
          const cents = Math.round(hours.value * rate.value * 100);
          row.querySelector('[data-amount]').textContent = money(cents);
          sub += cents;
        });
        const extra = Math.round(sub * tax);
        form.querySelector('[data-sub]').textContent = money(sub);
        form.querySelector('[data-tax]').textContent = money(extra);
        form.querySelector('[data-total]').textContent = money(sub + extra);
      }
      form.addEventListener('input', update);
      form.addEventListener('submit', (e) => e.preventDefault());
      form.addEventListener('click', ({ target }) => {
        if (target.closest('[data-add]')) add().querySelector('input').focus();
        if (target.closest('[data-print]')) print();
        if (target.closest('td button')) target.closest('tr').remove();
        update();
      });
      add('Jellyfish illustrations', 18, 65);
      add('Animation for the lobby screen', 12.5, 80);
      add('Colour checks at the printer', 3, 50);
      update();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/tables/invoice/), see [more tables](../README.md) or [everything in the collection](../../README.md)
