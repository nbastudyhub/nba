/* Lesson 23 - Access Control & Trusted Computing: hand-made scenes. */
StudyVideo.scenes['lesson-23-a4-1-6-a4-1-7-access-control-and-trusted-computing'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const F = 'font-family="IBM Plex Sans, sans-serif" font-weight="800"', A = 'font-family="Anton, Impact, sans-serif"';
  const folder = (t, col) => `<path d="M-70 -46 h46 l12 12 h82 v80 h-140 z" fill="${col}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><text y="16" text-anchor="middle" ${F} font-size="14" fill="${INK}">${t}</text>`;
  const chip = `<rect x="-70" y="-70" width="140" height="140" rx="14" fill="#20262e" stroke="${INK}" stroke-width="5"/>` + [-45, -15, 15, 45].map((k) => `<path d="M${k} -70 v-18 M${k} 70 v18 M-70 ${k} h-18 M70 ${k} h18" stroke="${GOLD}" stroke-width="7"/>`).join('') + `<text y="12" text-anchor="middle" ${A} font-size="38" fill="${GOLD}">TPM</text>`;
  const room = (t, x, y, col) => `<g transform="translate(${x} ${y})"><rect x="-80" y="-56" width="160" height="112" rx="10" fill="#0f3557" stroke="${col}" stroke-width="4"/><text y="6" text-anchor="middle" ${F} font-size="16" fill="${PAPER}">${t}</text></g>`;

  // ---------- Intro ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, P('door'), 960, 640, 0.6), c0.at(1, 0.3));
  v.pop(v.put(c0.g, chip, 1140, 440, 0.6), c0.at(1, 2.2));

  // ---------- Access control ----------
  const c1 = C.chapter(1, { heading: 'Authentication vs access control' });
  const g1 = c1.g;
  v.draw(g1, 'M805 160 V420', c1.at(0, 0), '#2c5a80', 4, 0.4);
  v.pop(v.put(g1, K.chip('AUTHENTICATION', 'acc', 19), 600, 180), c1.at(0, 0.2));
  v.bubble(g1, 'Who are you?', 600, 330, c1.at(0, 0.8), null, 'plain', 22);
  v.pop(v.put(g1, K.chip('ACCESS CONTROL', 'acc', 19), 1010, 180), c1.at(0, 2.4));
  v.bubble(g1, 'What can you do?', 1010, 330, c1.at(0, 3), null, 'plain', 22);
  ['read', 'edit', 'delete', 'run'].forEach((t, i) => v.pop(v.put(g1, K.chip(t, 'acc', 16), 900 + (i % 2) * 140, 380 + Math.floor(i / 2) * 44), c1.at(1, 1.8 + i * 0.4)));
  const st = v.pop(v.put(g1, P('person'), 470, 640, 0.6), c1.at(2, 0.2));
  [['My folder', GOOD, 640, true], ['Staff', STONE, 860, false], ['Exam results', GOLD, 1080, false]].forEach(([t, col, x, ok], i) => {
    v.pop(v.put(g1, folder(t, col), x, 600, 0.9), c1.at(2, 0.4 + i * 0.3));
    v.pop(v.put(g1, ok ? K.tick(14) : K.padlock(false, RED), x + 56, 560, ok ? 1 : 0.3), c1.at(2, 1.8 + i * 0.4));
  });

  // ---------- Least privilege ----------
  const c2 = C.chapter(2, { heading: 'Least privilege' });
  const g2 = c2.g;
  v.pop(v.put(g2, K.chip('only the access your job needs', 'good', 20), 805, 180), c2.at(0, 0.4));
  const recp = v.pop(v.put(g2, P('staff'), 470, 520, 0.7), c2.at(0, 1.6)); v.text(g2, 'receptionist', 470, 560, c2.at(0, 1.8), 16, '#a3bbd0');
  const rooms = [['Appointments', 700, 330, GOOD], ['Patient records', 900, 330, STONE], ['Payroll', 1100, 330, STONE], ['Admin', 900, 500, STONE], ['Prescriptions', 1100, 500, STONE]];
  const rEls = rooms.map(([t, x, y, col], i) => v.pop(v.put(g2, room(t, 0, 0, col), x, y), c2.at(0, 2.4 + i * 0.15)));
  // without: phished, attacker reaches everything
  v.pop(v.put(g2, P('phish'), 470, 340, 0.4), c2.at(1, 0.4));
  const hk = v.pop(v.put(g2, P('hacker'), 560, 660, 0.5), c2.at(1, 1.4));
  rooms.forEach(([, x, y]) => { const r = v.put(g2, `<rect x="-80" y="-56" width="160" height="112" rx="10" fill="${RED}" opacity=".35"/>`, x, y); v.pop(r, c2.at(1, 2.4)); v.hide(r, c2.at(2, 0)); });
  v.hide(v.pop(v.put(g2, K.chip('WITHOUT: every record', 'bad', 17), 980, 640), c2.at(1, 2.8)), c2.at(2, 0));
  // with: just appointments
  [1, 2, 3, 4].forEach((i) => v.pop(v.put(g2, K.padlock(), rooms[i][1] + 60, rooms[i][2] - 40, 0.25), c2.at(2, 0.4)));
  const ok = v.put(g2, `<rect x="-80" y="-56" width="160" height="112" rx="10" fill="${GOLD}" opacity=".3"/>`, 700, 330); v.pop(ok, c2.at(2, 1));
  v.pop(v.put(g2, K.chip('WITH: appointments only', 'good', 17), 980, 640), c2.at(2, 1.2));
  v.pop(v.put(g2, K.chip('removed when people change role or leave', 'acc', 16), 805, 690), c2.at(3, 3.2));
  v.hide(hk, c2.at(3, 3));

  // ---------- Three models ----------
  const c3 = C.chapter(3, { heading: 'Three access control models' });
  const g3 = c3.g;
  const models = [['DISCRETIONARY', 'the OWNER decides', 1], ['ROLE-BASED', 'access per JOB ROLE', 2], ['RULE-BASED', 'RULES check every try', 4]];
  models.forEach(([t, sub, li], i) => {
    const x = 500 + i * 305;
    v.pop(v.put(g3, `<rect x="-140" y="-220" width="280" height="440" rx="16" fill="#0f3557" stroke="${STONE}" stroke-width="3"/>`, x, 440), c3.at(0, 0.3 + i * 0.3));
    v.pop(v.put(g3, K.chip(t, 'acc', 18), x, 250), c3.at(li, 0));
    v.text(g3, sub, x, 300, c3.at(li, 0.4), 17, GOLD);
  });
  // DAC: owner shares a document
  v.pop(v.put(g3, P('file'), 450, 420, 0.5), c3.at(1, 1.4));
  v.pop(v.put(g3, P('person'), 560, 470, 0.45), c3.at(1, 2));
  v.pop(v.put(g3, K.chip('Share ▸', 'good', 15), 500, 520), c3.at(1, 3));
  v.pop(v.put(g3, K.chip('flexible', 'good', 15), 500, 580), c3.at(1, 5.2));
  v.pop(v.put(g3, K.chip('relies on people', 'bad', 15), 500, 625), c3.at(1, 7));
  // RBAC: nurse joins the group
  v.pop(v.put(g3, `<rect x="-110" y="-40" width="220" height="80" rx="40" fill="none" stroke="${GOOD}" stroke-width="4" stroke-dasharray="10 6"/><text y="-50" text-anchor="middle" ${F} font-size="15" fill="${GOOD}">NURSES</text>`, 805, 440), c3.at(2, 2));
  [760, 850].forEach((x, i) => v.pop(v.put(g3, P('staff'), x, 470, 0.35), c3.at(2, 2.3 + i * 0.2)));
  const nn = v.pop(v.put(g3, P('staff'), 900, 620, 0.35), c3.at(2, 4.2));
  v.slide(nn, c3.at(2, 4.6), -95, -150, 0.8);
  v.pop(v.put(g3, K.chip('roles out of date = risk', 'bad', 15), 805, 625), c3.at(3, 0.6));
  // Rule-based
  [['🕗 8:00–18:00 only'], ['📍 head office only'], ['💻 company laptops']].forEach(([t], i) => v.pop(v.put(g3, K.chip(t, 'amb', 15), 1110, 400 + i * 60), c3.at(4, 2.2 + i * 1.2)));

  // ---------- Choosing a model ----------
  const c4 = C.chapter(4, { heading: 'Northgate Logistics: pick the model' });
  const g4 = c4.g;
  const areas = [['Warehouse', 'clear roles, lots of new starters', 'ROLE-BASED', P('building'), 1], ['Design office', 'designers share their own files', 'DISCRETIONARY', P('file'), 2], ['Finance', 'office hours, head office only', 'RULE-BASED', P('coin'), 3]];
  areas.forEach(([t, clue, ans, m, li], i) => {
    const y = 250 + i * 150;
    v.pop(v.put(g4, m, 450, y + (t === 'Warehouse' ? 50 : 0), t === 'Warehouse' ? 0.3 : 0.45), c4.at(0, 0.6 + i * 0.3));
    v.text(g4, t, 650, y - 18, c4.at(0, 0.7 + i * 0.3), 22, PAPER);
    v.text(g4, clue, 650, y + 18, c4.at(li, 0.4), 16, '#a3bbd0', 34);
    v.draw(g4, `M780 ${y} h60`, c4.at(li, 2.4), GOOD, 5, 0.3);
    v.pop(v.put(g4, K.chip(ans, 'good', 19), 990, y), c4.at(li, 2.8));
  });
  v.pop(v.put(g4, K.chip('you can combine them!', 'gold', 17), 805, 690), c4.at(3, 4));

  // ---------- Trusted computing ----------
  const c5 = C.chapter(5, { heading: 'Trusted computing: the TPM chip' });
  const g5 = c5.g;
  const tpm = v.pop(v.put(g5, chip, 805, 330, 0.9), c5.at(0, 3.4));
  v.pop(v.put(g5, K.chip('the hardware enforces security', 'acc', 18), 805, 180), c5.at(0, 0.6));
  v.slide(tpm, c5.at(1, 0), 280, 0, 0.8);
  const steps = [['start-up code', 1, 1.2], ['operating system', 1, 2.4]];
  steps.forEach(([t, li, d], i) => {
    const y = 270 + i * 90;
    v.pop(v.put(g5, K.chip(t, 'plain', 16), 560, y), c5.at(li, d));
    v.pop(v.put(g5, P('magnifier'), 690, y, 0.25), c5.at(li, d + 0.3));
    v.draw(g5, `M720 ${y} L990 330`, c5.at(2, 0.3 + i * 0.3), STONE, 3, 0.4, '6 6');
  });
  v.pop(v.put(g5, K.chip('#a91f…', 'good', 15), 860, 250), c5.at(2, 1));
  const bad = v.pop(v.put(g5, K.chip('tampered → #77c0… ✗', 'bad', 15), 860, 440), c5.at(2, 2.6));
  v.hide(bad, c5.at(3, 0));
  // keys locked inside
  const key = v.pop(v.put(g5, P('key'), 1085, 330, 0.4), c5.at(3, 0.3));
  v.pop(v.put(g5, K.padlock(), 1150, 270, 0.3), c5.at(3, 0.8));
  // released only if the checks match
  v.pop(v.put(g5, P('disk'), 805, 580, 0.6), c5.at(4, 0.4)); v.text(g5, 'encrypted drive (BitLocker)', 805, 660, c5.at(4, 0.6), 16, '#a3bbd0');
  v.slide(key, c5.at(4, 1.4), -220, 230, 1);
  v.pop(v.put(g5, K.tick(16), 900, 540), c5.at(4, 2.4));
  const mw = v.pop(v.put(g5, P('bug'), 470, 580, 0.4), c5.at(4, 3));
  v.bubble(g5, 'let me in?', 470, 520, c5.at(4, 3.2), null, 'bad', 16);
  v.pop(v.put(g5, K.cross(14), 560, 580), c5.at(4, 3.8));

  // ---------- Pros and cons ----------
  const c6 = C.chapter(6, { heading: 'Trusted computing: pros and cons' });
  const g6 = c6.g;
  v.draw(g6, 'M805 160 V560', c6.at(0, 0), '#2c5a80', 4, 0.4);
  v.pop(v.put(g6, K.chip('BENEFITS', 'good', 20), 600, 180), c6.at(0, 0.2));
  v.pop(v.put(g6, K.chip('DRAWBACKS', 'bad', 20), 1010, 180), c6.at(0, 3));
  const pc = [['tampering caught before it runs', 'blocked from unapproved software', 0, 3.4], ['stolen device won\'t unlock elsewhere', 'repairs + upgrades harder', 1, 2.4], ['keys safe from malware', 'devices identifiable: less anonymity', 2, 2.2]];
  pc.forEach(([g, b, li, d], i) => {
    const y = 270 + i * 100;
    v.pop(v.put(g6, K.chip(g, 'good', 16), 600, y), c6.at(li, 0.4));
    v.pop(v.put(g6, K.chip(b, 'bad', 16), 1010, y), c6.at(li, d));
  });
  v.pop(v.put(g6, P('building'), 600, 690, 0.3), c6.at(2, 5.6)); v.pop(v.put(g6, K.chip('hospital: great', 'good', 15), 720, 640), c6.at(2, 5.8));
  v.pop(v.put(g6, P('person'), 1010, 690, 0.45), c6.at(2, 7)); v.pop(v.put(g6, K.chip('gamer: less so', 'amb', 15), 1130, 640), c6.at(2, 7.2));

  // ---------- Exam tip ----------
  C.chapter(7, S[7]);
};
