/* Lesson 1 - Internal Threats: hand-made scenes. Narration and timings: lesson-1-a1-1-internal-threats.json */
StudyVideo.scenes['lesson-1-a1-1-internal-threats'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes;
  const I = StudyVideo.ICONS;
  const P = (name, s) => I[name].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544';
  const desk = `<rect x="-70" y="-46" width="140" height="12" rx="4" fill="#a5733a" stroke="${INK}" stroke-width="4"/><path d="M-60 -34 V0 M60 -34 V0" stroke="${INK}" stroke-width="6"/>`;
  const car = `<path d="M-120 -30 h240 v26 h-240 z M-80 -30 l30 -36 h110 l30 36" fill="#3f7aa3" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M-44 -62 h44 v28 h-58 z M14 -62 h40 l20 28 h-60 z" fill="#cfe3f2"/><circle cx="-70" cy="0" r="20" fill="#20262e" stroke="${INK}" stroke-width="4"/><circle cx="70" cy="0" r="20" fill="#20262e" stroke="${INK}" stroke-width="4"/>`;
  const flame = (h = 1) => `<path d="M0 0 C-30 -20 -24 ${-60 * h} 0 ${-90 * h} C4 ${-60 * h} 24 ${-56 * h} 18 ${-34 * h} C30 ${-44 * h} 34 -20 0 0 Z" fill="${GOLD}" stroke="#c45a1a" stroke-width="4"/><path d="M0 -6 C-12 -16 -8 ${-36 * h} 2 ${-50 * h} C8 ${-34 * h} 12 -16 0 -6 Z" fill="#ff8a3c"/>`;
  const bolt = `<path d="M10 -90 L-26 -10 H2 L-12 70 L34 -24 H6 Z" fill="${GOLD}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  const gate = (label) => `<rect x="-58" y="-150" width="116" height="150" rx="10" fill="none" stroke="${STONE}" stroke-width="6"/><rect x="-58" y="-176" width="116" height="30" rx="8" fill="#123c60" stroke="${STONE}" stroke-width="4"/><text y="-155" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="15" fill="#f2f6fa">${label}</text>`;
  const box = `<rect x="-46" y="-80" width="92" height="80" rx="6" fill="#c9a26b" stroke="${INK}" stroke-width="5"/><path d="M-46 -60 h92 M0 -80 v20" stroke="${INK}" stroke-width="4"/><text y="-26" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="16" fill="${INK}">NEW APP</text>`;

  // ---------- Intro ----------
  const c0 = C.chapter(0, S[0]);
  const crew = [['staff', 1010], ['person', 1100], ['staff', 1190]].map(([n, x], i) => v.pop(v.put(c0.g, P(n), x, 640, 0.7), c0.at(2, 0.4 + i * 0.25)));
  const sly = v.put(c0.g, P('insider'), 1100, 640, 0.7);
  v.pop(sly, c0.at(2, 2.2)); v.hide(crew[1], c0.at(2, 2.2), 0.1);
  v.bubble(c0.g, 'people?!', 1100, 520, c0.at(2, 2.6), c0.end(2) + 0.6, 'bad', 20);

  // ---------- What is an internal threat? ----------
  const c1 = C.chapter(1, { heading: 'Internal threat = a risk from INSIDE' });
  const g1 = c1.g;
  v.pop(v.put(g1, `<rect x="0" y="0" width="620" height="380" rx="10" fill="#0f3557" stroke="${STONE}" stroke-width="6"/><rect x="-14" y="-24" width="648" height="30" rx="8" fill="#0c3052" stroke="${STONE}" stroke-width="5"/>`
    + `<text x="310" y="-3" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="22" letter-spacing="3" fill="#f2f6fa">YOUR COMPANY</text><rect x="596" y="250" width="30" height="130" fill="#1e5f8e" stroke="${STONE}" stroke-width="4"/>`, 420, 240), c1.at(0, 0));
  v.pop(v.put(g1, K.padlock(), 1090, 560, 0.55), c1.at(0, 0.6));
  const desks = [530, 730, 930];
  desks.forEach((x, i) => { v.show(v.put(g1, desk + `<g transform="translate(0 -46) scale(.5)">${P('laptop')}</g>`, x, 610), c1.at(0, 0.8 + i * 0.2), 10); });
  const ppl = desks.map((x, i) => v.pop(v.put(g1, P(i === 1 ? 'person' : 'staff'), x, 560, 0.8), c1.at(1, 0.1 + i * 0.25)));
  const ins = v.put(g1, P('insider'), 930, 560, 0.8);
  v.pop(ins, c1.at(1, 3)); v.hide(ppl[2], c1.at(1, 3), 0.1);
  ['error', 'poor practice', 'theft', 'sabotage'].forEach((w, i) => v.bubble(g1, w, [530, 730, 930, 930][i], [420, 420, 300, 420][i], c1.at(1, 0.6 + i * 0.9), c1.end(1) + 0.2, i > 1 ? 'bad' : 'plain', 19));
  const hk = v.put(g1, P('hacker'), 1330, 640, 0.75);
  v.walk(hk, c1.at(2, 0), -150, null, 1.1);
  v.pop(v.put(g1, K.cross(20), 1180, 470), c1.at(2, 1.2));
  v.bubble(g1, 'locked out!', 1180, 440, c1.at(2, 1.4), c1.end(3), 'bad', 18);
  v.draw(g1, 'M930 470 q40 -110 110 -150', c1.at(3, 0.2), RED, 5, 0.6);
  v.text(g1, 'already inside!', 1090, 290, c1.at(3, 0.5), 22, RED);
  // l4: insider plugs in a USB stick; malware spreads to every desk
  const usb = v.put(g1, P('badusb'), 960, 520, 0.4);
  v.pop(usb, c1.at(4, 0.4)); v.slide(usb, c1.at(4, 1.2), -20, 60, 0.6);
  const bug = v.put(g1, P('bug'), 930, 580, 0.35);
  v.pop(bug, c1.at(4, 2));
  [[730, 580], [530, 580]].forEach(([x, y], i) => { const b = v.put(g1, P('bug'), x, y, 0.35); v.pop(b, c1.at(4, 2.8 + i * 0.6)); v.hide(b, c1.at(6, 0.2)); });
  v.hide(bug, c1.at(6, 0.2)); v.hide(usb, c1.at(5, 0.2));
  // l5: an email flies out of the window to the wrong person
  const mail = v.put(g1, P('email'), 730, 460, 0.45);
  tl.fromTo(mail, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, c1.at(5, 0.2));
  v.slide(mail, c1.at(5, 0.5), 450, -250, 1.4);
  v.pop(v.put(g1, P('worried'), 1190, 330, 0.55), c1.at(5, 1.4));
  v.bubble(g1, 'not for me...', 1180, 230, c1.at(5, 1.8), c1.end(5) + 0.4, 'plain', 18);
  v.hide(mail, c1.at(6, 0));
  // l6: a laptop goes missing
  const lost = v.put(g1, `<g transform="translate(0 -46) scale(.5)">${P('laptop')}</g>`, 530, 610);
  tl.set(lost, { autoAlpha: 1 }, c1.at(6, 0));
  v.slide(lost, c1.at(6, 0.4), -60, 220, 0.9, 'power2.in');
  v.text(g1, 'LOST!', 470, 690, c1.at(6, 1), 24, RED);

  // ---------- Deliberate or accidental? ----------
  const c2 = C.chapter(2);
  const g2 = c2.g;
  v.draw(g2, 'M815 130 V700', c2.at(0, 0), '#2c5a80', 4, 0.6);
  v.pop(v.put(g2, K.chip('DELIBERATE', 'bad', 28), 600, 80), c2.at(0, 0.3));
  v.pop(v.put(g2, K.chip('ACCIDENTAL', 'acc', 28), 1040, 80), c2.at(0, 1.4));
  // l1: redundant worker smashes a server
  const L1 = v.group(g2);
  const srv = v.pop(v.put(L1, P('server'), 680, 600, 0.9), c2.at(1, 0));
  v.pop(v.put(L1, K.chip('REDUNDANT', 'plain', 16), 470, 380), c2.at(1, 0.3));
  const angry = v.put(L1, P('insider'), 430, 600, 0.9);
  v.pop(angry, c2.at(1, 0.3)); v.walk(angry, c2.at(1, 1), 110, null, 0.9);
  v.shake(srv, c2.at(1, 2), 6);
  v.pop(v.put(L1, bolt, 700, 420, 0.6), c2.at(1, 2.1));
  v.pop(v.put(L1, K.cross(26), 680, 330), c2.at(1, 2.4));
  v.hide(L1, c2.at(3, 0));
  // l2: laptop on the car roof
  const L2 = v.group(g2);
  const carG = v.put(L2, car + `<g class="lap" transform="translate(0 -66) scale(.5)">${P('laptop')}</g>`, 900, 620, 0.9);
  tl.fromTo(carG, { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: 0.3 }, c2.at(2, 0));
  v.slide(carG, c2.at(2, 1.3), 260, 0, 1.6, 'power1.in');
  const fall = v.put(L2, `<g transform="scale(.45)">${P('laptop')}</g>`, 1010, 545);
  tl.fromTo(fall, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, c2.at(2, 2.1));
  tl.to(carG.querySelector('.lap'), { autoAlpha: 0, duration: 0.01 }, c2.at(2, 2.1));
  tl.to(fall, { y: 90, rotation: 60, duration: 0.5, ease: 'power2.in', transformOrigin: '50% 50%' }, c2.at(2, 2.1));
  v.bubble(L2, 'my laptop!', 960, 440, c2.at(2, 2.6), c2.at(4, 0), 'plain', 20);
  v.hide(L2, c2.at(4, 0));
  // l3: espionage: a rival pays an insider for the client list
  const L3 = v.group(g2);
  v.pop(v.put(L3, P('boss'), 450, 600, 0.85), c2.at(3, 0));
  v.text(L3, 'rival company', 450, 650, c2.at(3, 0.2), 17, '#a3bbd0');
  v.pop(v.put(L3, P('insider'), 720, 600, 0.85), c2.at(3, 0.4));
  const coin = v.put(L3, P('coin'), 500, 450, 0.45);
  v.pop(coin, c2.at(3, 1.2)); v.slide(coin, c2.at(3, 1.6), 190, 0, 0.8);
  const list = v.put(L3, P('file'), 690, 450, 0.5);
  v.pop(list, c2.at(3, 2.4)); v.slide(list, c2.at(3, 2.8), -220, 0, 0.8);
  v.text(L3, 'client list', 470, 375, c2.at(3, 3.4), 18, GOLD);
  v.hide(L3, c2.at(5, 0));
  // l4: deleting key data by mistake
  const L4 = v.group(g2);
  v.pop(v.put(L4, P('person'), 960, 620, 0.85), c2.at(4, 0));
  const df = v.put(L4, P('database'), 1110, 420, 0.5);
  v.pop(df, c2.at(4, 0.2));
  v.pop(v.put(L4, P('trash'), 1150, 600, 0.6), c2.at(4, 0.4));
  v.slide(df, c2.at(4, 1), 40, 150, 0.7, 'power2.in'); v.hide(df, c2.at(4, 1.7), 0.1);
  v.bubble(L4, 'oops!', 960, 470, c2.at(4, 1.6), c2.end(4) + 0.3, 'plain', 22);
  v.hide(L4, c2.at(6, 0));
  // l5: a licence key sold online
  const L5 = v.group(g2);
  v.pop(v.put(L5, `<rect x="-120" y="-34" width="240" height="68" rx="10" fill="${PAPER()}" stroke="${INK}" stroke-width="4"/><text y="10" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="24" fill="${INK}">KEY-7F3A-91QX</text>`, 600, 380), c2.at(5, 0));
  v.pop(v.put(L5, P('globe'), 600, 560, 0.8), c2.at(5, 0.5));
  [0, 1, 2].forEach((i) => { const cn = v.put(L5, P('coin'), 520 + i * 80, 680, 0.35); v.pop(cn, c2.at(5, 1.2 + i * 0.3)); });
  v.text(L5, 'for sale!', 600, 300, c2.at(5, 0.8), 22, RED);
  // l6: work software on a home PC
  const L6 = v.group(g2);
  v.pop(v.put(L6, K.house('home'), 1040, 640, 0.8), c2.at(6, 0));
  v.pop(v.put(L6, P('laptop'), 1040, 600, 0.55), c2.at(6, 0.5));
  v.pop(v.put(L6, P('certificate'), 1170, 340, 0.6), c2.at(6, 1.2));
  v.pop(v.put(L6, K.cross(18), 1210, 310), c2.at(6, 2.2));
  v.text(L6, "licence doesn't cover it", 1040, 250, c2.at(6, 2.4), 19, '#a3bbd0');

  // ---------- Unauthorised software: the checkpoint ----------
  const c3 = C.chapter(3, { heading: 'Only use AUTHORISED software' });
  const g3 = c3.g;
  v.draw(g3, 'M360 600 H1250', c3.at(0, 0), '#2c5a80', 10, 0.8);
  const gates = [['LICENCE', 1], ['COMPATIBLE', 2], ['NETWORK SAFE', 3], ['NO SPYWARE', 4]];
  gates.forEach(([lab, li], i) => {
    const x = 520 + i * 200;
    v.pop(v.put(g3, gate(lab), x, 596), c3.at(0, 0.5 + i * 0.2));
    v.pop(v.put(g3, li === 4 ? K.cross(22) : K.tick(22), x, 280), c3.at(li, 1.2));
  });
  const pkg = v.put(g3, box, 380, 596);
  v.pop(pkg, c3.at(0, 1.4));
  gates.forEach(([, li], i) => v.slide(pkg, c3.at(li, 0.2), 140 + i * 200, 0, 1));
  v.pop(v.put(g3, P('magnifier'), 1120, 470, 0.6), c3.at(4, 0.6));
  v.pop(v.put(g3, P('bug'), 1112, 470, 0.35), c3.at(4, 1));
  v.text(g3, 'spyware found!', 1120, 360, c3.at(4, 1.4), 22, RED);
  v.text(g3, 'or: prosecuted and fined', 620, 180, c3.at(1, 1.5), 20, '#a3bbd0');

  // ---------- Other internal threats: the server room ----------
  const c4 = C.chapter(4, { heading: 'Not all threats are people' });
  const g4 = c4.g;
  v.pop(v.put(g4, `<rect x="-300" y="-330" width="600" height="330" rx="8" fill="#0c2f50" stroke="#2c5a80" stroke-width="5"/>`, 800, 640), c4.at(0, 0));
  const rack = v.pop(v.put(g4, P('server'), 800, 630, 1.2), c4.at(0, 0.3));
  // fire
  const fire = v.group(g4);
  [700, 800, 900].forEach((x, i) => { const f = v.put(fire, flame(1 + (i % 2) * 0.4), x, 640); tl.to(f, { scaleY: 0.8, duration: 0.25, yoyo: true, repeat: 9, transformOrigin: '50% 100%' }, c4.at(1, 0.4)); });
  tl.fromTo(fire, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c4.at(1, 0.1));
  v.hide(fire, c4.at(2, 0));
  v.hide(v.text(g4, 'FIRE', 1020, 360, c4.at(1, 0.3), 30, GOLD), c4.at(2, 0));
  // flood: water rises
  const water = v.put(g4, `<rect x="-298" y="0" width="596" height="200" fill="#3f7aa3" opacity=".75"/><path d="M-298 0 q30 -14 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" fill="#629cc3"/>`, 800, 640);
  tl.fromTo(water, { autoAlpha: 0, y: 0 }, { autoAlpha: 1, y: -150, duration: 1.6, ease: 'power1.out' }, c4.at(2, 0.2));
  v.hide(water, c4.at(3, 0));
  v.hide(v.text(g4, 'FLOOD', 1020, 360, c4.at(2, 0.3), 30, STONE), c4.at(3, 0));
  // power loss: the lights go out
  const dark = v.put(g4, `<rect x="-300" y="-330" width="600" height="330" fill="#000" opacity=".7"/>`, 800, 640);
  tl.fromTo(dark, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15, repeat: 3, yoyo: true }, c4.at(3, 0.2));
  tl.to(dark, { autoAlpha: 1, duration: 0.1 }, c4.at(3, 1.2));
  v.hide(dark, c4.at(4, 0));
  v.hide(v.text(g4, 'POWER CUT', 1000, 360, c4.at(3, 0.3), 28, '#f2f6fa'), c4.at(4, 0));
  // storm
  v.pop(v.put(g4, P('cloud'), 640, 230, 0.7), c4.at(4, 0.1));
  const zap = v.put(g4, bolt, 700, 330, 0.8);
  v.pop(zap, c4.at(4, 0.6)); v.blink(zap, c4.at(4, 0.9), 3);
  v.shake(rack, c4.at(4, 0.7), 6);
  v.hide(v.text(g4, 'STORMS & DISASTERS', 1000, 360, c4.at(4, 0.3), 24, GOLD), c4.at(5, 0));
  // terrorism: an attack aimed at the computer systems
  v.pop(v.put(g4, P('hacker'), 1170, 640, 0.6), c4.at(5, 0));
  v.draw(g4, 'M1130 520 L900 470', c4.at(5, 0.6), RED, 5, 0.6, '12 10');
  v.pop(v.put(g4, `<circle r="44" fill="none" stroke="${RED}" stroke-width="6"/><path d="M-60 0 H60 M0 -60 V60" stroke="${RED}" stroke-width="5"/>`, 800, 470), c4.at(5, 1));
  v.text(g4, 'TERRORISM: targets systems too', 1000, 360, c4.at(5, 0.5), 22, RED, 18);

  // ---------- Human factors: one desk, many mistakes ----------
  const c5 = C.chapter(5, { heading: 'Human factors: why people are the biggest risk' });
  const g5 = c5.g;
  v.pop(v.put(g5, desk, 760, 620, 1.6), c5.at(0, 0.2));
  const scr = v.put(g5, `<rect x="-90" y="-150" width="180" height="120" rx="10" fill="#1e5f8e" stroke="${INK}" stroke-width="6"/><rect class="sc" x="-78" y="-138" width="156" height="96" rx="5" fill="${STONE}"/><rect x="-14" y="-30" width="28" height="22" fill="${INK}"/>`, 760, 560);
  v.pop(scr, c5.at(0, 0.4));
  const worker = v.put(g5, P('staff'), 560, 620, 0.9);
  v.pop(worker, c5.at(0, 0.6));
  // negligence: walks away, screen left unlocked, shares a password
  v.text(g5, 'UNLOCKED', 760, 470, c5.at(1, 0.4), 22, RED);
  v.walk(worker, c5.at(1, 0.6), -150, null, 1.1);
  v.bubble(g5, "password's Fluffy123!", 450, 480, c5.at(1, 1.6), c5.end(1) + 0.2, 'bad', 18);
  v.slide(worker, c5.at(2, 0), 0, 0, 0.6);
  // poor training: a phishing email gets clicked
  const ph = v.put(g5, P('phish'), 1120, 300, 0.6);
  v.pop(ph, c5.at(2, 0.1)); v.slide(ph, c5.at(2, 0.5), -340, 160, 0.9);
  v.pop(v.put(g5, P('bug'), 760, 470, 0.4), c5.at(2, 1.6));
  v.hide(ph, c5.at(2, 1.5), 0.1);
  // not following procedures: the rulebook is tossed aside
  const rules = v.put(g5, `<rect x="-50" y="-64" width="100" height="128" rx="6" fill="${GOLD}" stroke="${INK}" stroke-width="4"/><text y="6" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="17" fill="${INK}">RULES</text>`, 1080, 520);
  v.pop(rules, c5.at(3, 0)); tl.to(rules, { x: 140, y: 120, rotation: 120, duration: 0.8, ease: 'power2.in', transformOrigin: '50% 50%' }, c5.at(3, 1));
  v.hide(rules, c5.at(3, 1.8));
  // weak passwords on a sticky note
  const note = v.put(g5, `<rect x="-46" y="-40" width="92" height="80" fill="#ffe27a" stroke="${INK}" stroke-width="3"/><text y="-6" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="${INK}">pw:</text><text y="16" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="${INK}">dragon1</text>`, 880, 420);
  v.pop(note, c5.at(4, 0.4)); tl.to(note, { rotation: 8, duration: 0.2, transformOrigin: '50% 50%' }, c5.at(4, 0.7));
  // the fix
  const fix = v.group(g5);
  tl.fromTo(fix, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c5.at(5, 0));
  v.put(fix, `<rect x="-470" y="-310" width="940" height="510" rx="20" fill="#03203C" opacity=".9"/>`, 805, 420);
  [['Train every member of staff', 'staff', 0.3], ['Report every possible breach', 'warn', 1.8], ["Lock leavers' accounts", 'padlock', 3.4]].forEach(([t, ic, d], i) => {
    const y = 240 + i * 140;
    v.pop(v.put(fix, P(ic), 470, y + (ic === 'staff' ? 50 : 0), ic === 'staff' ? 0.6 : 0.6), c5.at(5, d));
    v.text(fix, t, 820, y, c5.at(5, d + 0.2), 30, '#f2f6fa');
    v.pop(v.put(fix, K.tick(22), 1180, y), c5.at(5, d + 0.6));
  });

  // ---------- Reducing internal threats: layers round the data ----------
  const c6 = C.chapter(6, { heading: 'Layer the protection' });
  const g6 = c6.g;
  const core = v.pop(v.put(g6, P('database'), 805, 420, 0.9), c6.at(0, 0.3));
  v.text(g6, 'YOUR DATA', 805, 520, c6.at(0, 0.6), 20, '#a3bbd0');
  [[220, 1], [150, 2]].forEach(([r, li]) => v.draw(g6, `M${805 - r} 420 a${r} ${r * 0.62} 0 1 0 ${r * 2} 0 a${r} ${r * 0.62} 0 1 0 ${-r * 2} 0`, c6.at(li, 0), GOOD, 4, 1));
  const ring = [['door', 'door locks', 520, 300, 0.45, 1], ['padlock', 'passwords', 1090, 300, 0.6, 2], ['person', 'vetting visitors', 470, 600, 0.6, 3], ['usb', 'encrypted USB', 1140, 560, 0.7, 4], ['trash', 'secure disposal', 640, 660, 0.55, 5], ['eye', 'monitoring', 980, 660, 0.6, 6]];
  ring.forEach(([ic, lab, x, y, s, li]) => {
    v.pop(v.put(g6, P(ic), x, y + (ic === 'door' ? 60 : ic === 'person' ? 40 : 0), s), c6.at(li, 0.2));
    v.text(g6, lab, x, y + (ic === 'door' || ic === 'person' ? 85 : 62), c6.at(li, 0.5), 19, GOOD);
  });
  v.pop(v.put(g6, P('padlock'), 860, 360, 0.35), c6.at(4, 1.2));
  v.grow(core, c6.at(6, 1.2), 1.12);

  // ---------- Exam tip ----------
  C.chapter(7, S[7]);
  function PAPER() { return '#f2f6fa'; }
};
