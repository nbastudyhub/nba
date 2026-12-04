/* Lesson 17 - Legislation Overview: hand-made scenes. */
StudyVideo.scenes['lesson-17-a3-1-a3-2-legislation-overview'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const piece = (t, col) => `<rect x="-90" y="-40" width="180" height="80" rx="10" fill="${col}" stroke="${INK}" stroke-width="4"/><circle cx="90" cy="0" r="18" fill="${col}" stroke="${INK}" stroke-width="4"/><text y="8" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="19" fill="${INK}">${t}</text>`;
  const book = (t, col) => `<rect x="-90" y="-115" width="180" height="230" rx="10" fill="${col}" stroke="${INK}" stroke-width="6"/><text y="-10" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="28" fill="${PAPER}">${t}</text>`;
  const scale = `<path d="M0 -110 V100 M-60 100 h120 M-140 -80 h280" stroke="${PAPER}" stroke-width="8" stroke-linecap="round"/><path d="M-140 -80 l-40 80 h80 z M140 -80 l-40 80 h80 z" fill="${GOLD}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;

  // ---------- Intro: two books click together like puzzle pieces ----------
  const c0 = C.chapter(0, S[0]);
  const a = v.put(c0.g, book('GDPR', '#3f7aa3'), 940, 470, 0.7), b = v.put(c0.g, book('CMA', '#7a1f2b'), 1200, 470, 0.7);
  v.pop(a, c0.at(1, 0.3)); v.pop(b, c0.at(1, 0.5));
  v.slide(a, c0.at(1, 1.4), 60, 0, 0.6); v.slide(b, c0.at(1, 1.4), -60, 0, 0.6);

  // ---------- Why we need these laws ----------
  const c1 = C.chapter(1, { heading: 'Why do we need cyber security laws?' });
  const g1 = c1.g;
  [['coin', 'banking'], ['warn', 'healthcare'], ['laptop', 'shopping'], ['law', 'government']].forEach(([ic, t], i) => { v.pop(v.put(g1, P(ic), 480 + i * 215, 280, 0.55), c1.at(0, 0.2 + i * 0.5)); v.text(g1, t, 480 + i * 215, 360, c1.at(0, 0.4 + i * 0.5), 18, '#a3bbd0'); });
  const shop = v.pop(v.put(g1, P('building'), 560, 600, 0.45), c1.at(1, 0.2));
  v.pop(v.put(g1, P('database'), 760, 520, 0.5), c1.at(1, 0.6));
  v.stream(g1, 'your data', 'bad', 760, 520, 1000, 420, c1.at(1, 1.2), c1.at(2, 0), 0.8);
  v.pop(v.put(g1, scale, 1080, 560, 0.7), c1.at(2, 0.2));
  v.text(g1, 'duties ⇄ rights', 1080, 690, c1.at(2, 0.8), 20, GOLD);
  v.pop(v.put(g1, K.chip('same rules for a tech giant and a corner shop', 'acc', 20), 805, 450), c1.at(3, 2.4));

  // ---------- PII: three pieces snap together ----------
  const c2 = C.chapter(2, { heading: 'PII: information that identifies you' });
  const g2 = c2.g;
  const ps = [['Name', STONE, 500], ['Date of birth', GOOD, 805], ['Postcode', GOLD, 1110]].map(([t, col, x], i) => v.pop(v.put(g2, piece(t, col), x, 300), c2.at(1, 0.2 + i * 0.5)));
  ps.forEach((p, i) => v.slide(p, c2.at(2, 1.4), [100, 0, -100][i], 120, 0.7));
  v.pop(v.put(g2, P('person'), 805, 620, 0.6), c2.at(2, 2.2));
  const thief = v.pop(v.put(g2, P('hacker'), 1110, 640, 0.6), c2.at(2, 2.6));
  v.pop(v.put(g2, K.chip('identity theft!', 'bad', 22), 805, 180), c2.at(2, 3));

  // ---------- UK GDPR: duties vs rights, a see-saw ----------
  const c3 = C.chapter(3, { heading: 'UK GDPR: duties and rights' });
  const g3 = c3.g;
  ['paper', 'server', 'cloud'].forEach((t, i) => v.pop(v.put(g3, P(['file', 'server', 'cloud'][i]), 560 + i * 245, 240, [0.5, 0.35, 0.45][i]), c3.at(0, 3 + i * 0.6)));
  v.draw(g3, 'M805 330 V690', c3.at(1, 0), '#2c5a80', 4, 0.4);
  v.pop(v.put(g3, P('building'), 580, 520, 0.4), c3.at(1, 0.2));
  v.pop(v.put(g3, K.chip('DUTIES', 'acc', 20), 580, 380), c3.at(1, 0.3));
  v.pop(v.put(g3, P('person'), 1030, 520, 0.55), c3.at(1, 3));
  v.pop(v.put(g3, K.chip('RIGHTS', 'good', 20), 1030, 380), c3.at(1, 3.1));
  [['keep it secure', 1, 1], ['collect only what\'s needed', 2, 0.2], ['don\'t keep it too long', 3, 0.2]].forEach(([t, li, d], i) => v.pop(v.put(g3, K.chip(t, 'acc', 16), 580, 600 + i * 40), c3.at(li, d)));
  [['see my data', 1, 4], ['correct it', 2, 2.2], ['delete it', 3, 2.4]].forEach(([t, li, d], i) => v.pop(v.put(g3, K.chip(t, 'good', 16), 1030, 600 + i * 40), c3.at(li, d)));
  v.count(g3, 805, 340, 0, 17.5, c3.at(3, 5.2), c3.at(3, 7.6), (n) => 'up to £' + n.toFixed(1) + 'm', 30, RED);

  // ---------- Computer Misuse Act: four offences, four doors ----------
  const c4 = C.chapter(4, { heading: 'Computer Misuse Act 1990' });
  const g4 = c4.g;
  v.pop(v.put(g4, K.chip('a crime even if nothing is stolen', 'bad', 20), 805, 160), c4.at(0, 3.4));
  const offs = [['1 Unauthorised access', 'door'], ['2 Access with intent', 'coin'], ['3 Modification', 'file'], ['4 Hacking tools', 'bug']];
  offs.forEach(([t, ic], i) => {
    const x = 480 + i * 215;
    v.pop(v.put(g4, `<rect x="-95" y="-120" width="190" height="240" rx="14" fill="#0f3557" stroke="${RED}" stroke-width="4"/>`, x, 440), c4.at(i + 1, 0));
    v.pop(v.put(g4, P(ic), x, 420 + (ic === 'door' ? 50 : 0), ic === 'door' ? 0.45 : 0.55), c4.at(i + 1, 0.2));
    v.text(g4, t, x, 520, c4.at(i + 1, 0.3), 17, PAPER, 14);
  });
  const pen = v.put(g4, `<path d="M-20 10 l40 -40" stroke="${RED}" stroke-width="6" stroke-linecap="round"/>`, 910, 400);
  v.pop(pen, c4.at(3, 1)); tl.to(pen, { x: 20, duration: 0.2, yoyo: true, repeat: 5 }, c4.at(3, 1.4));

  // ---------- The four areas: a map split into four zones ----------
  const c5 = C.chapter(5, { heading: 'The four areas the laws cover' });
  const g5 = c5.g;
  const zones = [['1 Data stored & sent', 'GDPR', 590, 290, '#3f7aa3', 1], ['2 Privacy & PII', 'GDPR', 1020, 290, '#3f7aa3', 2], ['3 Access to computers', 'CMA', 590, 560, '#7a1f2b', 3], ['4 Changing data', 'CMA', 1020, 560, '#7a1f2b', 4]];
  zones.forEach(([t, law, x, y, col, li]) => {
    v.pop(v.put(g5, `<rect x="-200" y="-115" width="400" height="230" rx="16" fill="${col}" opacity=".35" stroke="${col}" stroke-width="4"/><text y="-80" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="20" fill="${PAPER}">${t}</text><text x="185" y="100" text-anchor="end" font-family="Anton, Impact, sans-serif" font-size="18" fill="${PAPER}" opacity=".7">${law}</text>`, x, y), c5.at(li, 0));
  });
  v.pop(v.put(g5, P('database'), 520, 310, 0.45), c5.at(1, 0.8)); v.pop(v.put(g5, K.padlock(), 600, 310, 0.35), c5.at(1, 1.6)); v.pop(v.put(g5, K.chip('HTTPS / VPN', 'good', 15), 680, 340), c5.at(1, 3.6));
  v.pop(v.put(g5, P('person'), 1020, 330, 0.55), c5.at(2, 0.6)); v.pop(v.put(g5, P('magnifier'), 1100, 300, 0.35), c5.at(2, 1.6));
  v.pop(v.put(g5, P('keycard'), 520, 580, 0.45), c5.at(3, 0.6)); v.pop(v.put(g5, K.cross(16), 600, 560), c5.at(3, 3.4));
  v.text(g5, 'your login ≠ everywhere', 590, 640, c5.at(3, 3), 15, RED);
  const grade = v.pop(v.put(g5, `<rect x="-60" y="-40" width="120" height="80" rx="8" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><text class="gr" y="14" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="40" fill="${INK}">E</text>`, 980, 590), c5.at(4, 0.4));
  const gr = grade.querySelector('.gr');
  v.every((t) => { const x = t > c5.at(4, 2) ? 'A*' : 'E'; if (gr.textContent !== x) { gr.textContent = x; gr.setAttribute('fill', x === 'A*' ? '#c0392b' : INK); } });
  v.pop(v.put(g5, P('hacker'), 1120, 610, 0.4), c5.at(4, 1.2));

  // ---------- Both laws together: the hospital ----------
  const c6 = C.chapter(6, { heading: 'Case study: the hospital hack' });
  const g6 = c6.g;
  v.pop(v.put(g6, `<rect x="-200" y="-200" width="400" height="200" fill="${PAPER}" stroke="${INK}" stroke-width="6"/><path d="M-30 -150 h60 v40 h40 v60 h-40 v40 h-60 v-40 h-40 v-60 h40 z" fill="${RED}"/>`, 1000, 660, 0.9), c6.at(0, 0));
  const db = v.pop(v.put(g6, P('database'), 1000, 380, 0.7), c6.at(0, 0.5));
  v.pop(v.put(g6, K.padlock(true, RED), 1100, 340, 0.4), c6.at(0, 4.6));
  v.text(g6, 'never encrypted', 1000, 300, c6.at(0, 4.8), 18, RED);
  const hk6 = v.pop(v.put(g6, P('hacker'), 520, 600, 0.7), c6.at(0, 1.2));
  v.stream(g6, 'records', 'bad', 940, 400, 580, 500, c6.at(0, 2), c6.at(1, 2), 0.6);
  v.pop(v.put(g6, book('CMA', '#7a1f2b'), 520, 330, 0.5), c6.at(1, 0.4));
  v.text(g6, 'hacker → CMA offences', 520, 430, c6.at(1, 0.8), 18, RED);
  v.pop(v.put(g6, book('GDPR', '#3f7aa3'), 740, 560, 0.5), c6.at(2, 0.4));
  v.pop(v.put(g6, K.chip('hospital → ICO investigation', 'bad', 20), 1000, 180), c6.at(2, 1.6));

  // ---------- Exam tip ----------
  C.chapter(7, S[7]);
};
