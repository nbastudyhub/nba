/* Lesson 28 - Security Design Principles: hand-made scenes. */
StudyVideo.scenes['lesson-28-a4-4-security-design-principles'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const F = 'font-family="IBM Plex Sans, sans-serif" font-weight="800"', A = 'font-family="Anton, Impact, sans-serif"', M = 'font-family="IBM Plex Mono, monospace" font-weight="700"';
  const plan = `<rect x="-150" y="-100" width="300" height="200" rx="8" fill="#1e5f8e" stroke="${PAPER}" stroke-width="4"/>` + [-60, 0, 60].map((x) => `<path d="M${x} -100 V100" stroke="#8fc0e0" stroke-width="1.5" opacity=".5"/>`).join('') + `<path d="M-110 60 V-50 H-10 V60 Z M-10 -50 H100 V20 H-10" stroke="${PAPER}" stroke-width="5" fill="none"/>`;
  const house = (bolted) => `<path d="M-110 0 V-120 L0 -200 L110 -120 V0 Z" fill="#0f3557" stroke="${STONE}" stroke-width="6" stroke-linejoin="round"/><rect x="-24" y="-70" width="48" height="70" fill="#1e5f8e" stroke="${INK}" stroke-width="4"/>` + (bolted ? `<rect x="40" y="-70" width="70" height="50" rx="4" fill="#5d6c7b" stroke="${RED}" stroke-width="4" transform="rotate(12 75 -45)"/><path d="M60 -80 l-10 -16 M100 -70 l14 -12" stroke="${RED}" stroke-width="4"/>` : `<circle cx="0" cy="-130" r="20" fill="${GOOD}" stroke="${INK}" stroke-width="4"/><path d="M-9 -130 l6 7 l12 -14" stroke="${PAPER}" stroke-width="4" fill="none"/>`);
  const mat = `<rect x="-110" y="-16" width="220" height="32" rx="6" fill="#8a6a4a" stroke="${INK}" stroke-width="4"/><text y="8" text-anchor="middle" ${F} font-size="16" fill="${PAPER}">WELCOME</text>`;

  // ---------- Intro ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, plan, 1070, 420, 0.7), c0.at(1, 0.4));
  v.pop(v.put(c0.g, K.padlock(), 1070, 420, 0.4), c0.at(1, 1.6));
  v.pop(v.put(c0.g, K.chip('day one', 'good', 16), 1070, 530), c0.at(1, 2));

  // ---------- Secure by design ----------
  const c1 = C.chapter(1, { heading: 'Secure by design' });
  const g1 = c1.g;
  v.pop(v.put(g1, plan, 640, 330, 0.9), c1.at(0, 0.4));
  [['who can log in', 'key'], ['what\'s monitored', 'eye'], ['what\'s encrypted', 'padlock']].forEach(([t, ic], i) => { v.pop(v.put(g1, P(ic), 960, 250 + i * 90, 0.35), c1.at(0, 3.6 + i * 0.8)); v.pop(v.put(g1, K.chip(t, 'acc', 15), 1110, 250 + i * 90), c1.at(0, 3.8 + i * 0.8)); });
  ['speed', 'ease of use', 'security'].forEach((t, i) => v.pop(v.put(g1, K.chip(t, i === 2 ? 'good' : 'plain', 16), 520 + i * 130, 490), c1.at(1, 0.4 + i * 0.6)));
  // later: bolted on vs built in
  v.pop(v.put(g1, house(true), 560, 700, 0.55), c1.at(2, 0.4)); v.text(g1, 'bolted on later', 560, 718, c1.at(2, 0.6), 15, RED);
  v.pop(v.put(g1, K.chip('£££ · breaks features · gaps', 'bad', 15), 760, 640), c1.at(2, 1.2));
  v.pop(v.put(g1, K.chip('fix on the plan: cheap', 'good', 16), 1060, 640), c1.at(2, 4));

  // ---------- Expect attacks ----------
  const c2 = C.chapter(2, { heading: 'Expect attacks: limit the damage' });
  const g2 = c2.g;
  v.pop(v.put(g2, K.chip('✗ "stop every attack"', 'bad', 18), 640, 200), c2.at(0, 2.4));
  v.pop(v.put(g2, K.chip('✓ "limit the damage"', 'good', 18), 990, 200), c2.at(0, 3.8));
  const steps = [['DETECT', P('eye'), 'logging + monitoring', 1], ['CONTAIN', P('wall'), 'unplug · segment the network', 2], ['RECOVER', P('database'), 'separate backups + tested plan', 3]];
  steps.forEach(([t, m, sub, li], i) => {
    const x = 500 + i * 305;
    v.pop(v.put(g2, `<rect x="-130" y="-150" width="260" height="300" rx="16" fill="#0f3557" stroke="${STONE}" stroke-width="3"/>`, x, 450), c2.at(li, 0));
    v.pop(v.put(g2, K.chip(t, 'acc', 20), x, 340), c2.at(li, 0.1));
    v.pop(v.put(g2, m, x, 450 + (t === 'CONTAIN' ? 40 : 0), t === 'CONTAIN' ? 0.35 : 0.5), c2.at(li, 0.3));
    v.text(g2, sub, x, 540, c2.at(li, 0.8), 16, GOLD, 18);
    if (i < 2) v.draw(g2, `M${x + 135} 450 h35`, c2.at(li + 1, 0), STONE, 5, 0.3);
  });
  const bug = v.pop(v.put(g2, P('bug'), 470, 660, 0.3), c2.at(1, 1));
  v.slide(bug, c2.at(2, 1.4), 305, 0, 0.6);

  // ---------- Least privilege ----------
  const c3 = C.chapter(3, { heading: 'Least privilege' });
  const g3 = c3.g;
  v.pop(v.put(g3, P('staff'), 500, 400, 0.6), c3.at(0, 2.4)); v.text(g3, 'receptionist', 500, 440, c3.at(0, 2.6), 15, '#a3bbd0');
  v.pop(v.put(g3, K.chip('✓ book appointments', 'good', 15), 720, 320), c3.at(0, 4.2));
  v.pop(v.put(g3, K.chip('✗ open payroll', 'bad', 15), 720, 370), c3.at(0, 5.4));
  v.pop(v.put(g3, K.chip('normal account every day', 'acc', 15), 1050, 280), c3.at(1, 0.4));
  v.pop(v.put(g3, K.chip('admin only when needed', 'gold', 15), 1050, 330), c3.at(1, 1.8));
  v.pop(v.put(g3, P('bot'), 980, 460, 0.4), c3.at(2, 0.4)); v.pop(v.put(g3, K.chip('narrow permissions', 'acc', 15), 1120, 460), c3.at(2, 1));
  v.pop(v.put(g3, P('file'), 700, 500, 0.4), c3.at(2, 3)); v.pop(v.put(g3, K.padlock(), 740, 480, 0.25), c3.at(2, 3.3));
  v.pop(v.put(g3, K.chip('leavers: remove access fast', 'good', 15), 640, 620), c3.at(3, 0.4));
  v.pop(v.put(g3, P('person'), 1000, 700, 0.45), c3.at(3, 2.4));
  v.bubble(g3, 'IT manager access, to save time?', 1000, 620, c3.at(3, 3), null, 'bad', 14);
  v.pop(v.put(g3, K.cross(14), 1130, 640), c3.at(3, 5));

  // ---------- Assume it's exposed ----------
  const c4 = C.chapter(4, { heading: 'Assume the design is exposed' });
  const g4 = c4.g;
  const pl = v.pop(v.put(g4, plan, 640, 330, 0.8), c4.at(0, 0.4));
  [['leavers', 'person'], ['contractors', 'staff'], ['mistakes', 'email']].forEach(([t, ic], i) => { v.pop(v.put(g4, P(ic), 900 + i * 130, 300, 0.35), c4.at(0, 4 + i * 0.5)); v.text(g4, t, 900 + i * 130, 360, c4.at(0, 4.2 + i * 0.5), 14, '#a3bbd0'); });
  v.pop(v.put(g4, K.chip('rely on secrets: passwords · keys · access control', 'good', 16), 805, 450), c4.at(1, 0.6));
  // obscurity
  v.pop(v.put(g4, K.chip('SECURITY THROUGH OBSCURITY', 'bad', 18), 805, 520), c4.at(2, 0.2));
  v.pop(v.put(g4, K.chip(':8443/login', 'plain', 15), 560, 590), c4.at(2, 2.8));
  v.pop(v.put(g4, K.chip('/secret-admin-x7', 'plain', 15), 780, 590), c4.at(3, 0.2));
  v.pop(v.put(g4, P('magnifier'), 980, 590, 0.35), c4.at(3, 1.8)); v.pop(v.put(g4, K.chip('found by scanners', 'bad', 14), 1120, 590), c4.at(3, 2.2));
  v.pop(v.put(g4, mat, 640, 680), c4.at(4, 0.6));
  const key = v.put(g4, P('key'), 640, 680, 0.3); v.pop(key, c4.at(4, 1.4)); v.slide(key, c4.at(4, 2), 0, -40, 0.5);
  v.pop(v.put(g4, K.chip('slows them, doesn\'t stop them', 'amb', 15), 980, 680), c4.at(4, 2.6));

  // ---------- ISO 27001 ----------
  const c5 = C.chapter(5, { heading: 'ISO 27001' });
  const g5 = c5.g;
  ['27000', '27001', '27002', '27005'].forEach((t, i) => { const b = v.put(g5, `<rect x="-60" y="-80" width="120" height="160" rx="8" fill="${i === 1 ? '#1e5f8e' : '#0f3557'}" stroke="${i === 1 ? GOLD : STONE}" stroke-width="${i === 1 ? 6 : 3}"/><text y="8" text-anchor="middle" ${A} font-size="26" fill="${PAPER}">${t}</text>`, 560 + i * 160, 300); v.pop(b, c5.at(0, 0.6 + i * 0.3)); if (i === 1) v.grow(b, c5.at(0, 4.6), 1.15); });
  v.pop(v.put(g5, K.chip('ISMS = policies · processes · controls', 'acc', 17), 805, 450), c5.at(1, 1));
  ['risk assessments', 'staff training', 'audits', 'external certification'].forEach((t, i) => v.pop(v.put(g5, K.chip('✓ ' + t, 'good', 15), 560 + (i % 2) * 300, 530 + Math.floor(i / 2) * 50), c5.at(2, 0.8 + i * 0.6)));
  v.pop(v.put(g5, P('certificate'), 1150, 560, 0.5), c5.at(2, 4.6)); v.text(g5, 'customers trust it', 1150, 630, c5.at(2, 5), 15, GOLD);

  // ---------- Meridian Health ----------
  const c6 = C.chapter(6, { heading: 'Case study: Meridian Health' });
  const g6 = c6.g;
  v.pop(v.put(g6, P('building'), 470, 400, 0.4), c6.at(0, 1)); v.text(g6, 'GP surgeries', 470, 440, c6.at(0, 1.2), 15, '#a3bbd0');
  const probs = [['logging + backups "later"', 'EXPECT ATTACKS', 1], ['one shared admin login', 'LEAST PRIVILEGE', 2], ['secret web address', 'NOT OBSCURITY', 3], ['no ISO 27001', 'ISO 27001', 4]];
  probs.forEach(([p, pr, li], i) => {
    const y = 230 + i * 110;
    v.pop(v.put(g6, K.chip(p, 'bad', 16), 760, y), c6.at(li, 0.3));
    v.pop(v.put(g6, K.cross(12), 900, y - 24), c6.at(li, 1.4));
    v.pop(v.put(g6, K.chip(pr, 'acc', 16), 1100, y), c6.at(li, 2));
  });
  v.pop(v.put(g6, K.chip('every principle ignored!', 'bad', 18), 805, 690), c6.at(4, 2.6));

  // ---------- Exam tip ----------
  C.chapter(7, S[7]);
};
