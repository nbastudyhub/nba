/* Lesson 7 - Impact of a Credible Threat: hand-made scenes. */
StudyVideo.scenes['lesson-7-a1-3-impact-of-credible-threat'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const plane = `<path d="M-120 0 C-120 -16 -100 -22 -60 -22 H90 C110 -22 130 -10 140 0 C130 10 110 16 90 16 H-60 C-100 16 -120 10 -120 0 Z" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><path d="M-10 -20 L-60 -80 H-30 L30 -20 Z M-10 14 L-60 70 H-30 L30 14 Z M-110 -16 L-130 -56 H-110 L-80 -18 Z" fill="#3f7aa3" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` + [0, 1, 2, 3, 4].map((i) => `<circle cx="${-40 + i * 26}" cy="-4" r="5" fill="#3f7aa3"/>`).join('');
  const pizza = `<circle r="46" fill="#e8b765" stroke="${INK}" stroke-width="5"/><circle r="38" fill="#e05a3a"/>` + [[-16, -12], [14, -18], [18, 12], [-12, 18], [0, 0]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#7a1f2b"/>`).join('');
  const conveyor = `<rect x="-240" y="-20" width="480" height="40" rx="20" fill="#20262e" stroke="${INK}" stroke-width="5"/>` + [-200, -120, -40, 40, 120, 200].map((x) => `<circle cx="${x}" cy="0" r="12" fill="#a3bbd0"/>`).join('');
  const star = (f) => `<path d="M0 -18 L5 -6 L18 -6 L8 2 L12 15 L0 7 L-12 15 L-8 2 L-18 -6 L-5 -6 Z" fill="${f ? GOLD : '#2c5a80'}" stroke="${INK}" stroke-width="2"/>`;

  // ---------- Intro ----------
  const c0 = C.chapter(0, S[0]);
  [0, 1, 2].forEach((i) => { const c = v.put(c0.g, `<path d="M0 0 l30 40 l-20 30 l26 40" stroke="${RED}" stroke-width="5" fill="none"/>`, 1000 + i * 90, 380 + (i % 2) * 40); v.draw(c0.g, `M${1000 + i * 90} ${380 + (i % 2) * 40} l30 40 l-20 30 l26 40`, c0.at(1, 1.6 + i * 0.3), RED, 5, 0.4); c.remove(); });
  v.hop(c0.at(1, 2)); v.mood(c0.at(1, 1.8), 'worried'); v.mood(c0.at(2, 0), 'happy');

  // ---------- Credible threat: a storm cloud that's really on its way ----------
  const c1 = C.chapter(1, { heading: 'Credible threat = a REALISTIC risk' });
  const g1 = c1.g;
  v.pop(v.put(g1, P('building'), 805, 640, 0.9), c1.at(0, 0));
  const cloud = v.put(g1, P('cloud'), 1300, 220, 1);
  tl.to(cloud.querySelector('path'), { attr: { fill: '#3f4d5c' }, duration: 0.1 }, c1.at(0, 0));
  v.slide(cloud, c1.at(0, 0.3), -500, 0, 3);
  const zap = v.put(g1, `<path d="M10 -40 L-16 6 H4 L-6 44 L22 -8 H2 Z" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>`, 820, 330, 1.4);
  v.pop(zap, c1.at(1, 0.4)); v.blink(zap, c1.at(1, 0.8), 3);
  ['can\'t operate', 'money lost', 'trust lost', 'ideas stolen'].forEach((t, i) => v.pop(v.put(g1, K.chip(t, 'bad', 20), [520, 1090, 520, 1090][i], [380, 380, 560, 560][i]), c1.at(2, 0.4 + i * 0.6)));

  // ---------- The four types of loss: four rooms of one company go wrong ----------
  const c2 = C.chapter(2, { heading: 'The four types of loss' });
  const g2 = c2.g;
  const cell = (x, y) => v.put(g2, `<rect x="-210" y="-130" width="420" height="260" rx="16" fill="#0f3557" stroke="#2c5a80" stroke-width="3"/>`, x, y);
  const sp = [[590, 260], [1020, 260], [590, 560], [1020, 560]];
  sp.forEach(([x, y], i) => v.pop(cell(x, y), c2.at(0, 0.2 + i * 0.15)));
  // operational: a gear grinds to a halt
  v.pop(v.put(g2, K.chip('OPERATIONAL', 'bad', 20), sp[0][0], sp[0][1] - 100), c2.at(1, 0));
  const gr = v.pop(v.put(g2, P('gear'), sp[0][0], sp[0][1] + 20, 0.8), c2.at(1, 0.1));
  tl.to(gr, { rotation: 300, duration: 2, ease: 'power3.out', transformOrigin: '50% 50%' }, c2.at(1, 0.2));
  v.pop(v.put(g2, K.cross(20), sp[0][0] + 60, sp[0][1] - 20), c2.at(1, 2));
  // financial: coins fall out of a wallet
  v.pop(v.put(g2, K.chip('FINANCIAL', 'bad', 20), sp[1][0], sp[1][1] - 100), c2.at(2, 0));
  [0, 1, 2].forEach((i) => { const cn = v.put(g2, P('coin'), sp[1][0] - 60 + i * 60, sp[1][1], 0.4); v.pop(cn, c2.at(2, 0.1)); tl.to(cn, { y: 90, autoAlpha: 0, duration: 0.8, ease: 'power2.in' }, c2.at(2, 0.6 + i * 0.2)); });
  // reputational: a 5-star rating drops
  v.pop(v.put(g2, K.chip('REPUTATIONAL', 'bad', 20), sp[2][0], sp[2][1] - 100), c2.at(3, 0));
  const stars = [0, 1, 2, 3, 4].map((i) => v.pop(v.put(g2, star(true), sp[2][0] - 100 + i * 50, sp[2][1] + 10, 1.2), c2.at(3, 0.1)));
  stars.slice(1).forEach((s, i) => { const off = v.put(g2, star(false), sp[2][0] - 50 + i * 50, sp[2][1] + 10, 1.2); tl.fromTo(off, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, c2.at(3, 0.8 + (3 - i) * 0.2)); });
  // IP: a design blueprint walks off
  v.pop(v.put(g2, K.chip('INTELLECTUAL PROPERTY', 'bad', 20), sp[3][0], sp[3][1] - 100), c2.at(4, 0));
  const bp = v.pop(v.put(g2, `<rect x="-60" y="-44" width="120" height="88" rx="6" fill="#3f7aa3" stroke="${PAPER}" stroke-width="3"/><path d="M-40 20 L-10 -20 L20 10 L40 -24" stroke="${PAPER}" stroke-width="3" fill="none"/>`, sp[3][0] - 60, sp[3][1] + 20, 0.9), c2.at(4, 0.1));
  const th = v.pop(v.put(g2, P('hacker'), sp[3][0] + 110, sp[3][1] + 110, 0.45), c2.at(4, 0.6));
  v.slide(bp, c2.at(4, 1.4), 150, 30, 0.8);

  // ---------- Operational loss: a factory line stops ----------
  const c3 = C.chapter(3, { heading: "Operational loss: can't work" });
  const g3 = c3.g;
  v.pop(v.put(g3, conveyor, 760, 620), c3.at(0, 0));
  const boxes = [0, 1, 2, 3].map((i) => { const b = v.put(g3, `<rect x="-30" y="-50" width="60" height="50" rx="4" fill="#c9a26b" stroke="${INK}" stroke-width="4"/>`, 520 + i * 110, 600); v.pop(b, c3.at(0, 0.3 + i * 0.1)); tl.to(b, { x: 110, duration: 1.2, ease: 'none', repeat: 2 }, c3.at(0, 0.6)); return b; });
  const ctl = v.pop(v.put(g3, `<rect x="-60" y="-80" width="120" height="160" rx="10" fill="#1e5f8e" stroke="${INK}" stroke-width="5"/><rect class="sc" x="-44" y="-62" width="88" height="56" rx="4" fill="${GOOD}"/>`, 1110, 560), c3.at(1, 0));
  tl.to(ctl.querySelector('.sc'), { attr: { fill: RED }, duration: 0.2 }, c3.at(1, 1.2));
  v.pop(v.put(g3, K.chip('PRODUCTION STOPPED', 'bad', 22), 760, 470), c3.at(1, 1.4));
  v.pop(v.put(g3, `<rect x="-130" y="-80" width="260" height="160" rx="10" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><text y="-10" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="30" fill="${INK}">503</text><text y="30" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="18" fill="${INK}">Service unavailable</text>`, 600, 260), c3.at(2, 0));
  v.pop(v.put(g3, P('worried'), 1000, 360, 0.7), c3.at(3, 0));
  v.pop(v.put(g3, P('database'), 1150, 260, 0.6), c3.at(3, 0.4));
  v.pop(v.put(g3, K.padlock(false, RED), 1150, 260, 0.35), c3.at(3, 0.9));
  v.count(g3, 805, 160, 0, 30000, c3.at(3, 2), c3.end(3), (n) => '£' + Math.round(n).toLocaleString('en-GB') + ' per hour lost', 30, RED);

  // ---------- Financial loss: three bills arrive ----------
  const c4 = C.chapter(4, { heading: 'Financial loss: three kinds' });
  const g4 = c4.g;
  const bill = (title, lines, x, li) => {
    const b = v.put(g4, `<rect x="-140" y="-170" width="280" height="340" rx="10" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><rect x="-140" y="-170" width="280" height="56" rx="10" fill="${RED}"/><text y="-134" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="24" fill="${PAPER}">${title}</text>` + lines.map((l, i) => `<text x="-118" y="${-70 + i * 48}" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="19" fill="${INK}">• ${l}</text>`).join(''), x, 420);
    tl.fromTo(b, { autoAlpha: 0, y: -300, rotation: -8, transformOrigin: '50% 50%' }, { autoAlpha: 1, y: 0, rotation: [-4, 2, -2][li - 1], duration: 0.7, ease: 'bounce.out' }, c4.at(li, 0));
  };
  bill('ORGANISATIONAL', ['cash flow problems', 'lost profit', 'insurance costs up'], 520, 1);
  bill('COMPENSATION', ['refunds', 'payments to', 'affected customers'], 810, 2);
  bill('LEGAL LIABILITY', ['ICO fines', 'investigations', 'legal fees'], 1100, 3);
  v.pop(v.put(g4, P('law'), 1100, 640, 0.6), c4.at(3, 1.2));

  // ---------- Reputational & IP loss ----------
  const c5 = C.chapter(5, { heading: 'The harder losses' });
  const g5 = c5.g;
  const phone = v.pop(v.put(g5, `<rect x="-130" y="-200" width="260" height="400" rx="26" fill="#0c1a2a" stroke="${INK}" stroke-width="6"/><rect x="-116" y="-184" width="232" height="368" rx="16" fill="#0f3557"/>`, 600, 420), c5.at(0, 0));
  [['1/5  never again', 0.3], ['1/5  stole my data!', 1.3], ['1/5  avoid!!', 2.3]].forEach(([t, d], i) => { const r = v.put(g5, `<rect x="-104" y="-28" width="208" height="56" rx="10" fill="${PAPER}"/><text x="-92" y="6" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="16" fill="${INK}">${t}</text>`, 600, 300 + i * 80); tl.fromTo(r, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.4 }, c5.at(0, d)); });
  const trust = v.pop(v.put(g5, `<path d="M0 60 C-90 0 -70 -70 0 -36 C70 -70 90 0 0 60 Z" fill="${RED}" stroke="${INK}" stroke-width="5"/>`, 1000, 300), c5.at(1, 0));
  v.draw(g5, 'M1000 250 l-14 40 l18 20 l-14 40', c5.at(1, 0.6), INK, 6, 0.4);
  v.count(g5, 1000, 420, 0, 5, c5.at(1, 2), c5.at(1, 4), (n) => 'rebuild: ' + Math.round(n) + ' years', 26, '#a3bbd0');
  const bp5 = v.pop(v.put(g5, `<rect x="-90" y="-60" width="180" height="120" rx="6" fill="#3f7aa3" stroke="${PAPER}" stroke-width="3"/><path d="M-60 30 L-20 -30 L20 10 L60 -40" stroke="${PAPER}" stroke-width="4" fill="none"/><text y="44" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="14" fill="${PAPER}">NEW PRODUCT</text>`, 1000, 580, 0.9), c5.at(2, 0));
  v.text(g5, 'TOP SECRET', 1000, 680, c5.at(2, 0.2), 18, GOLD);
  const rival = v.pop(v.put(g5, P('boss'), 1150, 640, 0.6), c5.at(2, 2.4));
  v.slide(bp5, c5.at(2, 3), 110, -40, 0.8);
  v.bubble(g5, "we'll copy it!", 1150, 470, c5.at(2, 3.6), null, 'bad', 18);

  // ---------- British Airways ----------
  const c6 = C.chapter(6, { heading: 'British Airways, 2018' });
  const g6 = c6.g;
  const pl = v.put(g6, plane, 380, 240, 1.2);
  tl.fromTo(pl, { autoAlpha: 0, x: -200 }, { autoAlpha: 1, x: 420, duration: 3, ease: 'power1.out' }, c6.at(0, 0));
  v.count(g6, 805, 380, 0, 400000, c6.at(0, 1), c6.at(0, 4.5), (n) => Math.round(n).toLocaleString('en-GB') + ' customers', 40, RED);
  const tiles = [['gear', 'Operational', 'bookings disrupted', 1], ['coin', 'Financial', '£20m ICO fine', 2], ['news', 'Reputational', 'headlines everywhere', 3], ['file', 'IP', 'security info exposed', 4]];
  tiles.forEach(([ic, t, sub, li], i) => {
    const x = 480 + i * 220;
    v.pop(v.put(g6, `<rect x="-100" y="-90" width="200" height="180" rx="14" fill="#0f3557" stroke="${RED}" stroke-width="3"/>`, x, 560), c6.at(li, 0));
    v.pop(v.put(g6, P(ic), x, 535, 0.5), c6.at(li, 0.2));
    v.text(g6, t, x, 600, c6.at(li, 0.3), 19, PAPER);
    v.text(g6, sub, x, 630, c6.at(li, 0.5), 15, '#ffb3b4', 20);
  });
  v.pop(v.put(g6, K.chip('ALL FOUR from ONE attack', 'bad', 26), 805, 440), c6.at(4, 2.8));

  // ---------- Pizza maths ----------
  const c7 = C.chapter(7, { heading: 'Pizza maths' });
  const g7 = c7.g;
  const counter = v.pop(v.put(g7, `<rect x="-170" y="-60" width="340" height="120" rx="14" fill="#0f3557" stroke="${STONE}" stroke-width="4"/><text y="-20" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="18" fill="#a3bbd0">ORDERS PER MINUTE</text>`, 600, 230), c7.at(0, 0));
  v.count(g7, 600, 270, 0, 100, c7.at(0, 1), c7.at(0, 2.5), (n) => Math.round(n), 44, PAPER);
  v.pop(v.put(g7, `<rect x="-150" y="-60" width="300" height="120" rx="14" fill="#0f3557" stroke="${STONE}" stroke-width="4"/><text y="-20" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="18" fill="#a3bbd0">AVERAGE ORDER</text><text y="34" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="44" fill="${PAPER}">£23</text>`, 1040, 230), c7.at(0, 3));
  const pizzas = [];
  for (let i = 0; i < 10; i++) { const p = v.put(g7, pizza, 470 + i * 75, 450, 0.6); pizzas.push(p); v.pop(p, c7.at(0, 1 + i * 0.12)); }
  v.pop(v.put(g7, P('hacker'), 1220, 520, 0.6), c7.at(1, 0));
  pizzas.forEach((p, i) => tl.to(p, { autoAlpha: 0.12, scale: 0.6, duration: 0.25, transformOrigin: '50% 50%' }, c7.at(1, 0.6 + i * 0.08)));
  v.text(g7, '20 minutes of orders wiped', 805, 540, c7.at(1, 1.2), 22, RED);
  v.pop(v.put(g7, `<text text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="40" fill="${PAPER}">100 × 20 =</text>`, 660, 640), c7.at(2, 0.2));
  v.count(g7, 920, 626, 0, 2000, c7.at(2, 0.6), c7.at(2, 2.4), (n) => Math.round(n).toLocaleString('en-GB') + ' orders', 40, GOLD);
  v.pop(v.put(g7, `<rect x="-300" y="-56" width="600" height="112" rx="18" fill="#3d1a2c" stroke="${RED}" stroke-width="5"/>`, 805, 640), c7.at(3, 0.2));
  v.text(g7, '2,000 × £23 =', 640, 640, c7.at(3, 0.3), 36, PAPER);
  v.count(g7, 930, 626, 0, 46000, c7.at(3, 0.8), c7.at(3, 3), (n) => '£' + Math.round(n).toLocaleString('en-GB'), 46, RED);
  v.mood(c7.at(3, 3.2), 'worried'); v.hop(c7.at(3, 3.4));

  // ---------- Exam tip ----------
  C.chapter(8, S[8]);
};
