/* Lesson 16 - Legal Responsibilities: hand-made scenes. */
StudyVideo.scenes['lesson-16-a3-legal-responsibilities'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const wig = `<path d="M-70 0 C-90 -60 -60 -110 0 -110 C60 -110 90 -60 70 0" fill="#f2f6fa" stroke="${INK}" stroke-width="5"/>` + [-50, -25, 0, 25, 50].map((x) => `<circle cx="${x}" cy="-20" r="14" fill="#f2f6fa" stroke="${INK}" stroke-width="3"/>`).join('');
  const idCard = `<rect x="-210" y="-95" width="420" height="190" rx="14" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><circle cx="-140" cy="-20" r="36" fill="#f4d3b5" stroke="${INK}" stroke-width="4"/><rect x="-180" y="30" width="80" height="40" rx="10" fill="${STONE}"/>`;
  const book = (t, col) => `<rect x="-110" y="-140" width="220" height="280" rx="10" fill="${col}" stroke="${INK}" stroke-width="6"/><rect x="-96" y="-126" width="192" height="252" rx="6" fill="none" stroke="${PAPER}" stroke-width="2"/><text y="-30" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="34" fill="${PAPER}">${t}</text>`;
  const gavel = `<rect x="-60" y="-24" width="120" height="48" rx="10" fill="#a5733a" stroke="${INK}" stroke-width="5"/><rect x="-8" y="20" width="16" height="110" rx="6" fill="#7a5226" stroke="${INK}" stroke-width="4"/>`;
  const bars = `<rect x="-90" y="-110" width="180" height="220" rx="8" fill="none" stroke="#a3bbd0" stroke-width="6"/>` + [-60, -30, 0, 30, 60].map((x) => `<path d="M${x} -110 V110" stroke="#a3bbd0" stroke-width="6"/>`).join('');
  const ticked = (t, on) => `<rect x="-18" y="-18" width="36" height="36" rx="6" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>${on ? `<path d="M-10 0 l8 8 l14 -16" stroke="${GOOD}" stroke-width="5" fill="none"/>` : ''}<text x="30" y="8" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="20" fill="${PAPER}">${t}</text>`;

  // ---------- Intro: a judge's wig appears, then is crossed out ----------
  const c0 = C.chapter(0, S[0]);
  const w = v.pop(v.put(c0.g, wig, 1060, 460, 1), c0.at(1, 0.6));
  v.hide(v.pop(v.put(c0.g, K.cross(24), 1120, 390), c0.at(1, 1.8)), c0.at(2, 0));
  v.hide(w, c0.at(2, 0));

  // ---------- Personal data: an ID card that fills in ----------
  const c1 = C.chapter(1, { heading: 'Personal data (PII)' });
  const g1 = c1.g;
  v.pop(v.put(g1, idCard, 805, 360), c1.at(0, 0));
  [['Name: Jordan Lee', 0.6], ['DOB: 14/08/2009', 1.2], ['Address: 12 Elm Rd', 1.8]].forEach(([t, d], i) => v.show(v.put(g1, `<text x="-80" y="0" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="20" fill="${INK}">${t}</text>`, 805, 320 + i * 40), c1.at(0, d), 6));
  [['bank details', 0], ['photo', 0.8], ['medical notes', 1.6], ['IP address', 2.6]].forEach(([t, d], i) => v.pop(v.put(g1, K.chip(t, 'acc', 18), 500 + i * 205, 540), c1.at(1, d + 0.3)));
  [['stored', 'database'], ['sent', 'email'], ['accessed / changed', 'keycard']].forEach(([t, ic], i) => { v.pop(v.put(g1, P(ic), 560 + i * 245, 640, 0.4), c1.at(2, 0.4 + i * 0.8)); v.text(g1, t, 560 + i * 245, 700, c1.at(2, 0.6 + i * 0.8), 17, GOOD); });

  // ---------- Two key laws: two big books ----------
  const c2 = C.chapter(2, { heading: 'Two laws you need to know' });
  const g2 = c2.g;
  const gdpr = v.pop(v.put(g2, book('UK GDPR', '#3f7aa3'), 580, 380), c2.at(0, 0.3));
  v.text(g2, '+ DPA 2018', 580, 400, c2.at(1, 0.4), 18, PAPER);
  const cma = v.pop(v.put(g2, book('CMA 1990', '#7a1f2b'), 1030, 380), c2.at(0, 3));
  v.text(g2, 'rules for handling data', 580, 570, c2.at(0, 1.6), 19, GOOD);
  v.text(g2, 'the crime of breaking in', 1030, 570, c2.at(0, 4.4), 19, RED);
  ['collect', 'store', 'use', 'share'].forEach((t, i) => v.pop(v.put(g2, K.chip(t, 'acc', 16), 470 + i * 75, 470), c2.at(1, 2 + i * 0.6)));
  v.pop(v.put(g2, bars, 1030, 380, 0.7), c2.at(2, 4));
  v.pop(v.put(g2, `<rect x="-200" y="-40" width="400" height="80" rx="14" fill="#3d1a2c" stroke="${RED}" stroke-width="5"/>`, 805, 650), c2.at(3, 0));
  v.count(g2, 805, 636, 0, 17.5, c2.at(3, 0.4), c2.at(3, 2.6), (n) => 'ICO fine: up to £' + n.toFixed(1) + 'm', 32, PAPER);

  // ---------- The 7 GDPR principles: seven building blocks ----------
  const c3 = C.chapter(3, { heading: 'The 7 UK GDPR principles' });
  const g3 = c3.g;
  const pr = [['Lawfulness', 'valid legal reason'], ['Fairness & transparency', 'be open'], ['Purpose limitation', 'WHAT you do'], ['Accuracy', 'keep it correct'], ['Data minimisation', 'HOW MUCH you collect'], ['Storage limitation', 'not forever'], ['Integrity & confidentiality', 'keep it secure']];
  pr.forEach(([t, sub], i) => {
    const row = i < 4 ? 0 : 1, col = i < 4 ? i : i - 4, x = (row ? 600 : 470) + col * 225, y = row ? 520 : 290;
    v.pop(v.put(g3, `<rect x="-105" y="-80" width="210" height="160" rx="14" fill="#0f3557" stroke="${[STONE, STONE, GOLD, STONE, GOLD, STONE, GOOD][i]}" stroke-width="4"/><text y="-40" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="30" fill="${PAPER}">${i + 1}</text>` + StudyVideo.wrap(t, 14).map((l, k) => `<text y="${-2 + k * 22}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="17" fill="${PAPER}">${l}</text>`).join('') + `<text y="62" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="600" font-size="14" fill="#a3bbd0">${sub}</text>`, x, y), c3.at(i + 1, 0.1));
  });
  v.text(g3, 'unencrypted records on a train ✗', 805, 680, c3.at(7, 2.6), 18, RED);

  // ---------- Spotting a breach: SnapPrint ----------
  const c4 = C.chapter(4, { heading: 'Spot the breach: SnapPrint' });
  const g4 = c4.g;
  v.pop(v.put(g4, `<rect x="-250" y="-90" width="500" height="180" rx="12" fill="${PAPER}" stroke="${INK}" stroke-width="5"/>` + StudyVideo.wrap('SnapPrint asks for name, address, email and date of birth. It keeps all photos and details forever, even after orders are delivered.', 44).map((l, k) => `<text x="-230" y="${-46 + k * 30}" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="20" fill="${INK}">${l}</text>`).join(''), 700, 260), c4.at(0, 0.2));
  v.pop(v.put(g4, `<rect x="-200" y="-14" width="400" height="28" fill="${GOLD}" opacity=".45"/>`, 690, 284), c4.at(1, 0.6));
  v.pop(v.put(g4, `<rect x="-60" y="-14" width="120" height="28" fill="${RED}" opacity=".35"/>`, 820, 224), c4.at(3, 4));
  v.pop(v.put(g4, K.chip('1 EVIDENCE', 'gold', 20), 1130, 220), c4.at(1, 0.2));
  v.pop(v.put(g4, K.chip('2 STORAGE LIMITATION', 'bad', 20), 1130, 300), c4.at(2, 0.4));
  v.pop(v.put(g4, K.card(700, 110, '') + StudyVideo.wrap('3 It keeps data longer than it needs it, even after delivery.', 50).map((l, k) => `<text y="${-6 + k * 28}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="21" fill="${PAPER}">${l}</text>`).join(''), 805, 480), c4.at(3, 0.4));
  v.pop(v.put(g4, K.chip('+ data minimisation (date of birth!)', 'bad', 18), 805, 600), c4.at(3, 5));

  // ---------- Lawful bases & rights ----------
  const c5 = C.chapter(5, { heading: '6 lawful bases' });
  const g5 = c5.g;
  const bases = [['Consent', 'tick'], ['Contract', 'file'], ['Legitimate interest', 'camera'], ['Vital interest', 'warn'], ['Legal requirement', 'law'], ['Public interest', 'globe']];
  bases.forEach(([t, ic], i) => { const x = 480 + (i % 3) * 320, y = i < 3 ? 260 : 460; v.pop(v.put(g5, `<rect x="-140" y="-70" width="280" height="140" rx="14" fill="#0f3557" stroke="${GOOD}" stroke-width="3"/><g transform="translate(-90 0) scale(.45)">${P(ic)}</g><text x="-40" y="8" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="20" fill="${PAPER}">${t.split(' ')[0]}</text><text x="-40" y="32" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="17" fill="#a3bbd0">${t.split(' ').slice(1).join(' ')}</text>`, x, y), c5.at(1 + Math.floor(i / 2), 0.3 + (i % 2) * 2.6)); });
  const myth = v.group(g5);
  tl.fromTo(myth, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c5.at(4, 0));
  v.put(myth, `<rect x="-480" y="-290" width="960" height="580" rx="20" fill="#03203C" opacity=".95"/>`, 805, 430);
  v.pop(v.put(myth, K.chip('MYTH: you always need consent', 'bad', 24), 805, 240), c5.at(4, 0.2));
  v.pop(v.put(myth, `<text text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="60" fill="${GOOD}">1 of 6</text>`, 805, 360), c5.at(4, 2.4));
  v.pop(v.put(myth, ticked('Send me offers', true), 720, 470), c5.at(4, 4.4));
  v.pop(v.put(myth, K.cross(18), 960, 470), c5.at(4, 5.2));
  v.text(myth, "pre-ticked doesn't count", 805, 540, c5.at(4, 5.4), 20, RED);
  v.hide(myth, c5.at(5, 0));
  ['see it', 'be told', 'correct it', 'object', 'move it', 'human check'].forEach((t, i) => v.pop(v.put(g5, K.chip(t, 'good', 18), 470 + i * 135, 640), c5.at(5, 0.6 + i * 0.5)));
  v.text(g5, 'reply within 1 month', 805, 700, c5.at(5, 4.6), 18, GOLD);

  // ---------- Computer Misuse Act: sentences stack up ----------
  const c6 = C.chapter(6, { heading: 'Computer Misuse Act 1990' });
  const g6 = c6.g;
  const pre = v.group(g6);
  tl.fromTo(pre, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c6.at(0, 0));
  v.put(pre, `<rect x="-120" y="-80" width="240" height="160" rx="10" fill="#c9c1a5" stroke="${INK}" stroke-width="5"/><rect x="-100" y="-60" width="200" height="100" rx="4" fill="#1a3a2a"/><text x="-90" y="-20" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="${GOOD}">PRESTEL 1984</text>`, 640, 360);
  v.pop(v.put(pre, P('hacker'), 920, 440, 0.6), c6.at(0, 1.6));
  v.pop(v.put(pre, gavel, 1100, 300, 0.6), c6.at(0, 3));
  v.text(pre, 'NOT GUILTY: no law!', 805, 560, c6.at(0, 4.4), 24, GOLD);
  v.hide(pre, c6.at(1, 0));
  const secs = [['S1', 'unauthorised access', '2 yrs', 1], ['S2', 'access + intent', '5 yrs', 2], ['S3', 'impair: malware, DoS', '10 yrs', 3], ['S3A', 'hacking tools', '2 yrs', 4], ['S3ZA', 'serious damage', 'up to LIFE', 5]];
  secs.forEach(([s, t, yrs, li], i) => {
    const y = 200 + i * 95, w = [150, 260, 400, 150, 480][i];
    v.pop(v.put(g6, K.chip(s, 'bad', 20), 470, y), c6.at(li, 0.1));
    v.text(g6, t, 680, y, c6.at(li, 0.3), 19, PAPER, 30);
    const bar = v.put(g6, `<rect x="0" y="-16" width="${w * 0.6}" height="32" rx="8" fill="${RED}"/><text x="${w * 0.6 + 12}" y="8" font-family="Anton, Impact, sans-serif" font-size="20" fill="${PAPER}">${yrs}</text>`, 860, y);
    tl.fromTo(bar, { autoAlpha: 0, scaleX: 0, transformOrigin: '0% 50%' }, { autoAlpha: 1, scaleX: 1, duration: 0.6 }, c6.at(li, 0.6));
  });

  // ---------- Due care ----------
  const c7 = C.chapter(7, { heading: 'Due care: organisations must try to stop it' });
  const g7 = c7.g;
  v.pop(v.put(g7, P('hacker'), 470, 600, 0.6), c7.at(0, 0.2));
  v.pop(v.put(g7, bars, 470, 560, 0.5), c7.at(0, 1.2));
  v.text(g7, 'attacker: criminal', 470, 680, c7.at(0, 1.4), 18, RED);
  const org = v.pop(v.put(g7, P('building'), 1100, 640, 0.6), c7.at(0, 3));
  [['access controls', 'keycard'], ['passwords + MFA', 'padlock'], ['disable leavers', 'cross'], ['patch systems', 'gear'], ['monitor access', 'eye'], ['train staff', 'staff']].forEach(([t, ic], i) => {
    const li = 1 + Math.floor(i / 2), x = 680 + (i % 3) * 170, y = 230 + Math.floor(i / 3) * 140;
    v.pop(v.put(g7, P(ic), x, y + (ic === 'staff' ? 30 : 0), ic === 'staff' ? 0.4 : 0.4), c7.at(li, 0.2 + (i % 2) * 1.2));
    v.text(g7, t, x, y + 60, c7.at(li, 0.3 + (i % 2) * 1.2), 16, GOOD, 16);
  });
  v.pop(v.put(g7, `<rect x="-100" y="-30" width="200" height="60" rx="10" fill="#3d1a2c" stroke="${RED}" stroke-width="4"/><text y="8" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="24" fill="${PAPER}">FINED</text>`, 1100, 480), c7.at(4, 2));

  // ---------- Exam tip ----------
  C.chapter(8, S[8]);
};
