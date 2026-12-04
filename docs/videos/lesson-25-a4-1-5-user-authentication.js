/* Lesson 25 - User Authentication: hand-made scenes. */
StudyVideo.scenes['lesson-25-a4-1-5-user-authentication'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const F = 'font-family="IBM Plex Sans, sans-serif" font-weight="800"', A = 'font-family="Anton, Impact, sans-serif"', M = 'font-family="IBM Plex Mono, monospace" font-weight="700"';
  const login = `<rect x="-170" y="-130" width="340" height="260" rx="16" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><text y="-90" text-anchor="middle" ${F} font-size="22" fill="${INK}">Sign in</text><rect x="-130" y="-60" width="260" height="40" rx="8" fill="#e4edf5" stroke="#a3bbd0" stroke-width="3"/><text x="-118" y="-33" ${M} font-size="18" fill="${INK}">sam.k</text><rect x="-130" y="0" width="260" height="40" rx="8" fill="#e4edf5" stroke="#a3bbd0" stroke-width="3"/><text x="-118" y="27" ${M} font-size="18" fill="${INK}">••••••••••••</text><rect x="-60" y="62" width="120" height="40" rx="20" fill="#1e5f8e"/><text y="89" text-anchor="middle" ${F} font-size="17" fill="${PAPER}">Log in</text>`;
  const usbkey = `<rect x="-24" y="-60" width="48" height="90" rx="10" fill="#20262e" stroke="${INK}" stroke-width="5"/><rect x="-16" y="30" width="32" height="30" fill="#a3bbd0" stroke="${INK}" stroke-width="4"/><circle cy="-20" r="12" fill="${GOLD}"/>`;
  const band = `<path d="M-90 -20 h180 v40 h-180 z" fill="${GOLD}" stroke="${INK}" stroke-width="5"/><circle cx="-60" r="8" fill="${INK}"/><text x="12" y="8" text-anchor="middle" ${A} font-size="20" fill="${INK}">TICKET</text>`;
  const strength = (k) => `<rect x="-110" y="-10" width="220" height="20" rx="10" fill="#0c1e30" stroke="${STONE}" stroke-width="3"/><rect x="-108" y="-8" width="${216 * k}" height="16" rx="8" fill="${k > 0.7 ? GOOD : k > 0.4 ? GOLD : RED}"/>`;

  // ---------- Intro ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, K.chip('Hello, my name is RAM-SEY', 'plain', 16), 1080, 360), c0.at(1, 3));
  v.pop(v.put(c0.g, P('fingerprint'), 1080, 520, 0.6), c0.at(2, 1));

  // ---------- Logins ----------
  const c1 = C.chapter(1, { heading: 'Logging in securely' });
  const g1 = c1.g;
  v.pop(v.put(g1, login, 640, 380, 1), c1.at(0, 0.3));
  v.pop(v.put(g1, K.chip('AUTHENTICATION: who are you?', 'acc', 16), 1040, 230), c1.at(0, 0.6));
  v.pop(v.put(g1, K.chip('AUTHORISATION: what can you reach?', 'acc', 16), 1040, 280), c1.at(0, 2.6));
  v.pop(v.put(g1, K.chip('username → which account', 'plain', 15), 1040, 350), c1.at(0, 5));
  v.pop(v.put(g1, K.chip('password → proves it\'s yours', 'plain', 15), 1040, 395), c1.at(0, 6.4));
  [0, 1, 2].forEach((k) => v.pop(v.put(g1, K.cross(10), 560 + k * 40, 560), c1.at(1, 0.6 + k * 0.3)));
  v.pop(v.put(g1, K.chip('🔒 locked after failed attempts', 'good', 15), 1040, 470), c1.at(1, 1.8));
  v.pop(v.put(g1, K.chip('📋 unusual activity logged', 'good', 15), 1040, 520), c1.at(2, 0.4));
  const wrong = v.pop(v.put(g1, K.chip('✗ "wrong password"', 'bad', 16), 640, 640), c1.at(3, 0.6));
  v.bubble(g1, 'so sam.k is real!', 470, 590, c1.at(3, 2), c1.at(3, 3.6), 'bad', 14);
  v.hide(wrong, c1.at(3, 3.6));
  v.pop(v.put(g1, K.chip('✓ "username or password incorrect"', 'good', 16), 640, 640), c1.at(3, 3.8));

  // ---------- Strong passwords ----------
  const c2 = C.chapter(2, { heading: 'Strong passwords' });
  const g2 = c2.g;
  ['12+ characters', 'unpredictable', 'unique'].forEach((t, i) => v.pop(v.put(g2, K.chip(t, 'good', 18), 560 + i * 245, 190), c2.at(0, 1 + i * 0.8)));
  const pw = [['arsenal1', 0.15, 1, 0.2], ['x7#Lq!9vR2&m', 0.9, 1, 2.4], ['P@ssw0rd', 0.25, 2, 0.4], ['purple-tractor-lemon-sky', 0.95, 2, 3], ['Sam2009', 0.1, 3, 0.4]];
  pw.forEach(([t, k, li, d], i) => {
    const y = 270 + i * 80;
    v.pop(v.put(g2, `<text x="0" y="8" text-anchor="end" ${M} font-size="24" fill="${PAPER}">${t}</text>`, 820, y), c2.at(li, d));
    const b = v.put(g2, strength(k), 1000, y); v.pop(b, c2.at(li, d + 0.4));
  });
  v.text(g2, 'personal details', 560, 590, c2.at(3, 1.4), 15, RED);
  // reuse: one key opens every door
  const doors = [520, 600, 680].map((x, i) => v.pop(v.put(g2, P('door'), x, 700, 0.3), c2.at(3, 3 + i * 0.2)));
  v.pop(v.put(g2, P('key'), 470, 620, 0.3), c2.at(3, 3.6));
  v.pop(v.put(g2, K.chip('reuse: one breach opens them all', 'bad', 15), 900, 690), c2.at(3, 4));

  // ---------- MFA factors ----------
  const c3 = C.chapter(3, { heading: 'Authentication factors' });
  const g3 = c3.g;
  const pwBox = v.pop(v.put(g3, K.chip('password only = single-factor', 'amb', 18), 805, 190), c3.at(0, 0.6));
  v.pop(v.put(g3, P('hacker'), 1150, 260, 0.4), c3.at(0, 2.4));
  const facs = [['KNOWLEDGE', 'something you know', P('key'), 1, 0.4], ['POSSESSION', 'something you have', P('phone'), 2, 0.55], ['INHERENCE', 'something you are', P('fingerprint'), 3, 0.5]];
  facs.forEach(([t, sub, m, li, s], i) => {
    const x = 500 + i * 305;
    v.pop(v.put(g3, `<rect x="-130" y="-120" width="260" height="240" rx="16" fill="#0f3557" stroke="${STONE}" stroke-width="3"/>`, x, 410), c3.at(li, 0));
    v.pop(v.put(g3, K.chip(t, 'acc', 18), x, 310), c3.at(li, 0.2));
    v.pop(v.put(g3, m, x, 410, s), c3.at(li, 0.4));
    v.text(g3, sub, x, 490, c3.at(li, 0.8), 16, GOLD);
  });
  v.pop(v.put(g3, K.chip('+ location (IP address)', 'plain', 15), 650, 600), c3.at(4, 0.6));
  v.pop(v.put(g3, K.chip('+ behaviour (typing style)', 'plain', 15), 960, 600), c3.at(4, 2.2));
  // trap: password + security question = both knowledge
  v.pop(v.put(g3, K.chip('password + security question', 'bad', 17), 640, 670), c3.at(5, 1));
  v.draw(g3, 'M780 670 C800 620 640 560 520 520', c3.at(5, 2.6), RED, 4, 0.6);
  v.pop(v.put(g3, K.chip('both KNOWLEDGE → not MFA', 'bad', 17), 1010, 670), c3.at(5, 3));

  // ---------- Biometrics & tokens ----------
  const c4 = C.chapter(4, { heading: 'Biometrics vs security tokens' });
  const g4 = c4.g;
  v.draw(g4, 'M805 160 V700', c4.at(0, 0), '#2c5a80', 4, 0.4);
  v.pop(v.put(g4, K.chip('BIOMETRICS', 'acc', 20), 600, 180), c4.at(0, 0.2));
  v.pop(v.put(g4, P('fingerprint'), 600, 330, 0.9), c4.at(0, 0.4));
  v.pop(v.put(g4, K.chip('can\'t forget or share it', 'good', 15), 600, 440), c4.at(0, 1.6));
  v.pop(v.put(g4, K.chip('SECURITY TOKENS', 'acc', 20), 1010, 180), c4.at(0, 3.6));
  v.pop(v.put(g4, usbkey, 930, 330, 0.9), c4.at(0, 5.4));
  v.pop(v.put(g4, P('phone'), 1080, 330, 0.6), c4.at(0, 6.4)); v.text(g4, '482 913', 1080, 334, c4.at(0, 6.6), 16, GOOD);
  v.pop(v.put(g4, K.chip('copied? can\'t be changed', 'bad', 15), 600, 490), c4.at(1, 0.6));
  ['connected', 'contactless', 'disconnected'].forEach((t, i) => v.pop(v.put(g4, K.chip(t, 'plain', 14), 890 + i * 130, 440), c4.at(1, 3 + i * 0.6)));
  v.pop(v.put(g4, K.chip('best with another factor', 'good', 15), 600, 560), c4.at(2, 0.4));
  v.pop(v.put(g4, K.chip('can be lost or stolen', 'bad', 15), 1010, 520), c4.at(2, 3));

  // ---------- When MFA isn't enough ----------
  const c5 = C.chapter(5, { heading: 'Case study: when MFA isn\'t enough' });
  const g5 = c5.g;
  v.pop(v.put(g5, P('boss'), 520, 600, 0.65), c5.at(0, 0.2)); v.text(g5, 'retail manager', 520, 640, c5.at(0, 0.4), 15, '#a3bbd0');
  v.pop(v.put(g5, P('phish'), 640, 330, 0.5), c5.at(0, 0.8));
  const hk = v.pop(v.put(g5, P('hacker'), 1120, 600, 0.65), c5.at(0, 2));
  v.stream(g5, 'password', 'bad', 600, 500, 1060, 520, c5.at(0, 2.2), c5.at(1, 0.5), 1.4);
  v.pop(v.put(g5, `<rect x="-90" y="-50" width="180" height="100" rx="12" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><text y="-14" text-anchor="middle" ${F} font-size="15" fill="${INK}">Enter app code</text><rect x="-60" y="4" width="120" height="30" rx="6" fill="#e4edf5"/>`, 1000, 330), c5.at(1, 0.4));
  v.pop(v.put(g5, K.cross(14), 1100, 290), c5.at(1, 2.2));
  // vishing: fake IT support
  v.pop(v.put(g5, P('phone'), 1180, 470, 0.4), c5.at(2, 0.4));
  v.bubble(g5, 'Hi, IT support here. What\'s your code?', 1080, 470, c5.at(2, 1), c5.at(3, 0), 'bad', 15);
  v.bubble(g5, '4 · 8 · 2 · 9 · 1 · 3', 560, 470, c5.at(3, 0.2), c5.at(3, 3), 'plain', 16);
  v.pop(v.put(g5, K.tick(14), 1100, 290), c5.at(3, 2));
  v.pop(v.put(g5, K.chip('the human was the weak link', 'bad', 18), 805, 200), c5.at(3, 3.4));
  v.pop(v.put(g5, usbkey, 805, 600, 0.7), c5.at(3, 6.6));
  v.pop(v.put(g5, K.chip('USB key: no code to read out', 'good', 16), 805, 690), c5.at(3, 7.2));

  // ---------- Kerberos & certificates ----------
  const c6 = C.chapter(6, { heading: 'Kerberos & HTTPS certificates' });
  const g6 = c6.g;
  const bd = v.pop(v.put(g6, band, 640, 300, 0.9), c6.at(0, 2));
  v.pop(v.put(g6, K.chip('log in once: single sign-on', 'good', 16), 640, 210), c6.at(0, 2.6));
  [['email', 900], ['files', 1030], ['printer', 1160]].forEach(([t, x], i) => { v.pop(v.put(g6, K.chip(t, 'acc', 15), x, 300), c6.at(0, 4 + i * 0.4)); });
  v.pop(v.put(g6, K.chip('password never crosses the network', 'acc', 15), 1030, 360), c6.at(0, 6));
  v.text(g6, 'like a festival wristband!', 640, 360, c6.at(0, 7.6), 16, GOLD);
  // HTTPS handshake: browser ↔ server
  v.pop(v.put(g6, P('laptop'), 520, 560, 0.6), c6.at(1, 0.2)); v.text(g6, 'browser', 520, 610, c6.at(1, 0.4), 15, '#a3bbd0');
  v.pop(v.put(g6, P('server'), 1130, 600, 0.35), c6.at(1, 0.4)); v.text(g6, 'server', 1130, 625, c6.at(1, 0.6), 15, '#a3bbd0');
  const hs = [['random data + methods →', 1, 1.4, 470], ['← chosen method + certificate', 2, 0.6, 520], ['✓ server is genuine', 3, 0.4, 570], ['🔑 shared key: all encrypted', 4, 0.4, 620]];
  hs.forEach(([t, li, d, y], i) => v.pop(v.put(g6, K.chip(t, i === 2 ? 'good' : i === 3 ? 'gold' : 'acc', 15), 820, y), c6.at(li, d)));
  v.pop(v.put(g6, P('certificate'), 1130, 450, 0.45), c6.at(2, 2)); v.text(g6, 'trusted CA', 1130, 500, c6.at(2, 2.4), 14, GOLD);

  // ---------- Exam tip ----------
  C.chapter(7, S[7]);
};
