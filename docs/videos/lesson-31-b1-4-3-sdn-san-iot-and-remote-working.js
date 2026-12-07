/* Lesson 31 - SDN, SAN, IoT and Remote Working: hand-made scenes. */
StudyVideo.scenes['lesson-31-b1-4-3-sdn-san-iot-and-remote-working'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const F = 'font-family="IBM Plex Sans, sans-serif" font-weight="800"', A = 'font-family="Anton, Impact, sans-serif"', M = 'font-family="IBM Plex Mono, monospace" font-weight="700"';
  const box = (w, h, col, fill = '#0f3557') => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="${fill}" stroke="${col}" stroke-width="4"/>`;
  const sw = `<rect x="-60" y="-20" width="120" height="40" rx="8" fill="#1e5f8e" stroke="${INK}" stroke-width="4"/>` + [0, 1, 2, 3, 4].map((k) => `<rect x="${-46 + k * 20}" y="-6" width="12" height="10" rx="2" fill="#0c3052"/><circle cx="${-40 + k * 20}" cy="12" r="2.5" fill="${GOOD}"/>`).join('');
  const ctrl = (col = GOLD) => `<rect x="-110" y="-44" width="220" height="88" rx="14" fill="#33301f" stroke="${col}" stroke-width="5"/><text y="-6" text-anchor="middle" ${F} font-size="20" fill="${PAPER}">SDN controller</text><circle cx="-60" cy="22" r="7" fill="${GOOD}"/><rect x="-40" y="17" width="100" height="10" rx="5" fill="#5d6c7b"/>`;
  const waves = (col) => [0, 1, 2].map((k) => `<path d="M${10 + k * 16} -${18 + k * 10} a${24 + k * 14} ${24 + k * 14} 0 0 1 0 ${36 + k * 20}" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round" opacity="${1 - k * 0.25}"/>`).join('');
  const thermo = `<circle r="44" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><text y="12" text-anchor="middle" ${A} font-size="28" fill="${INK}">21°</text>`;
  const speaker = `<rect x="-36" y="-64" width="72" height="110" rx="32" fill="#20262e" stroke="${INK}" stroke-width="5"/><circle cy="-36" r="8" fill="${STONE}"/>` + [0, 1, 2].map((k) => `<path d="M-18 ${-8 + k * 14} H18" stroke="#3f4d5c" stroke-width="5" stroke-linecap="round"/>`).join('');
  const monitor = `<rect x="-70" y="-50" width="140" height="100" rx="10" fill="#20262e" stroke="${INK}" stroke-width="5"/><path d="M-56 4 h24 l10 -26 l14 46 l12 -30 l8 10 h44" stroke="${RED}" stroke-width="5" fill="none" stroke-linejoin="round"/>`;
  const fire = `<path d="M0 40 C-40 40 -46 0 -20 -30 C-16 -10 -6 -6 0 -10 C-4 -40 10 -60 24 -70 C20 -40 46 -26 40 6 C36 30 20 40 0 40 Z" fill="#ff8a3d" stroke="${INK}" stroke-width="4"/>`;
  const pipe = `<rect x="-300" y="-22" width="600" height="44" rx="22" fill="#5d6c7b" stroke="${INK}" stroke-width="5"/>` + [-200, -60, 80, 220].map((x) => `<rect x="${x}" y="-30" width="20" height="60" rx="4" fill="#3f4d5c" stroke="${INK}" stroke-width="4"/>`).join('');

  // ---------- Intro ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, ctrl(), 1040, 300, 0.6), c0.at(1, 0.3));
  v.pop(v.put(c0.g, P('database'), 960, 470, 0.45), c0.at(1, 1.2));
  v.pop(v.put(c0.g, P('camera'), 1110, 450, 0.5), c0.at(1, 2.1));
  v.pop(v.put(c0.g, P('house'), 1060, 680, 0.35), c0.at(1, 3.6));

  // ---------- What is SDN? ----------
  const c1 = C.chapter(1, { heading: 'Software-Defined Networking (SDN)' });
  const g1 = c1.g;
  v.draw(g1, 'M750 160 V700', c1.at(0, 0), '#2c5a80', 4, 0.4);
  v.pop(v.put(g1, K.chip('NORMAL', 'acc', 18), 580, 190), c1.at(0, 0.2));
  [480, 580, 680].forEach((x, i) => { v.pop(v.put(g1, P('staff'), x, 390, 0.42), c1.at(0, 0.8 + i * 0.4)); v.pop(v.put(g1, sw, x, 460, 0.6), c1.at(0, 1 + i * 0.4)); });
  v.text(g1, 'set up one by one', 580, 520, c1.at(0, 2.4), 16, '#a3bbd0');
  v.pop(v.put(g1, K.chip('SDN', 'gold', 18), 1000, 190), c1.at(1, 0.2));
  const ct = v.pop(v.put(g1, ctrl(), 1000, 290, 0.8), c1.at(1, 1.4));
  const sws = [880, 1000, 1120].map((x, i) => { v.draw(g1, `M1000 326 L${x} 440`, c1.at(1, 2.6 + i * 0.2), GOLD, 4, 0.4); return v.pop(v.put(g1, sw, x, 460, 0.6), c1.at(1, 2.8 + i * 0.2)); });
  v.stream(g1, 'rules', 'amb', 1000, 330, 880, 440, c1.at(1, 3.6), c1.at(2, 0), 1.2);
  v.stream(g1, 'rules', 'amb', 1000, 330, 1120, 440, c1.at(1, 4.2), c1.at(2, 0), 1.2);
  v.count(g1, 1000, 560, 0, 300, c1.at(2, 0.6), c1.at(2, 2.6), (n) => Math.round(n) + ' switches', 32, GOOD);
  v.text(g1, 'from one screen', 1000, 610, c1.at(2, 2.8), 16, GOOD);
  // the attacker takes the controller
  const hk = v.pop(v.put(g1, P('hacker'), 1180, 330, 0.4), c1.at(3, 2.2));
  const redC = v.put(g1, `<rect x="-110" y="-44" width="220" height="88" rx="14" fill="${RED}" opacity=".45"/>`, 1000, 290, 0.8); v.pop(redC, c1.at(3, 3)); v.blink(redC, c1.at(3, 3.3), 3);
  sws.forEach((s, i) => v.shake(s, c1.at(3, 3.6 + i * 0.2), 3));
  v.pop(v.put(g1, K.chip('single point of compromise', 'bad', 17), 1000, 680), c1.at(3, 5.4));

  // ---------- SDN features ----------
  const c2 = C.chapter(2, { heading: 'SDN: features and security issues' });
  const g2 = c2.g;
  const feats = [['Segmentation', 'attackers can\'t move sideways', 'good', 'wall', 0], ['Remote management', 'controller = high-value target', 'bad', 'eye', 1], ['Automation', 'mistakes go out fast too', 'bad', 'gear', 2], ['Scalability', 'every new part is a way in', 'bad', 'chart', 3]];
  feats.forEach(([t, sub, kind, ic, li], i) => {
    const x = 590 + (i % 2) * 440, y = 300 + Math.floor(i / 2) * 230;
    v.pop(v.put(g2, box(400, 190, kind === 'good' ? GOOD : STONE), x, y), c2.at(li, 0));
    v.pop(v.put(g2, P(ic), x - 120, y + 10 - (I[ic].cy || 0) * 0.35 + (ic === 'wall' ? 30 : 0), ic === 'wall' ? 0.28 : 0.35), c2.at(li, 0.3));
    v.text(g2, t, x + 50, y - 30, c2.at(li, 0.4), 21, PAPER, 18);
    v.pop(v.put(g2, K.chip(sub, kind, 14), x + 50, y + 30), c2.at(li, 1.4));
  });

  // ---------- What is a SAN? ----------
  const c3 = C.chapter(3, { heading: 'Storage Area Network (SAN)' });
  const g3 = c3.g;
  const srvs = [['Bookings', 560], ['Pharmacy', 805], ['Scans', 1050]].map(([t, x], i) => { const s = v.pop(v.put(g3, P('server'), x, 300, 0.4), c3.at(0, 0.4 + i * 0.3)); v.text(g3, t, x, 330, c3.at(0, 0.6 + i * 0.3), 15, '#a3bbd0'); return s; });
  v.pop(v.put(g3, box(620, 60, STONE, '#123c60') + `<text y="8" text-anchor="middle" ${F} font-size="20" fill="${PAPER}">SAN: separate, high-speed network</text>`, 805, 400), c3.at(0, 2));
  [560, 805, 1050].forEach((x, i) => v.draw(g3, `M${x} 340 V370`, c3.at(0, 2.6 + i * 0.1), STONE, 5, 0.2));
  v.draw(g3, 'M805 430 V480', c3.at(0, 3), STONE, 5, 0.2);
  const store = v.pop(v.put(g3, P('database'), 805, 560, 0.8), c3.at(0, 3.4));
  v.text(g3, 'shared storage', 805, 650, c3.at(0, 3.8), 16, GOLD);
  v.text(g3, 'NHS patient records', 805, 680, c3.at(1, 1), 16, PAPER);
  const hk3 = v.pop(v.put(g3, P('hacker'), 1060, 640, 0.42), c3.at(2, 0.6));
  v.pop(v.put(g3, K.chip('one hack = every system\'s data', 'bad', 15), 1080, 520), c3.at(2, 2.4));
  srvs.forEach((s, i) => v.blink(s, c3.at(2, 2.4 + i * 0.2), 2));

  // ---------- Protecting a SAN ----------
  const c4 = C.chapter(4, { heading: 'SAN: features and controls' });
  const g4 = c4.g;
  const st4 = v.pop(v.put(g4, P('database'), 700, 470, 0.8), c4.at(0, 0.2));
  // redundancy: copy to another site
  const cp = v.put(g4, P('database'), 700, 470, 0.5); v.pop(cp, c4.at(0, 1.2)); v.slide(cp, c4.at(0, 1.5), 420, -170, 1);
  v.pop(v.put(g4, P('building'), 1120, 330, 0.3), c4.at(0, 1.4)); v.text(g4, 'second site', 1120, 360, c4.at(0, 2.6), 15, GOOD);
  v.pop(v.put(g4, fire, 560, 480, 0.7), c4.at(0, 4.8));
  v.pop(v.put(g4, K.chip('one fire can\'t get both', 'good', 15), 1120, 410), c4.at(0, 5.4));
  // access controls
  v.pop(v.put(g4, P('server'), 470, 330, 0.3), c4.at(1, 0.4)); v.pop(v.put(g4, K.tick(12), 520, 260), c4.at(1, 1));
  v.pop(v.put(g4, P('laptop'), 1000, 600, 0.45), c4.at(1, 2)); v.pop(v.put(g4, K.cross(12), 1050, 550), c4.at(1, 2.6));
  v.text(g4, 'approved only', 470, 370, c4.at(1, 1.2), 15, GOOD);
  // encryption + certificates
  v.pop(v.put(g4, K.padlock(), 700, 400, 0.45), c4.at(2, 0.6));
  v.pop(v.put(g4, P('certificate'), 860, 440, 0.4), c4.at(2, 3));
  v.text(g4, 'checks every device', 860, 500, c4.at(2, 3.4), 15, GOLD);
  // scalability
  v.grow(st4, c4.at(3, 0.6), 1.25, 0.6);
  v.pop(v.put(g4, K.chip('bigger = wider attack surface', 'bad', 15), 700, 660), c4.at(3, 3));

  // ---------- Internet of Things ----------
  const c5 = C.chapter(5, { heading: 'IoT: smart, but not very secure' });
  const g5 = c5.g;
  v.pop(v.put(g5, `<path d="M-330 0 V-280 L0 -430 L330 -280 V0 Z" fill="#0f3557" stroke="${STONE}" stroke-width="6" stroke-linejoin="round"/>`, 805, 690), c5.at(0, 0.2));
  const devs = [[thermo, 640, 360, 0.7], [P('camera'), 960, 330, 0.6], [speaker, 660, 560, 0.7], [monitor, 960, 560, 0.7]];
  devs.forEach(([m, x, y, s], i) => v.pop(v.put(g5, m, x, y, s), c5.at(0, 1 + i * 0.5)));
  v.pop(v.put(g5, K.chip('admin / admin', 'bad', 15), 640, 270), c5.at(1, 3));
  v.pop(v.put(g5, K.chip('no updates since 2019', 'bad', 15), 960, 250), c5.at(1, 5));
  // weak APIs + intercepted Zigbee
  const hk5 = v.pop(v.put(g5, P('hacker'), 1190, 640, 0.42), c5.at(2, 0.4));
  v.stream(g5, 'cmd', 'bad', 1150, 520, 990, 360, c5.at(2, 0.8), c5.at(2, 3.4), 1);
  v.pop(v.put(g5, waves(RED), 700, 360, 0.6), c5.at(2, 3.4)); v.text(g5, 'Zigbee', 700, 420, c5.at(2, 3.6), 14, RED);
  // botnet: hacked cameras flood a website
  const cams = [[500, 230], [560, 190], [1060, 200], [1120, 240], [1170, 300]].map(([x, y], i) => v.pop(v.put(g5, P('camera'), x, y, 0.3), c5.at(3, 0.4 + i * 0.15)));
  v.pop(v.put(g5, K.chip('BOTNET → DDoS', 'bad', 17), 805, 160), c5.at(3, 2.4));
  // spying + real-world harm
  v.pop(v.put(g5, P('eye'), 720, 500, 0.3), c5.at(4, 0.8));
  v.pop(v.put(g5, K.chip('real physical harm', 'bad', 15), 960, 640), c5.at(5, 1.4));

  // ---------- Remote working ----------
  const c6 = C.chapter(6, { heading: 'Remote working' });
  const g6 = c6.g;
  [['house', 'home'], ['building', 'hotel'], ['phone', 'on the move']].forEach(([ic, t], i) => { v.pop(v.put(g6, P(ic), 560 + i * 245, 290, ic === 'phone' ? 0.4 : 0.3), c6.at(0, 1 + i * 0.6)); v.text(g6, t, 560 + i * 245, 320, c6.at(0, 1.2 + i * 0.6), 15, '#a3bbd0'); });
  const risks = [['THE DEVICE', 'shared with family', 'laptop', 1], ['THE NETWORK', 'router password on the back', 'router', 2], ['THE SURROUNDINGS', 'housemates overhear', 'person', 3]];
  risks.forEach(([t, sub, ic, li], i) => {
    const x = 560 + i * 245;
    v.pop(v.put(g6, box(225, 230, RED, '#3d1a2c'), x, 520), c6.at(li, 0));
    v.pop(v.put(g6, K.chip(t, 'bad', 14), x, 425), c6.at(li, 0.2));
    v.pop(v.put(g6, P(ic), x, 540 - (I[ic].cy || 0) * 0.45 - 20, 0.45), c6.at(li, 0.4));
    v.text(g6, sub, x, 600, c6.at(li, 0.8), 14, PAPER, 20);
  });
  ['VPN', 'MFA', 'screen lock', 'new router password', 'private space'].forEach((t, i) => v.pop(v.put(g6, K.chip('✓ ' + t, 'good', 14), 480 + [0, 110, 230, 410, 600][i] + 40, 690), c6.at(4, 1 + i * 0.6)));

  // ---------- Colonial Pipeline ----------
  const c7 = C.chapter(7, { heading: 'Case study: Colonial Pipeline (2021)' });
  const g7 = c7.g;
  const pp = v.pop(v.put(g7, pipe, 805, 260, 1), c7.at(0, 0.4));
  v.stream(g7, 'fuel', 'acc', 540, 260, 1070, 260, c7.at(0, 1), c7.at(2, 0), 0.8);
  v.text(g7, '~45% of the East Coast\'s fuel', 805, 320, c7.at(0, 3), 16, GOLD);
  // the old VPN account
  v.pop(v.put(g7, `<rect x="-150" y="-70" width="300" height="140" rx="12" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><text x="-130" y="-30" ${M} font-size="17" fill="${INK}">VPN: old_account</text><text x="-130" y="4" ${M} font-size="17" fill="${INK}">password: ••••••</text><text x="-130" y="38" ${M} font-size="17" fill="#c0392b">MFA: none</text>`, 640, 480), c7.at(1, 0.6));
  const kk = v.put(g7, P('key'), 700, 480, 0.35); v.pop(kk, c7.at(1, 2.4)); v.slide(kk, c7.at(1, 3), 400, 60, 1);
  v.pop(v.put(g7, P('hacker'), 1150, 600, 0.45), c7.at(1, 2.8));
  // ransomware + ransom
  v.pop(v.put(g7, K.padlock(false, RED), 805, 260, 0.5), c7.at(2, 0.2)); v.shake(pp, c7.at(2, 0.4), 4);
  v.count(g7, 1000, 680, 0, 4.4, c7.at(2, 3), c7.at(2, 5), (n) => '$' + n.toFixed(1) + 'm ransom', 30, RED);
  // the fix
  v.pop(v.put(g7, K.chip('✓ MFA stops step one', 'good', 18), 640, 640), c7.at(3, 0.4));
  v.pop(v.put(g7, K.chip('✓ switch off old accounts', 'good', 16), 640, 690), c7.at(3, 2.4));

  // ---------- Exam tip ----------
  C.chapter(8, S[8]);
};
