/* Lesson 33 - End-User Devices: hand-made scenes. */
StudyVideo.scenes['lesson-33-b2-1-1-end-user-devices'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const F = 'font-family="IBM Plex Sans, sans-serif" font-weight="800"', A = 'font-family="Anton, Impact, sans-serif"', M = 'font-family="IBM Plex Mono, monospace" font-weight="700"';
  const box = (w, h, col, fill = '#0f3557') => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="${fill}" stroke="${col}" stroke-width="4"/>`;
  const printer = `<rect x="-70" y="-40" width="140" height="80" rx="10" fill="#a3bbd0" stroke="${INK}" stroke-width="5"/><rect x="-48" y="-72" width="96" height="36" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><rect x="-48" y="26" width="96" height="34" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><circle cx="48" cy="-14" r="6" fill="${GOOD}"/>`;
  const tablet = `<rect x="-46" y="-62" width="92" height="124" rx="12" fill="#20262e" stroke="${INK}" stroke-width="5"/><rect x="-36" y="-50" width="72" height="96" rx="4" fill="#0c3052"/>`;
  const watch = `<rect x="-14" y="-60" width="28" height="120" rx="10" fill="#3f4d5c"/><rect x="-32" y="-32" width="64" height="64" rx="14" fill="#20262e" stroke="${INK}" stroke-width="5"/><path d="M-18 4 l8 -12 l8 20 l8 -14 l6 6" stroke="${GOOD}" stroke-width="4" fill="none"/>`;
  const consoleH = `<rect x="-70" y="-34" width="140" height="68" rx="20" fill="#20262e" stroke="${INK}" stroke-width="5"/><rect x="-36" y="-24" width="72" height="48" rx="4" fill="#0c3052"/><circle cx="-52" cy="-6" r="7" fill="${RED}"/><circle cx="52" cy="6" r="7" fill="${STONE}"/>`;
  const vr = `<rect x="-60" y="-26" width="120" height="52" rx="22" fill="#20262e" stroke="${INK}" stroke-width="5"/><circle cx="-26" r="12" fill="#0c3052" stroke="${STONE}" stroke-width="3"/><circle cx="26" r="12" fill="#0c3052" stroke="${STONE}" stroke-width="3"/>`;
  const nas = `<rect x="-44" y="-56" width="88" height="112" rx="10" fill="#1e5f8e" stroke="${INK}" stroke-width="5"/>` + [0, 1, 2, 3].map((k) => `<rect x="-30" y="${-42 + k * 24}" width="60" height="16" rx="4" fill="#0c3052"/><circle cx="22" cy="${-34 + k * 24}" r="3" fill="${GOOD}"/>`).join('');
  const tvm = `<rect x="-90" y="-56" width="180" height="104" rx="8" fill="#20262e" stroke="${INK}" stroke-width="5"/><rect x="-80" y="-46" width="160" height="84" fill="#123c60"/><path d="M-20 60 h40" stroke="${INK}" stroke-width="6"/>`;
  const waves = (col) => [0, 1, 2].map((k) => `<path d="M${10 + k * 16} -${18 + k * 10} a${24 + k * 14} ${24 + k * 14} 0 0 1 0 ${36 + k * 20}" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round" opacity="${1 - k * 0.25}"/>`).join('');
  const pc = (g, x, y, s = 0.38) => v.put(g, P('laptop'), x, y + 50 * s, s);

  // ---------- Intro ----------
  const c0 = C.chapter(0, S[0]);
  [[P('phone'), 960, 360, 0.5], [P('laptop'), 1120, 380, 0.6], [printer, 1040, 560, 0.7]].forEach(([m, x, y, s], i) => v.pop(v.put(c0.g, m, x, y, s), c0.at(1, 0.6 + i * 0.6)));

  // ---------- Edge or middle? ----------
  const c1 = C.chapter(1, { heading: 'End-user devices: edge or middle?' });
  const g1 = c1.g;
  const p1 = v.pop(v.put(g1, P('person'), 760, 480, 0.8), c1.at(0, 0.4));
  const ph1 = v.pop(v.put(g1, P('phone'), 840, 430, 0.45), c1.at(0, 1));
  v.hide(p1, c1.at(1, 0)); v.hide(ph1, c1.at(1, 0));
  v.pop(v.put(g1, box(720, 140, GOLD, '#33301f'), 805, 250), c1.at(1, 0.3));
  v.text(g1, 'THE MIDDLE: passes data along', 805, 205, c1.at(1, 0.5), 16, GOLD);
  const mids = [['Modem', 560], ['Router', 805], ['Switch', 1050]].map(([t, x], i) => v.pop(v.put(g1, K.chip(t, 'plain', 18), x, 265), c1.at(1, 0.8 + i * 0.3)));
  v.stream(g1, 'data', 'acc', 600, 265, 1010, 265, c1.at(1, 2), c1.at(2, 2), 1.2);
  v.pop(v.put(g1, box(720, 190, GOOD, '#0f3b3a'), 805, 520), c1.at(1, 3));
  v.text(g1, 'THE EDGE: people use them', 805, 450, c1.at(1, 3.2), 16, GOOD);
  [['laptop', 560], ['phone', 700], ['laptop', 840], ['server', 1000]].forEach(([ic, x], i) => v.pop(v.put(g1, P(ic), x, ic === 'server' ? 590 : ic === 'phone' ? 530 : 560, ic === 'server' ? 0.4 : 0.45), c1.at(1, 3.6 + i * 0.25)));
  v.pop(v.put(g1, K.cross(14), 610, 230), c1.at(2, 1.2)); v.text(g1, 'not end-user', 560, 310, c1.at(2, 1.4), 14, RED);
  v.pop(v.put(g1, K.tick(14), 1060, 480), c1.at(2, 3.6)); v.text(g1, 'stores + processes data', 1000, 600, c1.at(2, 3.8), 14, GOOD);

  // ---------- Mobile devices ----------
  const c2 = C.chapter(2, { heading: 'Mobile devices' });
  const g2 = c2.g;
  const mob = [[P('phone'), 'Smartphone', 0.5, 0, 0.3], [P('laptop'), 'Laptop', 0.6, 0, 1.4], [tablet, 'Tablet', 0.7, 0, 2.6], [watch, 'Smartwatch', 0.8, 1, 0.4], [consoleH, 'Games console', 0.7, 2, 0.4], [vr, 'Camera / VR', 0.8, 2, 2]];
  mob.forEach(([m, t, s, li, d], i) => {
    const x = 520 + (i % 3) * 285, y = 280 + Math.floor(i / 3) * 230;
    v.pop(v.put(g2, box(240, 190, STONE), x, y), c2.at(li, d));
    v.pop(v.put(g2, m, x, y - 10 + (t === 'Laptop' ? 30 : 0), s), c2.at(li, d + 0.2));
    v.text(g2, t, x, y + 72, c2.at(li, d + 0.3), 16, PAPER);
  });
  v.pop(v.put(g2, `<path d="M0 30 C-30 0 -40 -10 -40 -26 A20 20 0 0 1 0 -32 A20 20 0 0 1 40 -26 C40 -10 30 0 0 30 Z" fill="${RED}" stroke="${INK}" stroke-width="3"/>`, 600, 480, 0.6), c2.at(1, 2));
  v.pop(v.put(g2, `<path d="M0 30 C-8 14 -24 0 -24 -14 A24 24 0 0 1 24 -14 C24 0 8 14 0 30 Z" fill="${GOLD}" stroke="${INK}" stroke-width="3"/><circle cy="-14" r="8" fill="${PAPER}"/>`, 640, 560, 0.7), c2.at(1, 3));
  v.pop(v.put(g2, P('coin'), 1150, 450, 0.3), c2.at(2, 3.2));

  // ---------- Mobile risks ----------
  const c3 = C.chapter(3, { heading: 'Mobile devices: the risks' });
  const g3 = c3.g;
  const cols = [['PHONE / TABLET', 500, 0], ['LAPTOP', 805, 1], ['OTHER MOBILE', 1110, 2]];
  cols.forEach(([t, x, li]) => { v.pop(v.put(g3, box(270, 440, STONE), x, 430), c3.at(li, 0)); v.pop(v.put(g3, K.chip(t, 'acc', 16), x, 235), c3.at(li, 0.2)); });
  v.pop(v.put(g3, P('phone'), 470, 340, 0.6), c3.at(0, 0.6)); v.pop(v.put(g3, P('hacker'), 570, 420, 0.4), c3.at(0, 1.4));
  v.pop(v.put(g3, K.chip('shows the thief everything', 'bad', 13), 500, 480), c3.at(0, 2.4));
  v.pop(v.put(g3, K.padlock(), 500, 560, 0.4), c3.at(0, 4)); v.text(g3, 'PIN · fingerprint · face', 500, 620, c3.at(0, 4.4), 14, GOOD);
  v.pop(v.put(g3, P('laptop'), 805, 360, 0.6), c3.at(1, 0.4)); v.pop(v.put(g3, P('file'), 870, 310, 0.25), c3.at(1, 1));
  v.pop(v.put(g3, K.chip('stolen files can be read', 'bad', 13), 805, 480), c3.at(1, 1.6));
  v.pop(v.put(g3, K.padlock(), 805, 560, 0.4), c3.at(1, 3)); v.text(g3, 'full-disk encryption', 805, 620, c3.at(1, 3.4), 14, GOOD);
  v.pop(v.put(g3, watch, 1060, 340, 0.6), c3.at(2, 0.4)); v.pop(v.put(g3, consoleH, 1160, 360, 0.4), c3.at(2, 0.8));
  v.pop(v.put(g3, K.chip('old software', 'bad', 13), 1110, 480), c3.at(2, 1.6));
  v.pop(v.put(g3, P('gear'), 1110, 560, 0.35), c3.at(2, 2.4)); v.text(g3, 'install updates', 1110, 620, c3.at(2, 2.8), 14, GOOD);

  // ---------- Mobile vs fixed ----------
  const c4 = C.chapter(4, { heading: 'Mobile vs fixed devices' });
  const g4 = c4.g;
  v.draw(g4, 'M805 160 V700', c4.at(0, 0), '#2c5a80', 4, 0.4);
  v.pop(v.put(g4, K.chip('MOBILE', 'acc', 20), 600, 190), c4.at(0, 0.2));
  const walker = v.pop(v.put(g4, P('person'), 470, 480, 0.6), c4.at(0, 0.6)); v.pop(v.put(g4, P('phone'), 530, 430, 0.3), c4.at(0, 0.8));
  v.walk(walker, c4.at(0, 1.2), 180, null, 2.4);
  v.pop(v.put(g4, waves(STONE), 700, 360, 0.6), c4.at(0, 2.4));
  v.pop(v.put(g4, K.chip('lost · stolen · unsafe Wi-Fi', 'bad', 15), 600, 600), c4.at(1, 2));
  v.pop(v.put(g4, K.chip('FIXED', 'acc', 20), 1010, 190), c4.at(1, 0.2));
  v.pop(v.put(g4, P('server'), 1010, 400, 0.5), c4.at(1, 0.6));
  [900, 960, 1060, 1120].forEach((x, i) => { v.draw(g4, `M1010 400 L${x} 480`, c4.at(1, 1 + i * 0.1), STONE, 3, 0.3); v.pop(pc(g4, x, 500, 0.25), c4.at(1, 1.1 + i * 0.1)); });
  v.pop(v.put(g4, K.chip('one attack hits many users', 'bad', 15), 1010, 600), c4.at(1, 4));

  // ---------- Fixed devices ----------
  const c5 = C.chapter(5, { heading: 'Fixed networked devices' });
  const g5 = c5.g;
  const srv = v.pop(v.put(g5, P('server'), 560, 330, 0.5), c5.at(0, 0.4));
  const users = [460, 520, 580, 640].map((x, i) => { v.draw(g5, `M560 330 L${x} 410`, c5.at(0, 1 + i * 0.1), STONE, 3, 0.3); return v.pop(pc(g5, x, 430, 0.22), c5.at(0, 1.1 + i * 0.1)); });
  v.pop(v.put(g5, P('bug'), 620, 250, 0.25), c5.at(0, 3.4));
  users.forEach((u, i) => v.blink(u, c5.at(0, 3.8 + i * 0.1), 2));
  v.text(g5, 'Server', 560, 490, c5.at(0, 0.6), 16, PAPER);
  // PC left logged in
  v.pop(pc(g5, 1050, 320, 0.5), c5.at(1, 0.4)); v.text(g5, 'PC / workstation', 1050, 400, c5.at(1, 0.6), 16, PAPER);
  v.pop(v.put(g5, K.chip('still logged in!', 'bad', 13), 1050, 250), c5.at(1, 4));
  // printer + NAS
  v.pop(v.put(g5, printer, 560, 610, 0.6), c5.at(2, 0.4)); v.text(g5, 'Printer', 560, 690, c5.at(2, 0.6), 16, PAPER);
  v.pop(v.put(g5, K.chip('confidential', 'bad', 12), 640, 560), c5.at(2, 3.4));
  v.pop(v.put(g5, nas, 1050, 600, 0.7), c5.at(3, 0.4)); v.text(g5, 'NAS', 1050, 690, c5.at(3, 0.6), 16, PAPER);
  v.stream(g5, 'file', 'acc', 870, 560, 1010, 590, c5.at(3, 1.2), c5.at(4, 0), 0.8);

  // ---------- Multi-functional devices ----------
  const c6 = C.chapter(6, { heading: 'Multi-functional devices' });
  const g6 = c6.g;
  v.pop(v.put(g6, printer, 640, 400, 1.1), c6.at(0, 0.6));
  const jobs = [['Print', 460, 280], ['Scan', 460, 520], ['Copy', 820, 280]].map(([t, x, y], i) => v.pop(v.put(g6, K.chip(t, 'acc', 18), x, y), c6.at(0, 2 + i * 0.4)));
  v.pop(v.put(g6, P('phone'), 1050, 400, 0.7), c6.at(1, 0.3));
  const pj = [['phone', 960, 280], ['camera', 1150, 280], ['music', 960, 540], ['payments', 1150, 540]].map(([t, x, y], i) => v.pop(v.put(g6, K.chip(t, 'acc', 15), x, y), c6.at(1, 1 + i * 0.4)));
  v.pop(v.put(g6, P('hacker'), 805, 660, 0.45), c6.at(2, 0.6));
  [...jobs, ...pj].forEach((e, i) => v.pop(v.put(g6, `<rect x="-60" y="-20" width="120" height="40" rx="20" fill="${RED}" opacity=".35"/>`, [460, 460, 820, 960, 1150, 960, 1150][i], [280, 520, 280, 280, 280, 540, 540][i]), c6.at(2, 1.4 + i * 0.12)));
  v.pop(v.put(g6, K.chip('one attack = every job exposed', 'bad', 17), 805, 190), c6.at(2, 2.4));

  // ---------- HarbourLine ----------
  const c7 = C.chapter(7, { heading: 'Case study: HarbourLine Marketing' });
  const g7 = c7.g;
  v.pop(v.put(g7, `<rect x="-160" y="-90" width="320" height="180" rx="16" fill="#123c60" stroke="${STONE}" stroke-width="4"/><rect x="-140" y="-70" width="120" height="70" rx="8" fill="#0c3052"/><rect x="20" y="-70" width="120" height="70" rx="8" fill="#0c3052"/>`, 560, 320), c7.at(0, 1));
  v.text(g7, 'train', 560, 430, c7.at(0, 1.2), 14, '#a3bbd0');
  v.pop(v.put(g7, tablet, 560, 360, 0.5), c7.at(0, 2.4)); v.pop(v.put(g7, K.chip('no PIN', 'bad', 14), 640, 280), c7.at(0, 3.4));
  // the open cupboard
  v.pop(v.put(g7, `<rect x="-130" y="-150" width="260" height="300" fill="#3f2f22" stroke="${INK}" stroke-width="5"/><rect x="-170" y="-150" width="40" height="300" fill="#5a4330" stroke="${INK}" stroke-width="4" transform="skewY(10)"/>`, 1010, 420), c7.at(1, 0.3));
  v.pop(v.put(g7, P('server'), 960, 440, 0.35), c7.at(1, 1)); v.pop(v.put(g7, nas, 1060, 400, 0.5), c7.at(1, 1.4)); v.pop(v.put(g7, printer, 1010, 520, 0.45), c7.at(1, 1.8));
  v.pop(v.put(g7, K.chip('door rarely shut', 'bad', 14), 1010, 240), c7.at(1, 3));
  // smart TV on the work Wi-Fi
  v.pop(v.put(g7, tvm, 560, 590, 0.7), c7.at(2, 0.4));
  v.draw(g7, 'M630 580 C760 600 860 560 960 470', c7.at(2, 3), RED, 4, 0.8, '10 8');
  v.pop(v.put(g7, P('hacker'), 470, 700, 0.35), c7.at(2, 3.4));
  v.pop(v.put(g7, K.chip('a way in', 'bad', 14), 760, 640), c7.at(2, 4));
  v.pop(v.put(g7, K.chip('✓ screen locks + remote wipe', 'good', 17), 805, 180), c7.at(3, 1.4));

  // ---------- Exam tip ----------
  C.chapter(8, S[8]);
};
