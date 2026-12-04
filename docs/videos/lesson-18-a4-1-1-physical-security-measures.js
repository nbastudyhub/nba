/* Lesson 18 - Physical Security Measures: hand-made scenes. */
StudyVideo.scenes['lesson-18-a4-1-1-physical-security-measures'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const F = 'font-family="IBM Plex Sans, sans-serif" font-weight="800"';
  const vest = `<path d="M-30 -60 h60 l6 50 h-72 z" fill="#ffd23f" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-30 -36 h60" stroke="${PAPER}" stroke-width="6"/>`;
  const toolbox = `<rect x="-34" y="-22" width="68" height="44" rx="6" fill="${RED}" stroke="${INK}" stroke-width="4"/><path d="M-14 -22 v-10 h28 v10" fill="none" stroke="${INK}" stroke-width="4"/>`;
  const keypad = `<rect x="-40" y="-56" width="80" height="112" rx="10" fill="#20262e" stroke="${INK}" stroke-width="5"/>` + [0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${-28 + c * 20}" y="${-40 + r * 24}" width="16" height="18" rx="3" fill="${STONE}"/>`).join('')).join('') + `<rect x="-28" y="32" width="56" height="12" rx="3" fill="${GOOD}"/>`;
  const desk = `<rect x="-120" y="0" width="240" height="18" rx="4" fill="#8a6a4a" stroke="${INK}" stroke-width="4"/><path d="M-100 18 v60 M100 18 v60" stroke="${INK}" stroke-width="8"/>`;
  const bell = `<path d="M-40 20 a40 46 0 0 1 80 0 z" fill="${RED}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><rect x="-50" y="20" width="100" height="14" rx="6" fill="${GOLD}" stroke="${INK}" stroke-width="4"/><circle cy="42" r="8" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>`;
  const waves = (col) => [0, 1, 2].map((k) => `<path d="M${10 + k * 16} -${18 + k * 10} a${24 + k * 14} ${24 + k * 14} 0 0 1 0 ${36 + k * 20}" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round" opacity="${1 - k * 0.25}"/>`).join('');
  const ring = (r, col) => `<circle r="${r}" fill="none" stroke="${col}" stroke-width="6" stroke-dasharray="14 10"/>`;
  const card = (t, col, sub) => `<rect x="-130" y="-150" width="260" height="300" rx="16" fill="#0f3557" stroke="${col}" stroke-width="5"/><text y="-90" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="70" fill="${col}">${t}</text><text y="-40" text-anchor="middle" ${F} font-size="22" fill="${PAPER}">${sub}</text>`;

  // ---------- Intro ----------
  const c0 = C.chapter(0, S[0]);
  [['padlock', 930, 330, 0.6], ['keycard', 1110, 330, 0.7], ['camera', 940, 560, 0.7], ['staff', 1120, 620, 0.7]].forEach(([n, x, y, s], i) => v.pop(v.put(c0.g, P(n), x, y, s), c0.at(1, 0.3 + i * 0.5)));

  // ---------- The Kingsway break-in ----------
  const c1 = C.chapter(1, { heading: 'The Kingsway break-in' });
  const g1 = c1.g;
  const clock = v.put(g1, `<rect x="-80" y="-34" width="160" height="68" rx="12" fill="#20262e" stroke="${STONE}" stroke-width="4"/><text class="ck" y="16" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="44" fill="${GOOD}">7:40</text>`, 1150, 170);
  v.pop(clock, c1.at(0, 0.2));
  const ck = clock.querySelector('.ck');
  v.every((t) => { const x = t > c1.at(4, 0.6) ? '8:15' : '7:40'; if (ck.textContent !== x) { ck.textContent = x; ck.setAttribute('fill', x === '8:15' ? RED : GOOD); } });
  const bld = v.pop(v.put(g1, P('building'), 820, 660, 0.75), c1.at(0, 0.4));
  const side = v.pop(v.put(g1, P('door'), 1010, 690, 0.6), c1.at(0, 0.8));
  const man = v.put(g1, P('person') + `<g transform="translate(0 0)">${vest}</g><g transform="translate(46 -20)">${toolbox}</g>`, 470, 690, 0.8);
  v.pop(man, c1.at(0, 1.2));
  v.walk(man, c1.at(0, 2.2), 200, null, 2.2);
  const staff = v.pop(v.put(g1, P('staff'), 1180, 690, 0.8), c1.at(1, 0));
  v.slide(staff, c1.at(1, 0.2), -150, 0, 1);
  v.walk(man, c1.at(1, 1), 330, null, 1.4);
  v.hide(staff, c1.at(1, 1.6)); v.hide(man, c1.at(1, 2.6));
  const tg = v.pop(v.put(g1, K.chip('tailgating', 'bad', 22), 1010, 370), c1.at(1, 2.6));
  // reception: shoulder surfing
  const kp = v.pop(v.put(g1, keypad, 560, 420, 0.8), c1.at(2, 0.2));
  const rs = v.pop(v.put(g1, P('staff'), 640, 560, 0.6), c1.at(2, 0.4));
  const eye = v.pop(v.put(g1, P('eye'), 470, 330, 0.4), c1.at(2, 1.4));
  v.bubble(g1, '4 · 7 · 1 · 9', 560, 330, c1.at(2, 1.8), c1.at(3, 0), 'bad', 20);
  const ss = v.pop(v.put(g1, K.chip('shoulder surfing', 'bad', 22), 560, 240), c1.at(2, 2.4));
  // empty IT room: laptops left out
  [kp, bld, side, tg, rs, eye, ss].forEach((e) => v.hide(e, c1.at(3, 0)));
  const lps = [600, 900].map((x, i) => { v.pop(v.put(g1, desk, x, 600, 0.6), c1.at(3, 0.2)); return v.pop(v.put(g1, P('laptop'), x, 590, 0.5), c1.at(3, 0.5 + i * 0.3)); });
  lps.forEach((l, i) => v.hide(l, c1.at(4, 1.4 + i * 0.4)));
  v.pop(v.put(g1, K.chip('2 laptops + a switch gone', 'bad', 20), 750, 470), c1.at(4, 2.2));
  v.bubble(g1, 'how do we stop him?', 820, 280, c1.at(4, 3.2), null, 'plain', 20);

  // ---------- The 8 measures, in layers ----------
  const c2 = C.chapter(2, { heading: 'The 8 physical security measures' });
  const g2 = c2.g;
  const srv = v.pop(v.put(g2, P('server'), 805, 450, 0.6), c2.at(0, 0.2));
  const thief = v.pop(v.put(g2, P('hacker'), 1150, 480, 0.55), c2.at(0, 1.4));
  v.slide(thief, c2.at(0, 2.2), -260, 0, 0.9); v.slide(srv, c2.at(0, 3.1), 330, 30, 0.9); v.slide(thief, c2.at(0, 3.1), 70, 30, 0.9);
  v.hide(srv, c2.at(0, 4.4)); v.hide(thief, c2.at(0, 4.4));
  const tiles = [['padlock', 'Site locks', 1], ['keycard', 'Card entry', 1], ['fingerprint', 'Biometrics', 2], ['camera', 'CCTV', 2], ['staff', 'Security staff', 3], ['warn', 'Alarms', 3], ['shield', 'Cabling & cabinets', 4], ['person', 'Staff training', 4]];
  const tEls = tiles.map(([ic, t, li], i) => {
    const x = 470 + (i % 4) * 225, y = 290 + Math.floor(i / 4) * 230, k = li === 4 ? 0.6 + (i % 2) * 0.9 : (i % 2) * 0.9;
    const el = v.put(g2, `<rect x="-100" y="-95" width="200" height="190" rx="14" fill="#0f3557" stroke="${STONE}" stroke-width="3"/>`, x, y);
    v.pop(el, c2.at(li, k));
    const ic2 = v.pop(v.put(g2, P(ic), x, y - 20 - (I[ic].cy || 0) * 0.5, ['staff', 'person'].includes(ic) ? 0.5 : 0.45), c2.at(li, k + 0.15));
    const tx = v.text(g2, t, x, y + 65, c2.at(li, k + 0.2), 18, PAPER, 14);
    return [el, ic2, tx];
  });
  tEls.forEach((a) => a.forEach((e) => v.hide(e, c2.at(4, 3))));
  v.pop(v.put(g2, P('server'), 805, 520, 0.4), c2.at(4, 3.2));
  [[90, GOOD], [150, STONE], [210, GOLD]].forEach(([r, col], i) => { const rg = v.put(g2, ring(r, col), 805, 490); v.pop(rg, c2.at(4, 3.5 + i * 0.4)); v.spin(rg, c2.at(4, 4.5), i % 2 ? -40 : 40, 2); });
  v.pop(v.put(g2, K.chip('layers: if one fails, the next catches them', 'acc', 20), 805, 180), c2.at(4, 4.2));

  // ---------- Locks ----------
  const c3 = C.chapter(3, { heading: 'Three types of lock' });
  const g3 = c3.g;
  const locks = [['Mechanical', P('key'), 0.8, ['cheap', 'no power'], ['keys lost or copied']], ['Electronic', keypad, 0.8, ['change code when staff leave'], ['codes shared or seen']], ['Smart (networked)', P('padlock') + `<g transform="translate(46 -40) scale(.4)">${P('wifi')}</g>`, 0.7, ['lock remotely', 'logs who entered'], ['attacked over network']]];
  locks.forEach(([t, m, s, pros, cons], i) => {
    const x = 500 + i * 300, li = i + 1;
    v.pop(v.put(g3, `<rect x="-135" y="-250" width="270" height="500" rx="16" fill="#0f3557" stroke="${STONE}" stroke-width="3"/>`, x, 440), c3.at(0, 0.4 + i * 0.3));
    v.pop(v.put(g3, K.chip(t, 'acc', 19), x, 220), c3.at(li, 0.1));
    v.pop(v.put(g3, m, x, 320, s), c3.at(li, 0.3));
    pros.forEach((p, k) => v.pop(v.put(g3, K.chip('✓ ' + p, 'good', 15), x, 440 + k * 46), c3.at(li, 1.4 + k * 0.6)));
    cons.forEach((p, k) => v.pop(v.put(g3, K.chip('✗ ' + p, 'bad', 15), x, 580 + k * 46), c3.at(li, 3.2 + k * 0.6)));
  });

  // ---------- Card entry ----------
  const c4 = C.chapter(4, { heading: 'Card entry systems' });
  const g4 = c4.g;
  const d4 = v.pop(v.put(g4, P('door'), 520, 640, 0.8), c4.at(0, 0.2));
  const holder = v.pop(v.put(g4, P('hacker'), 700, 640, 0.6), c4.at(0, 3.2));
  const kc = v.pop(v.put(g4, P('keycard'), 640, 440, 0.4), c4.at(0, 3.6));
  v.slide(kc, c4.at(0, 4.2), -40, 0, 0.4);
  const tk = v.pop(v.put(g4, K.tick(18), 590, 470), c4.at(0, 4.6));
  v.bubble(g4, 'I have the card…', 720, 470, c4.at(0, 5), c4.at(1, 0), 'bad', 18);
  [d4, holder, kc, tk].forEach((e) => v.hide(e, c4.at(1, 0)));
  // range meter on the right, card types on the left
  const types = [['Magnetic stripe / barcode', 'easy to copy', 'bad', 1], ['RFID', 'read from a distance, cloned', 'bad', 2], ['NFC', 'only works a few cm away', 'amb', 3], ['Embedded chip', 'encrypted: very hard to copy', 'good', 4]];
  types.forEach(([t, sub, kind, li], i) => {
    const y = 210 + i * 125;
    v.pop(v.put(g4, P('keycard'), 470, y, 0.5), c4.at(li, 0));
    v.text(g4, t, 690, y - 14, c4.at(li, 0.2), 21, PAPER, 30);
    v.pop(v.put(g4, K.chip(sub, kind, 16), 690, y + 24), c4.at(li, 0.6));
  });
  v.pop(v.put(g4, waves(RED), 1010, 335, 1.2), c4.at(2, 0.8));
  v.pop(v.put(g4, P('hacker'), 1130, 360, 0.4), c4.at(2, 1.6));
  v.pop(v.put(g4, waves(GOLD), 1010, 460, 0.5), c4.at(3, 0.8));
  v.pop(v.put(g4, K.padlock(), 1010, 585, 0.4), c4.at(4, 1));
  v.pop(v.put(g4, P('server'), 1150, 640, 0.35), c4.at(4, 3.6));
  v.text(g4, 'bank server room', 1150, 680, c4.at(4, 3.8), 15, GOOD);

  // ---------- Biometrics ----------
  const c5 = C.chapter(5, { heading: 'Biometrics' });
  const g5 = c5.g;
  const sign = `<path d="M-60 10 c20 -40 30 30 50 -10 s30 -30 40 10 s20 10 30 -20" stroke="${PAPER}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const voice = [0, 1, 2, 3, 4, 5, 6].map((k) => `<rect x="${-42 + k * 12}" y="${-[10, 24, 40, 30, 46, 20, 12][k] / 2}" width="7" height="${[10, 24, 40, 30, 46, 20, 12][k]}" rx="3" fill="${STONE}"/>`).join('');
  const bio = [[P('fingerprint'), 'fingerprint', 0.8], [P('eye'), 'iris', 0.6], [P('person'), 'face', 0.6], [voice, 'voice', 1.2], [sign, 'signature', 1]];
  const bEls = bio.map(([m, t, s], i) => {
    const x = 450 + i * 190, y = 260;
    const a = v.pop(v.put(g5, m, x, y + (t === 'face' ? 40 : 0), s), c5.at(0, 0.6 + i * 0.6));
    const b = v.text(g5, t, x, 350, c5.at(0, 0.8 + i * 0.6), 18, '#a3bbd0');
    return [a, b];
  });
  const hf = v.pop(v.put(g5, K.chip('hardest to fool', 'gold', 16), 640, 390), c5.at(0, 5)); v.hide(hf, c5.at(4, 0));
  v.grow(bEls[1][0], c5.at(0, 5), 1.3);
  // card vs biometric
  v.draw(g5, 'M805 440 V700', c5.at(1, 0), '#2c5a80', 4, 0.4);
  v.pop(v.put(g5, P('keycard'), 610, 500, 0.5), c5.at(1, 0.2)); v.pop(v.put(g5, K.chip('something you HAVE', 'acc', 17), 610, 570), c5.at(1, 0.6));
  v.pop(v.put(g5, P('fingerprint'), 1000, 500, 0.5), c5.at(1, 1.8)); v.pop(v.put(g5, K.chip('something you ARE / DO', 'good', 17), 1000, 570), c5.at(1, 2.2));
  v.pop(v.put(g5, K.chip('lost · lent · stolen', 'bad', 16), 610, 620), c5.at(2, 0.4));
  v.pop(v.put(g5, K.chip('can\'t be lent', 'good', 16), 1000, 620), c5.at(2, 2.4));
  v.pop(v.put(g5, K.chip('£ cheaper', 'good', 16), 610, 670), c5.at(3, 0.2));
  v.pop(v.put(g5, K.chip('£££ costs more', 'bad', 16), 1000, 670), c5.at(3, 1.6));
  bEls.forEach((a) => a.forEach((e) => v.hide(e, c5.at(4, 0))));
  v.pop(v.put(g5, K.chip('special category data · UK GDPR', 'amb', 20), 805, 230), c5.at(4, 0.4));
  v.pop(v.put(g5, K.chip('card + fingerprint = two-factor', 'good', 22), 805, 330), c5.at(4, 5.4));

  // ---------- Deter, detect, respond ----------
  const c6 = C.chapter(6, { heading: 'Deter, detect, respond' });
  const g6 = c6.g;
  const cols = [['DETER', 'camera', 490, 1], ['DETECT', null, 805, 2], ['RESPOND', 'staff', 1120, 3]];
  cols.forEach(([t, ic, x, li], i) => {
    v.pop(v.put(g6, K.chip(t, 'acc', 22), x, 190), c6.at(0, 0.6 + i * 0.6));
    v.pop(v.put(g6, ic ? P(ic) : bell, x, 340, ic === 'staff' ? 0.8 : 0.9), c6.at(li, 0.2));
  });
  const c6c = [];
  const rec = v.put(g6, `<circle r="9" fill="${RED}"/><text x="16" y="7" ${F} font-size="20" fill="${RED}">REC</text>`, 470, 430);
  v.pop(rec, c6.at(1, 1)); v.blink(rec, c6.at(1, 1.5), 6);
  c6c.push(v.pop(v.put(g6, K.chip('evidence', 'good', 16), 490, 490), c6.at(1, 2)));
  c6c.push(v.pop(v.put(g6, K.chip('footage = personal data', 'amb', 16), 490, 540), c6.at(1, 4.6)));
  c6c.push(v.pop(v.put(g6, K.chip('motion sensors', 'acc', 16), 805, 490), c6.at(2, 1.4)));
  c6c.push(v.pop(v.put(g6, K.chip('equipment moved', 'acc', 16), 805, 540), c6.at(2, 2.6)));
  c6c.push(v.pop(v.put(g6, K.chip('check ID', 'good', 16), 1120, 490), c6.at(3, 1.6)));
  c6c.push(v.pop(v.put(g6, K.chip('challenge: no pass?', 'good', 16), 1120, 540), c6.at(3, 2.6)));
  c6c.push(rec); c6c.forEach((e) => v.hide(e, c6.at(4, 0.4)));
  // alarm rings but the thief keeps going until staff arrive
  const al = v.put(g6, waves(RED) + `<g transform="scale(-1 1)">${waves(RED)}</g>`, 805, 330, 1.4);
  v.pop(al, c6.at(4, 0.6)); v.blink(al, c6.at(4, 0.9), 6);
  const th = v.pop(v.put(g6, P('hacker'), 470, 660, 0.5), c6.at(4, 0.8));
  v.walk(th, c6.at(4, 1.2), 300, null, 2.4);
  v.bubble(g6, 'just noise…', 770, 560, c6.at(4, 2), c6.at(4, 3.6), 'bad', 18);
  const st = v.pop(v.put(g6, P('staff'), 1180, 660, 0.55), c6.at(4, 3.6));
  v.slide(st, c6.at(4, 3.8), -260, 0, 0.8);
  v.bubble(g6, 'Stop right there!', 920, 560, c6.at(4, 4.4), c6.at(5, 0), 'good', 18);

  // ---------- Cabling, cabinets & training ----------
  const c7 = C.chapter(7, { heading: 'Cabling, cabinets & training' });
  const g7 = c7.g;
  v.pop(v.put(g7, P('router'), 460, 300, 0.6), c7.at(0, 0.1));
  v.pop(v.put(g7, P('server'), 1150, 330, 0.4), c7.at(0, 0.1));
  v.draw(g7, 'M500 290 C700 380 900 220 1100 290', c7.at(0, 0.3), GOLD, 6, 0.8);
  const cut = v.pop(v.put(g7, P('hacker'), 800, 430, 0.45), c7.at(0, 1.4));
  v.pop(v.put(g7, K.cross(18), 800, 300), c7.at(0, 2.2));
  v.hide(cut, c7.at(1, 0));
  v.pop(v.put(g7, `<path d="M500 290 C700 380 900 220 1100 290" stroke="#5d6c7b" stroke-width="22" fill="none" stroke-linecap="round" opacity=".9"/>`, 0, 0), c7.at(1, 0.3));
  v.text(g7, 'trunking', 800, 360, c7.at(1, 0.6), 18, '#a3bbd0');
  v.pop(v.put(g7, K.padlock(), 1210, 260, 0.35), c7.at(1, 2));
  // training
  const td = v.pop(v.put(g7, P('door'), 520, 690, 0.5), c7.at(2, 0.2));
  v.pop(v.put(g7, P('staff'), 610, 690, 0.55), c7.at(2, 0.6));
  v.pop(v.put(g7, K.chip('don\'t hold doors open', 'good', 16), 820, 520), c7.at(2, 3.4));
  v.pop(v.put(g7, K.chip('report strangers + lost cards', 'good', 16), 820, 570), c7.at(2, 4.4));
  // back at the college: the three steps, each stopped
  [['tailgating', 0], ['shoulder surfing', 1], ['laptops left out', 2]].forEach(([t, k]) => {
    const y = 470 + k * 70;
    v.pop(v.put(g7, K.chip(t, 'bad', 17), 1100, y), c7.at(3, 0.3 + k * 0.4));
    v.pop(v.put(g7, K.tick(14), 1220, y), c7.at(3, 1.6 + k * 0.3));
  });

  // ---------- Exam skill: W-R-E ----------
  const c8 = C.chapter(8, { heading: 'Exam skill: W-R-E' });
  const g8 = c8.g;
  const wre = [['W', RED, 'Weakness', '"Reception was empty."', 1], ['R', GOLD, 'Recommend', '"A guard on reception at all times."', 2], ['E', GOOD, 'Explain', '"They\'d check ID, so he wouldn\'t reach the server room."', 3]];
  wre.forEach(([l, col, sub, q, li], i) => {
    const x = 500 + i * 300;
    v.pop(v.put(g8, card(l, col, sub), x, 420), c8.at(0, 1 + i * 0.5));
    v.text(g8, q, x, 470, c8.at(li, 1.2), 18, '#cfe0ee', 20);
  });
  v.pop(v.put(g8, K.chip('✗ "improve security"', 'bad', 20), 640, 640), c8.at(4, 0.2));
  v.pop(v.put(g8, K.chip('✓ what · where · why', 'good', 20), 970, 640), c8.at(4, 1.8));

  // ---------- Exam tip ----------
  C.chapter(9, S[9]);
};
