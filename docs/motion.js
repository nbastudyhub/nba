/* Study Hub motion: smooth scrolling, scroll-in reveals, a lesson reading bar and a moving "silk" background.
   Uses Lenis (smooth scroll, MIT licence) and GSAP + ScrollTrigger (GSAP's free standard licence), saved in docs/vendor/.
   Everything here is extra polish: if a library is missing, or the device asks for reduced motion, the site works as before. */
(function () {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';

  // ---------- Silk background ----------
  // A soft, slowly folding sheet of light drawn with WebGL in the site's blues, behind everything.
  // Drawn small and stretched (cheap on phones), at most 30 frames a second, and paused when the tab is hidden.
  // With reduced motion it draws one still frame.
  (function silk() {
    const c = document.createElement('canvas');
    c.id = 'silk-bg';
    c.setAttribute('aria-hidden', 'true');
    document.body.prepend(c);
    const gl = c.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) { c.remove(); return; }
    const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const fs = `precision mediump float;
uniform vec2 r;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 p=uv*vec2(r.x/r.y,1.)*1.4;
  float s=t*.06;
  float bend=sin(p.y*2.3-s*2.)*.9+sin(p.x*1.1+s*1.3)*.6;
  float fold=sin((p.x*1.7+p.y*.9)*2.2+bend*1.7+s*3.);
  float sheen=pow(.5+.5*fold,6.);
  float soft=.5+.5*sin(p.x*.8-p.y*1.3+bend+s);
  vec3 bg=vec3(.012,.125,.235);
  vec3 stone=vec3(.384,.612,.765);
  vec3 deep=vec3(.247,.478,.639);
  vec3 col=bg+deep*soft*.10+stone*sheen*.22;
  col*=1.-.35*smoothstep(.3,1.2,length(uv-vec2(.5,.75)));
  col+=(h(gl_FragCoord.xy+t)-.5)*.012;
  gl_FragColor=vec4(col,1.);
}`;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { c.remove(); return; }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, 'r'), uT = gl.getUniformLocation(prog, 't');
    const SCALE = 0.35; // draw at about a third of the screen size; the soft pattern doesn't need more
    function size() {
      const w = Math.max(1, Math.round(innerWidth * SCALE)), h = Math.max(1, Math.round(innerHeight * SCALE));
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; gl.viewport(0, 0, w, h); }
      gl.uniform2f(uR, w, h);
    }
    const start = performance.now() - 40000; // start part-way through so the first frame already has folds
    function draw(now) { size(); gl.uniform1f(uT, (now - start) / 1000); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    addEventListener('resize', () => draw(performance.now()));
    if (calm) { draw(performance.now()); return; }
    let last = 0, raf = 0;
    function loop(now) {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return; // about 30 frames a second
      last = now; draw(now);
    }
    raf = requestAnimationFrame(loop);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(loop);
    });
  })();

  if (calm || !hasGsap) return;
  const gsap = window.gsap;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  // ---------- Smooth scrolling (Lenis) ----------
  // Only the mouse wheel and trackpad are smoothed; phones keep their own natural touch scrolling.
  // Scroll boxes inside the page (the AI helper, menus, wide tables) still scroll on their own.
  if (window.Lenis) {
    const lenis = new window.Lenis({ autoRaf: false, allowNestedScroll: true, lerp: 0.12, wheelMultiplier: 1 });
    window.lenis = lenis;
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    if (window.ScrollTrigger) lenis.on('scroll', window.ScrollTrigger.update);
    // When the site jumps to a new page or lesson, stop any glide that was still going.
    addEventListener('hashchange', () => lenis.scrollTo(window.scrollY, { immediate: true, force: true }));
  }

  // ---------- Reading bar ----------
  // A thin bar under the top bar fills up as you scroll down a lesson.
  const bar = document.createElement('div');
  bar.id = 'read-bar';
  bar.setAttribute('aria-hidden', 'true');
  const topbar = document.querySelector('.topbar');
  if (topbar) topbar.appendChild(bar);
  if (window.ScrollTrigger) {
    gsap.set(bar, { scaleX: 0 });
    window.ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: (st) => gsap.set(bar, { scaleX: st.progress }),
      onRefresh: (st) => gsap.set(bar, { scaleX: st.progress })
    });
    // Pages change height when a lesson or tab opens, so measure again.
    new MutationObserver(() => {
      clearTimeout(bar._t);
      bar._t = setTimeout(() => window.ScrollTrigger.refresh(), 120);
    }).observe(document.querySelector('.wrap') || document.body, { childList: true, subtree: true });
  }

  // ---------- Scroll-in reveals ----------
  // Cards that start below the screen glide up gently as they scroll into view.
  // (Cards already on screen keep the CSS entrance in style.css, so nothing is animated twice.)
  const SEL = '.card, .callout, .diagram, .pv-card, .deck-row';
  const seen = new WeakSet();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      gsap.to(e.target, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', clearProps: 'opacity,transform' });
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  function scan(root) {
    const els = root.matches && root.matches(SEL) ? [root] : [...root.querySelectorAll(SEL)];
    els.forEach((el) => {
      if (seen.has(el) || el.closest('.helper')) return;
      const r = el.getBoundingClientRect();
      if (r.height === 0) return; // in a hidden tab: checked again when it's shown
      seen.add(el);
      if (r.top < innerHeight) return; // already on screen: keeps the CSS entrance
      el.classList.remove('rise'); // off screen, so its CSS entrance would play unseen; glide in on scroll instead
      gsap.set(el, { opacity: 0, y: 28 });
      io.observe(el);
    });
  }
  const main = document.querySelector('.wrap') || document.body;
  let pending = false;
  new MutationObserver(() => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; scan(main); });
  }).observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  scan(main);

  // ---------- Lesson titles ----------
  // A lesson's title slides up word by word when it opens. Words keep their styling (e.g. the coloured "Lesson 27").
  const title = document.getElementById('d-title');
  if (title) {
    const esc = (w) => w.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    const words = (text, cls) => text.split(/\s+/).filter(Boolean)
      .map((w) => `<span class="w" aria-hidden="true"><span${cls ? ` class="${cls}"` : ''}>${esc(w)}</span></span>`);
    new MutationObserver(() => {
      const text = title.textContent.trim();
      if (!text || text === 'Loading…' || title.querySelector('.w')) return; // already split
      const parts = [];
      title.childNodes.forEach((n) => parts.push(...words(n.textContent, n.nodeType === 1 ? n.className : '')));
      title.setAttribute('aria-label', text);
      title.innerHTML = parts.join(' ');
      gsap.from(title.querySelectorAll('.w > span'), { yPercent: 110, duration: 0.7, ease: 'power4.out', stagger: 0.035 });
    }).observe(title, { childList: true, characterData: true, subtree: true });
  }
})();
