/* Lesson 6 - Physical Security: hand-made scenes. */
StudyVideo.scenes['lesson-6-a1-2-5-physical-security'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  // a door seen from the front that can swing open (scaleX on .leaf)
  const doorway = (label) => `<rect x="-80" y="-230" width="160" height="230" fill="#03203C" stroke="${STONE}" stroke-width="6"/><g class="leaf"><rect x="-74" y="-224" width="148" height="224" fill="#1e5f8e" stroke="${INK}" stroke-width="4"/><circle cx="50" cy="-110" r="8" fill="${GOLD}"/></g>`
    + (label ? `<text y="-246" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="20" letter-spacing="2" fill="${PAPER}">${label}</text>` : '');
  const reader = `<rect x="-20" y="-34" width="40" height="68" rx="6" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><circle class="led" cy="-16" r="7" fill="${RED}"/>`;
  const wallSeg = (w) => `<rect x="${-w / 2}" y="-260" width="${w}" height="260" fill="#12406a" stroke="#2c5a80" stroke-width="4"/>`;
  const openDoor = (el, at, back) => { tl.to(el.querySelector('.leaf'), { scaleX: 0.15, duration: 0.4, transformOrigin: '0% 50%' }, at); if (back != null) tl.to(el.querySelector('.leaf'), { scaleX: 1, duration: 0.4, transformOrigin: '0% 50%' }, back); };
  const donut = `<circle r="34" fill="#d9a35b" stroke="${INK}" stroke-width="4"/><circle r="30" fill="#e87ab8"/><circle r="11" fill="#03203C" stroke="${INK}" stroke-width="3"/>` + [[-18, -10], [12, -18], [20, 10], [-8, 20]].map(([x, y]) => `<rect x="${x}" y="${y}" width="8" height="3" rx="1" fill="${PAPER}" transform="rotate(${x * 3} ${x} ${y})"/>`).join('');
  const pizzaBox = `<rect x="-60" y="-30" width="120" height="30" rx="4" fill="#c9a26b" stroke="${INK}" stroke-width="4"/><text y="-9" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="13" fill="${INK}">DONUTS</text>`;

  // ---------- Intro: a hoodie hacker is turned away from the door ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, doorway(''), 1040, 640, 0.6), c0.at(1, 0));
  const hk = v.put(c0.g, P('hacker'), 1300, 640, 0.6);
  v.walk(hk, c0.at(1, 0.3), -150, null, 1.2);
  v.pop(v.put(c0.g, K.cross(20), 1150, 480), c0.at(1, 1.8));
  v.walk(hk, c0.at(1, 2.4), 0, null, 0.9);

  // ---------- What is physical security? ----------
  const c1 = C.chapter(1, { heading: 'Physical security: hands off the hardware' });
  const g1 = c1.g;
  ['access', 'damage', 'theft'].forEach((t, i) => v.pop(v.put(g1, K.chip(t, 'bad', 22), 580 + i * 220, 180), c1.at(0, 1.6 + i * 0.8)));
  v.pop(v.put(g1, wallSeg(520), 805, 640), c1.at(1, 0));
  const sd = v.pop(v.put(g1, doorway('SERVER ROOM'), 805, 640), c1.at(1, 0.2));
  v.pop(v.put(g1, K.padlock(), 905, 520, 0.5), c1.at(1, 1));
  v.pop(v.put(g1, reader, 650, 500), c1.at(2, 0));
  v.pop(v.put(g1, P('camera'), 1000, 420, 0.6), c1.at(2, 0.6));
  v.pop(v.put(g1, P('staff'), 470, 640, 0.75), c1.at(2, 1.2));
  v.pop(v.put(g1, P('fingerprint'), 650, 340, 0.5), c1.at(2, 2.2));
  const cafe = v.group(g1);
  tl.fromTo(cafe, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c1.at(3, 0.8));
  v.put(cafe, `<rect x="-480" y="-280" width="960" height="560" rx="20" fill="#03203C" opacity=".96"/><rect x="-200" y="60" width="400" height="14" rx="4" fill="#a5733a"/><text y="-200" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="30" letter-spacing="3" fill="${GOLD}">CAFÉ</text><path d="M-120 60 v-24 h30 v24 M-104 36 q0 -18 10 -24" stroke="${PAPER}" stroke-width="4" fill="none"/>`, 805, 420);
  const lap = v.put(cafe, P('laptop'), 830, 480, 0.8);
  const thief = v.put(cafe, P('hacker'), 1200, 600, 0.7);
  v.walk(thief, c1.at(3, 1.3), -280, null, 1);
  v.slide(lap, c1.at(3, 2.5), 300, 60, 0.8); v.slide(thief, c1.at(3, 2.5), 0, 0, 0.8);
  v.text(cafe, 'unattended = stolen', 805, 640, c1.at(3, 2.6), 24, RED);

  // ---------- Four ways in: a door gets beaten four ways ----------
  const c2 = C.chapter(2, { heading: 'Four ways attackers get in' });
  const g2 = c2.g;
  const spots = [[560, 370], [1060, 370], [560, 660], [1060, 660]];
  [['Tailgating', 1], ['Forced entry', 2], ['Impersonation', 3], ['Coercion', 4]].forEach(([t, li], i) => {
    const [x, y] = spots[i];
    const d = v.pop(v.put(g2, doorway(''), x, y, 0.55), c2.at(li, 0));
    v.pop(v.put(g2, K.chip(t, 'bad', 18), x, y - 150), c2.at(li, 0.1));
    if (li === 1) { const a = v.pop(v.put(g2, P('staff'), x - 90, y, 0.45), c2.at(li, 0.2)); const b = v.pop(v.put(g2, P('hacker'), x - 150, y, 0.45), c2.at(li, 0.3)); openDoor(d, c2.at(li, 0.8)); v.slide(a, c2.at(li, 1), 90, 0, 0.6); v.slide(b, c2.at(li, 1.3), 120, 0, 0.6); }
    if (li === 2) { const h = v.pop(v.put(g2, P('hacker'), x - 110, y, 0.45), c2.at(li, 0.2)); v.shake(d, c2.at(li, 0.8), 5); tl.to(d.querySelector('.leaf'), { rotation: 18, duration: 0.3, transformOrigin: '0% 100%' }, c2.at(li, 1.6)); v.pop(v.put(g2, `<path d="M-30 -20 l20 10 l-10 10 l24 6" stroke="${GOLD}" stroke-width="4" fill="none"/>`, x, y - 100), c2.at(li, 1.6)); }
    if (li === 3) { v.pop(v.put(g2, P('hacker'), x - 110, y, 0.45), c2.at(li, 0.2)); v.pop(v.put(g2, `<rect x="-22" y="-60" width="44" height="22" rx="5" fill="${PAPER}" stroke="${INK}" stroke-width="3"/><text y="-44" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="11" fill="${INK}">STAFF</text>`, x - 110, y, 0.45), c2.at(li, 1.2)); openDoor(d, c2.at(li, 2)); }
    if (li === 4) { v.pop(v.put(g2, P('worried'), x - 40, y, 0.45), c2.at(li, 0.2)); v.pop(v.put(g2, P('hacker'), x - 140, y, 0.45), c2.at(li, 0.3)); const cn = v.put(g2, P('coin'), x - 130, y - 110, 0.3); v.pop(cn, c2.at(li, 1)); v.slide(cn, c2.at(li, 1.4), 80, 0, 0.6); openDoor(d, c2.at(li, 2.4)); }
  });

  // ---------- The doughnut driver ----------
  const c3 = C.chapter(3, { heading: 'Case study: the doughnut delivery driver' });
  const g3 = c3.g;
  v.pop(v.put(g3, wallSeg(560), 1000, 640), c3.at(0, 0));
  v.pop(v.put(g3, `<text text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="28" letter-spacing="3" fill="${PAPER}">BIG TECH HQ</text>`, 1000, 360), c3.at(0, 0.2));
  const dd = v.pop(v.put(g3, doorway(''), 1000, 640), c3.at(0, 0.3));
  const guard = v.pop(v.put(g3, P('staff'), 1180, 640, 0.8), c3.at(0, 0.5));
  const driver = v.put(g3, P('person'), 380, 640, 0.8);
  const boxes = v.put(g3, pizzaBox + `<g transform="translate(0 -40)">${pizzaBox}</g>`, 380, 560, 0.9);
  v.pop(driver, c3.at(0, 1)); v.pop(boxes, c3.at(0, 1));
  v.walk(driver, c3.at(0, 2.4), 450, null, 2); v.slide(boxes, c3.at(0, 2.4), 450, 0, 2);
  v.bubble(g3, 'Doughnut delivery!', 830, 480, c3.at(0, 4.6), c3.at(1, 0), 'plain', 20);
  openDoor(dd, c3.at(0, 5.2));
  v.bubble(g3, 'come on in!', 1180, 500, c3.at(0, 5.4), c3.at(1, 0), 'plain', 20);
  const lid = v.put(g3, `${donut}`, 830, 470, 0.9); v.pop(lid, c3.at(1, 0.2));
  const cv = v.put(g3, P('file'), 830, 470, 0.4); tl.fromTo(cv, { autoAlpha: 0, y: 0 }, { autoAlpha: 1, y: -90, duration: 0.6, ease: 'back.out(2)' }, c3.at(1, 1.2));
  v.text(g3, 'his CV!', 720, 380, c3.at(1, 1.6), 22, GOLD);
  v.pop(v.put(g3, K.chip('nobody checked his ID', 'bad', 24), 805, 160), c3.at(2, 1.6));

  // ---------- Stopping tailgating: turnstile and mantrap ----------
  const c4 = C.chapter(4, { heading: 'Stopping tailgating' });
  const g4 = c4.g;
  const s0 = v.group(g4);
  v.pop(v.put(s0, doorway(''), 805, 640, 0.9), c4.at(0, 0));
  v.pop(v.put(s0, P('staff'), 680, 640, 0.8), c4.at(0, 0.3));
  v.pop(v.put(s0, P('hacker'), 520, 640, 0.8), c4.at(0, 0.5));
  v.bubble(s0, "sorry, who are you?", 680, 500, c4.at(0, 1.6), null, 'good', 20);
  v.hide(s0, c4.at(1, 0));
  const turn = v.group(g4);
  v.pop(v.put(turn, `<rect x="-20" y="-120" width="40" height="120" rx="6" fill="#a3bbd0" stroke="${INK}" stroke-width="4"/>` + [0, 120, 240].map((a) => `<rect x="0" y="-74" width="110" height="10" rx="5" fill="#a3bbd0" stroke="${INK}" stroke-width="3" transform="rotate(${a} 0 -70) scale(1 1)"/>`).join(''), 805, 640), c4.at(1, 0));
  const one = v.pop(v.put(turn, P('staff'), 640, 640, 0.75), c4.at(1, 0.2));
  v.walk(one, c4.at(1, 0.6), 340, null, 1.2);
  v.text(turn, 'one at a time', 805, 690, c4.at(1, 0.8), 22, GOOD);
  v.hide(turn, c4.at(2, 0));
  const mt = v.group(g4);
  v.pop(v.put(mt, `<rect x="-170" y="-260" width="340" height="260" fill="#0f3557" stroke="${STONE}" stroke-width="6"/>`, 805, 640), c4.at(2, 0));
  const dA = v.pop(v.put(mt, doorway(''), 635, 640, 0.8), c4.at(2, 0.3));
  const dB = v.pop(v.put(mt, doorway(''), 975, 640, 0.8), c4.at(2, 0.5));
  v.pop(v.put(mt, reader, 560, 520, 0.8), c4.at(2, 1.4));
  v.pop(v.put(mt, reader, 1060, 520, 0.8), c4.at(2, 2.6));
  const walker = v.pop(v.put(mt, P('staff'), 500, 640, 0.7), c4.at(2, 0.8));
  openDoor(dA, c4.at(2, 1.8), c4.at(2, 3));
  v.walk(walker, c4.at(2, 2), 300, null, 0.9);
  const tg = v.pop(v.put(mt, P('hacker'), 440, 640, 0.7), c4.at(2, 2.2));
  v.pop(v.put(mt, K.cross(24), 520, 470), c4.at(2, 3.2));
  openDoor(dB, c4.at(2, 4.2));
  v.walk(walker, c4.at(2, 4.6), 560, null, 1);
  v.text(mt, 'MANTRAP', 805, 330, c4.at(2, 0.6), 30, PAPER);

  // ---------- Guarding against impersonation: reception ----------
  const c5 = C.chapter(5, { heading: 'Reception: stopping impersonators' });
  const g5 = c5.g;
  v.pop(v.put(g5, `<rect x="-200" y="-90" width="400" height="90" rx="10" fill="#a5733a" stroke="${INK}" stroke-width="5"/><text y="-36" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="24" fill="${PAPER}">RECEPTION</text>`, 700, 660), c5.at(0, 0));
  v.pop(v.put(g5, P('staff'), 700, 560, 0.8), c5.at(0, 0.2));
  const vis = v.pop(v.put(g5, P('person'), 1050, 640, 0.8), c5.at(0, 0.4));
  const id = v.put(g5, P('keycard'), 980, 460, 0.6);
  v.pop(id, c5.at(0, 1.4)); v.slide(id, c5.at(0, 2), -160, 0, 0.6);
  v.pop(v.put(g5, K.tick(18), 860, 400), c5.at(0, 3.4));
  v.hide(id, c5.at(1, 0));
  const badge = v.put(g5, `<rect x="-26" y="-34" width="52" height="40" rx="6" fill="${GOLD}" stroke="${INK}" stroke-width="3"/><text y="-8" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="12" fill="${INK}">VISITOR</text>`, 1050, 600, 0.9);
  v.pop(badge, c5.at(1, 0.6));
  const esc = v.pop(v.put(g5, P('staff'), 1170, 640, 0.8), c5.at(1, 1.6));
  v.walk(vis, c5.at(1, 2.4), 60, null, 1); v.walk(esc, c5.at(1, 2.4), 60, null, 1);
  v.text(g5, 'escorted at all times', 1110, 700, c5.at(1, 2), 20, GOOD);
  v.pop(v.put(g5, P('fingerprint'), 460, 300, 0.5), c5.at(2, 0.2));
  v.pop(v.put(g5, P('keycard'), 460, 420, 0.5), c5.at(2, 0.8));
  v.pop(v.put(g5, P('camera'), 1180, 200, 0.6), c5.at(3, 0.2));
  v.draw(g5, 'M1150 230 L1000 420 L1220 420 Z', c5.at(3, 0.6), GOLD, 3, 0.6, '8 8');
  v.bubble(g5, "excuse me, who are you?", 700, 420, c5.at(4, 0.2), null, 'good', 20);

  // ---------- Getting at devices ----------
  const c6 = C.chapter(6, { heading: 'Device risks' });
  const g6 = c6.g;
  const a0 = v.group(g6);
  v.pop(v.put(a0, `<rect x="-160" y="-14" width="320" height="14" rx="4" fill="#a5733a"/>`, 805, 600), c6.at(0, 0));
  const ul = v.pop(v.put(a0, P('laptop'), 805, 596, 0.8), c6.at(0, 0.2));
  const gr = v.put(a0, `<path d="M0 0 C-10 -40 30 -40 40 -10" stroke="${PAPER}" stroke-width="10" fill="none" stroke-linecap="round"/>`, 960, 500);
  tl.fromTo(gr, { autoAlpha: 0, x: 120 }, { autoAlpha: 1, x: 0, duration: 0.5 }, c6.at(0, 1.6));
  v.slide(ul, c6.at(0, 2.4), 300, -80, 0.8); v.slide(gr, c6.at(0, 2.4), 300, -80, 0.8);
  v.hide(a0, c6.at(1, 0));
  const atm = v.group(g6);
  v.pop(v.put(atm, `<rect x="-120" y="-220" width="240" height="320" rx="14" fill="#1e5f8e" stroke="${INK}" stroke-width="6"/><rect x="-90" y="-190" width="180" height="110" rx="6" fill="#0f3557"/><text y="-130" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="26" fill="${PAPER}">ATM</text>` + [0, 1, 2].map((r) => [0, 1, 2].map((k) => `<rect x="${-60 + k * 44}" y="${-60 + r * 40}" width="34" height="28" rx="5" fill="${PAPER}"/>`).join('')).join(''), 760, 600), c6.at(1, 0));
  v.pop(v.put(atm, P('person'), 560, 660, 0.85), c6.at(1, 0.3));
  const surfer = v.pop(v.put(atm, P('hacker'), 470, 660, 0.85), c6.at(1, 0.6));
  tl.to(surfer, { y: -40, duration: 0.4 }, c6.at(1, 1.4));
  v.pop(v.put(atm, P('eye'), 470, 460, 0.4), c6.at(1, 1.8));
  v.text(atm, 'PIN: 4 8 1 6', 1080, 400, c6.at(1, 2.6), 28, RED);
  v.hide(atm, c6.at(2, 0));
  const small = v.group(g6);
  [[640, 'keycard'], [805, 'usb'], [970, 'phone']].forEach(([x, ic], i) => { const it = v.pop(v.put(small, P(ic), x, 380, 0.8), c6.at(2, 0.2 + i * 0.4)); if (i < 2) tl.to(it, { y: 260, rotation: 50, autoAlpha: 0, duration: 0.8, ease: 'power2.in', transformOrigin: '50% 50%' }, c6.at(2, 2 + i * 0.3)); });
  v.pop(v.put(small, K.chip('your MFA codes are on it!', 'bad', 22), 970, 520), c6.at(3, 0.8));
  v.hide(small, c6.at(4, 0));
  [['padlock', 'lock screens'], ['eye', 'privacy screens'], ['shield', 'encrypt devices'], ['warn', 'report losses']].forEach(([ic, t], i) => {
    v.pop(v.put(g6, P(ic), 520 + i * 190, 400, 0.7), c6.at(4, 0.2 + i * 0.9));
    v.text(g6, t, 520 + i * 190, 490, c6.at(4, 0.4 + i * 0.9), 19, GOOD);
  });

  // ---------- Exam tip ----------
  C.chapter(7, S[7]);
};
