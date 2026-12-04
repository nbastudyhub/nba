/* Lesson 24 - Securing your Device: hand-made scenes. */
StudyVideo.scenes['lesson-24-a4-1-8-a4-1-9-securing-your-device'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const F = 'font-family="IBM Plex Sans, sans-serif" font-weight="800"', A = 'font-family="Anton, Impact, sans-serif"';
  const pin = `<path d="M0 40 C-10 20 -34 0 -34 -22 A34 34 0 0 1 34 -22 C34 0 10 20 0 40 Z" fill="${RED}" stroke="${INK}" stroke-width="4"/><circle cy="-22" r="12" fill="${PAPER}"/>`;
  const sat = `<rect x="-22" y="-18" width="44" height="36" rx="6" fill="#a3bbd0" stroke="${INK}" stroke-width="4"/><rect x="-80" y="-12" width="50" height="24" fill="#1e5f8e" stroke="${INK}" stroke-width="3"/><rect x="30" y="-12" width="50" height="24" fill="#1e5f8e" stroke="${INK}" stroke-width="3"/>`;
  const map = `<rect x="-160" y="-110" width="320" height="220" rx="12" fill="#163f2f" stroke="${STONE}" stroke-width="4"/><path d="M-160 -20 C-60 -60 40 40 160 0 M-40 -110 C-20 -20 -60 40 -20 110" stroke="#2c6b52" stroke-width="16" fill="none"/>`;
  const taxi = `<rect x="-120" y="-40" width="240" height="60" rx="18" fill="${GOLD}" stroke="${INK}" stroke-width="5"/><path d="M-70 -40 l20 -36 h100 l20 36" fill="${GOLD}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><rect x="-30" y="-94" width="60" height="18" rx="4" fill="${PAPER}" stroke="${INK}" stroke-width="3"/><text y="-80" text-anchor="middle" ${F} font-size="12" fill="${INK}">TAXI</text><circle cx="-70" cy="24" r="22" fill="#20262e" stroke="${INK}" stroke-width="4"/><circle cx="70" cy="24" r="22" fill="#20262e" stroke="${INK}" stroke-width="4"/>`;
  const lockscreen = (t) => `<rect x="-60" y="-110" width="120" height="220" rx="18" fill="#20262e" stroke="${INK}" stroke-width="5"/><rect x="-50" y="-94" width="100" height="180" rx="8" fill="#0c3052"/><text y="0" text-anchor="middle" ${A} font-size="22" fill="${PAPER}">${t}</text>`;

  // ---------- Intro: a phone left on a bench ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, `<rect x="-120" y="0" width="240" height="16" rx="4" fill="#8a6a4a" stroke="${INK}" stroke-width="4"/><path d="M-100 16 v50 M100 16 v50" stroke="${INK}" stroke-width="8"/>`, 1060, 600), c0.at(1, 0.2));
  const ph = v.pop(v.put(c0.g, P('phone'), 1060, 570, 0.5), c0.at(1, 0.4));
  v.bubble(c0.g, '…where\'s my phone?', 1060, 420, c0.at(1, 1), c0.at(2, 0), 'plain', 18);
  v.pop(v.put(c0.g, pin, 1060, 480, 0.8), c0.at(1, 2.6));

  // ---------- When a device goes missing ----------
  const c1 = C.chapter(1, { heading: 'When a device goes missing' });
  const g1 = c1.g;
  const lp = v.pop(v.put(g1, P('laptop'), 640, 400, 1), c1.at(0, 0.3));
  v.pop(v.put(g1, K.padlock(true, RED), 640, 330, 0.35), c1.at(0, 2.2));
  const stranger = v.pop(v.put(g1, P('hacker'), 470, 600, 0.55), c1.at(0, 2.8));
  [['passwords', 'key'], ['email', 'email'], ['cloud', 'cloud'], ['banking', 'coin']].forEach(([t, ic], i) => { v.pop(v.put(g1, P(ic), 900 + (i % 2) * 180, 280 + Math.floor(i / 2) * 150, 0.4), c1.at(0, 3.6 + i * 0.5)); v.text(g1, t, 900 + (i % 2) * 180, 340 + Math.floor(i / 2) * 150, c1.at(0, 3.8 + i * 0.5), 16, '#a3bbd0'); });
  // two jobs
  v.pop(v.put(g1, K.chip('1 · recover the device', 'acc', 18), 640, 620), c1.at(1, 1));
  v.pop(v.put(g1, K.chip('2 · protect the data', 'good', 18), 990, 620), c1.at(1, 2));
  // which matters more? the data
  const scale = v.put(g1, `<path d="M0 -60 V60 M-60 60 h120" stroke="${PAPER}" stroke-width="7" stroke-linecap="round"/><g class="beam"><path d="M-130 -60 h260" stroke="${PAPER}" stroke-width="7" stroke-linecap="round"/><text x="-130" y="-74" text-anchor="middle" ${F} font-size="16" fill="${PAPER}">laptop £</text><text x="130" y="-74" text-anchor="middle" ${F} font-size="16" fill="${GOOD}">DATA</text></g>`, 640, 200);
  v.pop(scale, c1.at(2, 0.4));
  tl.to(scale.querySelector('.beam'), { rotation: 12, transformOrigin: '50% 50%', duration: 0.8, ease: 'back.out(2)' }, c1.at(2, 2));
  v.pop(v.put(g1, K.chip('breach: fines + tell the ICO within 72 hrs', 'bad', 17), 805, 690), c1.at(2, 5.4));

  // ---------- Locating a device ----------
  const c2 = C.chapter(2, { heading: 'Finding a lost device' });
  const g2 = c2.g;
  v.pop(v.put(g2, P('phone'), 805, 420, 0.7), c2.at(0, 0.4));
  v.pop(v.put(g2, P('wifi'), 880, 330, 0.35), c2.at(0, 3));
  v.text(g2, 'needs a connection', 805, 520, c2.at(0, 3.2), 16, GOLD);
  // GPS: satellites
  [[480, 200], [620, 160], [540, 300]].forEach(([x, y], i) => { v.pop(v.put(g2, sat, x, y, 0.5), c2.at(1, 0.3 + i * 0.3)); v.draw(g2, `M${x} ${y + 12} L780 400`, c2.at(1, 1.2 + i * 0.2), GOLD, 2, 0.4, '6 6'); });
  v.pop(v.put(g2, K.chip('GPS', 'acc', 18), 560, 380), c2.at(1, 0.6));
  // phone home to a server
  v.pop(v.put(g2, P('server'), 1130, 320, 0.4), c2.at(1, 4));
  v.stream(g2, 'I\'m here!', 'good', 840, 380, 1110, 300, c2.at(1, 4.4), c2.at(2, 6), 1.6);
  v.pop(v.put(g2, K.chip('PHONE HOME', 'acc', 18), 1130, 380), c2.at(1, 4.2));
  v.pop(v.put(g2, K.chip('a few metres', 'good', 15), 560, 430), c2.at(2, 1.4));
  v.pop(v.put(g2, K.chip('IP address + network name', 'good', 15), 1100, 430), c2.at(2, 3.4));
  v.pop(v.put(g2, K.chip('weak indoors', 'bad', 15), 560, 480), c2.at(3, 0.4));
  const off = v.put(g2, `<rect x="-60" y="-110" width="120" height="220" rx="18" fill="#000" opacity=".85"/>`, 805, 420, 0.7); v.pop(off, c2.at(3, 3));
  v.pop(v.put(g2, K.chip('switched off = invisible', 'bad', 17), 805, 590), c2.at(3, 3.4));
  v.hide(off, c2.at(4, 0));
  [['🔊 play a sound', 0.8], ['🔒 lock', 1.4], ['🧽 wipe', 2]].forEach(([t, d], i) => v.pop(v.put(g2, K.chip(t, 'acc', 16), 640 + i * 170, 650), c2.at(4, 4 + i * 0.4)));
  v.text(g2, 'tracking apps, e.g. Find My, Find Hub', 805, 700, c2.at(4, 1), 16, GOLD, 50);

  // ---------- Lockouts ----------
  const c3 = C.chapter(3, { heading: 'Lockouts' });
  const g3 = c3.g;
  v.draw(g3, 'M805 160 V700', c3.at(0, 0), '#2c5a80', 4, 0.4);
  v.pop(v.put(g3, K.chip('TIMED LOCKOUT', 'acc', 18), 600, 180), c3.at(0, 0.3));
  const scr = v.pop(v.put(g3, lockscreen('🔒'), 600, 380, 0.9), c3.at(0, 0.8));
  v.count(g3, 600, 520, 30, 0, c3.at(0, 1.4), c3.at(0, 3.6), (n) => '0:' + String(Math.round(n)).padStart(2, '0'), 30, GOLD);
  v.pop(v.put(g3, K.chip('FAILED-LOGIN LOCKOUT', 'acc', 18), 1010, 180), c3.at(0, 3.8));
  v.pop(v.put(g3, lockscreen('PIN'), 1010, 380, 0.9), c3.at(0, 4.2));
  v.pop(v.put(g3, K.chip('phones: ~30 s · easily lost', 'acc', 15), 600, 590), c3.at(1, 1));
  v.pop(v.put(g3, K.chip('defeats brute force', 'good', 15), 1010, 590), c3.at(1, 4.6));
  v.count(g3, 1010, 520, 0, 10000, c3.at(2, 0.4), c3.at(2, 2.6), (n) => Math.round(n).toLocaleString('en-GB') + ' PINs', 26, PAPER);
  [0, 1, 2, 3, 4].forEach((k) => v.pop(v.put(g3, K.cross(10), 930 + k * 40, 650), c3.at(2, 3.6 + k * 0.3)));
  v.pop(v.put(g3, K.padlock(false, GOOD), 1010, 380, 0.35), c3.at(2, 5.4));
  v.pop(v.put(g3, K.chip('just 5 guesses', 'good', 15), 1010, 690), c3.at(2, 5.6));

  // ---------- Wipe & remote commands ----------
  const c4 = C.chapter(4, { heading: 'Self-wipe & remote commands' });
  const g4 = c4.g;
  const phn = v.pop(v.put(g4, lockscreen('10'), 560, 380, 0.9), c4.at(0, 0.3));
  v.count(g4, 560, 520, 0, 10, c4.at(0, 1.6), c4.at(0, 4.6), (n) => Math.round(n) + ' wrong', 26, RED);
  const wipe = v.put(g4, `<rect x="-54" y="-90" width="108" height="180" rx="8" fill="${PAPER}"/>`, 560, 380, 0.9); v.pop(wipe, c4.at(0, 4.8));
  v.text(g4, 'ERASED', 560, 380, c4.at(0, 5), 22, INK);
  v.pop(v.put(g4, K.chip('can\'t be undone → back up', 'bad', 15), 560, 590), c4.at(1, 1));
  const tod = v.pop(v.put(g4, P('person'), 450, 680, 0.4), c4.at(1, 4));
  v.bubble(g4, 'tap tap tap!', 450, 590, c4.at(1, 4.4), c4.at(2, 0), 'plain', 15);
  // remote: IT sends commands
  v.pop(v.put(g4, P('staff'), 1150, 420, 0.6), c4.at(2, 0.2)); v.text(g4, 'IT team', 1150, 460, c4.at(2, 0.4), 15, '#a3bbd0');
  v.pop(v.put(g4, P('laptop'), 880, 380, 0.6), c4.at(2, 0.4));
  v.stream(g4, 'LOCK', 'acc', 1100, 340, 900, 320, c4.at(2, 1), c4.at(3, 0.4), 1.4);
  v.stream(g4, 'WIPE', 'bad', 1100, 340, 900, 320, c4.at(3, 0.4), c4.at(3, 3), 1.4);
  v.pop(v.put(g4, K.chip('must be on + connected', 'amb', 15), 1010, 510), c4.at(3, 3.2));
  // usual order
  ['report', 'locate', 'lock', 'wipe (last resort)'].forEach((t, i) => v.pop(v.put(g4, K.chip((i + 1) + ' ' + t, i === 3 ? 'bad' : 'good', 16), 650 + i * 150, 650), c4.at(4, 0.6 + i * 0.6)));
  v.text(g4, 'after a wipe: no more tracking', 880, 700, c4.at(4, 4.4), 15, RED);

  // ---------- The laptop in the taxi ----------
  const c5 = C.chapter(5, { heading: 'Case study: the laptop in the taxi' });
  const g5 = c5.g;
  const tx = v.pop(v.put(g5, taxi + `<g transform="translate(10 -50) scale(.35)">${P('laptop')}</g>`, 640, 330, 0.9), c5.at(0, 0.2));
  v.slide(tx, c5.at(0, 2.4), 500, 0, 1.8);
  v.pop(v.put(g5, P('boss'), 450, 600, 0.55), c5.at(0, 2.4));
  ['email', 'cloud', 'customer records'].forEach((t, i) => v.pop(v.put(g5, K.chip('signed in: ' + t, 'bad', 15), 700, 470 + i * 44), c5.at(0, 4 + i * 0.5)));
  const steps = [['1 lock remotely + locate', 'good', 1], ['2 change passwords', 'good', 2], ['3 wipe only if lost for good', 'amb', 3]];
  steps.forEach(([t, k, li], i) => v.pop(v.put(g5, K.chip(t, k, 18), 1080, 470 + i * 70), c5.at(li, 0.3)));
  v.pop(v.put(g5, P('clock'), 470, 330, 0.35), c5.at(1, 3)); v.text(g5, 'every minute counts', 470, 390, c5.at(1, 3.2), 15, GOLD);

  // ---------- Exam tip ----------
  C.chapter(6, S[6]);
};
