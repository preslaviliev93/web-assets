# Silk shader background

Slow folds of coloured silk behind your content, drawn on the GPU. The pointer pushes the fabric.

![Silk shader background preview](preview.webp)

**Uses:** HTML, CSS and a little JavaScript, no libraries and no build step.

**Make it yours:** Pick three colours in `data-colors`. Anything you place inside `.silk` sits on top.

## Copy it

Paste this into your page, or open [index.html](index.html) in a browser to try it first.

```html
<style>
  .silk {
    position: relative;
    display: grid;
    place-items: center;
    overflow: hidden;
    background: #b3125f;

    & canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
    & > :not(canvas) { position: relative; }
  }
</style>

<section class="silk" data-colors="#5a0b5c,#e0245e,#ffb27a">
  <canvas aria-hidden="true"></canvas>
  <h1>Autumn collection</h1>
</section>
<script>
  {
    document.querySelectorAll('.silk').forEach((section) => {
      const canvas = section.querySelector('canvas');
      const gl = canvas.getContext('webgl');
      if (!gl) return; // The plain background colour stays.

      const vertex = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }';
      const fragment = `
        precision highp float;
        uniform vec2 size, mouse;
        uniform float time;
        uniform vec3 low, mid, high;

        void main() {
          vec2 uv = (gl_FragCoord.xy - .5 * size) / size.y;
          float d = length(uv - mouse);
          uv += (uv - mouse) * .22 * exp(-d * d * 7.);
          vec2 q = uv * 1.35;
          // Bend the plane a few times. Each turn folds the one before it.
          for (float i = 1.; i < 6.; i++) {
            q.x += .55 / i * sin(i * 1.7 * q.y + time * .32 + i * 1.3);
            q.y += .45 / i * cos(i * 1.5 * q.x + time * .26 + i * 2.1);
          }
          float fold = .5 + .5 * sin(q.x * 2.2 + q.y * 2.8);
          float sheen = pow(.5 + .5 * sin(q.x * 4.4 - q.y * 3.1 + 1.), 5.);
          vec3 color = mix(low, mid, smoothstep(0., .62, fold));
          color = mix(color, high, smoothstep(.55, 1., fold) * .85);
          color += sheen * .16;
          // A little noise hides banding.
          color += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .022;
          gl_FragColor = vec4(color, 1.);
        }`;

      const program = gl.createProgram();
      [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]].forEach(([type, source]) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
      });
      gl.linkProgram(program);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const corner = gl.getAttribLocation(program, 'p');
      gl.enableVertexAttribArray(corner);
      gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

      const uniform = (name) => gl.getUniformLocation(program, name);
      const places = { size: uniform('size'), mouse: uniform('mouse'), time: uniform('time') };
      section.dataset.colors.split(',').forEach((hex, i) => {
        gl.uniform3fv(uniform(['low', 'mid', 'high'][i]), [1, 3, 5].map((n) => parseInt(hex.slice(n, n + 2), 16) / 255));
      });

      const goal = { x: 0.4, y: 0.2 }, mouse = { ...goal };
      section.addEventListener('pointermove', (e) => {
        const box = section.getBoundingClientRect();
        goal.x = (e.clientX - box.left - box.width / 2) / box.height;
        goal.y = (box.height / 2 - (e.clientY - box.top)) / box.height;
      });

      let visible = true, frame = 0;
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      function draw(now) {
        mouse.x += (goal.x - mouse.x) * 0.05;
        mouse.y += (goal.y - mouse.y) * 0.05;
        gl.uniform2f(places.size, canvas.width, canvas.height);
        gl.uniform2f(places.mouse, mouse.x, mouse.y);
        gl.uniform1f(places.time, now / 1000 + 8);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        frame = visible && !calm ? requestAnimationFrame(draw) : 0;
      }
      new ResizeObserver(() => {
        const scale = Math.min(devicePixelRatio, 1.5);
        canvas.width = section.clientWidth * scale;
        canvas.height = section.clientHeight * scale;
        gl.viewport(0, 0, canvas.width, canvas.height);
        if (!frame) frame = requestAnimationFrame(draw);
      }).observe(section);
      // Stop drawing while the section is off screen.
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !frame) frame = requestAnimationFrame(draw);
      }).observe(section);
    });
  }
</script>
```

[Try it live](https://preslaviliev93.github.io/web-assets/animated/silk-shader/), see [more animated](../README.md) or [everything in the collection](../../README.md)
