/* Lesson 4 - Sabotage: hand-made scenes. */
StudyVideo.scenes['lesson-4-a1-2-3-sabotage'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const robot = (col = STONE) => `<rect x="-60" y="-70" width="120" height="100" rx="20" fill="${col}" stroke="${INK}" stroke-width="6"/><circle cx="-24" cy="-24" r="14" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><circle cx="24" cy="-24" r="14" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><circle class="pl" cx="-24" cy="-24" r="6" fill="${INK}"/><circle class="pr" cx="24" cy="-24" r="6" fill="${INK}"/><rect x="-26" y="6" width="52" height="8" rx="4" fill="${INK}"/><path d="M0 -70 V-96" stroke="${INK}" stroke-width="6"/><circle cy="-100" r="9" fill="${GOLD}" stroke="${INK}" stroke-width="4"/><rect x="-40" y="30" width="80" height="50" rx="10" fill="${col}" stroke="${INK}" stroke-width="6"/>`;
  const note = (col) => `<circle r="14" fill="${col}"/><path d="M12 0 V-50 l22 8" stroke="${col}" stroke-width="6" fill="none"/>`;
  const light = `<rect x="-30" y="-110" width="60" height="150" rx="12" fill="#20262e" stroke="${INK}" stroke-width="5"/><circle class="r" cy="-80" r="18" fill="#5a1a1a"/><circle class="a" cy="-35" r="18" fill="#5a4a1a"/><circle class="g" cy="10" r="18" fill="${GOOD}"/><rect x="-6" y="40" width="12" height="80" fill="#20262e"/>`;
  const pylon = `<path d="M-50 60 L-10 -110 L10 -110 L50 60 M-30 -20 H30 M-40 20 H40 M-60 -80 H60" stroke="#a3bbd0" stroke-width="7" fill="none" stroke-linejoin="round"/>`;
  const tap = `<path d="M-40 -20 h50 a20 20 0 0 1 20 20 v20" stroke="#a3bbd0" stroke-width="16" fill="none" stroke-linecap="round"/><rect x="-60" y="-34" width="24" height="28" rx="4" fill="#a3bbd0"/>`;

  // ---------- Intro ----------
  const c0 = C.chapter(0, S[0]);
  const spanner = v.put(c0.g, `<path d="M-60 0 H40 M40 0 a22 22 0 1 0 30 -16 l-16 16 l16 16 a22 22 0 1 0 -30 -16" stroke="#a3bbd0" stroke-width="14" fill="none" stroke-linecap="round"/>`, 1100, 560);
  const gear = v.pop(v.put(c0.g, P('gear'), 1000, 420, 0.8), c0.at(1, 0.3));
  v.pop(spanner, c0.at(1, 1)); tl.to(spanner, { rotation: -40, duration: 0.2, yoyo: true, repeat: 3, transformOrigin: '0% 50%' }, c0.at(1, 1.5));
  v.shake(gear, c0.at(1, 1.6), 5); tl.to(gear, { y: 220, rotation: 80, autoAlpha: 0, duration: 0.8, ease: 'power2.in', transformOrigin: '50% 50%' }, c0.at(1, 2.6));

  // ---------- What is sabotage? An AI fed false data ----------
  const c1 = C.chapter(1, { heading: 'Sabotage = DELIBERATE damage or disruption' });
  const g1 = c1.g;
  ['data', 'systems', 'devices', 'infrastructure'].forEach((t, i) => v.hide(v.pop(v.put(g1, K.chip(t, 'bad', 22), 520 + i * 190, 200), c1.at(0, 0.6 + i * 0.6)), c1.at(2, 0)));
  [['building', 'companies', 0.5], ['law', 'governments', 0.75], ['person', 'individuals', 0.9]].forEach(([n, t, s], i) => {
    v.pop(v.put(g1, P(n), 560 + i * 240, n === 'building' ? 480 : 420, s), c1.at(1, 0.2 + i * 0.5));
    v.text(g1, t, 560 + i * 240, 520, c1.at(1, 0.4 + i * 0.5), 20, '#a3bbd0');
  });
  const s1 = v.group(g1);
  tl.fromTo(s1, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c1.at(2, 0));
  v.put(s1, `<rect x="-480" y="-250" width="960" height="420" rx="20" fill="#03203C" opacity=".96"/>`, 805, 450);
  const bot = v.put(s1, robot(), 960, 470); v.pop(bot, c1.at(2, 0.1));
  v.text(s1, 'company AI', 960, 580, c1.at(2, 0.2), 20, '#a3bbd0');
  const hk = v.put(s1, P('hacker'), 520, 560, 0.8); v.pop(hk, c1.at(2, 0.3));
  v.stream(s1, 'FALSE', 'bad', 580, 440, 880, 440, c1.at(2, 1), c1.at(3, 0), 0.6);
  tl.to(bot.querySelector('.pl'), { attr: { cx: -16, cy: -30 }, duration: 0.3 }, c1.at(2, 3));
  tl.to(bot.querySelector('.pr'), { attr: { cx: 30, cy: -18 }, duration: 0.3 }, c1.at(2, 3));
  v.bubble(s1, 'Sell everything!', 960, 360, c1.at(2, 3.2), null, 'bad', 22);
  [[1150, 300], [1180, 560]].forEach(([x, y], i) => { v.pop(v.put(s1, P('laptop'), x, y, 0.45), c1.at(3, 0.3 + i * 0.4)); v.draw(s1, `M1020 460 L${x - 40} ${y - 20}`, c1.at(3, 0.4 + i * 0.4), RED, 3, 0.4, '8 8'); v.pop(v.put(s1, P('bug'), x, y - 60, 0.25), c1.at(3, 1 + i * 0.4)); });

  // ---------- Four types of data sabotage ----------
  const c2 = C.chapter(2, { heading: 'Four types of data sabotage' });
  const g2 = c2.g;
  const panel = (x, y) => v.put(g2, `<rect x="-200" y="-140" width="400" height="280" rx="16" fill="#0f3557" stroke="#2c5a80" stroke-width="3"/>`, x, y);
  const spots = [[600, 270], [1010, 270], [600, 570], [1010, 570]];
  spots.forEach(([x, y], i) => v.pop(panel(x, y), c2.at(0, 0.3 + i * 0.2)));
  // tampering: a menu page with the price changed
  const [x1, y1] = spots[0];
  v.pop(v.put(g2, K.chip('TAMPERING', 'bad', 20), x1, y1 - 110), c2.at(1, 0));
  v.show(v.put(g2, `<text x="-120" y="0" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="24" fill="${PAPER}">Tickets: </text>`, x1, y1), c2.at(1, 0.3), 6);
  v.count(g2, x1 + 90, y1 - 8, 25, 0, c2.at(1, 1.4), c2.at(1, 2.4), (n) => '£' + Math.round(n), 30, RED);
  v.text(g2, 'website shows the wrong content', x1, y1 + 70, c2.at(1, 2.6), 17, '#a3bbd0');
  // poisoning: a drop of poison into the training data
  const [x2, y2] = spots[1];
  v.pop(v.put(g2, K.chip('POISONING', 'bad', 20), x2, y2 - 110), c2.at(2, 0));
  v.pop(v.put(g2, P('database'), x2, y2 + 20, 0.7), c2.at(2, 0.3));
  const drop = v.put(g2, `<path d="M0 -20 C-14 0 -14 14 0 18 C14 14 14 0 0 -20 Z" fill="${GOOD}" stroke="${INK}" stroke-width="3"/>`, x2, y2 - 80);
  tl.fromTo(drop, { autoAlpha: 0, y: 0 }, { autoAlpha: 1, y: 60, duration: 0.6, ease: 'power2.in' }, c2.at(2, 1));
  v.text(g2, 'false training data', x2, y2 + 100, c2.at(2, 1.6), 17, '#a3bbd0');
  // destruction: files shredded
  const [x3, y3] = spots[2];
  v.pop(v.put(g2, K.chip('DESTRUCTION', 'bad', 20), x3, y3 - 110), c2.at(3, 0));
  const fl = v.pop(v.put(g2, P('file'), x3, y3, 0.6), c2.at(3, 0.3));
  tl.to(fl, { scaleY: 0, autoAlpha: 0, duration: 0.6, transformOrigin: '50% 100%' }, c2.at(3, 1.4));
  [-30, -10, 10, 30].forEach((dx, i) => { const strip = v.put(g2, `<rect x="-4" y="-20" width="8" height="40" fill="${PAPER}"/>`, x3 + dx, y3 + 50); tl.fromTo(strip, { autoAlpha: 0 }, { autoAlpha: 1, y: 20 + i * 4, duration: 0.5 }, c2.at(3, 1.8)); });
  v.text(g2, "nothing changed: it's GONE", x3, y3 + 100, c2.at(3, 2.2), 17, '#a3bbd0');
  // deepfakes
  const [x4, y4] = spots[3];
  v.pop(v.put(g2, K.chip('DEEPFAKES', 'bad', 20), x4, y4 - 110), c2.at(4, 0));
  v.pop(v.put(g2, P('person'), x4 - 60, y4 + 60, 0.7), c2.at(4, 0.3));
  v.pop(v.put(g2, P('mask'), x4 + 70, y4 + 10, 0.7), c2.at(4, 0.6));
  v.text(g2, 'fake video, voice, docs', x4, y4 + 100, c2.at(4, 0.9), 17, '#a3bbd0');
  const oops = v.group(g2);
  tl.fromTo(oops, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c2.at(5, 0));
  v.put(oops, `<rect x="-480" y="-300" width="960" height="600" rx="20" fill="#03203C" opacity=".94"/>`, 805, 420);
  v.pop(v.put(oops, P('person'), 620, 560, 1), c2.at(5, 0.3));
  v.bubble(oops, 'oops, wrong cell!', 620, 420, c2.at(5, 0.6), null, 'plain', 22);
  v.pop(v.put(oops, K.chip('accident = NOT sabotage', 'plain', 24), 1000, 380), c2.at(5, 1.6));
  v.pop(v.put(oops, K.chip('sabotage = DELIBERATE', 'bad', 24), 1000, 460), c2.at(5, 2.8));

  // ---------- Data poisoning: the music AI ----------
  const c3 = C.chapter(3, { heading: 'Data poisoning: teach the AI the wrong thing' });
  const g3 = c3.g;
  const ai = v.pop(v.put(g3, robot(), 1060, 500), c3.at(0, 0.2));
  const good = [];
  for (let i = 0; i < 6; i++) { const n = v.put(g3, note(STONE), 480 + (i % 3) * 90, 300 + Math.floor(i / 3) * 120); good.push(n); v.pop(n, c3.at(0, 0.6 + i * 0.25)); v.slide(n, c3.at(0, 2.4 + i * 0.25), 560 - (i % 3) * 90, 140 - Math.floor(i / 3) * 120, 0.8); v.hide(n, c3.at(0, 3.2 + i * 0.25), 0.1); }
  const hk3 = v.pop(v.put(g3, P('hacker'), 470, 620, 0.7), c3.at(1, 0));
  for (let i = 0; i < 4; i++) { const n = v.put(g3, note(RED), 560 + i * 60, 420); v.pop(n, c3.at(1, 0.6 + i * 0.3)); v.slide(n, c3.at(1, 1.8 + i * 0.3), 480 - i * 60, 40, 0.8); v.hide(n, c3.at(1, 2.6 + i * 0.3), 0.1); }
  tl.to(ai.querySelector('.pl'), { attr: { cx: -30, cy: -16 }, duration: 0.3 }, c3.at(2, 0.2));
  tl.to(ai.querySelector('.pr'), { attr: { cx: 18, cy: -32 }, duration: 0.3 }, c3.at(2, 0.2));
  v.shake(ai, c3.at(2, 0.4), 4);
  v.bubble(g3, '♪ bleep blorp ♪', 1060, 380, c3.at(2, 0.8), c3.at(3, 0), 'bad', 22);
  v.text(g3, 'biased · makes errors', 1060, 640, c3.at(2, 1.2), 22, RED);
  const art = v.group(g3);
  tl.fromTo(art, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c3.at(3, 0));
  v.put(art, `<rect x="-480" y="-300" width="960" height="600" rx="20" fill="#03203C" opacity=".95"/>`, 805, 420);
  v.pop(v.put(art, `<rect x="-110" y="-80" width="220" height="160" rx="6" fill="${GOLD}" stroke="#7a5226" stroke-width="10"/><circle cx="-30" cy="-10" r="30" fill="#c45a1a"/><path d="M-100 60 L-20 0 L40 50 L100 -10 V70 H-100 Z" fill="${GOOD}"/>`, 600, 400), c3.at(3, 0.3));
  v.text(art, 'an artist\'s painting', 600, 520, c3.at(3, 0.5), 20, '#a3bbd0');
  v.pop(v.put(art, K.chip('Nightshade', 'good', 24), 805, 260), c3.at(3, 1.2));
  v.draw(art, 'M720 400 H890', c3.at(3, 1.8), GOOD, 5, 0.5);
  v.pop(v.put(art, robot('#a3bbd0'), 1030, 440), c3.at(3, 2.2));
  v.bubble(art, '...a cat?', 1030, 320, c3.at(3, 3.2), null, 'plain', 22);

  // ---------- Deepfakes ----------
  const c4 = C.chapter(4, { heading: 'Deepfakes: seeing is NOT believing' });
  const g4 = c4.g;
  const tv = v.pop(v.put(g4, `<rect x="-180" y="-130" width="360" height="240" rx="14" fill="#1e5f8e" stroke="${INK}" stroke-width="6"/><rect x="-164" y="-114" width="328" height="208" rx="6" fill="#0c3052"/>`, 700, 400), c4.at(0, 0));
  const ceo = v.pop(v.put(g4, P('boss'), 700, 470, 0.9), c4.at(0, 0.3));
  const fakeFace = v.put(g4, P('mask'), 700, 360, 0.55);
  tl.fromTo(fakeFace, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, c4.at(1, 0.2));
  v.bubble(g4, 'Send £50k now!', 700, 280, c4.at(1, 1.2), c4.at(3, 0), 'bad', 20);
  const emp = v.pop(v.put(g4, P('staff'), 1060, 600, 0.9), c4.at(2, 0));
  const cash = v.put(g4, P('coin'), 1060, 460, 0.5);
  v.pop(cash, c4.at(2, 1.2)); v.slide(cash, c4.at(2, 1.8), 200, -100, 0.8);
  ['mistrust', 'reputation', 'money lost'].forEach((t, i) => v.pop(v.put(g4, K.chip(t, 'bad', 20), 560 + i * 200, 620), c4.at(3, 0.2 + i * 0.6)));
  const pope = v.group(g4);
  tl.fromTo(pope, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c4.at(4, 0));
  v.put(pope, `<rect x="-480" y="-300" width="960" height="600" rx="20" fill="#03203C" opacity=".96"/>`, 805, 420);
  v.pop(v.put(pope, `<rect x="-120" y="-150" width="240" height="300" rx="16" fill="#0c1a2a" stroke="${INK}" stroke-width="6"/><rect x="-106" y="-134" width="212" height="250" rx="8" fill="#a3bbd0"/><path d="M-60 116 C-70 20 -40 -40 0 -40 C40 -40 70 20 60 116 Z" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><circle cy="-64" r="30" fill="#f4d3b5" stroke="${INK}" stroke-width="4"/>`, 620, 420), c4.at(4, 0.2));
  v.count(pope, 1000, 340, 0, 20000000, c4.at(4, 0.6), c4.at(4, 3.4), (n) => Math.round(n / 1e6) + ' million views', 34, GOLD);
  const hand = v.pop(v.put(pope, `<path d="M-30 30 v-60 M-15 30 v-75 M0 30 v-70 M15 30 v-60 M30 30 v-50 M45 30 v-40 M-45 30 l-25 -30" stroke="#f4d3b5" stroke-width="11" stroke-linecap="round"/><circle r="32" fill="none" stroke="${RED}" stroke-width="5"/>`, 1000, 480), c4.at(4, 5));
  v.text(pope, '7 fingers? FAKE!', 1000, 580, c4.at(4, 5.6), 22, RED);

  // ---------- Physical systems ----------
  const c5 = C.chapter(5, { heading: 'Sabotage hits physical systems too' });
  const g5 = c5.g;
  const tl1 = v.pop(v.put(g5, light, 520, 440), c5.at(1, 0));
  tl.to(tl1.querySelector('.g'), { attr: { fill: '#1a3a2a' }, duration: 0.1, yoyo: true, repeat: 7 }, c5.at(1, 1));
  tl.to(tl1.querySelector('.r'), { attr: { fill: RED }, duration: 0.1, yoyo: true, repeat: 7 }, c5.at(1, 1.1));
  v.pop(v.put(g5, pylon, 680, 460), c5.at(1, 0.8));
  v.text(g5, 'machinery & vehicles', 600, 560, c5.at(1, 1.4), 18, '#a3bbd0');
  const dl = v.pop(v.put(g5, P('door'), 860, 560, 0.6), c5.at(2, 0));
  v.pop(v.put(g5, P('camera'), 960, 380, 0.6), c5.at(2, 0.4));
  v.pop(v.put(g5, K.padlock(true, RED), 960, 470, 0.4), c5.at(2, 1.6));
  v.text(g5, 'IoT devices', 900, 600, c5.at(2, 0.8), 18, '#a3bbd0');
  const chain = v.group(g5);
  [0, 1, 2, 3, 4].forEach((i) => { const link = v.put(chain, `<rect x="-26" y="-14" width="52" height="28" rx="14" fill="none" stroke="${i === 2 ? RED : '#a3bbd0'}" stroke-width="7"/>`, 1000 + i * 44, 300); v.pop(link, c5.at(3, 0.2 + i * 0.15)); });
  v.text(g5, 'supply chain: one weak link', 1090, 360, c5.at(3, 1), 18, '#a3bbd0');
  [['tap', tap], ['bolt', `<path d="M10 -40 L-16 6 H4 L-6 44 L22 -8 H2 Z" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>`], ['wifi', P('wifi')], ['tv', P('tv')]].forEach(([, m], i) => v.pop(v.put(g5, m, 1010 + i * 75, 540, i > 1 ? 0.45 : 0.9), c5.at(4, 0.3 + i * 0.5)));
  v.text(g5, 'critical infrastructure', 1120, 620, c5.at(4, 0.6), 18, '#a3bbd0');

  // ---------- Why infrastructure matters most: a city goes dark ----------
  const c6 = C.chapter(6, { heading: 'One device vs a whole city' });
  const g6 = c6.g;
  v.pop(v.put(g6, P('house'), 470, 600, 0.5), c6.at(0, 0));
  v.pop(v.put(g6, K.cross(18), 470, 420), c6.at(0, 0.6));
  v.text(g6, '1 user', 470, 640, c6.at(0, 0.8), 20, '#a3bbd0');
  const city = v.group(g6);
  v.pop(city, c6.at(0, 2));
  [[700, 160, 230], [790, 110, 330], [880, 140, 260], [970, 100, 380], [1060, 150, 290], [1150, 120, 340]].forEach(([x, w, h]) => {
    let b = `<rect x="${-w / 2 + 10}" y="${-h}" width="${w - 20}" height="${h}" fill="#12406a" stroke="${INK}" stroke-width="4"/>`;
    for (let r = 0; r < Math.floor(h / 50); r++) for (let k = 0; k < 2; k++) b += `<rect class="win" x="${-w / 2 + 24 + k * (w / 2 - 14)}" y="${-h + 16 + r * 50}" width="${w / 2 - 36}" height="26" fill="${GOLD}"/>`;
    v.put(city, b, x, 640);
  });
  tl.to(city.querySelectorAll('.win'), { attr: { fill: '#0c2238' }, duration: 0.05, stagger: 0.03 }, c6.at(0, 3.2));
  v.text(g6, 'whole cities', 930, 680, c6.at(0, 3.4), 22, RED);
  [['tap', tap], ['bolt', `<path d="M10 -40 L-16 6 H4 L-6 44 L22 -8 H2 Z" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>`], ['wifi', P('wifi')], ['bus', `<rect x="-50" y="-30" width="100" height="56" rx="10" fill="${GOLD}" stroke="${INK}" stroke-width="4"/><circle cx="-26" cy="28" r="10" fill="${INK}"/><circle cx="26" cy="28" r="10" fill="${INK}"/>`]].forEach(([, m], i) => v.pop(v.put(g6, m, 620 + i * 130, 200, i === 2 ? 0.45 : 0.9), c6.at(1, 0.4 + i * 0.5)));
  v.pop(v.put(g6, `<rect x="-60" y="-50" width="120" height="100" rx="8" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><path d="M-14 -24 h28 v18 h18 v28 h-18 v18 h-28 v-18 h-18 v-28 h18 z" fill="${RED}"/>`, 470, 300), c6.at(2, 0.2));
  v.text(g6, 'hospitals depend on them', 470, 380, c6.at(2, 0.5), 18, '#a3bbd0');
  v.pop(v.put(g6, K.shield(), 1180, 240, 0.8), c6.at(3, 0.2));

  // ---------- Exam tip ----------
  C.chapter(7, S[7]);
};
