/* Lesson 13 - Cloud & IoT Vulnerabilities: hand-made scenes. */
StudyVideo.scenes['lesson-13-a2-1-8-cloud-and-iot-vulnerabilities'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const speaker = `<rect x="-40" y="-70" width="80" height="120" rx="36" fill="#20262e" stroke="${INK}" stroke-width="5"/><circle cy="-40" r="8" fill="${STONE}"/>` + [0, 1, 2].map((k) => `<path d="M-20 ${-10 + k * 16} H20" stroke="#3f4d5c" stroke-width="5" stroke-linecap="round"/>`).join('');
  const doorbell = `<rect x="-28" y="-60" width="56" height="120" rx="20" fill="#20262e" stroke="${INK}" stroke-width="5"/><circle cy="-24" r="14" fill="#0c3052" stroke="${STONE}" stroke-width="3"/><circle cy="30" r="12" fill="${STONE}"/>`;
  const thermo = `<circle r="50" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><text y="12" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="30" fill="${INK}">21°</text>`;
  const watch = `<rect x="-14" y="-70" width="28" height="140" rx="10" fill="#3f4d5c"/><rect x="-36" y="-36" width="72" height="72" rx="16" fill="#20262e" stroke="${INK}" stroke-width="5"/><path d="M-20 4 l10 -14 l10 22 l10 -16" stroke="${GOOD}" stroke-width="4" fill="none"/>`;
  const folder = (shared) => `<path d="M-90 -60 h60 l16 16 h104 v104 h-180 z" fill="${GOLD}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><text y="20" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="16" fill="${INK}">${shared ? 'PAYROLL' : 'FILES'}</text>`;
  const link = `<rect x="-160" y="-26" width="320" height="52" rx="26" fill="#3d1a2c" stroke="${RED}" stroke-width="4"/><text y="8" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="18" fill="${PAPER}">🔗 Anyone with the link</text>`;

  // ---------- Intro: a smart gadget with a cheeky open padlock ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, P('cloud'), 1100, 300, 0.7), c0.at(1, 0));
  v.pop(v.put(c0.g, speaker, 1020, 600), c0.at(1, 0.8));
  v.pop(v.put(c0.g, K.padlock(true, RED), 1120, 560, 0.45), c0.at(1, 2.2));

  // ---------- Cloud and IoT ----------
  const c1 = C.chapter(1, { heading: 'Cloud computing and the Internet of Things' });
  const g1 = c1.g;
  v.draw(g1, 'M805 140 V690', c1.at(0, 0), '#2c5a80', 4, 0.5);
  v.pop(v.put(g1, P('cloud'), 580, 300, 1), c1.at(0, 0.4));
  v.pop(v.put(g1, P('building'), 580, 600, 0.5), c1.at(0, 1.4));
  v.stream(g1, 'files', 'plain', 580, 540, 580, 360, c1.at(0, 2), c1.at(1, 0), 0.9);
  v.pop(v.put(g1, K.chip('CLOUD', 'acc', 24), 580, 150), c1.at(0, 0.6));
  v.pop(v.put(g1, K.chip('IoT', 'acc', 24), 1040, 150), c1.at(0, 4.8));
  [[speaker, 920, 330], [P('camera'), 1080, 300], [doorbell, 1180, 360], [thermo, 950, 560], [watch, 1130, 580]].forEach(([m, x, y], i) => {
    const el = v.put(g1, m, x, y, i === 1 ? 0.7 : 0.8); v.pop(el, c1.at(0, 5.2 + i * 0.3));
    v.draw(g1, `M${x} ${y} L1040 450`, c1.at(0, 5.6 + i * 0.3), STONE, 2, 0.3, '6 6');
  });
  v.pop(v.put(g1, P('wifi'), 1040, 450, 0.5), c1.at(0, 5.2));
  v.text(g1, 'Microsoft 365 · Google Drive', 580, 690, c1.at(1, 0.6), 18, '#a3bbd0');
  v.pop(v.put(g1, K.chip('less control over your data', 'bad', 18), 580, 430), c1.at(2, 0.4));
  v.pop(v.put(g1, K.chip('cheap · fewer security features', 'bad', 18), 1040, 680), c1.at(2, 3.4));

  // ---------- Cloud vulnerabilities ----------
  const c2 = C.chapter(2, { heading: 'Cloud vulnerabilities' });
  const g2 = c2.g;
  const cl = v.pop(v.put(g2, P('cloud'), 805, 260, 1.2), c2.at(0, 0));
  v.pop(v.put(g2, P('building'), 470, 640, 0.45), c2.at(0, 0.5));
  v.stream(g2, 'data', 'plain', 520, 560, 760, 300, c2.at(0, 0.9), c2.at(1, 0), 0.9);
  // wrong settings: folder shared publicly
  const f = v.pop(v.put(g2, folder(true), 805, 270, 0.7), c2.at(1, 0.2));
  v.pop(v.put(g2, link, 805, 420), c2.at(1, 1.4));
  [960, 1080, 1180].forEach((x, i) => v.pop(v.put(g2, P('person'), x, 640, 0.5), c2.at(1, 2.6 + i * 0.4)));
  v.text(g2, 'outsiders can open it!', 1080, 690, c2.at(1, 3.6), 18, RED);
  // third-party access: provider's engineers peek in
  const prov = v.pop(v.put(g2, P('boss'), 1150, 320, 0.6), c2.at(2, 0.2));
  v.text(g2, 'provider staff', 1150, 360, c2.at(2, 0.4), 16, GOLD);
  v.pop(v.put(g2, P('eye'), 1010, 250, 0.4), c2.at(2, 1.4));
  v.bubble(g2, 'trust us!', 1150, 210, c2.at(2, 2.4), c2.at(3, 0), 'plain', 18);
  // in transit: interceptor, then encryption
  const sn = v.pop(v.put(g2, P('hacker'), 640, 420, 0.5), c2.at(3, 0.2));
  v.pop(v.put(g2, K.chip('HTTPS · VPN', 'good', 20), 560, 300), c2.at(3, 2.6));
  v.pop(v.put(g2, K.padlock(), 650, 420, 0.4), c2.at(3, 3.2));

  // ---------- IoT vulnerabilities: a smart home with six weak spots ----------
  const c3 = C.chapter(3, { heading: 'Every device = another way in' });
  const g3 = c3.g;
  v.pop(v.put(g3, `<path d="M-330 0 V-280 L0 -440 L330 -280 V0 Z" fill="#0f3557" stroke="${STONE}" stroke-width="6" stroke-linejoin="round"/>`, 805, 690), c3.at(0, 0));
  const dev = [[P('camera'), 600, 360, 0.6, 'default password', 1], [P('wifi'), 805, 330, 0.5, 'weak encryption', 2], [thermo, 1010, 400, 0.7, 'no updates', 3], [P('phone'), 640, 560, 0.7, 'weak app login', 4], [P('router'), 820, 600, 0.6, 'not checked by IT', 5], [speaker, 1000, 580, 0.8, 'always listening', 6]];
  dev.forEach(([m, x, y, s], i) => v.pop(v.put(g3, m, x, y, s), c3.at(0, 0.4 + i * 0.15)));
  dev.forEach(([, x, y, , t, li]) => { v.pop(v.put(g3, K.chip(t, 'bad', 15), x, y - 70), c3.at(li, 0.2)); });
  const hk = v.pop(v.put(g3, P('hacker'), 1200, 640, 0.55), c3.at(1, 0.4));
  v.bubble(g3, 'admin/admin ✓', 1180, 470, c3.at(1, 1.2), c3.at(2, 0), 'bad', 16);
  v.pop(v.put(g3, `<path d="M-40 -10 c10 -30 70 -30 80 0" stroke="${RED}" stroke-width="5" fill="none"/><path d="M-60 -30 c20 -50 100 -50 120 0" stroke="${RED}" stroke-width="5" fill="none" opacity=".6"/>`, 1000, 520), c3.at(6, 0.6));

  // ---------- Worked scenario: fix each problem ----------
  const c4 = C.chapter(4, { heading: 'A business installed it all in a rush…' });
  const g4 = c4.g;
  const rows = [['20 cameras', P('camera'), 0.5, 'default passwords', 'strong, unique passwords', 1], ['smart speakers', speaker, 0.6, 'in meeting rooms', 'remove them', 2], ['cloud storage', P('cloud'), 0.4, 'default sharing', 'configure settings', 3], ['10 doorbells', doorbell, 0.6, 'nobody checked them', 'IT checks + monitors', 4]];
  rows.forEach(([t, m, s, prob, fix, li], i) => {
    const y = 210 + i * 125;
    v.pop(v.put(g4, m, 420, y, s), c4.at(0, 0.3 + i * 0.6));
    v.text(g4, t, 560, y, c4.at(0, 0.4 + i * 0.6), 20, PAPER);
    const bad = v.pop(v.put(g4, K.chip(prob, 'bad', 18), 800, y), c4.at(0, 3 + i * 0.6));
    v.draw(g4, `M920 ${y} h60`, c4.at(li, 0.2), GOOD, 5, 0.3);
    v.pop(v.put(g4, K.chip(fix, 'good', 18), 1130, y), c4.at(li, 0.5));
  });

  // ---------- Exam tip ----------
  C.chapter(5, S[5]);
};
