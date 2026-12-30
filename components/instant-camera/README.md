# Instant camera

A photo picker shaped like an instant camera. Choose a picture and it comes out of the slot, then slowly develops.

![Instant camera preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Permanent Marker, Varela Round.

**Make it yours:** Listen for the `photo` event to get each file. The shutter button takes a sample picture so people can try it.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Permanent+Marker&amp;family=Varela+Round&amp;display=swap">

<style>
  .instant {
    display: flex;
    align-items: flex-start;
    gap: 34px;
    color: #2a2140;
    font: 400 18px/1.4 "Varela Round", "Trebuchet MS", sans-serif;

    & .instant-camera { position: relative; width: 340px; flex: none; } & .instant-camera > svg { position: relative; z-index: 2; display: block; width: 100%; }
    & .instant-slot { position: absolute; z-index: 1; left: 85px; top: 262px; width: 170px; height: 250px; overflow: hidden; }
    & .instant-photo { position: relative; width: 170px; padding: 10px 10px 40px; box-sizing: border-box; background: #fff; } & .instant-photo div { height: 150px; background: #3b4a4a center / cover; overflow: hidden; } & .instant-photo svg, & .instant-photo img { display: block; width: 100%; height: 100%; object-fit: cover; animation: instant-develop 4s ease-out both; } & .instant-photo span { position: absolute; left: 10px; right: 10px; bottom: 9px; overflow: hidden; font: 17px/1.2 "Permanent Marker", "Comic Sans MS", cursive; text-align: center; white-space: nowrap; text-overflow: ellipsis; }
    & .instant-slot .instant-photo { animation: instant-out 1.300s steps(16) both; }
    & .instant-wall { display: flex; flex-wrap: wrap; gap: 16px 18px; width: 400px; max-width: 100%; padding: 6px 0; } & .instant-wall .instant-photo { rotate: var(--r); animation: instant-land .35s cubic-bezier(.3, 1.500, .5, 1); }
    & label, & .instant-shoot { position: absolute; z-index: 3; cursor: pointer; } & .instant-shoot { left: 30px; top: 38px; width: 54px; height: 54px; padding: 0; border: 0; border-radius: 50%; background: #ff3b3b; box-shadow: 0 6px 0 #b81f1f; } & .instant-shoot:active { translate: 0 5px; box-shadow: 0 1px 0 #b81f1f; }
    & label { left: 40px; right: 40px; top: 205px; padding: 12px; border-radius: 30px; background: #ffd640; text-align: center; } & label:hover { background: #ffe37a; } & input { position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; } & :is(label:has(:focus-visible), .instant-shoot:focus-visible) { outline: 3px solid #2a2140; outline-offset: 4px; }
    & .instant-flash { position: absolute; z-index: 4; right: 26px; top: 30px; width: 68px; height: 40px; border-radius: 8px; background: #fff; opacity: 0; box-shadow: 0 0 70px 50px #fff; pointer-events: none; } & .is-flash .instant-flash { animation: instant-flash .35s; }
    @media (max-width: 820px) { flex-direction: column; align-items: center; gap: 200px; & .instant-camera { width: 300px; } & .instant-slot { left: 65px; top: 230px; } & label { top: 178px; } & .instant-shoot { left: 24px; top: 30px; } & .instant-wall { justify-content: center; width: min(400px, 94vw); min-height: 60px; } }
  }
  @keyframes instant-out { from { transform: translateY(-215px); } }
  @keyframes instant-land { from { transform: scale(1.2); opacity: 0; } }
  @keyframes instant-develop { from { filter: brightness(.35) saturate(0) blur(2px); opacity: 0; } 40% { filter: brightness(.7) saturate(.2) blur(1px); opacity: .6; } }
  @keyframes instant-flash { 20% { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { .instant * { animation-duration: .01s !important; } }
</style>

<section class="instant">
  <div class="instant-camera"><svg viewBox="0 0 340 280" aria-hidden="true"><path d="M26 0h288q18 0 18 18v176H8V18Q8 0 26 0z" fill="#fff" /><path d="M0 178h340v72q0 26-26 26H26q-26 0-26-26z" fill="#e5e2f0" /><path d="M8 142h324v12H8z" fill="#ff5a3c" /><path d="M8 154h324v12H8z" fill="#ffd640" /><path d="M8 166h324v12H8z" fill="#21b6a8" /><circle cx="172" cy="92" r="70" fill="#2a2140" /><circle cx="172" cy="92" r="54" fill="#453a68" /><circle cx="172" cy="92" r="36" fill="#171029" /><circle cx="172" cy="92" r="19" fill="#3f6fe0" /><path d="M150 72q10-12 24-13" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" /><rect x="254" y="28" width="62" height="38" rx="8" fill="#bfe4ff" stroke="#2a2140" stroke-width="6" /><circle cx="286" cy="106" r="15" fill="#2a2140" /><path d="M72 258h196v10H72z" fill="#2a2140" /></svg>
    <button type="button" class="instant-shoot" aria-label="Take a sample picture"></button><label>Add your photos<input type="file" accept="image/*" multiple></label><i class="instant-flash"></i><div class="instant-slot"></div></div>
  <div class="instant-wall" aria-live="polite"></div>
</section>
<script>
  {
    document.querySelectorAll('.instant').forEach((box) => {
      const $ = (s) => box.querySelector(s), slot = $('.instant-slot'), wall = $('.instant-wall'), queue = [], wait = (ms) => new Promise((done) => setTimeout(done, ms)), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const pic = (body) => `<svg viewBox="0 0 150 150" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
      const samples = [
        ['Seal, unimpressed', pic('<path d="M0 0h150v150H0z" fill="#7fd0f0"/><path d="M0 104q38-14 75 0t75 0v46H0z" fill="#2a7fc4"/><path d="M42 150q-6-96 34-96t34 96z" fill="#7d8799"/><path d="M52 150q0-52 24-52t24 52z" fill="#c3cad6"/><circle cx="64" cy="78" r="5" fill="#1a1630"/><circle cx="88" cy="78" r="5" fill="#1a1630"/><ellipse cx="76" cy="90" rx="8" ry="5" fill="#1a1630"/><path d="M58 94H34M58 98l-22 7M94 94h24M94 98l22 7" stroke="#fff" stroke-width="2"/>')],
        ['Van by the lake', pic('<path d="M0 0h150v150H0z" fill="#ffcf8a"/><circle cx="110" cy="38" r="17" fill="#ff7a4a"/><path d="M0 86l40-40 32 34 24-22 54 40v20H0z" fill="#7a5aa8"/><path d="M0 100h150v50H0z" fill="#4fa877"/><path d="M34 122V84q0-10 10-10h50q12 0 20 26v22z" fill="#fff"/><path d="M34 100h80v22H34z" fill="#21a5b8"/><path d="M44 82h20v14H44zM70 82h22l6 14H70z" fill="#bfe4ff"/><circle cx="54" cy="122" r="10" fill="#2a2140"/><circle cx="96" cy="122" r="10" fill="#2a2140"/>')],
        ['Best chips', pic('<path d="M0 0h150v150H0z" fill="#ff8fab"/><g fill="#ffd640" stroke="#e0a514" stroke-width="2"><path d="M44 26h11v70H44zM58 14h11v80H58zM72 22h11v74H72zM86 12h11v84H86zM98 28h11v70H98z"/></g><path d="M34 70q42 20 84 0l-10 66H44z" fill="#e8303d"/><path d="M54 80l4 56M76 84v52M98 80l-4 56" stroke="#fff" stroke-width="7"/>')],
        ['Maybe a hill', pic('<path d="M0 0h150v150H0z" fill="#3e4fa3"/><g fill="#fff"><circle cx="24" cy="24" r="2"/><circle cx="60" cy="14" r="2"/><circle cx="120" cy="30" r="2"/><circle cx="98" cy="12" r="2"/></g><path d="M0 150l58-96 28 40 18-22 46 60v18z" fill="#8d9be0"/><path d="M58 54l18 26-10-2-8 10-8-10-10 4z" fill="#fff"/><path d="M0 132h150v18H0z" fill="#20295e"/><path d="M96 134l14-22 14 22z" fill="#ff7a4a"/>')],
      ];
      let shot = 0, busy = false;

      async function print() {
        if (busy) return;
        busy = true;
        while (queue.length) {
          const { name, node } = queue.shift(), photo = document.createElement('figure');
          photo.className = 'instant-photo';
          photo.style.margin = 0;
          photo.style.setProperty('--r', `${[-4, 3, -2, 5, 2, -5][wall.children.length % 6]}deg`);
          const frame = document.createElement('div'), label = document.createElement('span');
          label.textContent = name;
          frame.append(node);
          photo.append(frame, label);
          box.classList.remove('is-flash'); box.offsetWidth; box.classList.add('is-flash');
          await wait(calm ? 0 : 250);
          slot.append(photo);
          await wait(calm ? 50 : 1900);
          const age = node.getAnimations?.()[0]?.currentTime ?? 4000;
          wall.append(photo);
          // Moving a node restarts its animation, so carry on where it was.
          const develop = node.getAnimations?.()[0];
          if (develop) develop.currentTime = age;
          while (wall.children.length > 4) wall.firstElementChild.remove();
        }
        busy = false;
      }
      $('input').addEventListener('change', ({ target }) => {
        for (const file of target.files) {
          if (!file.type.startsWith('image/')) continue;
          const img = new Image();
          img.alt = file.name;
          img.src = URL.createObjectURL(file);
          img.onload = () => URL.revokeObjectURL(img.src);
          queue.push({ name: file.name.replace(/\.\w+$/, ''), node: img });
          box.dispatchEvent(new CustomEvent('photo', { bubbles: true, detail: file }));
        }
        target.value = '';
        print();
      });
      $('.instant-shoot').addEventListener('click', () => {
        if (queue.length > 3) return;
        const [name, svg] = samples[shot++ % samples.length], holder = document.createElement('template');
        holder.innerHTML = svg;
        queue.push({ name, node: holder.content.firstElementChild });
        print();
      });
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/components/instant-camera/), see [more components](../README.md) or [everything in the collection](../../README.md)
