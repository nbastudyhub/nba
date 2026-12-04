/* Lesson 3 - Hacking: hand-made scenes. */
StudyVideo.scenes['lesson-3-a1-2-2-hacking'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const vault = `<rect x="-120" y="-120" width="240" height="240" rx="16" fill="#1e5f8e" stroke="${INK}" stroke-width="6"/><circle r="56" fill="#123c60" stroke="${INK}" stroke-width="5"/><path d="M0 -40 V40 M-40 0 H40" stroke="${STONE}" stroke-width="8" stroke-linecap="round"/><rect x="96" y="-40" width="22" height="80" rx="6" fill="${INK}"/>`;
  const site = (title, col = '#629cc3') => `<rect x="-200" y="-140" width="400" height="280" rx="12" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><rect x="-200" y="-140" width="400" height="40" rx="12" fill="#a3bbd0" stroke="${INK}" stroke-width="5"/><rect x="-170" y="-80" width="340" height="80" rx="8" fill="${col}"/><text class="t" y="-30" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="30" fill="${PAPER}">${title}</text>` + [0, 1, 2].map((i) => `<rect x="-170" y="${20 + i * 30}" width="${300 - i * 50}" height="12" rx="6" fill="#a3bbd0"/>`).join('');
  const flag = (col, sym) => `<rect x="-60" y="-40" width="120" height="80" rx="6" fill="${col}" stroke="${INK}" stroke-width="4"/><text y="14" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="36" fill="${PAPER}">${sym}</text><path d="M-60 -40 V110" stroke="${INK}" stroke-width="6"/>`;

  // ---------- Intro ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, `<text font-family="Anton, Impact, sans-serif" font-size="40" fill="#a3bbd0">*cough*</text>`, 900, 300), c0.at(1, 1.3));
  const nope = v.put(c0.g, K.cross(26), 960, 290); v.pop(nope, c0.at(1, 2)); v.hide(nope, c0.at(2, 0));
  v.pop(v.put(c0.g, P('hacker'), 1120, 640, 0.8), c0.at(1, 2.4));

  // ---------- What is hacking? A hacker picks the lock on a vault ----------
  const c1 = C.chapter(1, { heading: 'Hacking = unauthorised access' });
  const g1 = c1.g;
  const vt = v.pop(v.put(g1, vault, 1000, 420), c1.at(0, 0));
  v.text(g1, 'system · network · data', 1000, 580, c1.at(0, 0.4), 20, '#a3bbd0');
  const hk = v.put(g1, P('hacker'), 520, 560, 0.9);
  v.pop(hk, c1.at(0, 0.6)); v.walk(hk, c1.at(0, 1.2), 200, null, 1.4);
  const pick = v.put(g1, `<path d="M0 0 H60 l10 -10" stroke="#a3bbd0" stroke-width="6" fill="none" stroke-linecap="round"/>`, 820, 440);
  v.pop(pick, c1.at(0, 2.6)); tl.to(pick, { rotation: 20, duration: 0.15, yoyo: true, repeat: 5, transformOrigin: '0% 50%' }, c1.at(0, 2.8));
  v.spin(vt, c1.at(0, 3.8), 0);
  v.hide(v.pop(v.put(g1, K.chip('no permission!', 'bad', 20), 720, 300), c1.at(0, 3.2)), c1.at(2, 0));
  ['steal', 'disrupt', 'change', 'take control'].forEach((t, i) => v.hide(v.pop(v.put(g1, K.chip(t, 'bad', 20), 1000 + [-130, 130, -130, 130][i], 220 + [0, 0, 400, 400][i]), c1.at(1, 0.3 + i * 0.8)), c1.at(3, 0)));
  v.hide(hk, c1.at(2, 0)); v.hide(pick, c1.at(2, 0));
  [['building', 470, 0.5], ['house', 640, 0.5], ['person', 760, 0.9]].forEach(([n, x, s], i) => v.pop(v.put(g1, P(n), x, 640, s), c1.at(2, 0.3 + i * 0.5)));
  v.pop(v.put(g1, K.chip('Equifax, 2017', 'bad', 24), 620, 200), c1.at(3, 0));
  v.count(g1, 620, 290, 0, 147, c1.at(3, 0.6), c1.at(3, 3.4), (n) => Math.round(n) + ' million people', 34, RED);

  // ---------- Data theft: copy vs remove ----------
  const c2 = C.chapter(2, { heading: 'Data theft: copy it, or take it' });
  const g2 = c2.g;
  const db = v.pop(v.put(g2, P('database'), 560, 440, 1.2), c2.at(0, 0));
  const thief = v.pop(v.put(g2, P('hacker'), 1100, 600, 0.9), c2.at(0, 0.4));
  // copy: a ghost copy slides out, the original stays
  const ghost = v.put(g2, P('database'), 560, 440, 1.2);
  tl.fromTo(ghost, { autoAlpha: 0 }, { autoAlpha: 0.6, duration: 0.3 }, c2.at(1, 0.3));
  v.slide(ghost, c2.at(1, 0.5), 400, 40, 1.2); tl.to(ghost, { scale: 0.5, duration: 1.2, transformOrigin: '50% 50%' }, c2.at(1, 0.5));
  v.bubble(g2, 'all fine here!', 470, 300, c2.at(1, 1.6), c2.at(2, 0), 'plain', 20);
  v.hide(ghost, c2.at(2, 0));
  // remove: the original itself is dragged away
  v.slide(db, c2.at(2, 0.2), 460, 80, 1.4, 'power2.in'); tl.to(db, { scale: 0.5, autoAlpha: 0, duration: 1.4 }, c2.at(2, 0.2));
  v.pop(v.put(g2, `<rect x="-90" y="-60" width="180" height="120" rx="10" fill="none" stroke="${RED}" stroke-width="5" stroke-dasharray="12 10"/>`, 560, 440), c2.at(2, 1.2));
  v.text(g2, 'GONE', 560, 450, c2.at(2, 1.4), 34, RED);
  v.pop(v.put(g2, P('coin'), 1000, 380, 0.6), c2.at(3, 0.4));
  v.text(g2, 'sold', 1000, 450, c2.at(3, 0.6), 20, GOLD);
  v.bubble(g2, 'pay, or I publish it', 1110, 460, c2.at(3, 2.4), null, 'bad', 20);

  // ---------- Data tampering: back end vs front end ----------
  const c3 = C.chapter(3, { heading: 'Data tampering: changing the data' });
  const g3 = c3.g;
  v.draw(g3, 'M805 130 V690', c3.at(1, 0), '#2c5a80', 4, 0.6);
  v.pop(v.put(g3, K.chip('BACK END', 'bad', 24), 580, 150), c3.at(1, 0.2));
  v.pop(v.put(g3, K.chip('FRONT END', 'bad', 24), 1040, 150), c3.at(1, 2.2));
  // back end: a pay row in a database changes
  v.pop(v.put(g3, K.card(380, 260, ''), 580, 420), c3.at(1, 0.5));
  [['Alex', '£1,850'], ['Sam', '£1,920'], ['Hacker', '£1,700']].forEach(([n, pay], i) => {
    const y = 340 + i * 70;
    v.show(v.put(g3, `<text x="-150" y="8" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="24" fill="${PAPER}">${n}</text>`, 580, y), c3.at(1, 0.7 + i * 0.2), 8);
    if (i < 2) v.show(v.put(g3, `<text x="150" y="8" text-anchor="end" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="24" fill="${PAPER}">${pay}</text>`, 580, y), c3.at(1, 0.7 + i * 0.2), 8);
  });
  v.count(g3, 680, 480, 1700, 99999, c3.at(2, 0.5), c3.at(2, 2.4), (n) => '£' + Math.round(n).toLocaleString('en-GB'), 24, RED);
  // front end: a website is defaced
  const page = v.pop(v.put(g3, site('CITY BAKERY'), 1040, 420, 0.95), c3.at(1, 2.4));
  const tag = v.put(g3, `<text text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="46" fill="${RED}" transform="rotate(-12)">HACKED!</text>`, 1030, 440);
  tl.fromTo(tag, { autoAlpha: 0, scale: 3 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)', transformOrigin: '50% 50%' }, c3.at(3, 0.6));
  v.bubble(g3, 'pay to get it back', 1040, 270, c3.at(3, 2.2), null, 'bad', 18);

  // ---------- DoS and DDoS ----------
  const c4 = C.chapter(4, { heading: 'Denial of service: flood it till it falls over' });
  const g4 = c4.g;
  const srv = v.pop(v.put(g4, P('server'), 1100, 560, 1), c4.at(0, 0));
  const load = v.put(g4, `<rect x="-80" y="-12" width="160" height="24" rx="8" fill="#0c3052" stroke="${INK}" stroke-width="3"/><rect class="f" x="-78" y="-10" width="10" height="20" rx="6" fill="${GOOD}"/>`, 1100, 340);
  v.pop(load, c4.at(0, 0.3));
  tl.to(load.querySelector('.f'), { attr: { width: 156, fill: RED }, duration: 3 }, c4.at(0, 0.8));
  const one = v.pop(v.put(g4, P('hacker'), 520, 560, 0.9), c4.at(1, 0));
  v.stream(g4, 'request', 'bad', 600, 470, 1020, 470, c4.at(0, 0.6), c4.at(2, 0), 0.35);
  v.hide(v.pop(v.put(g4, K.chip('DoS: ONE machine', 'plain', 22), 520, 340), c4.at(1, 0.3)), c4.at(2, 0));
  v.hide(one, c4.at(2, 0));
  const zom = [];
  for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) zom.push([440 + k * 150, 250 + r * 150]);
  zom.forEach(([x, y], i) => v.pop(v.put(g4, P('bot'), x, y, 0.55), c4.at(2, 0.4 + i * 0.12)));
  v.pop(v.put(g4, K.chip('DDoS: a botnet of zombies', 'bad', 22), 590, 140), c4.at(2, 0.4));
  zom.forEach(([x, y], i) => v.stream(g4, '', 'bad', x + 40, y, 1030, 480 + (i % 3) * 30 - 30, c4.at(3, (i % 3) * 0.15), c4.end(4) + 0.6, 0.5 + (i % 4) * 0.1));
  v.shake(srv, c4.at(3, 0.8), 14);
  v.pop(v.put(g4, K.cross(32), 1100, 560), c4.at(3, 2.4));
  v.pop(v.put(g4, P('magnifier'), 1150, 250, 0.6), c4.at(4, 1.6));
  v.bubble(g4, 'which one?!', 1150, 180, c4.at(4, 2.4), null, 'plain', 20);

  // ---------- DoS vs DDoS: a firewall blocks one, but not many ----------
  const c5 = C.chapter(5, { heading: 'DoS vs DDoS' });
  const g5 = c5.g;
  v.draw(g5, 'M805 130 V690', c5.at(0, 0), '#2c5a80', 4, 0.6);
  v.pop(v.put(g5, K.chip('DoS', 'acc', 28), 580, 150), c5.at(0, 0.2));
  v.pop(v.put(g5, K.chip('DDoS', 'bad', 28), 1040, 150), c5.at(0, 1.4));
  v.pop(v.put(g5, P('hacker'), 450, 470, 0.6), c5.at(0, 0.4));
  [[920, 260], [920, 400], [920, 540], [1000, 330], [1000, 470]].forEach(([x, y], i) => v.pop(v.put(g5, P('bot'), x, y, 0.4), c5.at(0, 1.6 + i * 0.15)));
  v.pop(v.put(g5, P('wall'), 600, 470, 0.6), c5.at(1, 0.2));
  v.pop(v.put(g5, K.tick(22), 600, 330), c5.at(1, 1.6));
  v.text(g5, 'one source: blocked', 580, 600, c5.at(1, 1.8), 20, GOOD);
  v.pop(v.put(g5, P('magnifier'), 540, 390, 0.5), c5.at(2, 0.2));
  v.text(g5, 'easy to trace', 580, 640, c5.at(2, 0.5), 20, GOOD);
  v.pop(v.put(g5, K.cross(22), 1140, 330), c5.at(2, 1.6));
  v.text(g5, 'hard to block or trace', 1040, 640, c5.at(2, 1.8), 20, RED);
  v.count(g5, 580, 250, 0, 10, c5.at(3, 0.3), c5.at(3, 2), (n) => Math.round(n) + ' GB/s', 30, PAPER);
  v.count(g5, 1060, 250, 0, 900, c5.at(3, 0.3), c5.at(3, 2.6), (n) => Math.round(n) + ' GB/s', 30, RED);

  // ---------- Browser hijacking & cyber warfare ----------
  const c6 = C.chapter(6, { heading: 'Cyber warfare: countries hacking countries' });
  const g6 = c6.g;
  const bw = v.group(g6);
  v.put(bw, site('SAVED PASSWORDS', '#3f7aa3'), 805, 420);
  tl.fromTo(bw, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c6.at(0, 0));
  ['bank ●●●●●', 'shop ●●●●●'].forEach((t, i) => { const p = v.put(bw, K.packet(t, 'bad'), 805, 450 + i * 40); v.pop(p, c6.at(0, 1 + i * 0.4)); v.slide(p, c6.at(0, 2.4 + i * 0.3), 380, -200, 0.9); });
  v.hide(bw, c6.at(1, 0));
  const fA = v.pop(v.put(g6, flag('#3f7aa3', '★'), 470, 430), c6.at(1, 0.2));
  const fB = v.pop(v.put(g6, flag('#a5533a', '▲'), 1140, 430), c6.at(1, 0.6));
  v.draw(g6, 'M560 400 Q 805 220 1060 400', c6.at(1, 1.4), RED, 5, 1, '14 10');
  [['eye', 'Espionage', 2], ['bomb', 'Sabotage', 3], ['coin', 'Economic', 4], ['gear', 'Infrastructure', 5]].forEach(([ic, t, li]) => {
    const el = v.put(g6, P(ic), 805, 520, 0.7);
    v.pop(el, c6.at(li, 0.1));
    const lab = v.pop(v.put(g6, K.chip(t, 'bad', 24), 805, 640), c6.at(li, 0.2));
    if (li < 5) { v.hide(el, c6.at(li + 1, 0)); v.hide(lab, c6.at(li + 1, 0)); }
  });
  v.pop(v.put(g6, `<path d="M-50 0 h100" stroke="${GOLD}" stroke-width="8"/>` + [-30, 0, 30].map((x) => `<path d="M${x} -30 v60" stroke="${INK}" stroke-width="6"/>`).join(''), 1140, 300), c6.at(5, 1.2));
  v.blink(fB, c6.at(5, 1.4), 4);

  // ---------- Consequences ----------
  const c7 = C.chapter(7, { heading: 'Who gets hurt?' });
  const g7 = c7.g;
  [['building', 'Businesses', ['lost sales', 'lost trust', 'fines'], 1], ['law', 'Governments', ['secrets stolen', 'services down'], 2], ['person', 'Individuals', ['money stolen', 'identity theft'], 3]].forEach(([ic, t, hurts, li], i) => {
    const x = 500 + i * 300;
    v.pop(v.put(g7, P(ic), x, ic === 'building' ? 440 : 380, ic === 'building' ? 0.6 : 0.8), c7.at(li, 0));
    v.pop(v.put(g7, K.chip(t, 'acc', 22), x, 480), c7.at(li, 0.2));
    hurts.forEach((h, k) => v.pop(v.put(g7, K.chip(h, 'bad', 18), x, 540 + k * 50), c7.at(li, 0.8 + k * 0.6)));
  });

  // ---------- Exam tip ----------
  C.chapter(8, S[8]);
};
