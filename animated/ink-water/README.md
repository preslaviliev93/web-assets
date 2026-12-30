# Ink in water

Drop ink into a bowl of water and drag to stir it. The colours curl, stretch and slowly fade.

![Ink in water preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step, optional web font: Gluten.

**Make it yours:** The colours are set in `inks`. It runs on the graphics card with plain WebGL and no library.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<!-- Optional web font. Delete these lines to use the system fallback. -->
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gluten:wght@500&amp;display=swap">

<style>
  .ink {
    position: relative;
    height: 100vh;
    min-height: 420px;
    overflow: hidden;
    background: #fff;
    color: #10243f;
    font: 500 19px/1.3 Gluten, "Trebuchet MS", sans-serif;

    & canvas { display: block; width: 100%; height: 100%; touch-action: none; cursor: crosshair; }
    & .ink-pots { position: absolute; left: 50%; bottom: 22px; translate: -50%; display: flex; gap: 12px; margin: 0; padding: 0; border: 0; }
    & label { position: relative; width: 46px; height: 46px; border-radius: 50% 50% 46% 46%; background: var(--c); border: 4px solid #fff; box-shadow: 0 0 0 3px #10243f; cursor: pointer; } & label:has(:checked) { translate: 0 -9px; } & label:has(:focus-visible) { outline: 3px solid #10243f; outline-offset: 6px; } & input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
  }
</style>

<section class="ink"><canvas aria-label="Water. Drag to drop and stir ink" role="img"></canvas><fieldset class="ink-pots" aria-label="Ink colour"></fieldset></section>
<script>
  {
    document.querySelectorAll('.ink').forEach((bowl) => {
      const inks = [['Magenta', '#e5106f'], ['Blue', '#0a59e0'], ['Yellow', '#ffb800'], ['Teal', '#00a68c'], ['Black', '#1a1a2e']];
      const canvas = bowl.querySelector('canvas'), gl = canvas.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true }), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      bowl.querySelector('.ink-pots').innerHTML = inks.map(([name, c], i) => `<label style="--c:${c}" title="${name}"><input type="radio" name="ink" value="${i}" aria-label="${name}" ${i ? '' : 'checked'}></label>`).join('');
      if (!gl || !gl.getExtension('EXT_color_buffer_float')) { bowl.style.background = 'radial-gradient(circle at 40% 40%, #e5106f, #0a59e0 40%, #fff 70%)'; return; }
      gl.getExtension('OES_texture_float_linear');

      // A small fluid solver: move the speed field, make it swirl, then carry the ink along.
      const vertex = '#version 300 es\nin vec2 p;out vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0,1);}';
      const head = '#version 300 es\nprecision highp float;in vec2 uv;out vec4 o;uniform sampler2D a,b;uniform vec2 px,at,push;uniform vec3 ink;uniform float dt,keep,size,ratio;';
      function program(body) {
        const p = gl.createProgram();
        for (const [type, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, `${head}void main(){${body}}`]]) { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); }
        gl.bindAttribLocation(p, 0, 'p');
        gl.linkProgram(p);
        return { p, at: new Proxy({}, { get: (cache, name) => cache[name] ??= gl.getUniformLocation(p, name) }) };
      }
      const near = 'float l=texture(a,uv-vec2(px.x,0)).x,r=texture(a,uv+vec2(px.x,0)).x,d=texture(a,uv-vec2(0,px.y)).x,u=texture(a,uv+vec2(0,px.y)).x;';
      const carry = program('vec2 v=texture(b,uv).xy;o=texture(a,uv-v*dt*vec2(1.,ratio))*keep;'), splat = program('vec2 q=(uv-at)*vec2(ratio,1.);float g=exp(-dot(q,q)/size);o=texture(a,uv)+vec4(ink,0)*g;');
      const curl = program('float l=texture(a,uv-vec2(px.x,0)).y,r=texture(a,uv+vec2(px.x,0)).y,d=texture(a,uv-vec2(0,px.y)).x,u=texture(a,uv+vec2(0,px.y)).x;o=vec4(r-l-u+d,0,0,1);');
      const twist = program(`${near}float c=texture(a,uv).x;vec2 f=vec2(abs(u)-abs(d),abs(l)-abs(r));f=f/(length(f)+1e-4)*c;o=vec4(texture(b,uv).xy+f*dt*4.,0,1);`);
      const spread = program('float l=texture(a,uv-vec2(px.x,0)).x,r=texture(a,uv+vec2(px.x,0)).x,d=texture(a,uv-vec2(0,px.y)).y,u=texture(a,uv+vec2(0,px.y)).y;o=vec4((r-l+u-d)*.5,0,0,1);');
      const press = program(`${near}o=vec4((l+r+d+u-texture(b,uv).x)*.25,0,0,1);`), calmer = program(`${near}o=vec4(texture(b,uv).xy-vec2(r-l,u-d)*.5,0,1);`), show = program('vec3 c=max(texture(a,uv).rgb,0.);o=vec4(exp(-c),1);');
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

      function field(w, h) {
        const one = () => {
          const t = gl.createTexture(), f = gl.createFramebuffer();
          gl.bindTexture(gl.TEXTURE_2D, t);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
          for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
          gl.bindFramebuffer(gl.FRAMEBUFFER, f);
          gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          return { t, f };
        };
        return { w, h, now: one(), next: one() };
      }
      gl.clearColor(0, 0, 0, 0);
      const speed = field(192, 120), ink = field(960, 600), swirl = field(192, 120), gap = field(192, 120), force = field(192, 120);
      function run(shader, to, a, b, set = {}) {
        gl.useProgram(shader.p);
        gl.viewport(0, 0, to?.w ?? canvas.width, to?.h ?? canvas.height);
        [a, b].forEach((tex, i) => { if (tex) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex.now.t); gl.uniform1i(shader.at[i ? 'b' : 'a'], i); } });
        gl.uniform2f(shader.at.px, 1 / speed.w, 1 / speed.h);
        gl.uniform1f(shader.at.ratio, shader === splat ? canvas.width / canvas.height : 1.600);
        for (const [k, v] of Object.entries(set)) Array.isArray(v) ? gl[`uniform${v.length}f`](shader.at[k], ...v) : gl.uniform1f(shader.at[k], v);
        gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.next.f : null);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (to) [to.now, to.next] = [to.next, to.now];
      }
      // Ink takes light away, so store how much of each colour it swallows.
      const dye = (hex, much) => [1, 3, 5].map((i) => -Math.log(Math.max(.03, parseInt(hex.slice(i, i + 2), 16) / 255)) * much);
      function drop(x, y, vx, vy, i, size = .0014, much = .55) {
        run(splat, speed, speed, null, { at: [x, y], ink: [vx, vy, 0], size: size * 1.500 });
        run(splat, ink, ink, null, { at: [x, y], ink: dye(inks[i][1], much), size });
      }
      let last = 0;
      function step(now) {
        const dt = Math.min(.03, (now - last) / 1000 || .016);
        last = now;
        run(curl, swirl, speed);
        run(twist, speed, swirl, speed, { dt });
        run(spread, gap, speed);
        for (let i = 0; i < 18; i++) run(press, force, force, gap);
        run(calmer, speed, force, speed);
        run(carry, speed, speed, speed, { dt, keep: .994 });
        run(carry, ink, ink, speed, { dt, keep: .9992 });
        run(show, null, ink);
        requestAnimationFrame(step);
      }
      const size = () => { canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight; };
      let from = null;
      const spot = (e) => { const box = canvas.getBoundingClientRect(); return [(e.clientX - box.left) / box.width, 1 - (e.clientY - box.top) / box.height]; };
      const pot = () => Number(bowl.querySelector(':checked').value);
      canvas.addEventListener('pointerdown', (event) => { canvas.setPointerCapture(event.pointerId); from = spot(event); drop(...from, 0, 0, pot(), .004, 1.200); });
      canvas.addEventListener('pointermove', (event) => {
        const to = spot(event), had = from;
        if (canvas.hasPointerCapture(event.pointerId) && had) drop(...to, (to[0] - had[0]) * 9, (to[1] - had[1]) * 9, pot());
        else if (had) run(splat, speed, speed, null, { at: to, ink: [(to[0] - had[0]) * 7, (to[1] - had[1]) * 7, 0], size: .003 }); // stir without ink
        from = to;
      });
      new ResizeObserver(size).observe(canvas);
      size();
      [[.24, .66, .5, -.28, 0], [.72, .7, -.5, -.22, 1], [.5, .34, .1, .5, 2], [.36, .4, .4, .3, 3], [.62, .5, -.5, .2, 0]].forEach(([x, y, vx, vy, i]) => { for (let k = 0; k < 5; k++) drop(x + vx * k * .04, y + vy * k * .04, vx * (calm ? .4 : 1), vy * (calm ? .4 : 1), i, .003, .5); });
      requestAnimationFrame(step);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/ink-water/), see [more animated](../README.md) or [everything in the collection](../../README.md)
