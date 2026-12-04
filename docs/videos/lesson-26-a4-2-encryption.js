/* Lesson 26 - Encryption: hand-made scenes. */
StudyVideo.scenes['lesson-26-a4-2-encryption'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const F = 'font-family="IBM Plex Sans, sans-serif" font-weight="800"', A = 'font-family="Anton, Impact, sans-serif"', M = 'font-family="IBM Plex Mono, monospace" font-weight="700"';
  const note = (t, col, bg) => `<rect x="-130" y="-34" width="260" height="68" rx="10" fill="${bg}" stroke="${INK}" stroke-width="4"/><text y="9" text-anchor="middle" ${M} font-size="22" fill="${col}">${t}</text>`;
  const machine = (t) => `<rect x="-90" y="-70" width="180" height="140" rx="16" fill="#1e5f8e" stroke="${INK}" stroke-width="5"/><circle cx="-40" cy="-20" r="22" fill="#0c3052" stroke="${GOLD}" stroke-width="5"/><circle cx="40" cy="-20" r="22" fill="#0c3052" stroke="${GOLD}" stroke-width="5"/><text y="46" text-anchor="middle" ${F} font-size="16" fill="${PAPER}">${t}</text>`;
  const keyc = (col) => `<circle cx="-34" r="26" fill="none" stroke="${col}" stroke-width="12"/><path d="M-8 0 H60 M40 0 v18 M54 0 v14" stroke="${col}" stroke-width="12" stroke-linecap="round"/>`;
  const tunnel = `<path d="M-300 -60 H300 A30 60 0 0 1 300 60 H-300 A30 60 0 0 1 -300 -60 Z" fill="#0f3557" stroke="${GOOD}" stroke-width="6"/><ellipse cx="-300" rx="30" ry="60" fill="#0c1e30" stroke="${GOOD}" stroke-width="6"/>`;
  const onion = [70, 50, 30].map((r, i) => `<circle r="${r}" fill="${['#7a4fa0', '#9a6fc0', '#c0a0e0'][i]}" stroke="${INK}" stroke-width="4"/>`).join('');

  // ---------- Intro: spy stuff ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, note('HELLO', INK, PAPER), 1060, 330, 0.8), c0.at(1, 0.4));
  const cip = v.pop(v.put(c0.g, note('8f#Q2!x', GOOD, '#0c1e30'), 1060, 470, 0.8), c0.at(1, 1.4));
  v.pop(v.put(c0.g, keyc(GOLD), 1200, 400, 0.5), c0.at(2, 0.6));

  // ---------- What is encryption? ----------
  const c1 = C.chapter(1, { heading: 'What is encryption?' });
  const g1 = c1.g;
  v.pop(v.put(g1, note('Meet at 3pm', INK, PAPER), 560, 300, 0.85), c1.at(0, 0.2)); v.text(g1, 'plaintext', 560, 360, c1.at(0, 0.6), 17, '#a3bbd0');
  const mc = v.pop(v.put(g1, machine('algorithm'), 805, 300), c1.at(1, 0.2));
  v.pop(v.put(g1, keyc(GOLD), 805, 190, 0.5), c1.at(1, 1.2));
  v.draw(g1, 'M690 300 H710', c1.at(1, 0.4), STONE, 5, 0.2);
  v.pop(v.put(g1, note('x9#Lq2!vR', GOOD, '#0c1e30'), 1060, 300, 0.85), c1.at(1, 1.6)); v.text(g1, 'ciphertext', 1060, 360, c1.at(1, 2), 17, '#a3bbd0');
  // decrypt with the right key
  v.draw(g1, 'M1060 400 C1060 460 560 460 560 400', c1.at(2, 0.2), GOOD, 4, 0.8);
  v.pop(v.put(g1, keyc(GOLD), 805, 470, 0.4), c1.at(2, 0.8)); v.text(g1, 'right key → readable again', 805, 520, c1.at(2, 1), 16, GOOD);
  v.pop(v.put(g1, K.chip('algorithm: public', 'acc', 16), 640, 590), c1.at(3, 0.6));
  v.pop(v.put(g1, K.chip('key: SECRET', 'gold', 16), 960, 590), c1.at(3, 2.6));
  v.pop(v.put(g1, K.chip('at rest: lost laptop', 'good', 16), 640, 650), c1.at(4, 1));
  v.pop(v.put(g1, K.chip('in transit: Wi-Fi traffic', 'good', 16), 960, 650), c1.at(4, 3));

  // ---------- Hashing passwords ----------
  const c2 = C.chapter(2, { heading: 'Hashing passwords' });
  const g2 = c2.g;
  const grinder = `<path d="M-80 -70 h160 l-40 90 h-80 z" fill="#5d6c7b" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><rect x="-30" y="20" width="60" height="50" rx="6" fill="#3f4d5c" stroke="${INK}" stroke-width="5"/><text y="-28" text-anchor="middle" ${F} font-size="16" fill="${PAPER}">HASH</text>`;
  v.pop(v.put(g2, K.chip('never store plain text', 'bad', 18), 805, 180), c2.at(0, 0.4));
  v.pop(v.put(g2, grinder, 805, 360, 0.9), c2.at(0, 2.4));
  const users = [['Ana', '"sunshine"', 'x7Q', '3fa9…c21', 520], ['Ben', '"sunshine"', 'k2M', 'b81e…07d', 1090]];
  users.forEach(([u, p, salt, h, x], i) => {
    v.pop(v.put(g2, K.chip(u + ': ' + p, 'plain', 16), x, 270), c2.at(0, 3 + i * 0.4));
    v.pop(v.put(g2, K.chip('+ salt ' + salt, 'gold', 14), x, 320), c2.at(1, 0.6 + i * 0.6));
    v.draw(g2, `M${x} 345 L805 300`, c2.at(1, 1.8 + i * 0.3), STONE, 3, 0.4, '6 6');
    v.pop(v.put(g2, K.chip(h, i ? 'good' : 'acc', 16), x, 480), c2.at(1, 2.6 + i * 0.3));
  });
  v.text(g2, 'same password, different hashes', 805, 540, c2.at(1, 3.4), 16, GOOD);
  v.pop(v.put(g2, K.chip('login: hash what you type, compare', 'acc', 16), 805, 600), c2.at(2, 0.4));
  v.pop(v.put(g2, K.chip('encryption ⇄ reversible with key', 'good', 15), 640, 660), c2.at(2, 3));
  v.pop(v.put(g2, K.chip('hashing → one-way only', 'bad', 15), 990, 660), c2.at(2, 4.4));

  // ---------- Storage encryption ----------
  const c3 = C.chapter(3, { heading: 'Encrypting stored data' });
  const g3 = c3.g;
  const items = [['file / folder', P('file'), 0, 0.5], ['full disk (BitLocker)', P('disk'), 1, 0.55], ['phone storage', P('phone'), 2, 0.6], ['DRM: films + games', P('tv'), 3, 0.45]];
  items.forEach(([t, m, li, s], i) => {
    const x = 480 + i * 225;
    v.pop(v.put(g3, `<rect x="-100" y="-130" width="200" height="260" rx="16" fill="#0f3557" stroke="${STONE}" stroke-width="3"/>`, x, 400), c3.at(li, 0));
    v.pop(v.put(g3, m, x, 370 + (t.startsWith('DRM') ? 40 : 0), s), c3.at(li, 0.3));
    v.pop(v.put(g3, K.padlock(), x + 60, 300, 0.3), c3.at(li, 0.8));
    v.text(g3, t, x, 490, c3.at(li, 0.5), 16, PAPER, 14);
  });
  // thief pulls the disk out: unreadable
  const th = v.pop(v.put(g3, P('hacker'), 700, 680, 0.45), c3.at(1, 3.4));
  v.bubble(g3, '…it\'s all gibberish', 760, 600, c3.at(1, 4.4), c3.at(2, 0), 'bad', 15);
  v.hide(th, c3.at(2, 0));
  v.pop(v.put(g3, K.chip('set a passcode → encrypted', 'good', 15), 930, 600), c3.at(2, 1.6));
  v.pop(v.put(g3, K.chip('only your account can play', 'acc', 15), 1150, 650), c3.at(3, 3));

  // ---------- Symmetric vs asymmetric ----------
  const c4 = C.chapter(4, { heading: 'Symmetric vs asymmetric' });
  const g4 = c4.g;
  v.draw(g4, 'M805 160 V700', c4.at(0, 0.3), '#2c5a80', 4, 0.4);
  v.pop(v.put(g4, K.chip('SYMMETRIC', 'acc', 20), 600, 180), c4.at(1, 0));
  v.pop(v.put(g4, P('person'), 480, 380, 0.5), c4.at(1, 0.4)); v.pop(v.put(g4, P('person'), 720, 380, 0.5), c4.at(1, 0.4));
  v.pop(v.put(g4, keyc(GOLD), 480, 260, 0.35), c4.at(1, 1)); v.pop(v.put(g4, keyc(GOLD), 720, 260, 0.35), c4.at(1, 1.2));
  v.text(g4, 'one shared secret key', 600, 430, c4.at(1, 1.4), 16, GOLD);
  v.pop(v.put(g4, K.chip('ASYMMETRIC', 'acc', 20), 1010, 180), c4.at(1, 2.6));
  v.pop(v.put(g4, keyc(GOOD), 920, 280, 0.4), c4.at(1, 4.2)); v.text(g4, 'public: share it', 920, 330, c4.at(1, 4.4), 15, GOOD);
  v.pop(v.put(g4, keyc(RED), 1100, 280, 0.4), c4.at(1, 5.6)); v.text(g4, 'private: keep it', 1100, 330, c4.at(1, 5.8), 15, RED);
  v.pop(v.put(g4, K.chip('AES ⚡ fast', 'good', 16), 600, 500), c4.at(2, 0.4));
  v.pop(v.put(g4, K.chip('RSA 🐢 slower', 'amb', 16), 1010, 400), c4.at(2, 2.6));
  // problem: sharing the key
  const pass = v.put(g4, keyc(GOLD), 480, 260, 0.35); v.pop(pass, c4.at(3, 0.4));
  v.slide(pass, c4.at(3, 0.8), 240, 220, 1.2);
  v.pop(v.put(g4, P('hacker'), 600, 640, 0.4), c4.at(3, 1.4));
  v.pop(v.put(g4, K.chip('how do you share the key?', 'bad', 15), 600, 560), c4.at(3, 1.8));
  // asymmetric: lock with public, open with private
  const box = v.pop(v.put(g4, `<rect x="-50" y="-36" width="100" height="72" rx="8" fill="#a37b52" stroke="${INK}" stroke-width="4"/>`, 1010, 540), c4.at(3, 4));
  v.pop(v.put(g4, K.padlock(false, GOOD), 1010, 500, 0.3), c4.at(3, 4.6)); v.text(g4, 'anyone locks with public', 1010, 610, c4.at(3, 5), 14, GOOD);
  v.pop(v.put(g4, K.padlock(true, RED), 1100, 500, 0.3), c4.at(3, 6.4)); v.text(g4, 'only private opens', 1010, 640, c4.at(3, 6.6), 14, RED);

  // ---------- HTTPS, VPN, TOR, E2EE ----------
  const c5 = C.chapter(5, { heading: 'Encryption in transit' });
  const g5 = c5.g;
  const bar = v.pop(v.put(g5, `<rect x="-260" y="-26" width="520" height="52" rx="26" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><text x="-200" y="8" ${M} font-size="20" fill="${INK}">https://shop.example</text>`, 805, 200), c5.at(0, 0.4));
  v.pop(v.put(g5, K.padlock(false, '#1d8a57'), 570, 200, 0.25), c5.at(0, 2.8));
  v.pop(v.put(g5, K.chip('TLS', 'acc', 16), 1100, 200), c5.at(0, 2));
  const scam = v.pop(v.put(g5, P('hacker'), 1170, 330, 0.4), c5.at(1, 1.4));
  v.pop(v.put(g5, K.chip('padlock ≠ safe site', 'bad', 16), 1000, 290), c5.at(1, 2));
  // VPN tunnel
  v.pop(v.put(g5, tunnel, 805, 440, 0.8), c5.at(2, 0.3));
  v.stream(g5, '🔒', 'good', 600, 440, 1010, 440, c5.at(2, 0.8), c5.at(3, 0), 0.8);
  v.pop(v.put(g5, P('eye'), 805, 360, 0.35), c5.at(2, 2.2)); v.pop(v.put(g5, K.cross(10), 850, 350), c5.at(2, 3));
  v.text(g5, 'VPN on café Wi-Fi', 805, 520, c5.at(2, 1), 16, GOOD);
  // TOR onion
  v.pop(v.put(g5, onion, 520, 610, 0.7), c5.at(3, 0.4)); v.text(g5, 'TOR: layers, relays', 520, 690, c5.at(3, 1), 15, '#c0a0e0');
  // E2EE
  v.pop(v.put(g5, P('phone'), 830, 620, 0.45), c5.at(4, 0.6)); v.pop(v.put(g5, P('phone'), 1130, 620, 0.45), c5.at(4, 0.6));
  v.stream(g5, '🔒', 'good', 860, 620, 1100, 620, c5.at(4, 1), c5.at(5, 0), 1);
  v.pop(v.put(g5, P('server'), 980, 640, 0.22), c5.at(4, 2.4)); v.bubble(g5, 'can\'t read it', 980, 590, c5.at(4, 3), null, 'plain', 14);
  v.text(g5, 'end-to-end', 980, 690, c5.at(4, 1.2), 15, GOOD);

  // ---------- Apple vs the FBI ----------
  const c6 = C.chapter(6, { heading: '2016: Apple vs the FBI' });
  const g6 = c6.g;
  v.pop(v.put(g6, P('building'), 520, 600, 0.5), c6.at(0, 0.6)); v.text(g6, 'FBI', 520, 640, c6.at(0, 0.8), 20, PAPER);
  const ph = v.pop(v.put(g6, P('phone'), 805, 420, 0.9), c6.at(0, 1.6)); v.pop(v.put(g6, K.padlock(), 805, 420, 0.4), c6.at(0, 2.2));
  v.bubble(g6, 'Help us unlock it', 560, 420, c6.at(0, 2.4), c6.at(1, 0), 'plain', 16);
  v.pop(v.put(g6, P('building'), 1100, 600, 0.5), c6.at(1, 0.2)); v.text(g6, 'APPLE', 1100, 640, c6.at(1, 0.4), 20, PAPER);
  v.pop(v.put(g6, K.chip('can\'t be bypassed, even by Apple', 'acc', 15), 805, 560), c6.at(1, 1));
  v.bubble(g6, 'A tool would weaken everyone\'s security', 1100, 420, c6.at(1, 3.4), null, 'good', 15);
  const sc = v.put(g6, `<path d="M0 -60 V60 M-60 60 h120" stroke="${PAPER}" stroke-width="7" stroke-linecap="round"/><g class="bm"><path d="M-130 -60 h260" stroke="${PAPER}" stroke-width="7" stroke-linecap="round"/><text x="-130" y="-74" text-anchor="middle" ${F} font-size="17" fill="${GOOD}">privacy</text><text x="130" y="-74" text-anchor="middle" ${F} font-size="17" fill="${GOLD}">security</text></g>`, 805, 230);
  v.pop(sc, c6.at(2, 0.2));
  tl.to(sc.querySelector('.bm'), { rotation: 8, transformOrigin: '50% 50%', duration: 0.7, yoyo: true, repeat: 3, ease: 'sine.inOut' }, c6.at(2, 0.8));

  // ---------- Exam tip ----------
  C.chapter(7, S[7]);
};
