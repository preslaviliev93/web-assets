# Chat form

A contact form that talks. It asks one thing at a time, checks each answer and reads it all back at the end.

![Chat form preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Nunito.

**Make it yours:** Edit the `questions` list: each has a `name`, the text, and either `type` or `choices`. The `done` event carries every answer.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;800&amp;display=swap">

<style>
  .chat {
    display: grid;
    grid-template-rows: auto 1fr auto;
    width: min(480px, 94vw);
    height: 530px;
    overflow: hidden;
    border-radius: 26px;
    background: #dbe5ff;
    color: #101b4d;
    font: 600 17px/1.4 Nunito, "Trebuchet MS", sans-serif;

    & header { display: flex; align-items: center; gap: 13px; padding: 15px 20px; background: #fff; }
    & header svg { width: 52px; flex: none; }
    & header b { display: block; font-size: 20px; font-weight: 800; line-height: 1.2; }
    & ol { display: flex; flex-direction: column; gap: 9px; margin: 0; padding: 20px; overflow-y: auto; list-style: none; }
    & li { max-width: 78%; padding: 11px 16px; border-radius: 19px 19px 19px 5px; background: #fff; align-self: flex-start; animation: chat-pop .28s cubic-bezier(.3, 1.4, .5, 1); transform-origin: 0 100%; overflow-wrap: anywhere; }
    & li.is-mine { align-self: flex-end; border-radius: 19px 19px 5px; background: #2743d2; color: #fff; transform-origin: 100% 100%; }
    & li.is-typing { display: flex; gap: 5px; padding: 17px 18px; }
    & li.is-typing i { width: 8px; height: 8px; border-radius: 50%; background: #8fa0dd; animation: chat-dot .8s infinite alternate; }
    & li.is-typing i:nth-child(2) { animation-delay: .2s; } & li.is-typing i:nth-child(3) { animation-delay: .4s; }
    & form { display: flex; flex-wrap: wrap; gap: 8px; min-height: 52px; padding: 14px; background: #fff; }
    & input { flex: 1; min-width: 0; padding: 0 18px; border: 2px solid #b9c7f5; border-radius: 30px; color: inherit; font: inherit; outline: none; }
    & input:focus { border-color: #2743d2; }
    & button { padding: 12px 20px; border: 0; border-radius: 30px; background: #ffcf33; color: #101b4d; font: inherit; font-weight: 800; cursor: pointer; }
    & button:hover { background: #ffdd66; }
    & button:focus-visible { outline: 3px solid #101b4d; outline-offset: 2px; }
  }
  @keyframes chat-pop { from { opacity: 0; transform: scale(.6); } }
  @keyframes chat-dot { to { transform: translateY(-5px); } }
  @media (prefers-reduced-motion: reduce) { .chat li, .chat li i { animation: none; } }
</style>

<section class="chat" aria-label="Report a leak">
  <header>
    <svg viewBox="0 0 52 52" aria-hidden="true"><path d="M26 3q19 22 19 32a19 16 0 0 1-38 0Q7 25 26 3z" fill="#45b3f2" /><circle cx="19" cy="33" r="3.500" fill="#101b4d" /><circle cx="33" cy="33" r="3.500" fill="#101b4d" /><path d="M20 41q6 5 12 0" fill="none" stroke="#101b4d" stroke-width="3" stroke-linecap="round" /></svg>
    <div><b>Drip</b>Harbour Road Plumbing</div>
  </header>
  <ol aria-live="polite"></ol>
  <form novalidate></form>
</section>
<script>
  {
    document.querySelectorAll('.chat').forEach((chat) => {
      const questions = [
        { name: 'problem', text: 'Hi, I am Drip. What is going on?', choices: ['It is leaking', 'It is blocked', 'It makes a noise'] },
        { name: 'where', text: (a) => `Oh no. Where is it ${a.problem.includes('noise') ? 'coming from' : 'happening'}?`, type: 'text', hint: 'Under the kitchen sink' },
        { name: 'name', text: 'Got it. Who should we ask for?', type: 'text', hint: 'Your name', autocomplete: 'name' },
        { name: 'phone', text: (a) => `Thanks, ${a.name.split(' ')[0]}. What number can we call?`, type: 'tel', hint: 'Phone number', autocomplete: 'tel', wrong: (v) => v.replace(/\D/g, '').length < 7 && 'That looks a bit short for a phone number. Try again?' },
        { name: 'when', text: 'Last one. When can we come over?', choices: ['Right now', 'This afternoon', 'Tomorrow'] },
      ];
      const list = chat.querySelector('ol'), form = chat.querySelector('form'), answers = {};
      const wait = (ms) => new Promise((done) => setTimeout(done, ms));
      let step = 0, started = false;

      function say(text, mine) {
        const item = document.createElement('li');
        item.className = mine ? 'is-mine' : '';
        item.textContent = text;
        list.append(item);
        list.scrollTop = list.scrollHeight;
      }
      async function reply(text) {
        form.inert = true;
        const dots = document.createElement('li');
        dots.className = 'is-typing';
        dots.setAttribute('aria-hidden', 'true');
        dots.innerHTML = '<i></i><i></i><i></i>';
        list.append(dots);
        list.scrollTop = list.scrollHeight;
        await wait(started ? 750 : 0);
        dots.remove();
        say(text);
        form.inert = false;
      }
      async function ask() {
        const question = questions[step];
        form.innerHTML = '';
        if (!question) {
          await reply(`All set. ${answers.problem}, ${answers.where.toLowerCase()}. We will call ${answers.name} on ${answers.phone} and come ${answers.when.toLowerCase()}.`);
          form.innerHTML = '<button type="button">Start again</button>';
          form.firstChild.addEventListener('click', () => { list.innerHTML = ''; step = 0; ask(); });
          return chat.dispatchEvent(new CustomEvent('done', { detail: { ...answers }, bubbles: true }));
        }
        await reply(typeof question.text === 'function' ? question.text(answers) : question.text);
        if (question.choices) {
          for (const choice of question.choices) {
            const button = document.createElement('button');
            button.textContent = button.value = choice;
            button.name = 'answer';
            form.append(button);
          }
        } else {
          form.innerHTML = '<input name="answer"><button>Send</button>';
          Object.assign(form.firstChild, { type: question.type, placeholder: question.hint, autocomplete: question.autocomplete ?? 'off' });
          form.firstChild.setAttribute('aria-label', question.hint);
        }
        if (started) form.firstChild.focus({ preventScroll: true });
        started = true;
      }
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const question = questions[step], answer = (event.submitter?.value || form.querySelector('input')?.value || '').trim();
        if (!answer) return;
        say(answer, true);
        const wrong = question.wrong?.(answer);
        if (wrong) { form.querySelector('input').value = ''; await reply(wrong); return form.querySelector('input').focus(); }
        answers[question.name] = answer;
        step++;
        ask();
      });
      ask();
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/forms/chat-form/), see [more forms](../README.md) or [everything in the collection](../../README.md)
