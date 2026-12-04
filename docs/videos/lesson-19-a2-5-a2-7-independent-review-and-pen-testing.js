/* Lesson 19 - Independent Review & Pen Testing: hand-made scenes. */
StudyVideo.scenes['lesson-19-a2-5-a2-7-independent-review-and-pen-testing'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const F = 'font-family="IBM Plex Sans, sans-serif" font-weight="800"', A = 'font-family="Anton, Impact, sans-serif"';
  const hat = (col) => `<path d="M-46 -2 a46 40 0 0 1 92 0 z" fill="${col}" stroke="${INK}" stroke-width="4"/><rect x="-58" y="-6" width="116" height="12" rx="6" fill="${col}" stroke="${INK}" stroke-width="4"/>`;
  const plan = `<rect x="-150" y="-100" width="300" height="200" rx="8" fill="#1e5f8e" stroke="${PAPER}" stroke-width="4"/>` + [-60, 0, 60].map((x) => `<path d="M${x} -100 V100" stroke="#8fc0e0" stroke-width="1.5" opacity=".5"/>`).join('') + `<path d="M-110 60 V-50 H-10 V60 Z M-10 -50 H100 V20 H-10" stroke="${PAPER}" stroke-width="5" fill="none"/><text x="120" y="88" text-anchor="end" ${F} font-size="16" fill="${PAPER}">PLAN</text>`;
  const clip = (t) => `<rect x="-70" y="-90" width="140" height="180" rx="10" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><rect x="-26" y="-100" width="52" height="22" rx="6" fill="#5d6c7b" stroke="${INK}" stroke-width="4"/><text y="-50" text-anchor="middle" ${F} font-size="16" fill="${INK}">${t}</text>` + [0, 1, 2, 3].map((k) => `<path d="M-46 ${-20 + k * 28} l8 8 l14 -16" stroke="${GOOD}" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="-10" y="${-20 + k * 28}" width="56" height="7" rx="3" fill="#a3bbd0"/>`).join('');
  const badge = (t, sub, col) => `<circle r="80" fill="#0f3557" stroke="${col}" stroke-width="7"/><circle r="64" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="6 6"/><text y="2" text-anchor="middle" ${A} font-size="${t.length > 7 ? 26 : 34}" fill="${PAPER}">${t}</text><text y="32" text-anchor="middle" ${F} font-size="14" fill="${col}">${sub}</text>`;
  const report = (t, col, small) => `<rect x="-110" y="-140" width="220" height="280" rx="10" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><rect x="-110" y="-140" width="220" height="50" rx="10" fill="${col}"/><text y="-106" text-anchor="middle" ${F} font-size="19" fill="${PAPER}">${t}</text>` + (small ? [0, 1, 2, 3, 4, 5, 6].map((k) => `<rect x="-86" y="${-70 + k * 26}" width="${[170, 140, 160, 120, 170, 150, 100][k]}" height="8" rx="3" fill="#5d6c7b"/>`).join('') : [0, 1, 2].map((k) => `<rect x="-86" y="${-62 + k * 46}" width="${[160, 130, 150][k]}" height="16" rx="5" fill="#5d6c7b"/>`).join(''));

  // ---------- Intro: a builder inspecting their own wall ----------
  const c0 = C.chapter(0, S[0]);
  const wl = v.pop(v.put(c0.g, P('wall'), 1000, 640, 0.6), c0.at(1, 0.2));
  v.pop(v.put(c0.g, P('person') + `<g transform="translate(0 -128)">${hat(GOLD)}</g>`, 1180, 640, 0.6), c0.at(1, 0.6));
  v.bubble(c0.g, 'Looks fine to me!', 1180, 500, c0.at(1, 1.4), c0.at(2, 0), 'plain', 18);
  v.pop(v.put(c0.g, K.cross(18), 1000, 470), c0.at(1, 3));

  // ---------- Due diligence ----------
  const c1 = C.chapter(1, { heading: 'Due diligence' });
  const g1 = c1.g;
  v.pop(v.put(g1, K.card(760, 130, '') + `<text y="-8" text-anchor="middle" ${F} font-size="26" fill="${PAPER}">Reasonable steps to check it's secure,</text><text y="28" text-anchor="middle" ${F} font-size="26" fill="${PAPER}">before you rely on it</text>`, 805, 220), c1.at(0, 0.4));
  [v.pop(v.put(g1, P('magnifier'), 520, 420, 0.5), c1.at(0, 4)), v.pop(v.put(g1, P('disk'), 640, 420, 0.5), c1.at(0, 4.4)), v.pop(v.put(g1, P('building'), 1050, 520, 0.4), c1.at(0, 5.6)), v.text(g1, 'software · suppliers', 580, 500, c1.at(0, 4.8), 18, '#a3bbd0')].forEach((e) => v.hide(e, c1.at(1, 0)));
  // the clinic: portal plan reviewed by an outside firm
  const pl = v.pop(v.put(g1, plan, 620, 540, 0.65), c1.at(1, 0.2));
  v.text(g1, 'clinic patient portal', 620, 640, c1.at(1, 0.4), 18, PAPER);
  const rv = v.pop(v.put(g1, P('person'), 900, 600, 0.6), c1.at(1, 1.6));
  v.pop(v.put(g1, P('magnifier'), 820, 500, 0.35), c1.at(1, 2.2));
  v.text(g1, 'independent firm', 900, 640, c1.at(1, 2), 16, GOLD);
  // breach later: the records protect them
  v.pop(v.put(g1, P('warn'), 1090, 360, 0.4), c1.at(2, 0.4));
  const rec = v.pop(v.put(g1, clip('DUE DILIGENCE'), 1120, 560, 0.6), c1.at(2, 1.8));
  v.pop(v.put(g1, P('law'), 1200, 400, 0.4), c1.at(2, 4.4));
  v.pop(v.put(g1, K.chip('took reasonable care', 'good', 17), 1090, 680), c1.at(2, 5));

  // ---------- Independent review ----------
  const c2 = C.chapter(2, { heading: 'Independent review: fresh eyes' });
  const g2 = c2.g;
  const pl2 = v.pop(v.put(g2, plan, 760, 440, 0.9), c2.at(0, 0.3));
  const dev = v.pop(v.put(g2, P('staff'), 500, 640, 0.7), c2.at(0, 1));
  v.text(g2, 'built it', 500, 680, c2.at(0, 1.2), 16, '#a3bbd0');
  const ex = v.pop(v.put(g2, P('person') + `<g transform="translate(0 -128)">${hat(STONE)}</g>`, 1150, 640, 0.7), c2.at(0, 2.2));
  v.walk(ex, c2.at(0, 2.6), -120, null, 1.2);
  v.text(g2, 'outside expert', 1030, 680, c2.at(0, 3.6), 16, GOLD);
  // fresh eyes find problems the builder missed
  const flaws = [[640, 400], [860, 380], [700, 500]];
  flaws.forEach(([x, y], i) => { const r = v.put(g2, `<circle r="26" fill="none" stroke="${RED}" stroke-width="5"/>`, x, y); v.pop(r, c2.at(1, 0.6 + i * 0.4)); });
  v.pop(v.put(g2, K.chip('no bias: not their own work', 'acc', 18), 760, 230), c2.at(1, 2));
  v.bubble(g2, 'latest threats? I know them', 1030, 520, c2.at(2, 0.2), c2.at(3, 0), 'good', 16);
  // cost to fix: paper vs built
  const bars = v.put(g2, `<rect x="-20" y="-40" width="40" height="40" fill="${GOOD}"/><rect x="60" y="-200" width="40" height="200" fill="${RED}"/><path d="M-50 0 H130" stroke="${PAPER}" stroke-width="3"/><text x="0" y="24" text-anchor="middle" ${F} font-size="15" fill="${PAPER}">on paper</text><text x="80" y="24" text-anchor="middle" ${F} font-size="15" fill="${PAPER}">after</text><text x="40" y="-220" text-anchor="middle" ${F} font-size="16" fill="${GOLD}">cost to fix</text>`, 1180, 330);
  v.pop(bars, c2.at(3, 1.4));

  // ---------- Certification ----------
  const c3 = C.chapter(3, { heading: 'Certification: tested and passed' });
  const g3 = c3.g;
  const intro3 = v.pop(v.put(g3, P('certificate'), 805, 300, 0.8), c3.at(0, 0.2));
  const trust = v.pop(v.put(g3, K.chip('builds trust · wins contracts', 'good', 20), 805, 430), c3.at(0, 3.4));
  v.hide(intro3, c3.at(1, 0)); v.hide(trust, c3.at(1, 0));
  const certs = [['ISO 27001', 'international', STONE, 'whole organisation', 1], ['CYBER ESS.', 'UK · NCSC', GOOD, 'basics: firewalls', 2], ['PCI DSS', 'payment cards', GOLD, 'card data', 3]];
  certs.forEach(([t, sub, col, what, li], i) => {
    const x = 500 + i * 305;
    const b = v.pop(v.put(g3, badge(t, sub, col), x, 340), c3.at(li, 0.2));
    v.spin(b, c3.at(li, 0.2), 360, 0.8);
    v.pop(v.put(g3, K.chip(what, 'acc', 17), x, 470), c3.at(li, 1.8));
  });
  v.pop(v.put(g3, P('building'), 500, 640, 0.32), c3.at(1, 3));
  v.pop(v.put(g3, P('shield'), 805, 600, 0.45), c3.at(2, 3));
  v.pop(v.put(g3, P('keycard'), 1110, 600, 0.5), c3.at(3, 2));

  // ---------- Penetration testing ----------
  const c4 = C.chapter(4, { heading: 'Penetration testing: an authorised attack' });
  const g4 = c4.g;
  const fort = v.pop(v.put(g4, P('server'), 1050, 520, 0.8), c4.at(0, 0.2));
  v.pop(v.put(g4, P('wall'), 900, 600, 0.45), c4.at(0, 0.3));
  const tester = v.put(g4, P('hacker') + `<g transform="translate(0 -150) scale(.8)">${hat(PAPER)}</g>`, 520, 620, 0.7);
  v.pop(tester, c4.at(0, 1.4));
  v.hide(v.pop(v.put(g4, K.chip('ethical hacker', 'good', 17), 520, 680), c4.at(0, 2)), c4.at(2, 0));
  // scanning ports
  [0, 1, 2, 3, 4].forEach((k) => { const p = v.put(g4, `<rect x="-14" y="-14" width="28" height="28" rx="5" fill="#0c3052" stroke="${STONE}" stroke-width="3"/>`, 1150, 300 + k * 50); v.pop(p, c4.at(1, 0.3 + k * 0.1)); });
  v.draw(g4, 'M600 520 L1130 300', c4.at(1, 0.8), STONE, 3, 0.4, '8 8');
  const scan = v.put(g4, `<rect x="-20" y="-20" width="40" height="40" rx="6" fill="none" stroke="${GOLD}" stroke-width="5"/>`, 1150, 300);
  v.pop(scan, c4.at(1, 0.8)); tl.to(scan, { y: '+=200', duration: 2, ease: 'steps(4)' }, c4.at(1, 1));
  v.bubble(g4, 'v2.1 = known weakness', 820, 330, c4.at(1, 2.4), c4.at(2, 0), 'bad', 16);
  // break in
  v.slide(tester, c4.at(2, 0.2), 380, -40, 0.9);
  v.pop(v.put(g4, K.chip('impact proven', 'bad', 18), 1050, 220), c4.at(2, 1));
  // test people
  v.pop(v.put(g4, P('phish'), 560, 300, 0.5), c4.at(3, 0.4));
  v.pop(v.put(g4, P('door'), 720, 360, 0.4), c4.at(3, 2.4));
  v.pop(v.put(g4, K.chip('phishing · tailgating', 'amb', 16), 640, 410), c4.at(3, 2.8));
  // authorised: a signed permission slip
  const ok = v.put(g4, `<rect x="-120" y="-70" width="240" height="140" rx="10" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><text y="-30" text-anchor="middle" ${A} font-size="26" fill="${INK}">AUTHORISED</text><path d="M-80 30 c20 -30 30 20 50 -6 s30 -10 50 6" stroke="#1e5f8e" stroke-width="4" fill="none"/><path d="M-90 46 H90" stroke="${INK}" stroke-width="2"/>`, 805, 230);
  v.pop(ok, c4.at(4, 0.2));
  v.pop(v.put(g4, K.chip('without it = a crime (CMA)', 'bad', 18), 805, 340), c4.at(4, 2.4));

  // ---------- Kingsway pen test: problem → fix ----------
  const c5 = C.chapter(5, { heading: 'Kingsway pen test: findings and fixes' });
  const g5 = c5.g;
  const fnd = [['laptop', 'Remote Desktop open to the internet', 'close the port / VPN', 0, 3], ['server', 'server software 3 versions old', 'install the update', 1, 4], ['phish', '9 of 40 staff fell for a fake login', 'phishing training', 2, 4.2], ['door', 'tester followed a visitor in', 'door access control', 3, 3]];
  fnd.forEach(([ic, prob, fix, li, d], i) => {
    const y = 200 + i * 135;
    v.pop(v.put(g5, P(ic), 440, y + (ic === 'door' ? 50 : ic === 'server' ? 40 : ic === 'laptop' ? 20 : 0), ic === 'door' ? 0.32 : ic === 'server' ? 0.32 : 0.45), c5.at(li, 0.2));
    v.pop(v.put(g5, K.chip(prob, 'bad', 17), 720, y), c5.at(li, 0.6));
    v.draw(g5, `M900 ${y} h60`, c5.at(li, d), GOOD, 5, 0.3);
    v.pop(v.put(g5, K.chip(fix, 'good', 17), 1110, y), c5.at(li, d + 0.3));
  });

  // ---------- OWASP & reports ----------
  const c6 = C.chapter(6, { heading: 'OWASP Top 10 and the report' });
  const g6 = c6.g;
  const list = v.pop(v.put(g6, clip('TOP 10'), 805, 380, 1.1), c6.at(0, 0.4));
  const lt = v.pop(v.put(g6, K.chip('a baseline checklist for websites', 'acc', 19), 805, 600), c6.at(0, 2.6));
  v.hide(list, c6.at(1, 0)); v.hide(lt, c6.at(1, 0));
  const exec = v.pop(v.put(g6, report('EXECUTIVE SUMMARY', '#1e5f8e', false), 600, 330, 0.9), c6.at(1, 1.6));
  const tech = v.pop(v.put(g6, report('TECHNICAL FINDINGS', '#7a1f2b', true), 1010, 330, 0.9), c6.at(1, 3.8));
  v.pop(v.put(g6, P('boss'), 520, 640, 0.5), c6.at(1, 2.6)); v.text(g6, 'directors', 600, 650, c6.at(1, 2.8), 16, '#a3bbd0');
  v.pop(v.put(g6, P('staff'), 930, 640, 0.5), c6.at(1, 5.4)); v.text(g6, 'IT team', 1010, 650, c6.at(1, 5.6), 16, '#a3bbd0');
  v.pop(v.put(g6, K.chip('plain English', 'acc', 16), 650, 520), c6.at(2, 0.2));
  v.pop(v.put(g6, K.chip('evidence + severity', 'bad', 16), 1060, 520), c6.at(2, 2.4));
  v.pop(v.put(g6, K.chip('business impact + costs', 'acc', 16), 650, 570), c6.at(3, 0.2));
  v.pop(v.put(g6, K.chip('step-by-step fixes', 'good', 16), 1060, 570), c6.at(3, 2.4));

  // ---------- Passive risk management ----------
  const c7 = C.chapter(7, { heading: 'Passive risk management' });
  const g7 = c7.g;
  const risk = v.pop(v.put(g7, P('bomb'), 805, 260, 0.5), c7.at(0, 0.4));
  v.pop(v.put(g7, K.chip('can\'t manage every risk yourself', 'amb', 18), 805, 360), c7.at(0, 1.2));
  const opts = [['TRANSFER', 'pay a third party', P('cloud'), 1, 0.45], ['AVOID', 'stop the activity', P('keycard'), 2, 0.6], ['ACCEPT', 'fixing costs more than the loss', P('coin'), 3, 0.55]];
  opts.forEach(([t, sub, m, li, s], i) => {
    const x = 500 + i * 305;
    v.pop(v.put(g7, `<rect x="-140" y="-120" width="280" height="240" rx="16" fill="#0f3557" stroke="${STONE}" stroke-width="3"/>`, x, 560), c7.at(li, 0));
    v.pop(v.put(g7, K.chip(t, 'acc', 20), x, 460), c7.at(li, 0.2));
    v.pop(v.put(g7, m, x, 550, s), c7.at(li, 0.4));
    v.text(g7, sub, x, 630, c7.at(li, 0.8), 17, PAPER, 22);
  });
  v.slide(risk, c7.at(1, 2), -305, 160, 0.8); v.hide(risk, c7.at(1, 3));
  v.pop(v.put(g7, K.cross(18), 850, 520), c7.at(2, 3));
  v.text(g7, 'school website hosted', 500, 680, c7.at(1, 3.4), 15, GOLD);
  v.text(g7, 'no card details stored', 805, 680, c7.at(2, 3.4), 15, GOLD);
  v.text(g7, 'live with it', 1110, 680, c7.at(3, 2.4), 15, GOLD);

  // ---------- Exam tip ----------
  C.chapter(8, S[8]);
};
