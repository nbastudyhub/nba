/* Lesson 14 - Attack Vectors: hand-made scenes. */
StudyVideo.scenes['lesson-14-a2-3-attack-vectors'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const house = `<path d="M-200 0 V-220 L0 -340 L200 -220 V0 Z" fill="#12406a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="-40" y="-110" width="80" height="110" fill="#0c3052" stroke="${INK}" stroke-width="5"/>`;
  const windowEl = (broken) => `<rect x="-50" y="-44" width="100" height="88" fill="#cfe3f2" stroke="${INK}" stroke-width="5"/><path d="M0 -44 V44 M-50 0 H50" stroke="${INK}" stroke-width="4"/>` + (broken ? `<path d="M10 -30 l12 16 l-8 10 l14 14" stroke="${RED}" stroke-width="4" fill="none"/>` : '');
  const tower = `<path d="M-40 120 L-8 -60 L8 -60 L40 120 M-26 60 H26 M-18 0 H18" stroke="#a3bbd0" stroke-width="7" fill="none"/><circle cy="-70" r="10" fill="${RED}"/>`;
  const sat = `<rect x="-20" y="-20" width="40" height="40" fill="#a3bbd0" stroke="${INK}" stroke-width="4"/><rect x="-80" y="-14" width="56" height="28" fill="#3f7aa3" stroke="${INK}" stroke-width="3"/><rect x="24" y="-14" width="56" height="28" fill="#3f7aa3" stroke="${INK}" stroke-width="3"/>`;
  const remote = `<rect x="-22" y="-60" width="44" height="120" rx="14" fill="#20262e" stroke="${INK}" stroke-width="4"/><circle cy="-36" r="8" fill="${RED}"/>`;
  const hp = `<path d="M-30 10 V-10 a30 30 0 0 1 60 0 V10" stroke="#20262e" stroke-width="8" fill="none"/><rect x="-40" y="0" width="20" height="34" rx="8" fill="#20262e"/><rect x="20" y="0" width="20" height="34" rx="8" fill="#20262e"/>`;
  const cable = (col, light) => `<rect x="-300" y="-16" width="600" height="32" rx="16" fill="${col}" stroke="${INK}" stroke-width="4"/>` + (light ? '' : '');

  // ---------- Intro: a map with doors marked on it ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, `<rect x="-130" y="-90" width="260" height="180" rx="8" fill="#e8d9a8" stroke="${INK}" stroke-width="5"/><path d="M-110 -60 q60 40 120 0 t90 30" stroke="#a5733a" stroke-width="4" fill="none" stroke-dasharray="8 6"/>` + [[-80, 30], [10, -20], [80, 50]].map(([x, y]) => `<path d="M${x - 10} ${y - 10} l20 20 M${x + 10} ${y - 10} l-20 20" stroke="${RED}" stroke-width="5"/>`).join(''), 1080, 440), c0.at(1, 0.4));

  // ---------- Threat, vulnerability, vector: the burglar ----------
  const c1 = C.chapter(1, { heading: 'Think of a burglar…' });
  const g1 = c1.g;
  v.pop(v.put(g1, house, 900, 660), c1.at(0, 0));
  const win = v.pop(v.put(g1, windowEl(false), 990, 520), c1.at(0, 0.3));
  const bur = v.put(g1, P('hacker'), 400, 660, 0.8);
  v.pop(bur, c1.at(1, 0)); v.pop(v.put(g1, K.chip('THREAT', 'bad', 22), 400, 400), c1.at(1, 0.3));
  v.pop(v.put(g1, windowEl(true), 990, 520), c1.at(2, 0.2));
  v.pop(v.put(g1, K.chip('VULNERABILITY: broken lock', 'gold', 20), 990, 420), c1.at(2, 0.5));
  v.draw(g1, 'M470 560 Q 700 380 930 500', c1.at(3, 0.2), GOOD, 6, 0.8, '14 10');
  v.pop(v.put(g1, K.chip('ATTACK VECTOR: the window', 'good', 20), 690, 330), c1.at(3, 0.8));
  v.walk(bur, c1.at(3, 1.4), 400, -90, 1.2);

  // ---------- Wireless attack vectors: signals everywhere ----------
  const c2 = C.chapter(2, { heading: 'Wireless routes in' });
  const g2 = c2.g;
  v.pop(v.put(g2, P('hacker'), 805, 450, 0.7), c2.at(0, 0.3));
  const ring = (r, d) => { const e = v.put(g2, `<circle r="${r}" fill="none" stroke="${STONE}" stroke-width="3" opacity=".5"/>`, 805, 420); tl.fromTo(e, { autoAlpha: 0, scale: 0.3, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 1 }, d); };
  ring(120, c2.at(0, 0.6)); ring(220, c2.at(0, 1));
  const sp = [[P('wifi'), 'Wi-Fi: fake hotspots', 520, 220, 0.6, 1], [hp, 'Bluetooth', 1090, 220, 1, 2], [tower, 'Cellular: rogue masts', 520, 540, 0.7, 2.6], [sat, 'Satellite', 1120, 380, 0.8, 3], [remote, 'Infrared: replayed', 1150, 600, 0.8, 3.6], [P('keycard'), 'NFC / RFID: cloned', 800, 640, 0.6, 4]];
  sp.forEach(([m, t, x, y, s, at]) => {
    const li = Math.floor(at), d = (at - li) * 4;
    v.pop(v.put(g2, m, x, y, s), c2.at(li, d + 0.1));
    v.text(g2, t, x, y + 70, c2.at(li, d + 0.3), 17, RED, 20);
  });
  const clone = v.put(g2, P('keycard'), 800, 640, 0.6);
  tl.fromTo(clone, { autoAlpha: 0 }, { autoAlpha: 0.8, x: 160, duration: 0.8 }, c2.at(4, 2.4));

  // ---------- The deauth attack: an actual phone dropping off and reconnecting ----------
  const c3 = C.chapter(3, { heading: 'The deauthentication (deauth) attack' });
  const g3 = c3.g;
  v.pop(v.put(g3, P('router'), 500, 420, 1), c3.at(0, 0));
  const ph = v.pop(v.put(g3, P('phone'), 900, 420, 1.1), c3.at(0, 0.3));
  const lnk = v.draw(g3, 'M560 380 H840', c3.at(0, 0.6), GOOD, 6, 0.4);
  const hk = v.pop(v.put(g3, P('hacker'), 1150, 640, 0.7), c3.at(1, 0));
  v.stream(g3, 'DISCONNECT', 'bad', 1100, 540, 940, 440, c3.at(1, 0.4), c3.at(2, 0.4), 0.6);
  tl.to(lnk, { autoAlpha: 0, duration: 0.15 }, c3.at(2, 0));
  v.pop(v.put(g3, K.cross(20), 700, 340), c3.at(2, 0.1));
  const re = v.draw(g3, 'M560 380 H840', c3.at(3, 0.2), GOLD, 6, 0.4);
  v.stream(g3, 'login handshake', 'plain', 600, 420, 840, 420, c3.at(3, 0.4), c3.at(5, 0), 1);
  const grab = v.put(g3, K.packet('login ●●●●', 'bad'), 720, 460);
  tl.fromTo(grab, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, c3.at(4, 0.4));
  v.slide(grab, c3.at(4, 0.8), 420, 140, 1);
  v.pop(v.put(g3, K.chip('attacks the CONNECTION', 'bad', 22), 700, 200), c3.at(5, 0.3));

  // ---------- The internet connection: copper vs fibre ----------
  const c4 = C.chapter(4, { heading: 'The internet connection' });
  const g4 = c4.g;
  v.pop(v.put(g4, P('building'), 400, 420, 0.5), c4.at(0, 0));
  v.pop(v.put(g4, P('globe'), 1210, 380, 0.8), c4.at(0, 0.3));
  v.pop(v.put(g4, K.chip('almost every outside attack crosses here', 'plain', 18), 805, 190), c4.at(0, 2.6));
  v.pop(v.put(g4, `<rect x="-380" y="-14" width="760" height="28" rx="14" fill="#a5533a" stroke="${INK}" stroke-width="4"/>`, 805, 320), c4.at(1, 0));
  v.text(g4, 'COPPER: electricity', 805, 280, c4.at(1, 0.2), 18, PAPER);
  v.stream(g4, '⚡', 'plain', 470, 320, 1140, 320, c4.at(1, 0.4), c4.end(4), 0.7);
  v.pop(v.put(g4, `<rect x="-380" y="-14" width="760" height="28" rx="14" fill="#123c60" stroke="${INK}" stroke-width="4"/>`, 805, 520), c4.at(1, 1.6));
  v.text(g4, 'FIBRE: light', 805, 480, c4.at(1, 1.8), 18, PAPER);
  for (let k = 0; k < 6; k++) { const b = v.put(g4, `<rect x="-20" y="-5" width="40" height="10" rx="5" fill="${GOLD}"/>`, 470, 520); tl.fromTo(b, { autoAlpha: 0, x: 0 }, { autoAlpha: 1, x: 670, duration: 0.8, ease: 'none', repeat: 6 }, c4.at(1, 2 + k * 0.14)); }
  v.pop(v.put(g4, P('hacker'), 700, 420, 0.5), c4.at(2, 0.4));
  v.pop(v.put(g4, `<path d="M-6 -50 V-14" stroke="${RED}" stroke-width="4"/><circle cy="-56" r="8" fill="${RED}"/>`, 700, 340), c4.at(2, 1));
  v.text(g4, 'tapped', 760, 300, c4.at(2, 1.2), 16, RED);
  v.pop(v.put(g4, `<path d="M-14 -14 l28 28 M14 -14 l-28 28" stroke="${RED}" stroke-width="5"/>`, 900, 520), c4.at(2, 3.2));
  v.text(g4, 'spliced', 960, 580, c4.at(2, 3.4), 16, RED);
  v.pop(v.put(g4, K.chip('harder ≠ impossible', 'gold', 22), 805, 650), c4.at(3, 0.2));

  // ---------- Connection devices: the password on the label ----------
  const c5 = C.chapter(5, { heading: 'Routers left on default settings' });
  const g5 = c5.g;
  const rt = v.pop(v.put(g5, P('router'), 760, 480, 2), c5.at(0, 0));
  v.text(g5, '5G ROUTER', 760, 300, c5.at(0, 0.3), 20, '#a3bbd0');
  const lbl = v.put(g5, `<rect x="-130" y="-46" width="260" height="92" rx="8" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><text x="-114" y="-12" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="17" fill="${INK}">Admin: admin</text><text x="-114" y="20" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="17" fill="${INK}">Pass: 5GHub2024</text>`, 760, 640);
  v.pop(lbl, c5.at(1, 0.4));
  v.pop(v.put(g5, P('magnifier'), 900, 620, 0.5), c5.at(1, 1.6));
  v.pop(v.put(g5, P('hacker'), 1150, 600, 0.7), c5.at(2, 0.2));
  v.pop(v.put(g5, `<rect x="-120" y="-60" width="240" height="120" rx="10" fill="#0c1a2a" stroke="${RED}" stroke-width="4"/><text y="-14" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="16" fill="${GOOD}">Logged in ✓</text><text y="18" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="16" fill="${RED}">settings changed</text>`, 1120, 300), c5.at(2, 1.6));
  v.pop(v.put(g5, K.chip('firmware v1.0 · unpatched', 'bad', 20), 760, 220), c5.at(3, 1));
  v.pop(v.put(g5, P('bug'), 860, 400, 0.35), c5.at(3, 3.4));

  // ---------- Internal network devices: one switch, everyone's traffic ----------
  const c6 = C.chapter(6, { heading: 'Devices in the MIDDLE affect everyone' });
  const g6 = c6.g;
  const sw = v.pop(v.put(g6, `<rect x="-130" y="-30" width="260" height="60" rx="10" fill="#1e5f8e" stroke="${INK}" stroke-width="5"/>` + [0, 1, 2, 3, 4, 5].map((k) => `<rect x="${-110 + k * 38}" y="-10" width="26" height="20" rx="3" fill="#0c3052"/>`).join('') + `<text y="58" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="20" fill="${PAPER}">SWITCH</text>`, 805, 300), c6.at(0, 0));
  const ends = [[460, 600], [640, 640], [805, 660], [970, 640], [1150, 600]];
  ends.forEach(([x, y], i) => { v.pop(v.put(g6, i === 2 ? P('server') : P('laptop'), x, y, i === 2 ? 0.45 : 0.55), c6.at(0, 0.6 + i * 0.2)); v.draw(g6, `M805 330 L${x} ${y - 60}`, c6.at(0, 0.8 + i * 0.2), STONE, 3, 0.4); });
  const hk6 = v.pop(v.put(g6, P('hacker'), 1150, 300, 0.6), c6.at(1, 0));
  v.draw(g6, 'M1100 300 H950', c6.at(1, 0.6), RED, 5, 0.4);
  tl.to(sw.firstChild, { attr: { fill: '#3d1a2c', stroke: RED }, duration: 0.3 }, c6.at(1, 1));
  ends.forEach(([x, y], i) => v.stream(g6, '', 'bad', x, y - 80, 1110, 300, c6.at(2, 0.2 + i * 0.2), c6.end(2) + 0.6, 0.9));
  v.pop(v.put(g6, K.chip('watches EVERYONE', 'bad', 22), 805, 190), c6.at(2, 0.4));

  // ---------- Exam tip ----------
  C.chapter(7, S[7]);
};
