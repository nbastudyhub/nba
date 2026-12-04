/* Lesson 2 - Function of External Threats (malware): hand-made scenes. */
StudyVideo.scenes['lesson-2-a1-2-function-of-external-threats'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const screen = (w, h, fill = '#123c60') => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="#1e5f8e" stroke="${INK}" stroke-width="6"/><rect x="${-w / 2 + 14}" y="${-h / 2 + 14}" width="${w - 28}" height="${h - 28}" rx="6" fill="${fill}"/><rect x="-30" y="${h / 2}" width="60" height="26" fill="${INK}"/><rect x="-80" y="${h / 2 + 24}" width="160" height="12" rx="5" fill="${INK}"/>`;
  const browser = (w, h, url) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="12" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="40" rx="12" fill="#a3bbd0" stroke="${INK}" stroke-width="5"/><rect x="${-w / 2 + 70}" y="${-h / 2 + 9}" width="${w - 90}" height="22" rx="11" fill="${PAPER}"/><text class="url" x="${-w / 2 + 84}" y="${-h / 2 + 26}" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="600" fill="${INK}">${url}</text>` + [0, 1, 2].map((i) => `<circle cx="${-w / 2 + 18 + i * 16}" cy="${-h / 2 + 20}" r="5" fill="${INK}"/>`).join('');
  const popup = (t, col = RED) => `<rect x="-110" y="-50" width="220" height="100" rx="10" fill="${PAPER}" stroke="${col}" stroke-width="5"/><rect x="-110" y="-50" width="220" height="26" rx="10" fill="${col}"/><text y="18" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="22" fill="${INK}">${t}</text>`;
  const horse = `<path d="M-90 0 v-70 h120 l30 -60 h40 l10 30 -20 10 v90 Z" fill="#a5733a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="85" cy="-110" r="6" fill="${INK}"/><rect x="-100" y="0" width="200" height="16" rx="6" fill="#7a5226" stroke="${INK}" stroke-width="4"/>` + [-70, -20, 30, 80].map((x) => `<circle cx="${x}" cy="26" r="16" fill="#3f2a14" stroke="${INK}" stroke-width="4"/>`).join('') + `<text x="-20" y="-28" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="22" fill="${PAPER}">FREE GAME</text>`;
  const cookie = `<path d="M44 -20 a48 48 0 1 1 -24 -26 a14 14 0 0 0 24 26 z" fill="#d9a35b" stroke="${INK}" stroke-width="5"/>` + [[-14, -8], [10, 14], [-20, 20], [18, -6]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#5a3418"/>`).join('');
  const crown = `<path d="M-30 0 L-30 -30 L-15 -15 L0 -36 L15 -15 L30 -30 L30 0 Z" fill="${GOLD}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;

  // ---------- Intro: a bug creeps up, Ram-sey's 'jab' shield sends it packing ----------
  const c0 = C.chapter(0, S[0]);
  const creep = v.put(c0.g, P('bug'), 1330, 600, 0.6);
  v.walk(creep, c0.at(1, 0), -300, null, 1.6);
  const jab = v.pop(v.put(c0.g, K.shield(), 880, 520, 0.8), c0.at(2, 0.3));
  tl.to(creep, { x: 40, y: -60, rotation: 200, duration: 0.6, ease: 'power2.out', transformOrigin: '50% 50%' }, c0.at(2, 0.8));
  v.hide(creep, c0.at(2, 1.4)); v.hide(jab, c0.at(3, 0));

  // ---------- What is malware? ----------
  const c1 = C.chapter(1, { heading: 'Malware = MALicious softWARE' });
  const g1 = c1.g;
  v.pop(v.put(g1, screen(420, 280), 805, 380), c1.at(0, 0));
  const mb = v.put(g1, P('bug'), 805, 380, 0.9);
  tl.fromTo(mb, { autoAlpha: 0, x: 300 }, { autoAlpha: 1, x: 0, duration: 0.9, ease: 'power2.out' }, c1.at(0, 0.6));
  ['harm', 'disrupt', 'steal data', 'get in'].forEach((w, i) => v.pop(v.put(g1, K.chip(w, 'bad', 20), [520, 1090, 520, 1090][i], [250, 250, 520, 520][i]), c1.at(1, 0.4 + i * 0.7)));
  const stolen = v.put(g1, K.packet('●●●●●●', 'bad'), 805, 340);
  tl.fromTo(stolen, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, c1.at(2, 0.3)); v.slide(stolen, c1.at(2, 0.4), 420, -220, 1.2);
  v.pop(v.put(g1, K.padlock(false, RED), 720, 420, 0.5), c1.at(2, 1.6));
  v.pop(v.put(g1, P('eye'), 890, 420, 0.5), c1.at(2, 2.6));
  // WannaCry: a wall of screens turns red
  const wall = v.group(g1);
  tl.fromTo(wall, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c1.at(3, 0));
  v.put(wall, `<rect x="-480" y="-330" width="960" height="560" rx="20" fill="#03203C" opacity=".94"/>`, 805, 420);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 10; k++) {
    const sq = v.put(wall, `<rect x="-26" y="-18" width="52" height="36" rx="5" fill="${STONE}" stroke="${INK}" stroke-width="3"/>`, 450 + k * 78, 200 + r * 56);
    tl.to(sq.firstChild, { attr: { fill: RED }, duration: 0.2 }, c1.at(3, 0.3 + (r * 10 + k) * 0.06));
  }
  v.count(wall, 805, 470, 0, 200000, c1.at(3, 0.3), c1.at(3, 2.8), (n) => Math.round(n).toLocaleString('en-GB') + '+ computers', 48, RED);
  v.pop(v.put(wall, `<rect x="-90" y="-60" width="180" height="120" rx="8" fill="#12406a" stroke="${INK}" stroke-width="5"/><rect x="-28" y="-40" width="56" height="56" rx="8" fill="${PAPER}"/><text y="4" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="44" fill="#3f7aa3">H</text>`, 805, 590, 0.8), c1.at(3, 3.3));
  v.text(wall, 'hospitals hit', 805, 680, c1.at(3, 3.6), 20, '#a3bbd0');
  v.hide(wall, c1.at(4, 0));
  const four = [['What is it?', 'magnifier'], ['How does it work?', 'gear'], ['How do we prevent it?', 'shield'], ['How do we detect it?', 'eye']];
  four.forEach(([q, ic], i) => { v.pop(v.put(g1, K.card(420, 90, '') + `<g transform="translate(-160 0) scale(.4)">${P(ic)}</g>` + `<text x="-110" y="9" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="24" fill="${PAPER}">${q}</text>`, i % 2 ? 1035 : 575, 300 + Math.floor(i / 2) * 120), c1.at(4, 0.8 + i * 0.6)); });

  // ---------- Viruses: five ways to sneak in ----------
  const c2 = C.chapter(2, { heading: 'Viruses: attach, spread, damage' });
  const g2 = c2.g;
  const tag = (t, li) => { const el = v.pop(v.put(g2, K.chip(t, 'bad', 24), 805, 150), c2.at(li, 0)); if (li < 5) v.hide(el, c2.at(li + 1, 0)); return el; };
  // 0: spreading between computers
  const s0 = v.group(g2);
  [[520, 420], [805, 420], [1090, 420]].forEach(([x, y], i) => { v.pop(v.put(s0, P('laptop'), x, y + 60, 0.8), c2.at(0, 0.3 + i * 0.3)); });
  const hop = v.put(s0, P('bug'), 520, 380, 0.4); v.pop(hop, c2.at(0, 1.4)); v.slide(hop, c2.at(0, 2), 285, 0, 0.8); v.slide(hop, c2.at(0, 3), 570, 0, 0.8);
  v.hide(s0, c2.at(1, 0));
  // 1: boot sector
  tag('Boot sector virus', 1);
  const s1 = v.group(g2);
  v.pop(v.put(s1, P('disk'), 700, 420, 1.2), c2.at(1, 0.2));
  v.text(s1, 'MBR', 700, 500, c2.at(1, 0.4), 22, '#a3bbd0');
  v.pop(v.put(s1, P('bug'), 700, 420, 0.35), c2.at(1, 1.2));
  const pw = v.put(s1, `<circle r="44" fill="#123c60" stroke="${GOOD}" stroke-width="6"/><path d="M0 -24 v22 M-16 -14 a22 22 0 1 0 32 0" stroke="${GOOD}" stroke-width="6" fill="none" stroke-linecap="round"/>`, 960, 420);
  v.pop(pw, c2.at(1, 2)); v.grow(pw, c2.at(1, 2.6), 1.2);
  v.draw(s1, 'M920 420 H760', c2.at(1, 3), RED, 5, 0.5);
  v.text(s1, 'loads at every start-up', 805, 560, c2.at(1, 3.2), 22, RED);
  v.hide(s1, c2.at(2, 0));
  // 2: macro
  tag('Macro virus', 2);
  const s2 = v.group(g2);
  const doc = v.pop(v.put(s2, P('file'), 805, 420, 1.3), c2.at(2, 0.1));
  const mbug = v.put(s2, P('bug'), 805, 420, 0.35);
  tl.fromTo(mbug, { autoAlpha: 0, y: 0 }, { autoAlpha: 1, y: -170, duration: 0.6, ease: 'back.out(2)' }, c2.at(2, 1.6));
  v.text(s2, 'opened = runs!', 805, 560, c2.at(2, 1.8), 22, RED);
  v.hide(s2, c2.at(3, 0));
  // 3: web scripting
  tag('Web scripting virus', 3);
  const s3 = v.group(g2);
  v.pop(v.put(s3, browser(520, 320, 'news-site.com'), 805, 430), c2.at(3, 0.1));
  const ad = v.put(s3, popup('WIN A PHONE!', GOLD), 880, 460); v.pop(ad, c2.at(3, 0.8));
  v.pop(v.put(s3, P('bug'), 960, 470, 0.3), c2.at(3, 1.8));
  v.hide(s3, c2.at(4, 0));
  // 4: resident
  tag('Resident virus', 4);
  const s4 = v.group(g2);
  ['#629cc3', '#4cc38a', '#f2b544'].forEach((col, i) => {
    const app = v.put(s4, `<rect x="-50" y="-50" width="100" height="100" rx="24" fill="${col}" stroke="${INK}" stroke-width="5"/>`, 620 + i * 185, 420);
    v.pop(app, c2.at(4, 0.2 + i * 0.2));
    v.pop(v.put(s4, P('bug'), 650 + i * 185, 390, 0.25), c2.at(4, 1 + i * 0.5));
  });
  v.text(s4, 'infects apps as you open them', 805, 560, c2.at(4, 1), 22, RED);
  v.hide(s4, c2.at(5, 0));
  // 5: polymorphic: keeps changing shape, the antivirus can't match it
  tag('Polymorphic virus', 5);
  const s5 = v.group(g2);
  const poly = v.put(s5, P('bug'), 700, 420, 0.9); v.pop(poly, c2.at(5, 0.1));
  [0, 1, 2, 3].forEach((i) => tl.to(poly, { scaleX: [1.3, 0.7, 1.1, 0.9][i], scaleY: [0.7, 1.3, 0.9, 1.15][i], rotation: [20, -25, 10, 0][i], duration: 0.3, transformOrigin: '50% 50%' }, c2.at(5, 0.6 + i * 0.6)));
  v.pop(v.put(s5, P('magnifier'), 980, 420, 0.8), c2.at(5, 1.5));
  v.bubble(s5, 'no match?!', 1010, 330, c2.at(5, 2.4), c2.at(6, 0), 'plain', 20);
  // 6: antivirus quarantines it
  v.pop(v.put(s5, K.shield(), 960, 440, 1), c2.at(6, 0.2));
  v.pop(v.put(s5, `<rect x="-90" y="-70" width="180" height="140" rx="10" fill="#0f3b3a" stroke="${GOOD}" stroke-width="5" stroke-dasharray="10 8"/><text y="96" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="20" fill="${GOOD}">QUARANTINE</text>`, 700, 420), c2.at(6, 0.8));

  // ---------- Worms: hop by themselves ----------
  const c3 = C.chapter(3, { heading: 'Worms copy THEMSELVES' });
  const g3 = c3.g;
  const pcs = [[480, 300], [760, 230], [1060, 290], [520, 560], [820, 520], [1120, 560]];
  [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5]].forEach(([a, b], i) => v.draw(g3, `M${pcs[a][0]} ${pcs[a][1] - 40} L${pcs[b][0]} ${pcs[b][1] - 40}`, c3.at(0, 0.3 + i * 0.1), '#2c5a80', 4, 0.4));
  const pcEls = pcs.map(([x, y], i) => v.pop(v.put(g3, P('laptop'), x, y, 0.6), c3.at(0, 0.2 + i * 0.12)));
  const worm = v.put(g3, `<path d="M-30 0 q10 -16 20 0 t20 0 t20 0" stroke="${RED}" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="32" cy="0" r="9" fill="${RED}"/>`, 480, 250);
  v.pop(worm, c3.at(1, 0));
  const path = [[760, 180], [1060, 240], [1120, 510], [820, 470], [520, 510]];
  path.forEach(([x, y], i) => v.slide(worm, c3.at(1, 0.5 + i * 0.9), x - 480, y - 250, 0.7));
  pcs.forEach(([x, y], i) => v.pop(v.put(g3, P('bug'), x, y - 50, 0.25), c3.at(1, 0.6 + i * 0.75)));
  v.pop(v.put(g3, K.chip('no file needed!', 'bad', 22), 805, 650), c3.at(2, 0.3));
  // storage fills up and crashes; a backdoor opens
  const bar = v.put(g3, `<rect x="-60" y="-10" width="120" height="20" rx="6" fill="#0c3052" stroke="${INK}" stroke-width="3"/><rect class="fill" x="-58" y="-8" width="10" height="16" rx="4" fill="${RED}"/>`, 760, 120);
  v.pop(bar, c3.at(3, 0)); tl.to(bar.querySelector('.fill'), { attr: { width: 116 }, duration: 1.4 }, c3.at(3, 0.2));
  v.pop(v.put(g3, K.cross(22), 860, 120), c3.at(3, 1.6));
  v.stream(g3, 'data', 'bad', 1060, 250, 1240, 120, c3.at(3, 2.4), c3.end(3) + 0.8, 0.9);
  v.pop(v.put(g3, K.chip('WannaCry → the NHS', 'bad', 24), 805, 650), c3.at(4, 0.2));
  pcEls.forEach((el, i) => v.pop(v.put(g3, K.padlock(false, RED), pcs[i][0], pcs[i][1] - 50, 0.4), c3.at(4, 0.6 + i * 0.15)));

  // ---------- Trojans, rootkits, browser hijackers ----------
  const c4 = C.chapter(4, { heading: 'Sneaky disguises' });
  const g4 = c4.g;
  const tro = v.group(g4);
  v.pop(v.put(tro, P('laptop'), 1120, 520, 0.9), c4.at(0, 0));
  const hz = v.put(tro, horse, 300, 560, 0.9);
  tl.fromTo(hz, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c4.at(0, 0.2));
  v.slide(hz, c4.at(0, 0.4), 520, 0, 2.2, 'power1.inOut');
  [0, 1, 2].forEach((i) => { const b = v.put(tro, P('bug'), 820, 520, 0.3); tl.fromTo(b, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, c4.at(0, 2.8 + i * 0.25)); v.slide(b, c4.at(0, 2.8 + i * 0.25), 220 + i * 30, -60 - i * 40, 0.6); });
  v.pop(v.put(tro, K.chip('Download from OFFICIAL stores only', 'good', 24), 805, 160), c4.at(1, 0.2));
  v.hide(tro, c4.at(2, 0));
  const rk = v.group(g4);
  const kb = v.pop(v.put(rk, P('bug'), 640, 420, 1), c4.at(2, 0.1));
  v.pop(v.put(rk, crown, 640, 330, 1.3), c4.at(2, 0.7));
  v.text(rk, 'ROOT', 640, 230, c4.at(2, 0.9), 30, GOLD);
  const av = v.pop(v.put(rk, K.shield(), 1000, 420, 1), c4.at(2, 1.5));
  tl.to(av, { autoAlpha: 0.15, duration: 0.6 }, c4.at(2, 3.2));
  v.pop(v.put(rk, K.cross(26), 1000, 420), c4.at(2, 3.4));
  v.text(rk, 'antivirus switched off!', 1000, 540, c4.at(2, 3.6), 20, RED);
  ['slow apps', 'crashes', 'antivirus off'].forEach((t, i) => v.pop(v.put(rk, K.chip(t, 'plain', 20), 560 + i * 240, 640), c4.at(3, 0.3 + i * 0.6)));
  v.hide(rk, c4.at(4, 0));
  const br = v.put(g4, browser(640, 380, 'my-search.com'), 805, 420);
  v.pop(br, c4.at(4, 0));
  const u = br.querySelector('.url');
  v.every((t) => { const s = t > c4.at(4, 2) ? 'totally-legit-search.biz' : 'my-search.com'; if (u.textContent !== s) u.textContent = s; u.setAttribute('fill', t > c4.at(4, 2) ? '#c0392b' : INK); });
  v.pop(v.put(g4, P('bug'), 1080, 280, 0.35), c4.at(4, 1.9));
  v.text(g4, 'homepage hijacked!', 805, 470, c4.at(4, 2.4), 30, RED);

  // ---------- Spyware & adware ----------
  const c5 = C.chapter(5, { heading: 'Spyware watches · adware pesters' });
  const g5 = c5.g;
  v.pop(v.put(g5, P('person'), 560, 620, 0.9), c5.at(0, 0));
  v.pop(v.put(g5, P('laptop'), 760, 620, 1.1), c5.at(0, 0.2));
  const peeper = v.pop(v.put(g5, P('eye'), 1120, 220, 0.7), c5.at(0, 0.8));
  tl.to(peeper, { x: -20, duration: 0.6, yoyo: true, repeat: 3 }, c5.at(0, 1.2));
  // keylogger: keys light up and the letters fly to the attacker
  const keys = v.group(g5);
  tl.fromTo(keys, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c5.at(1, 0));
  'PASS1'.split('').forEach((ch, i) => {
    const key = v.put(keys, `<rect x="-22" y="-22" width="44" height="44" rx="8" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><text y="9" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="24" fill="${INK}">${ch}</text>`, 640 + i * 56, 330);
    tl.to(key.firstChild, { attr: { fill: GOLD }, duration: 0.1, yoyo: true, repeat: 1 }, c5.at(1, 0.5 + i * 0.4));
    const fly = v.put(keys, `<text text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="26" fill="${RED}">${ch}</text>`, 640 + i * 56, 330);
    tl.fromTo(fly, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, c5.at(1, 0.6 + i * 0.4));
    v.slide(fly, c5.at(1, 0.6 + i * 0.4), 1120 - (640 + i * 56), -60, 0.7);
  });
  v.hide(keys, c5.at(2, 0));
  // system monitor: screenshots snapping
  [0, 1, 2].forEach((i) => { const shot = v.put(g5, `<rect x="-60" y="-40" width="120" height="80" rx="6" fill="${PAPER}" stroke="${RED}" stroke-width="4"/>`, 760, 520); tl.fromTo(shot, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, c5.at(2, 0.3 + i * 0.6)); v.slide(shot, c5.at(2, 0.4 + i * 0.6), 340, -260 + i * 40, 0.6); v.hide(shot, c5.at(3, 0)); });
  // stalkerware: a phone with a trail of location pins
  const stalk = v.group(g5);
  tl.fromTo(stalk, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c5.at(3, 0));
  v.put(stalk, `<rect x="-300" y="-150" width="600" height="300" rx="16" fill="#0f3557" stroke="${STONE}" stroke-width="4"/>` + [-200, -80, 40, 170].map((x, i) => `<path transform="translate(${x} ${[-40, 30, -20, 40][i]})" d="M0 0 c-18 -22 -18 -46 0 -50 c18 4 18 28 0 50 z" fill="${RED}"/>`).join(''), 805, 330);
  v.draw(stalk, 'M605 290 Q 680 400 725 360 T 845 310 T 975 370', c5.at(3, 0.5), RED, 4, 1.4);
  v.hide(stalk, c5.at(4, 0));
  // tracking cookie: accept or decline
  const ck = v.group(g5);
  v.pop(v.put(ck, cookie, 805, 300, 1.3), c5.at(4, 0));
  v.pop(v.put(ck, K.chip('Accept', 'plain', 22), 700, 440), c5.at(4, 0.6));
  const dec = v.pop(v.put(ck, K.chip('Decline', 'good', 22), 910, 440), c5.at(4, 0.8));
  v.grow(dec, c5.at(4, 1.8), 1.2);
  v.hide(ck, c5.at(5, 0));
  // adware: pop-ups everywhere
  ['WIN!', 'FREE!', '50% OFF', 'CLICK ME', 'PRIZE!', 'DEAL!'].forEach((t, i) => v.pop(v.put(g5, popup(t, i % 2 ? GOLD : RED), 560 + (i % 3) * 240, 230 + Math.floor(i / 3) * 150, 0.9), c5.at(5, 0.3 + i * 0.35)));

  // ---------- Ransomware ----------
  const c6 = C.chapter(6, { heading: 'Ransomware: pay up... or else' });
  const g6 = c6.g;
  v.pop(v.put(g6, screen(560, 360), 805, 380), c6.at(0, 0));
  const files = [0, 1, 2, 3].map((i) => v.pop(v.put(g6, P('file'), 650 + i * 100, 360, 0.5), c6.at(0, 0.3 + i * 0.15)));
  files.forEach((f, i) => { v.hide(f, c6.at(1, 0.2 + i * 0.2), 0.15); v.pop(v.put(g6, K.padlock(false, RED), 650 + i * 100, 360, 0.5), c6.at(1, 0.3 + i * 0.2)); });
  v.bubble(g6, 'PAY 2 BITCOIN', 805, 300, c6.at(1, 1.6), c6.at(2, 0), 'bad', 22);
  const lock = v.group(g6);
  tl.fromTo(lock, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c6.at(2, 0));
  v.put(lock, `<rect x="-266" y="-166" width="532" height="332" rx="6" fill="#3d1a2c"/>`, 805, 380);
  v.text(lock, 'YOUR PC IS LOCKED', 805, 300, c6.at(2, 0.1), 30, RED);
  v.count(lock, 805, 400, 3600, 3540, c6.at(2, 0.2), c6.at(2, 2.6), (n) => { const s = Math.round(n); return `00:${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 54, PAPER);
  v.hide(lock, c6.at(3, 0));
  const scare = v.pop(v.put(g6, popup('VIRUS DETECTED!', RED), 805, 340, 1.4), c6.at(3, 0.1));
  v.hide(v.pop(v.put(g6, K.chip('Buy FixIt Pro: £49.99', 'gold', 22), 805, 470), c6.at(3, 1)), c6.at(4, 0));
  v.hide(scare, c6.at(4, 0));
  const leak = v.group(g6);
  tl.fromTo(leak, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c6.at(4, 0));
  v.put(leak, `<rect x="-266" y="-166" width="532" height="332" rx="6" fill="#123c60"/>`, 805, 380);
  v.pop(v.put(leak, P('news'), 1120, 250, 0.9), c6.at(4, 0.4));
  [0, 1, 2].forEach((i) => { const f = v.put(leak, P('file'), 700, 380, 0.4); tl.fromTo(f, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, c6.at(4, 0.6 + i * 0.4)); v.slide(f, c6.at(4, 0.6 + i * 0.4), 400, -120, 0.7); v.hide(f, c6.at(4, 1.4 + i * 0.4), 0.1); });
  v.pop(v.put(leak, K.chip('pay to unlock + pay to stop the leak', 'bad', 20), 805, 470), c6.at(4, 2));
  v.hide(leak, c6.at(5, 0));
  [['disk', 'offline backups'], ['gear', 'updates'], ['shield', 'antivirus'], ['staff', 'training']].forEach(([ic, lab], i) => {
    v.pop(v.put(g6, P(ic), 560 + i * 165, 660 - (ic === 'staff' ? 0 : 40), ic === 'staff' ? 0.5 : 0.45), c6.at(5, 0.3 + i * 0.6));
    v.text(g6, lab, 560 + i * 165, 700, c6.at(5, 0.5 + i * 0.6), 17, GOOD);
  });

  // ---------- Bots and botnets ----------
  const c7 = C.chapter(7, { heading: 'Botnet: an army of infected computers' });
  const g7 = c7.g;
  const boss = v.pop(v.put(g7, P('hacker'), 470, 400, 0.9), c7.at(0, 0));
  const b1 = v.pop(v.put(g7, P('bot'), 700, 300, 0.7), c7.at(0, 0.8));
  v.stream(g7, 'spam', 'bad', 700, 300, 900, 200, c7.at(0, 2), c7.at(1, 0), 1);
  const army = [];
  for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) army.push([700 + k * 110, 260 + r * 120]);
  army.forEach(([x, y], i) => { if (i) { v.pop(v.put(g7, P('bot'), x, y, 0.5), c7.at(1, 0.2 + i * 0.15)); } });
  army.forEach(([x, y], i) => { if (i % 3 === 0) v.draw(g7, `M520 380 L${x - 30} ${y}`, c7.at(1, 0.4 + i * 0.12), RED, 2.5, 0.3, '6 6'); });
  const target = v.pop(v.put(g7, P('server'), 1180, 560, 0.7), c7.at(2, 0));
  v.shake(target, c7.at(2, 0.6), 8);
  v.pop(v.put(g7, K.cross(26), 1180, 400), c7.at(2, 1.4));
  v.text(g7, 'massive scale!', 960, 650, c7.at(2, 0.4), 26, RED);

  // ---------- Exam tip ----------
  C.chapter(8, S[8]);
};
