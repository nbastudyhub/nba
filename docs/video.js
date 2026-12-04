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
      if (kind === 'amb') kind = 'gold';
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

  // ---------- Text helpers ----------
  // Split text into lines of at most n characters (SVG text doesn't wrap by itself).
  function wrap(text, n) {
    const out = [];
    let cur = '';
    for (const w of String(text).split(/\s+/)) {
      if (cur && (cur + ' ' + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
    }
    if (cur) out.push(cur);
    return out;
  }
  // Several lines of text, centred on (0, 0) unless anchor is 'start'.
  function lines(arr, size, fill = PAPER, weight = 700, lh = 1.3, anchor = 'middle', family = 'IBM Plex Sans, sans-serif') {
    const top = -((arr.length - 1) * size * lh) / 2 + size * 0.36;
    return arr.map((t, i) => `<text x="0" y="${top + i * size * lh}" text-anchor="${anchor}" font-family="${family}" font-weight="${weight}" font-size="${size}" fill="${fill}">${esc(t)}</text>`).join('');
  }

  const textLines = lines; // the player's own `lines` means the narration, so hand-made scenes use this name

  // ---------- More props for the scene layouts ----------
  // Each: markup drawn round (0, 0), cy = where its middle is (for arrows), lb = where its label goes.
  const o = (s) => `stroke="${INK}" stroke-width="${s || 5}"`;
  function person(body, face = 'smile', bad = false) {
    const line = bad ? RED : INK;
    return `<rect x="-34" y="-82" width="68" height="82" rx="26" fill="${body}" stroke="${line}" stroke-width="5"/>`
      + `<circle cy="-108" r="27" fill="#f4d3b5" stroke="${line}" stroke-width="5"/>`
      + `<circle cx="-9" cy="-111" r="3.5" fill="${INK}"/><circle cx="9" cy="-111" r="3.5" fill="${INK}"/>`
      + (face === 'smile' ? `<path d="M-9 -98 q9 8 18 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
        : face === 'sly' ? `<path d="M-10 -97 q12 4 20 -4" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-16 -120 l12 4 M16 -120 l-12 4" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`
          : `<path d="M-9 -94 q9 -7 18 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`);
  }
  const ICONS = {
    laptop: { m: K.laptop(), cy: -50, lb: 30 },
    router: { m: K.router(), cy: -40, lb: 28 },
    hacker: { m: K.hacker(), cy: -80, lb: 28 },
    building: { m: K.building(''), cy: -120, lb: 28 },
    house: { m: K.house(''), cy: -110, lb: 28 },
    tv: { m: K.tv(), cy: -60, lb: 26 },
    phone: { m: K.smallPhone(), cy: 0, lb: 72 },
    padlock: { m: K.padlock(), cy: 0, lb: 70 },
    unlocked: { m: K.padlock(true, RED), cy: 0, lb: 70 },
    shield: { m: K.shield(), cy: 0, lb: 96 },
    magnifier: { m: K.magnifier(), cy: 0, lb: 100 },
    warn: { m: K.warn(44), cy: 0, lb: 70 },
    tick: { m: K.tick(30), cy: 0, lb: 56 },
    cross: { m: K.cross(30), cy: 0, lb: 56 },
    person: { m: person(STONE), cy: -68, lb: 28 },
    staff: { m: person('#4cc38a'), cy: -68, lb: 28 },
    boss: { m: person(GOLD), cy: -68, lb: 28 },
    worried: { m: person(STONE, 'sad'), cy: -68, lb: 28 },
    insider: { m: person('#3d1a2c', 'sly', true), cy: -68, lb: 28 },
    server: { m: `<rect x="-62" y="-160" width="124" height="160" rx="10" fill="#1e5f8e" ${o()}/>` + [0, 1, 2].map((i) => `<rect x="-48" y="${-146 + i * 48}" width="96" height="36" rx="6" fill="#0c3052"/><circle cx="-30" cy="${-128 + i * 48}" r="5" fill="${GOOD}"/><rect x="-14" y="${-131 + i * 48}" width="50" height="7" rx="3" fill="#2c5a80"/>`).join(''), cy: -80, lb: 28 },
    cloud: { m: `<path d="M-80 30 h150 a40 40 0 0 0 0 -80 a56 56 0 0 0 -104 -18 a44 44 0 0 0 -46 98 z" fill="#cfe3f2" ${o()}/>`, cy: 0, lb: 64 },
    usb: { m: `<rect x="-26" y="-50" width="52" height="80" rx="10" fill="#1e5f8e" ${o()}/><rect x="-16" y="-78" width="32" height="30" rx="3" fill="#a3bbd0" ${o(4)}/><rect x="-9" y="-70" width="6" height="8" fill="${INK}"/><rect x="3" y="-70" width="6" height="8" fill="${INK}"/>`, cy: -20, lb: 60 },
    badusb: { m: `<rect x="-26" y="-50" width="52" height="80" rx="10" fill="#3d1a2c" stroke="${RED}" stroke-width="5"/><rect x="-16" y="-78" width="32" height="30" rx="3" fill="#a3bbd0" ${o(4)}/><path d="M-10 -20 l20 20 M10 -20 l-20 20" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>`, cy: -20, lb: 60 },
    email: { m: `<rect x="-64" y="-44" width="128" height="88" rx="10" fill="${PAPER}" ${o()}/><path d="M-60 -38 L0 8 L60 -38" stroke="${INK}" stroke-width="5" fill="none" stroke-linejoin="round"/>`, cy: 0, lb: 70 },
    phish: { m: `<rect x="-64" y="-44" width="128" height="88" rx="10" fill="${PAPER}" stroke="${RED}" stroke-width="5"/><path d="M-60 -38 L0 8 L60 -38" stroke="${INK}" stroke-width="5" fill="none"/><path d="M40 -90 v60 a18 18 0 1 1 -30 -8" stroke="${RED}" stroke-width="7" fill="none" stroke-linecap="round"/>`, cy: 0, lb: 70 },
    file: { m: `<path d="M-46 -60 h62 l30 30 v90 h-92 z" fill="${PAPER}" ${o()} stroke-linejoin="round"/><path d="M16 -60 v30 h30" fill="none" ${o(4)}/>` + [0, 1, 2].map((i) => `<rect x="-30" y="${-10 + i * 20}" width="${56 - i * 10}" height="7" rx="3" fill="#a3bbd0"/>`).join(''), cy: 0, lb: 80 },
    database: { m: `<path d="M-60 -50 v100 a60 18 0 0 0 120 0 v-100" fill="#1e5f8e" ${o()}/><ellipse cy="-50" rx="60" ry="18" fill="#629cc3" ${o()}/><path d="M-60 0 a60 18 0 0 0 120 0" fill="none" ${o(4)}/>`, cy: 0, lb: 86 },
    camera: { m: `<path d="M-60 -40 h20 v50" fill="none" ${o(8)} stroke-linecap="round"/><g transform="rotate(14)"><rect x="-44" y="-62" width="100" height="44" rx="10" fill="${PAPER}" ${o()}/><rect x="52" y="-52" width="22" height="24" rx="4" fill="#1e5f8e" ${o(4)}/><circle cx="-24" cy="-40" r="6" fill="${RED}"/></g>`, cy: -20, lb: 60 },
    keycard: { m: `<rect x="-60" y="-38" width="120" height="76" rx="10" fill="${STONE}" ${o()}/><rect x="-44" y="-20" width="30" height="24" rx="4" fill="${GOLD}" ${o(3)}/><rect x="-44" y="16" width="88" height="8" rx="4" fill="#03203C"/><circle cx="34" cy="-12" r="14" fill="none" stroke="#03203C" stroke-width="4"/>`, cy: 0, lb: 64 },
    door: { m: `<rect x="-60" y="-190" width="120" height="190" rx="6" fill="#0c3052" ${o()}/><rect x="-46" y="-176" width="92" height="176" rx="4" fill="#1e5f8e" ${o(4)}/><circle cx="30" cy="-92" r="7" fill="${GOLD}"/><rect x="70" y="-120" width="34" height="50" rx="6" fill="${PAPER}" ${o(4)}/><circle cx="87" cy="-95" r="7" fill="${GOOD}"/>`, cy: -95, lb: 28 },
    fingerprint: { m: [14, 26, 38, 50].map((r) => `<path d="M${-r} 10 a${r} ${r + 6} 0 0 1 ${r * 2} 0" stroke="${STONE}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('') + `<path d="M0 10 v30" stroke="${STONE}" stroke-width="7" stroke-linecap="round"/>`, cy: 0, lb: 70 },
    bug: { m: `<path d="M-46 -26 l-20 -14 M-50 0 h-24 M-46 26 l-20 14 M46 -26 l20 -14 M50 0 h24 M46 26 l20 14" stroke="${RED}" stroke-width="7" stroke-linecap="round"/><ellipse rx="48" ry="40" fill="#3d1a2c" stroke="${RED}" stroke-width="5"/><path d="M0 -40 v80" stroke="${RED}" stroke-width="4"/><circle cx="-16" cy="-52" r="16" fill="#3d1a2c" stroke="${RED}" stroke-width="5"/><circle cx="16" cy="-52" r="16" fill="#3d1a2c" stroke="${RED}" stroke-width="5"/><circle cx="-16" cy="-52" r="5" fill="${RED}"/><circle cx="16" cy="-52" r="5" fill="${RED}"/>`, cy: 0, lb: 66 },
    wall: { m: [0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${-75 + c * 50 + (r % 2 ? 25 : 0) - (r % 2 && c === 2 ? 25 : 0)}" y="${-120 + r * 30}" width="${r % 2 && c === 2 ? 25 : 48}" height="28" rx="3" fill="#a5533a" stroke="${INK}" stroke-width="3"/>`).join('')).join('') + `<path d="M-12 -126 q-14 -30 6 -50 q-2 20 14 26 q6 -14 2 -26 q22 20 6 50 z" fill="${GOLD}" ${o(3)}/>`, cy: -60, lb: 28 },
    coin: { m: `<circle r="46" fill="${GOLD}" ${o()}/><circle r="34" fill="none" stroke="#9a6a12" stroke-width="4"/><text y="16" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="44" fill="${INK}">£</text>`, cy: 0, lb: 70 },
    clock: { m: `<circle r="48" fill="${PAPER}" ${o()}/><path d="M0 0 V-30 M0 0 L22 12" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><circle r="5" fill="${INK}"/>`, cy: 0, lb: 72 },
    eye: { m: `<path d="M-64 0 q64 -60 128 0 q-64 60 -128 0 z" fill="${PAPER}" ${o()}/><circle r="22" fill="${RED}"/><circle r="9" fill="${INK}"/>`, cy: 0, lb: 56 },
    mask: { m: `<path d="M-60 -30 q60 -40 120 0 q-4 60 -60 64 q-56 -4 -60 -64 z" fill="#1a2433" stroke="${RED}" stroke-width="5"/><ellipse cx="-24" cy="-8" rx="14" ry="9" fill="${RED}"/><ellipse cx="24" cy="-8" rx="14" ry="9" fill="${RED}"/>`, cy: 0, lb: 60 },
    globe: { m: `<circle r="50" fill="#1e5f8e" ${o()}/><ellipse rx="22" ry="50" fill="none" ${o(4)}/><path d="M-50 0 h100 M-44 -24 h88 M-44 24 h88" stroke="${INK}" stroke-width="4"/>`, cy: 0, lb: 74 },
    gear: { m: `<g fill="#a3bbd0" stroke="${INK}" stroke-width="4">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<rect x="-10" y="-58" width="20" height="24" rx="4" transform="rotate(${a})"/>`).join('')}<circle r="42"/></g><circle r="14" fill="#03203C"/>`, cy: 0, lb: 76 },
    chart: { m: `<rect x="-64" y="-50" width="128" height="100" rx="10" fill="${PAPER}" ${o()}/><path d="M-46 -26 L-14 -6 L10 -22 L44 28" stroke="${RED}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 28 l-4 -20 M44 28 l-20 -2" stroke="${RED}" stroke-width="7" stroke-linecap="round"/>`, cy: 0, lb: 72 },
    law: { m: `<path d="M0 -60 V50 M-50 50 h100 M-60 -40 h120" stroke="${PAPER}" stroke-width="8" stroke-linecap="round"/><path d="M-60 -40 l-22 44 h44 z M60 -40 l-22 44 h44 z" fill="${GOLD}" ${o(4)} stroke-linejoin="round"/>`, cy: 0, lb: 74 },
    bot: { m: `<rect x="-46" y="-40" width="92" height="76" rx="16" fill="#3d1a2c" stroke="${RED}" stroke-width="5"/><circle cx="-18" cy="-4" r="10" fill="${RED}"/><circle cx="18" cy="-4" r="10" fill="${RED}"/><path d="M0 -40 v-22" stroke="${RED}" stroke-width="5"/><circle cy="-66" r="7" fill="${RED}"/><rect x="-20" y="18" width="40" height="6" rx="3" fill="${RED}"/>`, cy: 0, lb: 60 },
    key: { m: `<circle cx="-34" r="26" fill="none" stroke="${GOLD}" stroke-width="12"/><path d="M-8 0 H60 M40 0 v18 M54 0 v14" stroke="${GOLD}" stroke-width="12" stroke-linecap="round"/>`, cy: 0, lb: 50 },
    disk: { m: `<rect x="-60" y="-44" width="120" height="88" rx="10" fill="#1e5f8e" ${o()}/><circle cx="-6" r="28" fill="#a3bbd0" ${o(4)}/><circle cx="-6" r="6" fill="${INK}"/><circle cx="42" cy="30" r="5" fill="${GOOD}"/>`, cy: 0, lb: 66 },
    certificate: { m: `<rect x="-70" y="-50" width="140" height="100" rx="8" fill="${PAPER}" ${o()}/><rect x="-50" y="-30" width="80" height="8" rx="4" fill="#a3bbd0"/><rect x="-50" y="-12" width="60" height="8" rx="4" fill="#a3bbd0"/><circle cx="40" cy="22" r="18" fill="${GOLD}" ${o(4)}/><path d="M32 38 l-6 22 l14 -8 l14 8 l-6 -22" fill="${GOLD}" ${o(3)}/>`, cy: 0, lb: 76 },
    ram: { m: `<rect x="-90" y="-36" width="180" height="72" rx="8" fill="#1f7a55" ${o()}/><rect x="-74" y="-28" width="148" height="40" rx="6" fill="${STONE}" ${o(3)}/>` + Array.from({ length: 12 }, (_, i) => `<rect x="${-82 + i * 14}" y="16" width="8" height="16" rx="1" fill="${GOLD}"/>`).join(''), cy: 0, lb: 56 },
    wifi: { m: [24, 48, 72].map((r) => `<path d="M${-r * 0.8} ${-r * 0.6 + 20} a${r} ${r} 0 0 1 ${r * 1.6} 0" stroke="${STONE}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('') + `<circle cy="28" r="10" fill="${STONE}"/>`, cy: 0, lb: 60 },
    bomb: { m: `<circle cy="10" r="44" fill="#1a2433" stroke="${RED}" stroke-width="5"/><path d="M24 -26 q18 -20 34 -14" stroke="${GOLD}" stroke-width="6" fill="none"/><circle cx="60" cy="-42" r="8" fill="${GOLD}"/>`, cy: 0, lb: 70 },
    trash: { m: `<path d="M-44 -40 h88 l-10 96 h-68 z" fill="#a3bbd0" ${o()} stroke-linejoin="round"/><rect x="-54" y="-56" width="108" height="18" rx="6" fill="#a3bbd0" ${o()}/><path d="M-16 -20 v56 M16 -20 v56" stroke="${INK}" stroke-width="5"/>`, cy: 0, lb: 76 },
    news: { m: `<rect x="-70" y="-50" width="140" height="100" rx="8" fill="${PAPER}" ${o()}/><rect x="-56" y="-38" width="112" height="16" rx="3" fill="${RED}"/><rect x="-56" y="-12" width="50" height="40" rx="3" fill="#a3bbd0"/>` + [0, 1, 2].map((i) => `<rect x="2" y="${-12 + i * 15}" width="54" height="7" rx="3" fill="#a3bbd0"/>`).join(''), cy: 0, lb: 76 }
  };
  const icon = (name) => ICONS[name] || ICONS.warn;

  // ---------- Scene layouts, written as data in scripts/videos/<lesson id>.json ----------
  // Each chapter has a "title" (its name in the chapter menu), a "layout" and the lines Ram-sey says during it.
  // "heading" is the chip at the top of the scene; "head" is a big title inside list, flow and grid layouts. "at" in a layout = the line number
  // in that chapter when something appears (0 = the chapter's first line), with "d" seconds of delay.
  // Chapter helpers shared by the data layouts and the hand-made scene files.
  // chapter(ci, spec) makes the chapter's layer (fading in and out with it), applies the "ram" reactions written on
  // its lines, adds its heading chip, and draws a shared layout if spec.layout is given. It returns the chapter's
  // context: c.g (the layer), c.at(line, delay), c.start, c.endT, c.L (its lines).
  function kit(v, data) {
    const CORNER = [165, 655, 0.52];
    const byChapter = {};
    data.lines.forEach((l) => { const [, c, i] = /^c(\d+)l(\d+)$/.exec(l.id) || []; if (c != null) (byChapter[c] = byChapter[c] || [])[+i] = l; });
    const firstT = (ci) => byChapter[ci] && byChapter[ci][0].t0;
    function ctx(ci) {
      const L = byChapter[ci] || [];
      const at = (i = 0, d = 0.3) => L[Math.max(0, Math.min(i, L.length - 1))].t0 + d;
      const start = firstT(ci), next = firstT(ci + 1);
      const endT = next != null ? next : data.duration;
      const T = (x) => at(x && x.at != null ? x.at : 0, x && x.d != null ? x.d : 0.3);
      return { at, T, start, next, endT, L, ci, data, CORNER, end: (i) => L[Math.max(0, Math.min(i, L.length - 1))].t1 };
    }
    function chapter(ci, sp = {}) {
      const c = ctx(ci);
      c.g = v.scene(c.start, c.next != null ? c.next : null);
      if (sp.layout !== 'intro') v.mood(c.start - 0.2, 'happy');
      c.L.forEach((l) => {
        if (!l.ram) return;
        for (const r of l.ram.split(/[ ,]+/)) {
          const t = l.t0 + 0.2;
          if (r === 'wave') v.wave(t, 3); else if (r === 'point') v.point(t, 2.2); else if (r === 'hop') v.hop(t);
          else if (r === 'worried' || r === 'happy') v.mood(t, r); else if (r === 'look') { v.look(t, 0.8); v.look(l.t1, 0); }
        }
      });
      if (sp.heading) v.pop(v.put(c.g, v.K.chip(sp.heading, sp.headingKind || 'acc', 24), 805, 66), c.start + 0.3);
      if (sp.layout) (LAYOUTS[sp.layout] || LAYOUTS.stage)(v, c.g, sp, c);
      return c;
    }
    return { ctx, chapter, count: Object.keys(byChapter).length, CORNER };
  }

  function auto(v, data) {
    const k = kit(v, data);
    data.scenes.forEach((sp, ci) => k.chapter(ci, sp));
  }

  const ram = (v, x, y, s, t, d = 0.9) => v.move(t, x, y, s, d);
  const LAYOUTS = {
    intro(v, g, sp, c) {
      const { K, tl } = v;
      v.ram.x = 640; v.ram.y = 640; v.ram.s = 1.05;
      v.pop(v.put(g, K.chip(sp.chip || c.data.title.toUpperCase(), 'acc', 24), 640, 70), c.start);
      v.wave(c.at(0, 0.2), 3); v.hop(c.at(0, 0.1));
      if (c.L.length > 2) {
        const bits = v.put(g, K.bits(), 640, 330);
        tl.fromTo(bits, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: -10, duration: 0.6 }, c.at(1, 0.3));
        tl.to(bits, { y: -70, autoAlpha: 0, duration: 1.4 }, c.at(1, 1.4));
      }
      if (sp.big) {
        const w = wrap(sp.big, 46);
        const h = 70 + w.length * 40;
        const card = v.put(g, K.card(1000, h, '') + `<g transform="translate(0 ${-h / 2 + 30})">${K.label('BIG QUESTION', 18, STONE, 700)}</g>` + `<g transform="translate(0 16)">${lines(w, 30)}</g>`, 640, 120 + h / 2);
        v.show(card, c.at(sp.bigAt != null ? sp.bigAt : c.L.length - 1, 0.2));
        v.arms(c.at(c.L.length - 1, 0.2), 20, -60);
      }
      const end = c.L[c.L.length - 1].t1;
      v.arms(end, 20, -20);
      ram(v, ...c.CORNER, end - 0.2);
    },
    tip(v, g, sp, c) {
      const { K } = v;
      ram(v, 640, 650, 1, c.start - 0.3);
      v.pop(v.put(g, K.chip(sp.chip || 'TOP EXAM TIP', 'gold', 30), 640, 66), c.start + 0.2);
      const w = wrap(sp.tip, 54), s2 = sp.sub ? wrap(sp.sub, 64) : [];
      const h = 60 + w.length * 38 + s2.length * 32;
      v.pop(v.put(g, K.card(1000, h, '') + `<g transform="translate(0 ${-h / 2 + 30 + (w.length * 38) / 2})">${lines(w, 28)}</g>`
        + (s2.length ? `<g transform="translate(0 ${h / 2 - 22 - (s2.length * 32) / 2})">${lines(s2, 23, '#a3bbd0', 600)}</g>` : ''), 640, 120 + h / 2), c.T(sp));
      v.wave(c.at(c.L.length - 1, 0.3), 3);
      v.hop(c.at(c.L.length - 1, 2.2));
    },
    stage(v, g, sp, c) {
      const { K, tl } = v;
      const ids = {};
      for (const it of sp.items || []) {
        const t = c.T(it);
        let el = null;
        if (it.icon) {
          const ic = icon(it.icon), s = it.s || 1;
          el = v.put(g, ic.m, it.x, it.y, s);
          v.pop(el, t);
          ids[it.id || it.icon] = { x: it.x, y: it.y + ic.cy * s, el };
          if (it.label) {
            const lab = v.show(v.put(g, K.label(it.label, 20, it.labelColor || PAPER, 700), it.x, it.y + ic.lb * s), t + 0.1, 10);
            if (it.hide != null) v.hide(lab, c.at(it.hide, it.hd != null ? it.hd : 0.2));
          }
        } else if (it.chip) {
          el = v.pop(v.put(g, K.chip(it.chip, it.kind || 'acc', it.size || 24), it.x, it.y), t);
          if (it.id) ids[it.id] = { x: it.x, y: it.y, el };
        } else if (it.text) {
          el = v.show(v.put(g, lines(wrap(it.text, it.wrap || 40), it.size || 24, it.color || PAPER, 700), it.x, it.y), t, 12);
        } else if (it.link) {
          const a = ids[it.link[0]], b = ids[it.link[1]];
          if (!a || !b) continue;
          const col = it.kind === 'bad' ? RED : it.kind === 'good' ? GOOD : STONE;
          const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len, pad = it.pad || 70;
          const x1 = a.x + ux * pad, y1 = a.y + uy * pad, x2 = b.x - ux * pad, y2 = b.y - uy * pad;
          el = v.put(g, `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${col}" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round"/>`
            + `<path d="M${x2} ${y2} l${-ux * 16 - uy * 10} ${-uy * 16 + ux * 10} M${x2} ${y2} l${-ux * 16 + uy * 10} ${-uy * 16 - ux * 10}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`, 0, 0);
          tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, t);
          if (it.packet) {
            const until = it.until != null ? c.at(it.until, 0) : c.endT - 0.5;
            v.stream(g, it.packet, it.kind === 'good' ? 'good' : it.kind === 'bad' ? 'bad' : 'plain', x1, y1 - 30, x2, y2 - 30, t + 0.4, until, it.every || 1.5);
          }
        }
        if (el && it.hide != null) v.hide(el, c.at(it.hide, it.hd != null ? it.hd : 0.2));
        if (el && it.pulse != null) tl.to(el, { scale: 1.15, transformOrigin: '50% 50%', duration: 0.2, yoyo: true, repeat: 3 }, c.at(it.pulse, 0.3));
      }
    },
    flow(v, g, sp, c) {
      const { K } = v;
      const steps = sp.steps.slice(0, 5), n = steps.length, gap = 12, x0 = 360, W2 = 890;
      const cw = (W2 - gap * (n - 1)) / n, y = sp.head ? 230 : 190, h = 190, tip = 18;
      if (sp.head) v.pop(v.put(g, K.title(sp.head.toUpperCase(), 32), 805, 160), c.start + 0.3);
      steps.forEach((st, i) => {
        const x = x0 + i * (cw + gap);
        const col = { acc: ['#123c60', STONE], bad: ['#3d1a2c', RED], good: ['#0f3b3a', GOOD], amb: ['#33301f', GOLD] }[st.kind || 'acc'];
        const pts = `0,0 ${cw - tip},0 ${cw},${h / 2} ${cw - tip},${h} 0,${h}` + (i ? ` ${tip},${h / 2}` : '');
        const cx = cw / 2 + (i ? tip / 2 : 0) - tip / 2;
        const sub = wrap(st.sub || '', Math.max(10, Math.floor((cw - 40) / 8.6))).slice(0, 4);
        const head = wrap(st.head, Math.max(8, Math.floor((cw - 30) / 11.5))).slice(0, 2);
        const el = v.put(g, `<polygon points="${pts}" fill="${col[0]}" stroke="${col[1]}" stroke-width="3" stroke-linejoin="round"/>`
          + `<g transform="translate(${cx} ${42 + (head.length - 1) * 12})">${lines(head, 21, PAPER, 800, 1.15)}</g>`
          + `<g transform="translate(${cx} ${110 + (head.length - 1) * 10})">${lines(sub, 15, '#c4d6e4', 600, 1.3)}</g>`, x, y);
        v.show(el, c.T(st), 16);
      });
      if (sp.note) v.pop(v.put(g, K.chip(sp.note, sp.noteKind || 'plain', 22), 805, y + h + 70), c.T({ at: sp.noteAt != null ? sp.noteAt : c.L.length - 1 }));
    },
    list(v, g, sp, c) {
      const { K } = v;
      const items = sp.items.slice(0, 7);
      const rows = items.map((it) => wrap(it.text, 50));
      const heights = rows.map((r) => 26 + r.length * 32);
      const titleH = sp.head ? 66 : 20;
      const H2 = titleH + heights.reduce((a, b) => a + b, 0) + 20;
      const top = sp.heading ? 112 : 70, cx = 805;
      v.pop(v.put(g, K.card(880, H2, sp.head ? sp.head.toUpperCase() : ''), cx, top + H2 / 2), c.start + 0.2);
      let y = top + titleH;
      items.forEach((it, i) => {
        const yy = y + heights[i] / 2;
        const ic = it.icon || 'dot';
        const mark = ic === 'tick' ? K.tick(18) : ic === 'cross' ? K.cross(18) : ic === 'warn' ? K.warn(18) : ic === 'num' ? `<circle r="18" fill="#123c60" stroke="${STONE}" stroke-width="3"/><text y="7" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="20" fill="${PAPER}">${i + 1}</text>` : ICONS[ic] ? `<g transform="scale(.32) translate(0 ${-ICONS[ic].cy})">${ICONS[ic].m}</g>` : `<circle r="9" fill="${STONE}"/>`;
        const el = v.put(g, `<g transform="translate(-390 0)">${mark}</g><g transform="translate(-355 0)">${lines(rows[i], 25, PAPER, 700, 1.28, 'start')}</g>`, cx, yy);
        v.show(el, c.T(it), 14);
        y += heights[i];
      });
    },
    compare(v, g, sp, c) {
      const { K } = v;
      const cols = [[sp.left, 600], [sp.right, 1010]];
      const rows = sp.rows.slice(0, 5).map((r) => [wrap(r.l, 26), wrap(r.r, 26)]);
      const hs = rows.map((r) => 22 + Math.max(r[0].length, r[1].length) * 28);
      const top = sp.heading ? 120 : 80, H2 = 80 + hs.reduce((a, b) => a + b, 0) + 16;
      cols.forEach(([col, x]) => {
        v.pop(v.put(g, K.card(390, H2, ''), x, top + H2 / 2), c.start + 0.2);
        v.pop(v.put(g, K.chip(col.title, col.kind || 'acc', 26), x, top + 38), c.start + 0.4);
      });
      let y = top + 82;
      sp.rows.slice(0, 5).forEach((r, i) => {
        const yy = y + hs[i] / 2;
        const el = v.put(g, `<g transform="translate(420 ${yy})">${lines(rows[i][0], 21, PAPER, 600, 1.3, 'start')}</g><g transform="translate(830 ${yy})">${lines(rows[i][1], 21, PAPER, 600, 1.3, 'start')}</g>`
          + (i ? `<path d="M425 ${y} h340 M835 ${y} h340" stroke="#2c5a80" stroke-width="2"/>` : ''), 0, 0);
        v.show(el, c.T(r), 12);
        y += hs[i];
      });
    },
    term(v, g, sp, c) {
      const { K } = v;
      v.pop(v.put(g, K.chip(sp.term, sp.kind || 'acc', 40), 805, sp.heading ? 170 : 130), c.T({ at: sp.at || 0 }));
      const w = wrap(sp.def, 46), h = 60 + w.length * 40;
      const y = (sp.heading ? 230 : 190) + h / 2;
      v.show(v.put(g, K.card(880, h, '') + lines(w, 29), 805, y), c.T({ at: sp.defAt != null ? sp.defAt : (sp.at || 0), d: 1 }));
      if (sp.icon) v.pop(v.put(g, icon(sp.icon).m, 805, y + h / 2 + 100 - icon(sp.icon).cy * 0.8, 0.8), c.T({ at: sp.iconAt != null ? sp.iconAt : 0, d: 1.5 }));
      if (sp.example) {
        const e = wrap('e.g. ' + sp.example, 56);
        v.show(v.put(g, lines(e, 23, '#a3bbd0', 600), 805, y + h / 2 + (sp.icon ? 220 : 50) + e.length * 14), c.T({ at: sp.exampleAt != null ? sp.exampleAt : c.L.length - 1 }), 10);
      }
    },
    grid(v, g, sp, c) {
      const { K } = v;
      const tiles = sp.tiles.slice(0, 6), n = tiles.length;
      const cols = n <= 3 ? n : n === 4 ? 2 : 3, rws = Math.ceil(n / cols);
      const tw = cols === 2 ? 330 : 270, th = rws === 1 ? 250 : 200, gx = 20, gy = 20;
      const top = sp.head ? 200 : (sp.heading ? 130 : 100);
      if (sp.head) v.pop(v.put(g, K.title(sp.head.toUpperCase(), 32), 805, 150), c.start + 0.3);
      const left = 805 - (cols * tw + (cols - 1) * gx) / 2;
      tiles.forEach((tile, i) => {
        const x = left + (i % cols) * (tw + gx) + tw / 2, y = top + Math.floor(i / cols) * (th + gy) + th / 2;
        const ic = icon(tile.icon);
        const gs = { building: 0.36, house: 0.42, door: 0.42, server: 0.45, hacker: 0.5, wall: 0.48, tv: 0.55 }[tile.icon] || 0.58;
        const lab = wrap(tile.label, cols === 2 ? 26 : 20).slice(0, 3);
        const col = tile.kind === 'bad' ? RED : tile.kind === 'good' ? GOOD : tile.kind === 'gold' ? GOLD : STONE;
        const el = v.put(g, `<rect x="${-tw / 2}" y="${-th / 2}" width="${tw}" height="${th}" rx="18" fill="#0f3557" stroke="${col}" stroke-width="3"/>`
          + `<g transform="translate(0 ${-th / 2 + (th - 40 - lab.length * 22) / 2 - ic.cy * gs}) scale(${gs})">${ic.m}</g>`
          + `<g transform="translate(0 ${th / 2 - 22 - lab.length * 12})">${lines(lab, 20, PAPER, 800, 1.2)}</g>`, x, y);
        v.pop(el, c.T(tile));
      });
    }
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
      if (data.custom || !data.scenes) await loadScript(`videos/${id}.js?v=${encodeURIComponent(data.custom || data.audio.split('v=')[1] || '1')}`);
    } catch (e) { box.innerHTML = '<p class="muted">The video couldn\'t load. Check your connection and try again.</p>'; return null; }
    if ((!data.scenes && !scenes[id]) || !window.gsap) { box.innerHTML = '<p class="muted">The video couldn\'t load.</p>'; return null; }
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
      hop(at) { tl.to(ram.st, { hop: 26, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 }, at); },
      // ---- animation helpers for hand-made scenes ----
      // move a drawing (made with put) by an offset, over d seconds
      slide(el, at, x, y, d = 0.8, ease = 'power2.inOut') { tl.to(el, { x, y, duration: d, ease }, at); return el; },
      // walk: slide with a little bounce in each step
      walk(el, at, x, y, d = 1.6) {
        tl.to(el, { x, duration: d, ease: 'none' }, at);
        if (y != null) tl.to(el, { y, duration: d, ease: 'none' }, at);
        tl.to(el, { rotation: 4, duration: d / 8, yoyo: true, repeat: 7, ease: 'sine.inOut', transformOrigin: '50% 100%' }, at);
        return el;
      },
      shake(el, at, n = 5) { tl.to(el, { x: '+=8', duration: 0.05, yoyo: true, repeat: n * 2 - 1, ease: 'none' }, at); return el; },
      spin(el, at, deg = 360, d = 0.8) { tl.to(el, { rotation: '+=' + deg, duration: d, transformOrigin: '50% 50%', ease: 'power2.inOut' }, at); return el; },
      blink(el, at, n = 3) { tl.to(el, { autoAlpha: 0.2, duration: 0.18, yoyo: true, repeat: n * 2 - 1 }, at); return el; },
      grow(el, at, s = 1.25, d = 0.4) { tl.to(el, { scale: s, transformOrigin: '50% 50%', duration: d, ease: 'back.out(2)' }, at); return el; },
      // draw a line or path as if a pen is drawing it
      draw(parent, d, at, color = STONE, width = 5, dur = 0.8, dash = '') {
        const el = v.put(parent, `<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`, 0, 0);
        const path = el.firstChild, len = path.getTotalLength ? path.getTotalLength() : 500;
        if (dash) { tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, at); path.setAttribute('stroke-dasharray', dash); return el; }
        path.setAttribute('stroke-dasharray', len);
        tl.fromTo(path, { attr: { 'stroke-dashoffset': len } }, { attr: { 'stroke-dashoffset': 0 }, duration: dur, ease: 'power1.inOut' }, at);
        tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, at);
        return el;
      },
      // a speech bubble for any character; tail points down to (x, y)
      bubble(parent, text, x, y, at, until, kind = 'plain', size = 22) {
        const w = wrap(text, 26), bw = Math.max(...w.map((t) => t.length)) * size * 0.56 + 36, bh = w.length * size * 1.3 + 26;
        const fill = kind === 'bad' ? '#3d1a2c' : kind === 'good' ? '#0f3b3a' : '#f2f6fa', ink = kind === 'plain' ? INK : PAPER, line = kind === 'bad' ? RED : kind === 'good' ? GOOD : INK;
        const el = v.put(parent, `<rect x="${-bw / 2}" y="${-bh - 18}" width="${bw}" height="${bh}" rx="16" fill="${fill}" stroke="${line}" stroke-width="3"/><path d="M-12 -20 L0 0 L12 -20" fill="${fill}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/><rect x="-11" y="-23" width="22" height="6" fill="${fill}"/>`
          + `<g transform="translate(0 ${-18 - bh / 2})">${textLines(w, size, ink, 700)}</g>`, x, y);
        v.pop(el, at, 0.35);
        if (until != null) v.hide(el, until);
        return el;
      },
      // plain text anywhere
      text(parent, str, x, y, at, size = 24, color = PAPER, n = 40, weight = 700) { return v.show(v.put(parent, textLines(wrap(str, n), size, color, weight), x, y), at, 12); },
      // a number that counts from a to b between two times, e.g. lost orders
      count(parent, x, y, from, to, t0, t1, fmt = (n) => Math.round(n).toLocaleString('en-GB'), size = 56, color = PAPER) {
        const el = v.put(parent, `<text class="cnt" y="${size * 0.36}" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="${size}" fill="${color}"></text>`, x, y);
        const tx = el.querySelector('.cnt');
        hooks.push((t) => { const k = Math.max(0, Math.min(1, (t - t0) / (t1 - t0))); const s = fmt(from + (to - from) * k); if (tx.textContent !== s) tx.textContent = s; });
        v.show(el, t0 - 0.3, 10);
        return el;
      },
      // A packet that slides from (x1,y1) to (x2,y2) again and again between two times.
      stream(parent, text, kind, x1, y1, x2, y2, from, to, every = 1.4) {
        for (let t = from; t < to - 1; t += every) {
          const p = v.put(parent, K.packet(text, kind), 0, 0);
          tl.fromTo(p, { x: x1, y: y1, autoAlpha: 0 }, { x: x2, y: y2, autoAlpha: 1, duration: 1.3, ease: 'power1.inOut' }, t);
          tl.to(p, { autoAlpha: 0, duration: 0.2 }, t + 1.3);
        }
      }
    };
    v.data = data;
    v.chapters = kit(v, data);
    // Lessons with a hand-made scene file (docs/videos/<id>.js) use it; otherwise the shared layouts in data.scenes.
    if (scenes[id]) scenes[id](v); else auto(v, data);
    if (tl.duration() < data.duration) tl.to({}, { duration: data.duration - tl.duration() });

    // ----- chapter marks on the scrubber -----
    $('.sv-marks').innerHTML = data.chapters.slice(1).map((c) => `<i style="left:${(c.t / data.duration) * 100}%"></i>`).join('');

    // ----- the clock -----
    const env = data.env, step = data.envStep;
    let last = -1, raf = 0, ccOn = true, asked = new Set(), qOpen = null, pos = 0;
    // Watched parts, in 10-second pieces: a piece counts once at least 6 seconds of it have played
    // (so skipping ahead doesn't count). opts.watched is the saved string of 0s and 1s, opts.onWatch saves it.
    const SEG = 10, segs = Math.max(1, Math.ceil(data.duration / SEG));
    const seen = Array.from({ length: segs }, (_, i) => (opts.watched || '')[i] === '1' ? SEG : 0);
    const watchedStr = () => seen.map((x) => x >= 6 ? '1' : '0').join('');
    const report = () => { if (opts.onWatch) opts.onWatch({ w: watchedStr(), pos: Math.round(pos), dur: Math.round(data.duration), pct: Math.round(seen.filter((x) => x >= 6).length / segs * 100) }); };
    if (opts.start > 3 && opts.start < data.duration - 5) pos = opts.start;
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
      if (!audio.paused && last >= 0 && t > last && t - last < 1) {
        const i = Math.min(segs - 1, Math.floor(last / SEG)), was = seen[i];
        seen[i] += t - last;
        if (was < 6 && seen[i] >= 6) report();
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
    audio.addEventListener('pause', () => { setPlayIcon(); if (!gone) report(); });
    audio.addEventListener('ended', () => {
      setPlayIcon();
      const end = $('.sv-end');
      end.innerHTML = `<h3>Nice work!</h3><p>Now test yourself while it's fresh.</p><div class="row"><button class="btn ghost sv-again">Watch again</button><button class="btn sv-quiz">Try the quiz →</button></div>`;
      end.classList.remove('hidden');
      end.querySelector('.sv-again').onclick = () => { audio.currentTime = pos = 0; asked = new Set(); play(); };
      end.querySelector('.sv-quiz').onclick = () => { if (typeof window.showTab === 'function') { window.showTab('quiz'); window.scrollTo(0, 0); } };
      pos = 0; report(); // finished: next time starts from the beginning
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

    if (pos) { $('.sv-big span').textContent = `Carry on from ${fmt(pos)} · ${fmt(data.duration)}`; $('.sv-big').setAttribute('aria-label', `Carry on from ${fmt(pos)}`); }
    frame(pos || 0.01);
    raf = requestAnimationFrame(loop);
    return {
      id, root, audio, tl,
      seek: (t) => jump(t), // used by tests
      pause: () => audio.pause(),
      destroy() { if (!gone && audio.currentTime > 0) { pos = now(); report(); } gone = true; cancelAnimationFrame(raf); audio.pause(); audio.removeAttribute('src'); audio.load(); if (blobUrl) URL.revokeObjectURL(blobUrl); tl.kill(); }
    };
  }

  window.StudyVideo = { scenes, mount, unmount, pause: () => active && active.pause(), K, ICONS, wrap, lines, get active() { return active; } };
})();
