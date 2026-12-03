/* Study Hub lesson videos (the Watch tab), hosted by Ram-sey the DDR5 RAM stick.
   A "video" here is an animation drawn in code (SVG + GSAP), played in time with a voice-over:
     docs/videos/<lesson id>.mp3   the voice-over (made by scripts/make-video.py from scripts/videos/<lesson id>.json)
     docs/videos/<lesson id>.json  line timings, captions, chapters, quiz pauses and a lip-sync loudness track
     docs/videos/<lesson id>.js    the scenes: StudyVideo.scenes['<lesson id>'] = (v) => { ... }
   The audio is the clock: every frame the animation timeline is moved to the audio's current time,
   so pausing, scrubbing, changing speed and jumping to a chapter all stay in sync. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const W = 1280, H = 720;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = (s) => { s = Math.max(0, Math.floor(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', HI = '#3f7aa3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const textW = (s, size) => String(s).length * size * 0.56;

  // ---------- The drawing kit: little cartoon parts, as SVG markup centred on (0, 0) ----------
  const K = {
    chip(text, kind = 'acc', size = 24) {
      const fill = { acc: '#123c60', bad: '#3d1a2c', good: '#0f3b3a', gold: '#3a3216', plain: '#0f3557' }[kind];
      const line = { acc: STONE, bad: RED, good: GOOD, gold: GOLD, plain: '#2c5a80' }[kind];
      const w = textW(text, size) + 40, h = size + 24;
      return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${line}" stroke-width="3"/>`
        + `<text y="${size * 0.36}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="${size}" fill="${PAPER}">${esc(text)}</text>`;
    },
    title(text, size = 44) {
      return `<text y="${size * 0.36}" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="${size}" letter-spacing="2" fill="${PAPER}">${esc(text)}</text>`;
    },
    label(text, size = 20, fill = '#a3bbd0', weight = 600) {
      return `<text y="${size * 0.36}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="${weight}" font-size="${size}" fill="${fill}">${esc(text)}</text>`;
    },
    router(led = GOOD) {
      return `<path d="M-46 -40 L-58 -112 M46 -40 L58 -112" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`
        + `<path d="M-46 -40 L-58 -112 M46 -40 L58 -112" stroke="#a3bbd0" stroke-width="5" stroke-linecap="round"/>`
        + `<rect x="-80" y="-44" width="160" height="44" rx="12" fill="#1e5f8e" stroke="${INK}" stroke-width="5"/>`
        + [-45, -25, -5].map((x) => `<circle cx="${x}" cy="-22" r="5" fill="${led}"/>`).join('')
        + `<rect x="20" y="-28" width="44" height="10" rx="5" fill="#0c3052"/>`;
    },
    building(label, w = 320, h = 240) {
      let s = `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="8" fill="#12406a" stroke="${INK}" stroke-width="5"/>`
        + `<rect x="${-w / 2 - 14}" y="${-h - 26}" width="${w + 28}" height="30" rx="6" fill="#0c3052" stroke="${INK}" stroke-width="5"/>`
        + `<rect x="-34" y="-86" width="68" height="86" rx="6" fill="#0c3052" stroke="${INK}" stroke-width="4"/>`;
      for (const x of [-w / 2 + 26, w / 2 - 96]) s += `<rect x="${x}" y="${-h + 34}" width="70" height="54" rx="6" fill="#629cc3" opacity=".55" stroke="${INK}" stroke-width="4"/>`;
      if (label) s += `<text y="${-h - 5}" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="20" letter-spacing="2" fill="${PAPER}">${esc(label)}</text>`;
      return s;
    },
    house(label) {
      return `<path d="M-130 -150 L0 -250 L130 -150 Z" fill="#0c3052" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
        + `<rect x="-110" y="-152" width="220" height="152" rx="6" fill="#12406a" stroke="${INK}" stroke-width="5"/>`
        + `<rect x="-26" y="-74" width="52" height="74" rx="5" fill="#0c3052" stroke="${INK}" stroke-width="4"/>`
        + `<text y="28" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="22" fill="${PAPER}">${esc(label)}</text>`;
    },
    hacker() { // the attacker: a hooded figure with red eyes and a laptop (red is only for attackers)
      return `<path d="M-62 0 C-66 -70 -58 -112 -40 -128 C-30 -168 30 -168 40 -128 C58 -112 66 -70 62 0 Z" fill="#1a2433" stroke="${RED}" stroke-width="4"/>`
        + `<ellipse cx="0" cy="-118" rx="30" ry="26" fill="#05090f"/>`
        + `<ellipse class="eye" cx="-11" cy="-120" rx="6" ry="4" fill="${RED}"/><ellipse class="eye" cx="11" cy="-120" rx="6" ry="4" fill="${RED}"/>`
        + `<path d="M-9 -104 q9 6 18 0" stroke="${RED}" stroke-width="3" fill="none" stroke-linecap="round"/>`
        + `<path d="M-46 -30 h92 l10 30 h-112 z" fill="#2a3446" stroke="${INK}" stroke-width="4"/>`
        + `<rect x="-40" y="-74" width="80" height="46" rx="5" fill="#2a3446" stroke="${INK}" stroke-width="4"/>`
        + `<rect x="-33" y="-68" width="66" height="34" rx="3" fill="${RED}" opacity=".55"/>`;
    },
    laptop(screen = STONE) {
      return `<rect x="-64" y="-100" width="128" height="80" rx="8" fill="#1e5f8e" stroke="${INK}" stroke-width="5"/>`
        + `<rect x="-54" y="-90" width="108" height="60" rx="4" fill="${screen}" opacity=".85"/>`
        + `<path d="M-80 -18 h160 l12 18 h-184 z" fill="#2c5a80" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
    },
    phone(w = 230, h = 420) {
      return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="30" fill="#0c1a2a" stroke="${INK}" stroke-width="6"/>`
        + `<rect x="${-w / 2 + 12}" y="${-h / 2 + 14}" width="${w - 24}" height="${h - 28}" rx="20" fill="#0f3557"/>`
        + `<rect x="-26" y="${-h / 2 + 22}" width="52" height="8" rx="4" fill="#0c1a2a"/>`;
    },
    smallPhone() {
      return `<rect x="-26" y="-48" width="52" height="96" rx="10" fill="#0c1a2a" stroke="${INK}" stroke-width="4"/><rect x="-20" y="-40" width="40" height="78" rx="6" fill="${STONE}" opacity=".85"/>`;
    },
    tv() {
      return `<rect x="-70" y="-110" width="140" height="90" rx="8" fill="#0c1a2a" stroke="${INK}" stroke-width="5"/><rect x="-60" y="-100" width="120" height="70" rx="4" fill="${HI}"/>`
        + `<path d="M-10 -82 l24 17 l-24 17 z" fill="${PAPER}"/><path d="M-30 -20 l-10 20 M30 -20 l10 20" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
    },
    bars(n, color = PAPER) {
      return [0, 1, 2, 3].map((i) => `<rect x="${i * 14 - 26}" y="${-10 - i * 9}" width="10" height="${10 + i * 9}" rx="2" fill="${i < n ? color : '#2c5a80'}"/>`).join('');
    },
    packet(text, kind = 'plain') {
      const fill = kind === 'bad' ? '#3d1a2c' : kind === 'good' ? '#0f3b3a' : '#f2f6fa';
      const ink = kind === 'plain' ? INK : PAPER, line = kind === 'bad' ? RED : kind === 'good' ? GOOD : INK;
      const w = textW(text, 18) + 28;
      return `<rect x="${-w / 2}" y="-19" width="${w}" height="38" rx="9" fill="${fill}" stroke="${line}" stroke-width="3"/>`
        + `<text y="6" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="600" font-size="18" fill="${ink}">${esc(text)}</text>`;
    },
    padlock(open = false, color = GOLD) {
      return `<path d="M-22 -10 V-34 a22 22 0 0 1 44 0 ${open ? 'V-44' : 'V-10'}" stroke="${INK}" stroke-width="14" fill="none" stroke-linecap="round" ${open ? 'transform="translate(14 -10)"' : ''}/>`
        + `<path d="M-22 -10 V-34 a22 22 0 0 1 44 0 ${open ? 'V-44' : 'V-10'}" stroke="#a3bbd0" stroke-width="7" fill="none" stroke-linecap="round" ${open ? 'transform="translate(14 -10)"' : ''}/>`
        + `<rect x="-36" y="-14" width="72" height="56" rx="10" fill="${color}" stroke="${INK}" stroke-width="5"/><circle cy="8" r="7" fill="${INK}"/><rect x="-3" y="10" width="6" height="16" rx="3" fill="${INK}"/>`;
    },
    shield(color = GOOD) {
      return `<path d="M0 -70 L56 -48 V-6 C56 34 26 56 0 70 C-26 56 -56 34 -56 -6 V-48 Z" fill="#0f3b3a" stroke="${color}" stroke-width="6"/><path d="M-22 0 l16 16 l30 -34" stroke="${color}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    },
    tick(r = 26) { return `<circle r="${r}" fill="#0f3b3a" stroke="${GOOD}" stroke-width="4"/><path d="M${-r * .4} 0 l${r * .3} ${r * .3} l${r * .55} ${-r * .6}" stroke="${GOOD}" stroke-width="${r * .22}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; },
    cross(r = 26) { return `<circle r="${r}" fill="#3d1a2c" stroke="${RED}" stroke-width="4"/><path d="M${-r * .35} ${-r * .35} l${r * .7} ${r * .7} M${r * .35} ${-r * .35} l${-r * .7} ${r * .7}" stroke="${RED}" stroke-width="${r * .22}" stroke-linecap="round"/>`; },
    warn(r = 40) { return `<path d="M0 ${-r} L${r * 1.1} ${r * .8} H${-r * 1.1} Z" fill="${GOLD}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><rect x="-4" y="${-r * .35}" width="8" height="${r * .7}" rx="4" fill="${INK}"/><circle cy="${r * .52}" r="5" fill="${INK}"/>`; },
    magnifier() { return `<circle r="44" fill="#629cc3" fill-opacity=".25" stroke="${PAPER}" stroke-width="9"/><path d="M32 32 L80 80" stroke="${PAPER}" stroke-width="16" stroke-linecap="round"/>`; },
    card(w, h, title) {
      return `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="22" fill="#0f3557" stroke="${STONE}" stroke-width="4"/>`
        + (title ? `<text x="${-w / 2 + 30}" y="${-h / 2 + 50}" font-family="Anton, Impact, sans-serif" font-size="30" letter-spacing="2" fill="${PAPER}">${esc(title)}</text>` : '');
    },
    bits() { return ['1', '0', '1', '1', '0'].map((b, i) => `<text class="bit" x="${i * 26 - 52}" y="0" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="600" font-size="26" fill="${STONE}">${b}</text>`).join(''); }
  };

  // ---------- Ram-sey: the DDR5 RAM stick host ----------
  function ramMarkup() {
    const limb = (d) => `<path d="${d}" stroke="${INK}" stroke-width="15" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${PAPER}" stroke-width="8" stroke-linecap="round" fill="none"/>`;
    const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="${PAPER}" stroke="${INK}" stroke-width="5"/>`;
    let s = '<ellipse cx="240" cy="430" rx="170" ry="14" fill="#000" opacity=".3"/>';
    s += limb('M180 330 q-4 50 -24 90') + limb('M300 330 q4 50 24 90');
    s += `<ellipse cx="148" cy="424" rx="28" ry="12" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><ellipse cx="332" cy="424" rx="28" ry="12" fill="${PAPER}" stroke="${INK}" stroke-width="5"/>`;
    s += `<g transform="translate(34 236)"><g class="r-arm-l">${limb('M0 0 q-26 34 -18 86')}${hand(-18, 88)}</g></g>`;
    s += `<g transform="translate(446 236)"><g class="r-arm-r">${limb('M0 0 q26 34 18 86')}${hand(18, 88)}</g></g>`;
    s += `<rect x="20" y="150" width="440" height="190" rx="14" fill="#1f7a55" stroke="${INK}" stroke-width="6"/>`;
    for (const cx of [34, 412]) s += `<rect x="${cx}" y="170" width="34" height="96" rx="4" fill="#20262e" stroke="${INK}" stroke-width="3"/>`;
    s += `<rect x="76" y="160" width="328" height="122" rx="12" fill="${STONE}" stroke="${INK}" stroke-width="5"/><path d="M76 182 H404" stroke="${HI}" stroke-width="4"/>`;
    s += `<text x="390" y="176" text-anchor="end" font-family="Anton, Impact, sans-serif" font-size="14" fill="#03203C" letter-spacing="2">DDR5 · 32GB</text>`;
    for (let i = 0; i < 26; i++) { const cx = 30 + i * 16.6; if (cx > 196 && cx < 228) continue; s += `<rect x="${cx}" y="294" width="10" height="38" rx="2" fill="${GOLD}" stroke="#9a6a12" stroke-width="1.5"/>`; }
    s += '<path d="M200 340 V312 q0 -8 8 -8 h8 q8 0 8 8 V340 z" fill="#03203C"/>';
    s += `<g class="r-brows-happy"><path d="M150 204 q20 -14 40 -2 M290 202 q20 -12 40 2" stroke="${INK}" stroke-width="6" stroke-linecap="round" fill="none"/></g>`;
    s += `<g class="r-brows-worried" opacity="0"><path d="M150 206 l36 -12 M330 206 l-36 -12" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>`;
    s += '<g class="r-eyes">';
    for (const ex of [170, 310]) s += `<g transform="translate(${ex} 232)"><g class="r-eye"><ellipse rx="22" ry="25" fill="#fff" stroke="${INK}" stroke-width="5"/><g class="r-pupil"><circle r="10" fill="${INK}"/><circle cx="3" cy="-4" r="3.5" fill="#fff"/></g></g></g>`;
    s += '</g>';
    s += '<ellipse cx="130" cy="262" rx="13" ry="7" fill="#ff8a8a" opacity=".6"/><ellipse cx="350" cy="262" rx="13" ry="7" fill="#ff8a8a" opacity=".6"/>';
    s += `<g class="r-sweat" opacity="0"><path d="M352 196 q11 19 0 28 q-11 -9 0 -28z" fill="#9fd3ff" stroke="${INK}" stroke-width="3"/></g>`;
    s += `<g transform="translate(240 262)"><path class="r-smile" d="M-30 -8 q30 30 60 0 z" fill="#7a1f2b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
      + `<path class="r-frown" d="M-28 10 q28 -18 56 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0"/>`
      + `<g class="r-talk" opacity="0"><ellipse class="r-talk-o" rx="22" ry="12" fill="#7a1f2b" stroke="${INK}" stroke-width="5"/><ellipse class="r-tongue" cy="6" rx="12" ry="5" fill="#ff8a8a"/></g></g>`;
    return `<g transform="translate(-240 -430)">${s}</g>`;
  }

  function makeRam(parent) {
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = ramMarkup();
    parent.appendChild(g);
    const q = (c) => g.querySelector('.' + c);
    const parts = { armL: q('r-arm-l'), armR: q('r-arm-r'), happy: q('r-brows-happy'), worried: q('r-brows-worried'), sweat: q('r-sweat'),
      eyes: [...g.querySelectorAll('.r-eye')], pupils: [...g.querySelectorAll('.r-pupil')], smile: q('r-smile'), frown: q('r-frown'), talk: q('r-talk'), talkO: q('r-talk-o'), tongue: q('r-tongue') };
    // Everything Ram-sey does is a number on this object, animated by the timeline, so seeking backwards works too.
    const st = { x: 640, y: 600, s: 1, armL: 20, armR: -20, mood: 0, look: 0, hop: 0 };
    function render(t, level) {
      const bob = Math.sin(t * 2.2) * 4 + st.hop;
      g.setAttribute('transform', `translate(${st.x} ${st.y - bob * st.s}) scale(${st.s})`);
      parts.armL.setAttribute('transform', `rotate(${st.armL + Math.sin(t * 1.7) * 3})`);
      parts.armR.setAttribute('transform', `rotate(${st.armR - Math.sin(t * 1.9) * 3})`);
      const blink = ((t + 1.5) % 3.9) < 0.13 ? 0.1 : 1;
      parts.eyes.forEach((e) => e.setAttribute('transform', `scale(1 ${blink})`));
      parts.pupils.forEach((p) => p.setAttribute('transform', `translate(${st.look * 7} ${st.mood > 0.5 ? 4 : 2})`));
      const worried = st.mood > 0.5;
      parts.happy.setAttribute('opacity', worried ? 0 : 1);
      parts.worried.setAttribute('opacity', worried ? 1 : 0);
      parts.sweat.setAttribute('opacity', worried ? 1 : 0);
      const talking = level > 0.08;
      parts.talk.setAttribute('opacity', talking ? 1 : 0);
      parts.smile.setAttribute('opacity', !talking && !worried ? 1 : 0);
      parts.frown.setAttribute('opacity', !talking && worried ? 1 : 0);
      if (talking) { parts.talkO.setAttribute('ry', 6 + level * 16); parts.tongue.setAttribute('cy', 2 + level * 10); }
    }
    return { g, st, render };
  }

  // ---------- The player ----------
  const scenes = {};
  let active = null;

  function loadScript(src) {
    return new Promise((res, rej) => {
      if (document.querySelector(`script[data-sv="${src}"]`)) return res();
      const s = document.createElement('script');
      s.src = src; s.dataset.sv = src; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
  }

  async function mount(box, id, opts = {}) {
    if (active && active.id === id && box.contains(active.root)) return active;
    unmount();
    box.innerHTML = '<p class="muted">Loading the video…</p>';
    let data;
    try {
      data = await (await fetch(`videos/${id}.json`, { cache: 'no-cache' })).json();
      await loadScript(`videos/${id}.js?v=${encodeURIComponent(data.audio.split('v=')[1] || '1')}`);
    } catch (e) { box.innerHTML = '<p class="muted">The video couldn\'t load. Check your connection and try again.</p>'; return null; }
    if (!scenes[id] || !window.gsap) { box.innerHTML = '<p class="muted">The video couldn\'t load.</p>'; return null; }
    const p = build(box, id, data, opts);
    active = p;
    return p;
  }
  function unmount() { if (active) { active.destroy(); active = null; } }

  function build(box, id, data, opts) {
    const gsap = window.gsap;
    box.innerHTML = `
      <div class="sv" tabindex="0" aria-label="${esc(data.title)} video. Space to play or pause, arrow keys to skip.">
        <div class="sv-stage">
          <svg class="sv-svg" viewBox="0 0 ${W} ${H}" aria-hidden="true">
            <defs><radialGradient id="sv-bg" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="#0f3a63"/><stop offset="1" stop-color="#03203C"/></radialGradient></defs>
            <rect width="${W}" height="${H}" fill="url(#sv-bg)"/>
            <g class="sv-deco"></g>
            <rect y="${H - 72}" width="${W}" height="72" fill="#021a31" opacity=".55"/>
            <g class="sv-scenes"></g><g class="sv-host"></g><g class="sv-front"></g>
          </svg>
          <button class="sv-big" aria-label="Play the video"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><span>Watch with Ram-sey · ${fmt(data.duration)}</span></button>
        </div>
        <div class="sv-q hidden" role="dialog" aria-modal="false" aria-label="Quick check"></div>
        <div class="sv-end hidden"></div>
        <div class="sv-cap" aria-live="off"></div>
        <div class="sv-bar">
          <button class="sv-btn sv-play" aria-label="Play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button>
          <span class="sv-time">0:00 / ${fmt(data.duration)}</span>
          <div class="sv-track"><input class="sv-seek" type="range" min="0" max="${data.duration}" step="0.1" value="0" aria-label="Video position"><div class="sv-marks"></div></div>
          <select class="sv-chap" aria-label="Jump to a chapter">${data.chapters.map((c) => `<option value="${c.t}">${esc(c.title)}</option>`).join('')}</select>
          <button class="sv-btn sv-cc on" aria-pressed="true" aria-label="Captions" title="Captions">CC</button>
          <button class="sv-btn sv-speed" aria-label="Playback speed" title="Speed">1×</button>
          <button class="sv-btn sv-full" aria-label="Full screen" title="Full screen"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button>
        </div>
      </div>`;
    const root = box.querySelector('.sv'), $ = (c) => root.querySelector(c);
    const svg = $('.sv-svg'), layer = $('.sv-scenes'), front = $('.sv-front');
    // The whole voice-over is downloaded first (about 1.6 MB) and played from memory. Some servers, including
    // Cloudflare Pages here, send the full file instead of the part asked for, and then browsers can't jump
    // around inside it: scrubbing, chapters and "Carry on" after a quick check would all snap back to 0:00.
    const audio = new Audio();
    audio.preload = 'auto';
    let blobUrl = null, wantPlay = false, gone = false;
    fetch(data.audio).then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); })
      .then((b) => { if (gone) return; blobUrl = URL.createObjectURL(b); audio.src = blobUrl; })
      .catch(() => { if (!gone) audio.src = data.audio; }); // fall back to streaming (plays, but may not seek)
    audio.addEventListener('canplay', () => { if (wantPlay) { wantPlay = false; play(); } });

    // background sparkles: little memory bits drifting in the dark
    const deco = $('.sv-deco');
    for (let i = 0; i < 26; i++) {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', (i * 397) % W); c.setAttribute('cy', (i * 211) % (H - 120)); c.setAttribute('r', 1.5 + (i % 3));
      c.setAttribute('fill', STONE); c.setAttribute('opacity', 0.15 + (i % 4) * 0.06);
      deco.appendChild(c);
    }

    const ram = makeRam($('.sv-host'));
    const tl = gsap.timeline({ paused: true });
    const hooks = [];
    const lines = data.lines, byId = Object.fromEntries(lines.map((l) => [l.id, l]));

    // ----- what scene files get to use -----
    const v = {
      K, tl, ram: ram.st, W, H,
      at: (id) => byId[id].t0,
      end: (id) => byId[id].t1,
      every: (fn) => hooks.push(fn),
      group(parent = layer) { const g = document.createElementNS(NS, 'g'); parent.appendChild(g); return g; },
      // A scene: a layer that fades in at `from` and out at `to` (seconds).
      scene(from, to) {
        const g = v.group();
        tl.fromTo(g, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 }, Math.max(0, from - 0.3));
        if (to != null) tl.to(g, { autoAlpha: 0, duration: 0.3 }, to - 0.35);
        return g;
      },
      // Put a drawing at (x, y) with a scale. Returns an inner group that can be animated freely.
      put(parent, markup, x, y, s = 1) {
        const outer = document.createElementNS(NS, 'g');
        outer.setAttribute('transform', `translate(${x} ${y}) scale(${s})`);
        const inner = document.createElementNS(NS, 'g');
        inner.innerHTML = markup;
        outer.appendChild(inner); parent.appendChild(outer);
        return inner;
      },
      pop(el, at, d = 0.45) { tl.fromTo(el, { autoAlpha: 0, scale: 0.4, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: d, ease: 'back.out(2)' }, at); return el; },
      show(el, at, dy = 24, d = 0.45) { tl.fromTo(el, { autoAlpha: 0, y: dy }, { autoAlpha: 1, y: 0, duration: d, ease: 'power3.out' }, at); return el; },
      hide(el, at, d = 0.3) { tl.to(el, { autoAlpha: 0, duration: d }, at); return el; },
      // Ram-sey
      move(at, x, y, s, d = 0.8) { tl.to(ram.st, { x, y, s, duration: d, ease: 'power2.inOut' }, at); },
      arms(at, l, r, d = 0.35) { tl.to(ram.st, { armL: l, armR: r, duration: d, ease: 'power2.out' }, at); },
      wave(at, times = 3) {
        tl.to(ram.st, { armR: -150, duration: 0.3, ease: 'power2.out' }, at)
          .to(ram.st, { armR: -115, duration: 0.22, yoyo: true, repeat: times * 2 - 1, ease: 'sine.inOut' }, at + 0.3)
          .to(ram.st, { armR: -20, duration: 0.35 }, at + 0.3 + times * 0.44);
      },
      point(at, d = 2) { tl.to(ram.st, { armR: -95, duration: 0.3, ease: 'back.out(2)' }, at).to(ram.st, { armR: -20, duration: 0.35 }, at + d); },
      mood(at, m) { tl.set(ram.st, { mood: m === 'worried' ? 1 : 0 }, at); },
      look(at, x) { tl.to(ram.st, { look: x, duration: 0.3 }, at); },
      hop(at) { tl.to(ram.st, { hop: 26, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 }, at); }
    };
    scenes[id](v);
    if (tl.duration() < data.duration) tl.to({}, { duration: data.duration - tl.duration() });

    // ----- chapter marks on the scrubber -----
    $('.sv-marks').innerHTML = data.chapters.slice(1).map((c) => `<i style="left:${(c.t / data.duration) * 100}%"></i>`).join('');

    // ----- the clock -----
    const env = data.env, step = data.envStep;
    let last = -1, raf = 0, ccOn = true, asked = new Set(), qOpen = null, pos = 0;
    // The audio is the clock once it has loaded; until then (or if it can't load) we keep our own position.
    const now = () => (!audio.paused && audio.readyState > 0 ? audio.currentTime : pos);
    audio.addEventListener('loadedmetadata', () => { if (pos) audio.currentTime = pos; });
    const capEl = $('.sv-cap'), seek = $('.sv-seek'), timeEl = $('.sv-time'), chap = $('.sv-chap');
    function level(t) {
      const i = Math.floor(t / step);
      const a = +(env[i] || 0) / 9, b = +(env[i + 1] || 0) / 9;
      return a + (b - a) * ((t / step) - i);
    }
    function frame(t) {
      tl.seek(Math.min(t, tl.duration()), true);
      ram.render(t, audio.paused && !opts.preview ? 0 : level(t));
      hooks.forEach((fn) => fn(t));
      const line = lines.find((l) => t >= l.t0 - 0.05 && t <= l.t1 + 0.25);
      const cap = ccOn && line ? line.cap : '';
      if (capEl.textContent !== cap) capEl.textContent = cap;
      capEl.classList.toggle('hidden', !ccOn);
      if (document.activeElement !== seek) seek.value = t;
      timeEl.textContent = `${fmt(t)} / ${fmt(data.duration)}`;
      let ci = 0; data.chapters.forEach((c, i) => { if (t >= c.t - 0.01) ci = i; });
      if (chap.selectedIndex !== ci) chap.selectedIndex = ci;
    }
    function loop() {
      raf = requestAnimationFrame(loop);
      const t = now();
      // quick-check pauses: only when the video reaches them by playing, not by jumping past
      if (!audio.paused) {
        const q = data.questions.find((qq) => !asked.has(qq) && last < qq.at && t >= qq.at && t - last < 1);
        if (q) { audio.pause(); audio.currentTime = pos = q.at; asked.add(q); ask(q); }
      }
      if (t !== last || !audio.paused) { pos = now(); frame(pos); last = pos; }
    }

    // ----- quick checks -----
    function ask(q) {
      qOpen = q;
      const box = $('.sv-q');
      box.innerHTML = `<p class="sv-q-k">Quick check</p><h3>${esc(q.q)}</h3><div class="sv-q-o">${q.o.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div><div class="sv-q-fb"></div>`;
      box.classList.remove('hidden');
      box.querySelectorAll('.opt').forEach((b) => b.onclick = () => {
        const i = +b.dataset.i, right = i === q.a;
        box.querySelectorAll('.opt').forEach((x, j) => { x.disabled = true; if (j === q.a) x.classList.add('right'); else if (j === i) x.classList.add('wrong'); });
        box.querySelector('.sv-q-fb').innerHTML = `<p><strong>${right ? 'Nice one!' : 'Not quite.'}</strong> ${esc(q.e)}</p><button class="btn sv-go">Carry on ▶</button>`;
        box.querySelector('.sv-go').onclick = () => { closeQ(); play(); };
        box.querySelector('.sv-go').focus();
      });
      box.querySelector('.opt').focus();
      setPlayIcon();
    }
    function closeQ() { qOpen = null; $('.sv-q').classList.add('hidden'); }

    // ----- controls -----
    const ICON_PLAY = '<path d="M8 5v14l11-7z"/>', ICON_PAUSE = '<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>';
    function setPlayIcon() {
      const playing = !audio.paused;
      $('.sv-play svg').innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
      $('.sv-play').setAttribute('aria-label', playing ? 'Pause' : 'Play');
      root.classList.toggle('playing', playing);
    }
    function play() {
      if (qOpen) return;
      $('.sv-big').classList.add('hidden'); $('.sv-end').classList.add('hidden');
      if (audio.ended || now() >= data.duration - 0.2) { audio.currentTime = pos = 0; asked = new Set(); }
      if (Math.abs(audio.currentTime - pos) > 0.3) { try { audio.currentTime = pos; } catch (e) { /* not loaded yet */ } }
      if (!audio.src || audio.readyState < 2) { wantPlay = true; $('.sv-big').classList.remove('hidden'); $('.sv-big span').textContent = 'Loading…'; return; }
      $('.sv-big span').textContent = `Watch with Ram-sey · ${fmt(data.duration)}`;
      audio.play().catch(() => {});
    }
    function toggle() { if (audio.paused) play(); else audio.pause(); }
    function jump(t) { closeQ(); pos = Math.max(0, Math.min(data.duration - 0.1, t)); try { audio.currentTime = pos; } catch (e) { /* not loaded yet */ } last = pos; frame(pos); }
    audio.addEventListener('play', setPlayIcon);
    audio.addEventListener('pause', setPlayIcon);
    audio.addEventListener('ended', () => {
      setPlayIcon();
      const end = $('.sv-end');
      end.innerHTML = `<h3>Nice work!</h3><p>Now test yourself while it's fresh.</p><div class="row"><button class="btn ghost sv-again">Watch again</button><button class="btn sv-quiz">Try the quiz →</button></div>`;
      end.classList.remove('hidden');
      end.querySelector('.sv-again').onclick = () => { audio.currentTime = pos = 0; asked = new Set(); play(); };
      end.querySelector('.sv-quiz').onclick = () => { if (typeof window.showTab === 'function') { window.showTab('quiz'); window.scrollTo(0, 0); } };
      try { localStorage.setItem('sh-vid-' + id, '1'); } catch (e) { /* private mode */ }
    });
    $('.sv-big').onclick = play;
    $('.sv-play').onclick = toggle;
    $('.sv-stage').addEventListener('click', (e) => { if (e.target.closest('.sv-q, .sv-end, .sv-big')) return; toggle(); });
    seek.addEventListener('input', () => jump(+seek.value));
    chap.addEventListener('change', () => { jump(+chap.value); if (audio.paused && $('.sv-big').classList.contains('hidden')) play(); });
    $('.sv-cc').onclick = () => { ccOn = !ccOn; $('.sv-cc').classList.toggle('on', ccOn); $('.sv-cc').setAttribute('aria-pressed', ccOn); frame(now()); };
    const speeds = [1, 1.25, 1.5, 0.85];
    $('.sv-speed').onclick = () => { const i = (speeds.indexOf(audio.playbackRate) + 1) % speeds.length; audio.playbackRate = speeds[i]; $('.sv-speed').textContent = speeds[i] + '×'; };
    $('.sv-full').onclick = () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (root.requestFullscreen) root.requestFullscreen().catch(() => root.classList.toggle('sv-max'));
      else root.classList.toggle('sv-max'); // iPhone: fill the window instead
    };
    root.addEventListener('keydown', (e) => {
      if (e.target.closest('select, button.opt, .sv-q button')) return;
      if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); jump(now() + 5); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); jump(now() - 5); }
      else if (e.key === 'c') $('.sv-cc').click();
      else if (e.key === 'f') $('.sv-full').click();
    });

    frame(0.01);
    raf = requestAnimationFrame(loop);
    return {
      id, root, audio, tl,
      seek: (t) => jump(t), // used by tests
      pause: () => audio.pause(),
      destroy() { gone = true; cancelAnimationFrame(raf); audio.pause(); audio.removeAttribute('src'); audio.load(); if (blobUrl) URL.revokeObjectURL(blobUrl); tl.kill(); }
    };
  }

  window.StudyVideo = { scenes, mount, unmount, pause: () => active && active.pause(), K, get active() { return active; } };
})();
