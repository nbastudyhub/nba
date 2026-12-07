/* Lesson 30 - Network Types and Features: hand-made scenes. */
StudyVideo.scenes['lesson-30-b1-1-network-types-and-features'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const F = 'font-family="IBM Plex Sans, sans-serif" font-weight="800"', A = 'font-family="Anton, Impact, sans-serif"', M = 'font-family="IBM Plex Mono, monospace" font-weight="700"';
  const panel = (w, h, col, fill = '#0f3557') => `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="16" fill="${fill}" stroke="${col}" stroke-width="4"/>`;
  const box = (w, h, col, fill = '#0f3557') => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="16" fill="${fill}" stroke="${col}" stroke-width="4"/>`;
  const waves = (col) => [0, 1, 2].map((k) => `<path d="M${10 + k * 16} -${18 + k * 10} a${24 + k * 14} ${24 + k * 14} 0 0 1 0 ${36 + k * 20}" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round" opacity="${1 - k * 0.25}"/>`).join('');
  const earbud = `<circle r="16" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><rect x="-5" y="10" width="10" height="26" rx="5" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>`;
  const sw = `<rect x="-60" y="-20" width="120" height="40" rx="8" fill="#1e5f8e" stroke="${INK}" stroke-width="4"/>` + [0, 1, 2, 3, 4].map((k) => `<rect x="${-46 + k * 20}" y="-6" width="12" height="10" rx="2" fill="#0c3052"/><circle cx="${-40 + k * 20}" cy="12" r="2.5" fill="${GOOD}"/>`).join('');

  // ---------- Intro: from earbuds to the whole internet ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, earbud, 960, 560, 0.9), c0.at(1, 0.4));
  v.pop(v.put(c0.g, P('phone'), 1040, 560, 0.45), c0.at(1, 0.8));
  const gl = v.pop(v.put(c0.g, P('globe'), 1150, 360, 0.6), c0.at(1, 2));
  v.grow(gl, c0.at(1, 2.4), 1.3, 0.6);

  // ---------- Six types of network ----------
  const c1 = C.chapter(1, { heading: 'Six types of network' });
  const g1 = c1.g;
  // a network: two devices sharing
  const l1 = v.pop(v.put(g1, P('laptop'), 600, 380, 0.8), c1.at(0, 0.3)), l2 = v.pop(v.put(g1, P('laptop'), 1010, 380, 0.8), c1.at(0, 0.6));
  const ln = v.draw(g1, 'M680 360 H930', c1.at(0, 1), STONE, 5, 0.5);
  v.stream(g1, 'data', 'acc', 690, 340, 920, 340, c1.at(0, 1.5), c1.at(1, 0), 1);
  [l1, l2, ln].forEach((e) => v.hide(e, c1.at(1, 0)));
  // growing panels, bottom-aligned
  const kinds = [['PAN', 'one person', 480, 150, STONE, 1], ['LAN · WLAN', 'one site', 670, 200, STONE, 2], ['WAN', 'many sites', 860, 250, STONE, 3], ['INTERNET', 'the whole world', 1060, 300, GOLD, 4]];
  kinds.forEach(([t, sub, x, h, col, li]) => {
    v.pop(v.put(g1, panel(170, h, col), x, 560), c1.at(li, 0));
    v.pop(v.put(g1, K.chip(t, col === GOLD ? 'gold' : 'acc', 17), x, 560 - h + 6), c1.at(li, 0.2));
    v.text(g1, sub, x, 590, c1.at(li, 0.4), 16, '#a3bbd0');
  });
  v.pop(v.put(g1, earbud, 455, 500, 0.6), c1.at(1, 1.6)); v.pop(v.put(g1, P('phone'), 505, 500, 0.3), c1.at(1, 1.9));
  v.pop(v.put(g1, P('building'), 650, 545, 0.3), c1.at(2, 0.8)); v.pop(v.put(g1, P('wifi'), 710, 440, 0.28), c1.at(2, 3.4));
  [[820, 545], [870, 470], [905, 545]].forEach(([x, y], i) => v.pop(v.put(g1, P('building'), x, y, 0.2), c1.at(3, 0.8 + i * 0.3)));
  v.draw(g1, 'M820 520 L870 450 L905 520', c1.at(3, 2), STONE, 3, 0.5, '6 5');
  v.pop(v.put(g1, P('globe'), 1060, 440, 0.6), c1.at(4, 0.6));
  const san = v.pop(v.put(g1, box(220, 80, GOOD, '#0f3b3a') + `<text y="-6" text-anchor="middle" ${F} font-size="20" fill="${PAPER}">SAN</text><text y="20" text-anchor="middle" ${F} font-size="14" fill="${GOOD}">just for storage</text>`, 860, 660), c1.at(5, 0.2));
  v.pop(v.put(g1, P('database'), 990, 670, 0.3), c1.at(5, 0.8));
  // Wi-Fi leaks out of the building to an attacker
  const lk = v.put(g1, waves(RED), 760, 420, 1.1); v.pop(lk, c1.at(6, 1)); v.blink(lk, c1.at(6, 1.4), 4);
  v.pop(v.put(g1, P('hacker'), 470, 700, 0.4), c1.at(6, 2.2));
  v.bubble(g1, 'no cable needed!', 480, 610, c1.at(6, 3), null, 'bad', 15);

  // ---------- Private networks ----------
  const c2 = C.chapter(2, { heading: 'Private networks: who can get in?' });
  const g2 = c2.g;
  v.pop(v.put(g2, box(560, 420, '#24496b', '#0c3052') + `<text x="-262" y="-182" ${F} font-size="16" fill="${STONE}">THE ORGANISATION</text>`, 690, 440), c2.at(0, 0));
  v.pop(v.put(g2, box(260, 320, STONE), 570, 460), c2.at(0, 0.3));
  v.pop(v.put(g2, K.chip('INTRANET · staff only', 'acc', 15), 570, 320), c2.at(0, 0.5));
  [510, 570, 630].forEach((x, i) => v.pop(v.put(g2, P('staff'), x, 470, 0.4), c2.at(0, 0.9 + i * 0.2)));
  const hk = v.pop(v.put(g2, P('hacker'), 570, 600, 0.38), c2.at(0, 4.2));
  v.pop(v.put(g2, P('eye'), 640, 560, 0.25), c2.at(0, 4.8));
  // extranet: a door for invited outsiders
  v.pop(v.put(g2, box(170, 320, GOLD, '#33301f'), 845, 460), c2.at(1, 0));
  v.pop(v.put(g2, K.chip('EXTRANET', 'gold', 15), 845, 320), c2.at(1, 0.2));
  v.pop(v.put(g2, P('door'), 845, 580, 0.42), c2.at(1, 0.5)); v.pop(v.put(g2, K.padlock(), 845, 440, 0.3), c2.at(1, 0.9));
  const sup = v.pop(v.put(g2, P('person'), 1180, 600, 0.45), c2.at(1, 1.2)); v.walk(sup, c2.at(1, 1.6), -180, null, 1.6);
  v.text(g2, 'supplier logs in', 1010, 640, c2.at(1, 3), 15, GOLD);
  v.pop(v.put(g2, K.chip('passwords can be stolen', 'bad', 14), 1040, 690), c2.at(1, 5.4));
  // cloud: another company's systems over the internet
  v.pop(v.put(g2, P('cloud'), 1120, 270, 0.7), c2.at(2, 0.4));
  v.draw(g2, 'M975 330 L1060 290', c2.at(2, 1.2), STONE, 4, 0.4, '8 6');
  v.pop(v.put(g2, K.chip('CLOUD · another company', 'acc', 14), 1120, 360), c2.at(2, 1.4));
  v.pop(v.put(g2, K.chip('rely on their security', 'bad', 14), 1120, 405), c2.at(2, 4.4));
  // parents' portal
  v.pop(v.put(g2, K.chip('parents\' portal = EXTRANET ✓', 'good', 18), 805, 180), c2.at(3, 1.4));

  // ---------- Wired and wireless together ----------
  const c3 = C.chapter(3, { heading: 'Wired and wireless together' });
  const g3 = c3.g;
  const hub = v.pop(v.put(g3, sw, 805, 300), c3.at(0, 0.2));
  [[520, 520, 'server'], [660, 560, 'laptop']].forEach(([x, y, ic], i) => { v.pop(v.put(g3, P(ic), x, y, ic === 'server' ? 0.4 : 0.5), c3.at(0, 1 + i * 0.4)); v.draw(g3, `M${x} ${y - (ic === 'server' ? 70 : 40)} L790 322`, c3.at(0, 1.6 + i * 0.3), STONE, 5, 0.5); });
  v.pop(v.put(g3, P('router'), 1010, 320, 0.5), c3.at(0, 3.4));
  v.draw(g3, 'M865 300 H960', c3.at(0, 3.6), STONE, 5, 0.3);
  [[960, 540, 'laptop', 0.5], [1100, 520, 'phone', 0.35], [1200, 560, 'person', 0.4]].forEach(([x, y, ic, s], i) => v.pop(v.put(g3, P(ic), x, y, s), c3.at(0, 4.6 + i * 0.4)));
  const wv = v.put(g3, waves(GOOD) + `<g transform="scale(-1 1)">${waves(GOOD)}</g>`, 1040, 420, 1); v.pop(wv, c3.at(0, 4.4)); v.blink(wv, c3.at(0, 5), 3);
  v.pop(v.put(g3, K.chip('IEEE 802 standards', 'gold', 18), 805, 180), c3.at(1, 1.4));
  v.pop(v.put(g3, K.chip('802.3 · wired Ethernet', 'acc', 17), 590, 640), c3.at(1, 4));
  v.pop(v.put(g3, K.chip('802.11 · Wi-Fi', 'good', 17), 1080, 640), c3.at(1, 5.8));
  v.pop(v.put(g3, K.padlock(false, GOOD), 805, 410, 0.4), c3.at(2, 2.4));
  v.text(g3, 'same rules, same security', 805, 480, c3.at(2, 2.8), 17, GOOD);

  // ---------- When they don't get along ----------
  const c4 = C.chapter(4, { heading: 'When wired and wireless don\'t get along' });
  const g4 = c4.g;
  const cols = [['COMPATIBILITY', 500, 0], ['ADMIN', 805, 1], ['TECHNICAL', 1110, 2]];
  cols.forEach(([t, x, li]) => { v.pop(v.put(g4, box(280, 400, STONE), x, 440), c4.at(li, 0)); v.pop(v.put(g4, K.chip(t, 'acc', 17), x, 270), c4.at(li, 0.2)); });
  v.pop(v.put(g4, `<rect x="-60" y="-34" width="120" height="68" rx="8" fill="#a3bbd0" stroke="${INK}" stroke-width="4"/><rect x="-40" y="-60" width="80" height="30" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><rect x="-40" y="20" width="80" height="26" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>`, 500, 420, 0.9), c4.at(0, 1.2));
  v.pop(v.put(g4, K.chip('only old WPA', 'bad', 15), 500, 520), c4.at(0, 4.4));
  v.pop(v.put(g4, K.chip('drags security down', 'bad', 14), 500, 565), c4.at(0, 5));
  // admin: an IP list with a gap, and an unknown device
  v.pop(v.put(g4, `<rect x="-70" y="-80" width="140" height="160" rx="8" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>` + [0, 1, 2].map((k) => `<text x="-56" y="${-44 + k * 30}" ${M} font-size="14" fill="${INK}">10.0.0.${k + 2}</text>`).join('') + `<text x="-56" y="50" ${M} font-size="20" fill="${RED}">???</text>`, 805, 420), c4.at(1, 0.6));
  const unk = v.pop(v.put(g4, P('laptop'), 805, 590, 0.45), c4.at(1, 3)); v.pop(v.put(g4, `<text ${A} font-size="34" fill="${RED}">?</text>`, 850, 545), c4.at(1, 3.4));
  // technical: wall blocks the signal; hotspot skips the firewall
  v.pop(v.put(g4, P('wifi'), 1050, 360, 0.3), c4.at(2, 0.4));
  v.pop(v.put(g4, P('wall'), 1110, 470, 0.3), c4.at(2, 1));
  v.pop(v.put(g4, K.cross(12), 1160, 380), c4.at(2, 1.8));
  const hs = v.pop(v.put(g4, P('phone'), 1170, 560, 0.32), c4.at(2, 3.4));
  v.pop(v.put(g4, waves(GOLD), 1190, 520, 0.5), c4.at(2, 3.8));
  v.pop(v.put(g4, K.chip('hotspot skips the firewall!', 'bad', 15), 1060, 640), c4.at(3, 0.6));
  v.shake(hs, c4.at(3, 1.2), 4);

  // ---------- Physical vs logical diagrams ----------
  const c5 = C.chapter(5, { heading: 'Physical vs logical diagrams' });
  const g5 = c5.g;
  v.draw(g5, 'M805 160 V700', c5.at(0, 0), '#2c5a80', 4, 0.4);
  v.pop(v.put(g5, K.chip('PHYSICAL · where things are', 'acc', 16), 600, 180), c5.at(0, 0.2));
  // floor plan
  v.pop(v.put(g5, `<rect x="-170" y="-130" width="340" height="260" fill="none" stroke="${PAPER}" stroke-width="5"/><path d="M-170 0 H-20 M40 0 H170 M0 -130 V-40 M0 40 V130" stroke="${PAPER}" stroke-width="5"/><text x="-160" y="-108" ${F} font-size="14" fill="#a3bbd0">Room 1</text><text x="16" y="-108" ${F} font-size="14" fill="#a3bbd0">Room 2</text><text x="-160" y="22" ${F} font-size="14" fill="#a3bbd0">Server cupboard</text>`, 600, 420), c5.at(0, 0.8));
  [[520, 360], [680, 360], [520, 480]].forEach(([x, y], i) => v.pop(v.put(g5, sw, x, y, 0.5), c5.at(0, 1.4 + i * 0.3)));
  v.draw(g5, 'M520 470 V372 M550 360 H650', c5.at(0, 2.4), GOLD, 4, 0.6);
  v.text(g5, 'floors, rooms, cables', 600, 590, c5.at(0, 2.6), 16, GOLD);
  // logical
  v.pop(v.put(g5, K.chip('LOGICAL · how data flows', 'acc', 16), 1010, 180), c5.at(1, 0.2));
  v.pop(v.put(g5, P('cloud'), 1010, 260, 0.4), c5.at(1, 0.6));
  v.pop(v.put(g5, K.chip('Router', 'plain', 15), 1010, 320), c5.at(1, 1));
  v.pop(v.put(g5, K.chip('Firewall', 'gold', 15), 1010, 370), c5.at(1, 1.3));
  [['Staff 192.168.1.0', 900, 470], ['Guest 192.168.50.0', 1120, 470], ['Tills 10.0.10.0', 1010, 540]].forEach(([t, x, y], i) => { v.draw(g5, `M1010 386 L${x} ${y - 16}`, c5.at(1, 1.8 + i * 0.3), STONE, 3, 0.3); v.pop(v.put(g5, K.chip(t, 'acc', 13), x, y), c5.at(1, 2 + i * 0.3)); });
  // the risk: a device nobody drew
  const ghost = v.pop(v.put(g5, P('laptop'), 1010, 670, 0.45), c5.at(2, 1.8));
  v.pop(v.put(g5, `<text ${A} font-size="34" fill="${RED}">?</text>`, 1060, 630), c5.at(2, 2.2)); v.blink(ghost, c5.at(2, 2.4), 4);
  v.pop(v.put(g5, K.chip('not on the diagram = not protected', 'bad', 15), 600, 660), c5.at(2, 4));

  // ---------- Nine features ----------
  const c6 = C.chapter(6, { heading: 'Nine features of a good, secure network' });
  const g6 = c6.g;
  const feats = [['chart', 'Scalability', 0, 0.8], ['file', 'Software sharing', 0, 4.4], ['email', 'Data sharing', 0, 5.4], ['clock', 'Performance', 1, 0.3], ['database', 'Backups', 1, 3.2], ['padlock', 'Security settings', 2, 0.6], ['shield', 'Reliability', 2, 4.4], ['gear', 'Fault tolerance', 3, 0.4], ['wifi', 'Communications', 3, 4.6]];
  feats.forEach(([ic, t, li, d], i) => {
    const x = 520 + (i % 3) * 245, y = 270 + Math.floor(i / 3) * 150;
    v.pop(v.put(g6, box(220, 128, STONE), x, y), c6.at(li, d));
    v.pop(v.put(g6, P(ic), x, y - 18 - (I[ic].cy || 0) * 0.32, 0.32), c6.at(li, d + 0.15));
    v.text(g6, (i + 1) + ' ' + t, x, y + 44, c6.at(li, d + 0.2), 16, PAPER, 22);
  });

  // ---------- Maersk and NotPetya ----------
  const c7 = C.chapter(7, { heading: 'Case study: Maersk and NotPetya (2017)' });
  const g7 = c7.g;
  v.pop(v.put(g7, P('globe'), 805, 420, 0.9), c7.at(0, 0.3));
  const offs = [[540, 280], [805, 220], [1070, 280], [1110, 540], [805, 640], [500, 540]];
  const reds = offs.map(([x, y], i) => {
    v.draw(g7, `M805 420 L${x} ${y}`, c7.at(0, 1 + i * 0.15), STONE, 4, 0.4);
    v.pop(v.put(g7, box(110, 70, STONE, '#0f3557'), x, y), c7.at(0, 1.2 + i * 0.15));
    v.pop(v.put(g7, P('building'), x, y + 26, 0.16), c7.at(0, 1.3 + i * 0.15));
    return v.put(g7, box(110, 70, RED, 'rgba(255,90,92,.35)'), x, y);
  });
  v.text(g7, 'one WAN, every office', 805, 560, c7.at(0, 2.6), 16, '#a3bbd0');
  v.pop(v.put(g7, P('bug'), 500, 470, 0.28), c7.at(1, 1.2)); v.pop(reds[5], c7.at(1, 1.6));
  v.text(g7, 'Ukraine', 500, 600, c7.at(1, 1.8), 15, RED);
  [0, 1, 2, 3, 4].forEach((k) => v.pop(reds[k], c7.at(2, 1.6 + k * 0.35)));
  v.hide(v.pop(v.put(g7, K.chip('no segments', 'bad', 16), 805, 160), c7.at(2, 0.6)), c7.at(4, 0.3));
  v.count(g7, 1060, 660, 0, 300, c7.at(3, 4), c7.at(3, 6.2), (n) => '$' + Math.round(n) + 'm', 34, RED);
  v.pop(v.put(g7, P('file'), 470, 660, 0.3), c7.at(3, 3)); v.text(g7, '10 days on paper', 560, 670, c7.at(3, 3.2), 15, GOLD);
  v.pop(v.put(g7, K.chip('✗ security settings', 'bad', 16), 640, 160), c7.at(4, 0.6));
  v.pop(v.put(g7, K.chip('✗ fault tolerance', 'bad', 16), 970, 160), c7.at(4, 1.6));

  // ---------- Exam tip ----------
  C.chapter(8, S[8]);
};
