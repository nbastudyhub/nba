/* Lesson 12 - Physical Threats: hand-made scenes. */
StudyVideo.scenes['lesson-12-a2-1-6-physical-threats'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const room = (w, h, label, dark) => `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="${dark ? '#081b2e' : '#0f3557'}" stroke="${STONE}" stroke-width="6"/>` + (label ? `<text y="${-h - 14}" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="22" letter-spacing="2" fill="${PAPER}">${label}</text>` : '');
  const moon = `<circle r="40" fill="#f2e6b5"/><circle cx="18" cy="-10" r="36" fill="#03203C"/>`;
  const desk = `<rect x="-80" y="-12" width="160" height="12" rx="4" fill="#a5733a" stroke="${INK}" stroke-width="4"/><path d="M-70 0 V50 M70 0 V50" stroke="${INK}" stroke-width="6"/>`;
  const doorLeaf = `<rect x="-60" y="-180" width="120" height="180" fill="#03203C" stroke="${STONE}" stroke-width="5"/><g class="leaf"><rect x="-56" y="-176" width="112" height="176" fill="#1e5f8e" stroke="${INK}" stroke-width="4"/><circle cx="38" cy="-88" r="7" fill="${GOLD}"/></g>`;
  const calendar = (t, col) => `<rect x="-70" y="-70" width="140" height="140" rx="12" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><rect x="-70" y="-70" width="140" height="40" rx="12" fill="${col}"/><text y="26" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="24" fill="${INK}">${t}</text>`;

  // ---------- Intro ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, P('laptop'), 1000, 600, 0.6), c0.at(1, 0));
  v.pop(v.put(c0.g, P('usb'), 1110, 600, 0.6), c0.at(1, 0.3));
  v.pop(v.put(c0.g, P('server'), 1200, 640, 0.45), c0.at(1, 0.6));
  v.pop(v.put(c0.g, K.shield(), 1100, 400, 0.8), c0.at(1, 1.4));

  // ---------- What is physical security? An unlocked office at night ----------
  const c1 = C.chapter(1, { heading: 'Physical security: theft · damage · unauthorised access' });
  const g1 = c1.g;
  const night = v.group(g1);
  tl.fromTo(night, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, c1.at(1, 0));
  v.put(night, room(620, 360, 'OFFICE · OVERNIGHT', true), 760, 640);
  v.put(night, moon, 1180, 200);
  const laps = [600, 760, 920].map((x) => { v.put(night, desk, x, 600); return v.put(night, `<g transform="translate(0 -12) scale(.55)">${P('laptop')}</g>`, x, 600); });
  const door = v.put(night, doorLeaf, 1070, 640, 0.9);
  v.text(night, 'UNLOCKED', 1070, 420, c1.at(1, 1), 18, RED);
  tl.to(door.querySelector('.leaf'), { scaleX: 0.15, duration: 0.4, transformOrigin: '0% 50%' }, c1.at(2, 0));
  const thief = v.put(night, P('hacker'), 1250, 640, 0.7);
  v.walk(thief, c1.at(2, 0.3), -330, null, 1.2);
  laps.forEach((l, i) => tl.to(l, { autoAlpha: 0, duration: 0.2 }, c1.at(2, 1.6 + i * 0.3)));
  v.walk(thief, c1.at(2, 2.6), 0, null, 0.8);
  v.text(night, 'customer data gone', 760, 380, c1.at(2, 3), 24, RED);
  v.hide(night, c1.at(3, 0));
  const safe = v.group(g1);
  tl.fromTo(safe, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, c1.at(3, 0));
  v.put(safe, room(620, 360, 'STAFF ONLY'), 760, 640);
  v.put(safe, desk, 760, 600); v.put(safe, `<g transform="translate(0 -12) scale(.55)">${P('laptop')}</g>`, 760, 600);
  v.pop(v.put(safe, doorLeaf, 1070, 640, 0.9), c1.at(3, 0.3));
  v.pop(v.put(safe, K.padlock(), 1120, 520, 0.45), c1.at(3, 1));
  v.pop(v.put(safe, P('keycard'), 1170, 420, 0.45), c1.at(3, 2));
  v.pop(v.put(safe, P('camera'), 1180, 280, 0.55), c1.at(3, 3));
  const th2 = v.put(safe, P('hacker'), 1300, 640, 0.7);
  v.walk(th2, c1.at(3, 3.6), -60, null, 0.6);
  v.pop(v.put(safe, K.cross(20), 1240, 470), c1.at(3, 4.4));

  // ---------- Device theft: a train journey ----------
  const c2 = C.chapter(2, { heading: 'Devices are targets' });
  const g2 = c2.g;
  v.pop(v.put(g2, `<rect x="-420" y="-120" width="840" height="200" rx="40" fill="#3f7aa3" stroke="${INK}" stroke-width="6"/>` + [-300, -150, 0, 150, 300].map((x) => `<rect x="${x - 55}" y="-90" width="110" height="80" rx="10" fill="#cfe3f2" stroke="${INK}" stroke-width="4"/>`).join('') + `<rect x="-420" y="60" width="840" height="20" fill="#20262e"/>`, 805, 400), c2.at(1, 0));
  v.text(g2, 'TRAVELLING', 805, 240, c2.at(1, 0.2), 22, '#a3bbd0');
  const items = [['laptop', 650, 0.4], ['phone', 805, 0.6], ['usb', 960, 0.6]];
  items.forEach(([ic, x, s], i) => {
    const it = v.pop(v.put(g2, P(ic), x, 360, s), c2.at(1 + Math.floor(i / 2), 0.4 + (i % 2) * 0.5));
    tl.to(it, { y: 260, rotation: 40, autoAlpha: 0.2, duration: 0.7, ease: 'power2.in', transformOrigin: '50% 50%' }, c2.at(1 + Math.floor(i / 2), 1.8 + (i % 2) * 0.5));
  });
  v.pop(v.put(g2, P('hacker'), 1150, 640, 0.6), c2.at(1, 1.6));
  [['shield', 'encrypt'], ['eye', 'never unattended'], ['padlock', 'lock it away']].forEach(([ic, t], i) => { v.pop(v.put(g2, P(ic), 560 + i * 245, 600, 0.5), c2.at(3, 0.4 + i * 1.2)); v.text(g2, t, 560 + i * 245, 680, c2.at(3, 0.6 + i * 1.2), 19, GOOD); });

  // ---------- Physical areas: the server room ----------
  const c3 = C.chapter(3, { heading: 'Restricted areas' });
  const g3 = c3.g;
  v.pop(v.put(g3, room(520, 340, 'SERVER ROOM'), 900, 640), c3.at(0, 0));
  [820, 980].forEach((x) => v.put(g3, P('server'), x, 630, 0.7));
  const sDoor = v.pop(v.put(g3, doorLeaf, 590, 640, 0.9), c3.at(0, 0.3));
  tl.to(sDoor.querySelector('.leaf'), { scaleX: 0.15, duration: 0.4, transformOrigin: '0% 50%' }, c3.at(1, 0));
  const wander = v.put(g3, P('person'), 400, 640, 0.75);
  v.pop(wander, c3.at(1, 0.4)); v.walk(wander, c3.at(1, 0.8), 300, null, 1.4);
  v.bubble(g3, 'just having a look…', 700, 520, c3.at(1, 2.2), c3.at(2, 0), 'plain', 18);
  tl.to(sDoor.querySelector('.leaf'), { scaleX: 1, duration: 0.4, transformOrigin: '0% 50%' }, c3.at(2, 0));
  tl.to(wander, { autoAlpha: 0, duration: 0.3 }, c3.at(2, 0));
  v.pop(v.put(g3, K.padlock(), 640, 520, 0.45), c3.at(2, 0.4));
  v.pop(v.put(g3, P('keycard'), 500, 440, 0.45), c3.at(2, 1));
  v.pop(v.put(g3, P('camera'), 530, 270, 0.55), c3.at(2, 1.6));
  v.pop(v.put(g3, K.chip('business need only', 'good', 20), 900, 200), c3.at(2, 3.4));

  // ---------- Security reviews: a calendar of checks ----------
  const c4 = C.chapter(4, { heading: 'Security reviews: how often?' });
  const g4 = c4.g;
  [['DAILY', 'doors & alarms', STONE], ['MONTHLY', 'logs & CCTV', STONE], ['6 MONTHS', 'remove access', GOLD], ['YEARLY', 'full audit', GOOD], ['INCIDENT', 'review now!', RED]].forEach(([t, sub, col], i) => {
    const x = 450 + i * 180;
    v.pop(v.put(g4, calendar(t, col), x, 380, 1), c4.at(i + 1, 0));
    v.text(g4, sub, x, 490, c4.at(i + 1, 0.3), 18, i === 4 ? RED : PAPER, 14);
  });
  const tick = (x, li) => v.pop(v.put(g4, K.tick(16), x + 50, 320), c4.at(li, 1));
  [450, 630, 810, 990].forEach((x, i) => tick(x, i + 1));
  v.pop(v.put(g4, P('magnifier'), 805, 620, 0.6), c4.at(0, 0.4));

  // ---------- Managing access: badges handed out and taken back ----------
  const c5 = C.chapter(5, { heading: 'Managing access' });
  const g5 = c5.g;
  const staff = [[500, 'staff'], [700, 'person'], [900, 'staff']].map(([x, n], i) => v.pop(v.put(g5, P(n), x, 600, 0.8), c5.at(0, 0.2 + i * 0.2)));
  [500, 700, 900].forEach((x, i) => { const k = v.put(g5, `<rect x="-24" y="-16" width="48" height="32" rx="5" fill="${[STONE, GOOD, STONE][i]}" stroke="${INK}" stroke-width="3"/>`, x + 34, 520); v.pop(k, c5.at(0, 1 + i * 0.3)); if (i === 2) { tl.to(k, { x: 200, y: -60, autoAlpha: 0, duration: 0.7 }, c5.at(2, 0.4)); tl.to(staff[2], { x: 260, autoAlpha: 0, duration: 1 }, c5.at(2, 0.2)); } });
  v.text(g5, 'leaver', 900, 650, c5.at(2, 0), 18, RED);
  v.pop(v.put(g5, P('boss'), 1150, 600, 0.8), c5.at(1, 0));
  v.bubble(g5, 'approved ✓', 1150, 450, c5.at(1, 0.6), c5.at(2, 0), 'good', 18);
  v.pop(v.put(g5, `<rect x="-70" y="-90" width="140" height="180" rx="8" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><text y="-50" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="20" fill="${INK}">ACCESS LOG</text>` + [0, 1, 2, 3].map((k) => `<rect x="-50" y="${-24 + k * 26}" width="${80 + (k % 2) * 20}" height="10" rx="4" fill="#a3bbd0"/>`).join(''), 1150, 330), c5.at(3, 0.2));

  // ---------- User vulnerability: email to the wrong person, with the password ----------
  const c6 = C.chapter(6, { heading: 'People make mistakes too' });
  const g6 = c6.g;
  v.pop(v.put(g6, P('staff'), 480, 620, 0.8), c6.at(0, 0));
  v.pop(v.put(g6, P('person'), 1150, 380, 0.6), c6.at(0, 0.3));
  v.text(g6, 'Sam (right person)', 1150, 420, c6.at(0, 0.4), 16, GOOD);
  v.pop(v.put(g6, P('worried'), 1150, 640, 0.6), c6.at(0, 0.5));
  v.text(g6, 'Sam P. (wrong!)', 1150, 680, c6.at(0, 0.6), 16, RED);
  const em = v.put(g6, `<rect x="-130" y="-70" width="260" height="140" rx="10" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><text x="-110" y="-34" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="16" fill="${INK}">CONFIDENTIAL.pdf</text><text x="-110" y="2" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="15" fill="${INK}">password: Bluebird7</text>`, 600, 380);
  v.pop(em, c6.at(0, 1.4)); v.slide(em, c6.at(0, 2.4), 400, 200, 1.2);
  v.pop(v.put(g6, K.chip('accidental data leak', 'bad', 22), 805, 180), c6.at(1, 0.2));
  v.bubble(g6, 'my password is…', 480, 470, c6.at(2, 0.4), c6.at(3, 0), 'bad', 18);
  v.pop(v.put(g6, `<rect x="-60" y="-80" width="120" height="160" rx="6" fill="#1e5f8e" stroke="${INK}" stroke-width="5"/><rect x="-40" y="-60" width="80" height="40" rx="4" fill="#0c3052"/><path d="M-20 30 h40" stroke="${RED}" stroke-width="6" stroke-dasharray="6 6"/>`, 805, 450), c6.at(3, 0.2));
  v.text(g6, 'weak reset · hidden backdoor', 805, 330, c6.at(3, 0.8), 18, RED);

  // ---------- Exam tip ----------
  C.chapter(7, S[7]);
};
