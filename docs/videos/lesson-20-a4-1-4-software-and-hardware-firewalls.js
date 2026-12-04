/* Lesson 20 - Software & Hardware Firewalls: hand-made scenes. */
StudyVideo.scenes['lesson-20-a4-1-4-software-and-hardware-firewalls'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const F = 'font-family="IBM Plex Sans, sans-serif" font-weight="800"', A = 'font-family="Anton, Impact, sans-serif"';
  // a brick firewall with a gate in the middle
  const fw = (h = 380) => `<rect x="-36" y="${-h / 2}" width="72" height="${h}" rx="6" fill="#b5523b" stroke="${INK}" stroke-width="5"/>` + Array.from({ length: Math.floor(h / 30) }, (_, k) => `<path d="M-36 ${-h / 2 + 30 * (k + 1)} H36 M${k % 2 ? -12 : 12} ${-h / 2 + 30 * k} v30" stroke="${INK}" stroke-width="2.5" opacity=".6"/>`).join('') + `<path d="M-10 ${-h / 2 - 30} q 10 -26 0 -40 q 24 18 10 40 z" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>`;
  const box = `<rect x="-90" y="-36" width="180" height="72" rx="10" fill="#b5523b" stroke="${INK}" stroke-width="5"/><text y="9" text-anchor="middle" ${A} font-size="24" fill="${PAPER}">FIREWALL</text>` + [0, 1, 2].map((k) => `<circle cx="${-60 + k * 18}" cy="22" r="4" fill="${GOOD}"/>`).join('');
  const env = (front) => `<rect x="-80" y="-50" width="160" height="100" rx="8" fill="${PAPER}" stroke="${INK}" stroke-width="5"/>` + (front ? `<rect x="-70" y="-40" width="90" height="40" rx="4" fill="#ffe9a8" stroke="${INK}" stroke-width="3"/><text x="-25" y="-26" text-anchor="middle" ${F} font-size="11" fill="${INK}">IP · port</text><text x="-25" y="-10" text-anchor="middle" ${F} font-size="11" fill="${INK}">protocol</text>` : '') + `<path d="M-80 -50 L0 10 L80 -50" stroke="${INK}" stroke-width="3" fill="none" opacity="${front ? 0.25 : 1}"/>`;
  const notebook = `<rect x="-70" y="-90" width="140" height="180" rx="10" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><text y="-56" text-anchor="middle" ${F} font-size="15" fill="${INK}">CONNECTIONS</text>` + [0, 1, 2].map((k) => `<path d="M-50 ${-26 + k * 34} h100" stroke="#5d6c7b" stroke-width="7" stroke-linecap="round"/>`).join('');

  // ---------- Intro: the bouncer ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, fw(300), 1050, 500, 0.9), c0.at(1, 0.2));
  v.pop(v.put(c0.g, K.chip('the network\'s bouncer', 'acc', 18), 1050, 690), c0.at(1, 1.2));
  v.stream(c0.g, 'OK', 'good', 880, 460, 1220, 460, c0.at(1, 1.4), c0.at(2, 3), 1.6);

  // ---------- What is a firewall? ----------
  const c1 = C.chapter(1, { heading: 'What is a firewall?' });
  const g1 = c1.g;
  v.pop(v.put(g1, P('globe'), 470, 400, 0.8), c1.at(0, 3)); v.text(g1, 'internet: untrusted', 470, 520, c1.at(0, 3.2), 18, RED);
  v.pop(v.put(g1, P('building'), 1130, 520, 0.55), c1.at(0, 1)); v.text(g1, 'school: trusted', 1130, 560, c1.at(0, 1.2), 18, GOOD);
  const wall = v.pop(v.put(g1, fw(), 805, 450), c1.at(0, 0.3));
  v.pop(v.put(g1, `<rect x="-150" y="-80" width="300" height="160" rx="12" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><text y="-48" text-anchor="middle" ${F} font-size="18" fill="${INK}">RULES</text><text x="-120" y="-10" ${F} font-size="17" fill="#1d8a57">✓ allow: web (443)</text><text x="-120" y="22" ${F} font-size="17" fill="#c0392b">✗ block: remote login</text><text x="-120" y="54" ${F} font-size="17" fill="#c0392b">✗ block: unknown</text>`, 805, 170, 0.8), c1.at(1, 0.6));
  // allowed packet passes
  const ok = v.put(g1, K.packet('web', 'good'), 0, 0);
  tl.fromTo(ok, { x: 560, y: 420, autoAlpha: 0 }, { x: 760, y: 420, autoAlpha: 1, duration: 1 }, c1.at(1, 2));
  tl.to(ok, { x: 1060, duration: 1 }, c1.at(1, 3.4));
  v.pop(v.put(g1, K.tick(16), 805, 340), c1.at(1, 3.2));
  // blocked packet bounces
  const bad = v.put(g1, K.packet('remote', 'bad'), 0, 0);
  tl.fromTo(bad, { x: 560, y: 520, autoAlpha: 0 }, { x: 750, y: 520, autoAlpha: 1, duration: 0.9 }, c1.at(2, 0.1));
  tl.to(bad, { x: 600, y: 600, rotation: -30, duration: 0.5, ease: 'power2.out' }, c1.at(2, 1));
  tl.to(bad, { autoAlpha: 0, duration: 0.3 }, c1.at(2, 1.8));
  v.pop(v.put(g1, K.cross(16), 805, 640), c1.at(2, 1));
  // without the wall: everything floods in
  v.hide(wall, c1.at(3, 0.2));
  v.stream(g1, '?', 'bad', 560, 460, 1080, 480, c1.at(3, 0.4), c1.at(3, 3.6), 0.4);
  v.pop(v.put(g1, K.chip('no firewall = wide open', 'bad', 20), 805, 640), c1.at(3, 1.4));

  // ---------- Software vs hardware ----------
  const c2 = C.chapter(2, { heading: 'Software vs hardware firewalls' });
  const g2 = c2.g;
  v.draw(g2, 'M805 160 V700', c2.at(0, 0), '#2c5a80', 4, 0.4);
  v.pop(v.put(g2, K.chip('SOFTWARE', 'acc', 22), 600, 180), c2.at(1, 0.2));
  v.pop(v.put(g2, K.chip('HARDWARE', 'acc', 22), 1020, 180), c2.at(1, 3));
  const lap = v.pop(v.put(g2, P('laptop'), 600, 400, 0.9), c2.at(1, 0.6));
  v.pop(v.put(g2, `<rect x="-60" y="-26" width="120" height="44" rx="8" fill="#b5523b" stroke="${INK}" stroke-width="4"/><text y="5" text-anchor="middle" ${F} font-size="15" fill="${PAPER}">program</text>`, 600, 330), c2.at(1, 1.4));
  v.pop(v.put(g2, box, 1020, 300), c2.at(1, 3.6));
  [920, 1020, 1120].forEach((x, i) => { v.pop(v.put(g2, P('laptop'), x, 470, 0.45), c2.at(2, 2.6 + i * 0.2)); v.draw(g2, `M1020 340 L${x} 410`, c2.at(2, 2.4), STONE, 3, 0.4); });
  // protection bubbles
  v.pop(v.put(g2, `<circle r="110" fill="${GOOD}" opacity=".15" stroke="${GOOD}" stroke-width="4"/>`, 600, 370), c2.at(2, 0.4));
  v.pop(v.put(g2, `<rect x="-170" y="-130" width="340" height="230" rx="30" fill="${GOOD}" opacity=".12" stroke="${GOOD}" stroke-width="4"/>`, 1020, 380), c2.at(2, 2.4));
  v.pop(v.put(g2, K.chip('which apps can connect', 'acc', 16), 600, 540), c2.at(3, 1));
  v.pop(v.put(g2, K.chip('at the network edge', 'acc', 16), 1020, 540), c2.at(3, 3.4));
  v.text(g2, 'e.g. Windows Defender Firewall', 600, 620, c2.at(4, 0.2), 17, GOLD);
  v.text(g2, 'e.g. the school\'s edge box', 1020, 620, c2.at(4, 2.4), 17, GOLD);

  // ---------- Layered defence ----------
  const c3 = C.chapter(3, { heading: 'Layered defence: use both' });
  const g3 = c3.g;
  v.pop(v.put(g3, P('globe'), 470, 300, 0.55), c3.at(0, 0.2));
  v.pop(v.put(g3, `<rect x="-280" y="-200" width="560" height="400" rx="24" fill="#0f3557" stroke="${STONE}" stroke-width="4"/>`, 940, 440), c3.at(0, 0.4));
  v.pop(v.put(g3, fw(260), 640, 440, 0.8), c3.at(0, 2));
  v.stream(g3, 'junk', 'bad', 470, 380, 600, 420, c3.at(0, 2.6), c3.at(1, 2), 0.7);
  const pcs = [[800, 360], [960, 360], [1120, 360], [800, 560], [960, 560], [1120, 560]];
  const shields = pcs.map(([x, y], i) => { v.pop(v.put(g3, P('laptop'), x, y, 0.45), c3.at(0, 0.6 + i * 0.1)); return v.pop(v.put(g3, `<circle r="62" fill="none" stroke="${GOOD}" stroke-width="4" stroke-dasharray="8 6"/>`, x, y - 22), c3.at(1, 0.3 + i * 0.15)); });
  // USB virus starts inside
  v.pop(v.put(g3, P('usb'), 860, 470, 0.4), c3.at(2, 1.4));
  const vir = v.pop(v.put(g3, P('bug'), 800, 300, 0.3), c3.at(2, 2.4));
  v.pop(v.put(g3, K.chip('never crossed the edge!', 'bad', 17), 940, 200), c3.at(2, 3));
  [[960, 300], [800, 500]].forEach(([x, y], i) => {
    const b = v.put(g3, P('bug'), 800, 300, 0.25); v.pop(b, c3.at(3, 0.6 + i * 0.5));
    tl.to(b, { x: (x - 800) * 0.6, y: (y - 300) * 0.6, duration: 0.6 }, c3.at(3, 0.8 + i * 0.5));
    tl.to(b, { autoAlpha: 0, duration: 0.2 }, c3.at(3, 1.5 + i * 0.5));
  });
  v.pop(v.put(g3, K.chip('stopped by software firewalls', 'good', 17), 960, 680), c3.at(3, 2));

  // ---------- Filtering techniques ----------
  const c4 = C.chapter(4, { heading: 'Packet filtering vs stateful inspection' });
  const g4 = c4.g;
  v.draw(g4, 'M805 160 V700', c4.at(0, 0.3), '#2c5a80', 4, 0.4);
  v.pop(v.put(g4, K.chip('PACKET FILTERING', 'acc', 20), 600, 180), c4.at(1, 0));
  const parcel = v.pop(v.put(g4, env(true), 600, 340, 1.2), c4.at(1, 0.4));
  v.pop(v.put(g4, P('magnifier'), 520, 300, 0.35), c4.at(1, 2.6));
  v.text(g4, 'header only, like a parcel label', 600, 440, c4.at(1, 1.8), 17, '#a3bbd0');
  v.pop(v.put(g4, K.chip('stateless: no memory', 'amb', 16), 600, 500), c4.at(2, 0.2));
  v.pop(v.put(g4, K.chip('STATEFUL INSPECTION', 'acc', 20), 1020, 180), c4.at(2, 2.4));
  v.pop(v.put(g4, notebook, 1020, 350, 0.95), c4.at(2, 2.8));
  const fake = v.pop(v.put(g4, K.packet('"reply"', 'bad'), 1020, 500), c4.at(2, 5.2));
  v.pop(v.put(g4, K.cross(14), 1100, 500), c4.at(2, 6.2));
  v.text(g4, 'no matching request: blocked', 1020, 550, c4.at(2, 6.2), 15, RED);
  v.pop(v.put(g4, K.chip('⚡ fast · busy networks', 'good', 16), 600, 620), c4.at(3, 0.4));
  v.pop(v.put(g4, K.chip('more resources · much safer', 'good', 16), 1020, 620), c4.at(3, 3.6));

  // ---------- Application layer & rules ----------
  const c5 = C.chapter(5, { heading: 'Application layer & rules' });
  const g5 = c5.g;
  const mail = v.pop(v.put(g5, env(false), 640, 330, 1.1), c5.at(0, 0.6));
  const op = v.put(g5, `<rect x="-60" y="-80" width="120" height="100" rx="6" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>` + [0, 1, 2].map((k) => `<rect x="-44" y="${-64 + k * 22}" width="88" height="8" rx="3" fill="#5d6c7b"/>`).join(''), 640, 300);
  v.pop(op, c5.at(0, 2.6)); v.slide(op, c5.at(0, 2.8), 0, -50, 0.5);
  const e1 = v.pop(v.put(g5, P('bug'), 680, 260, 0.3), c5.at(1, 2.4));
  const e2 = v.pop(v.put(g5, K.chip('next-generation firewall', 'acc', 17), 640, 470), c5.at(1, 0.4));
  const e3 = v.pop(v.put(g5, K.chip('virus found in the email', 'bad', 16), 640, 520), c5.at(1, 2.8));
  [mail, op, e1, e2, e3].forEach((e) => v.hide(e, c5.at(2, 0)));
  // inbound / outbound arrows round a building
  v.pop(v.put(g5, P('building'), 1050, 420, 0.45), c5.at(2, 0.1));
  v.draw(g5, 'M820 300 H960', c5.at(2, 0.4), STONE, 6, 0.4);
  v.pop(v.put(g5, K.chip('IN: block remote logins', 'bad', 16), 880, 260), c5.at(2, 1.2));
  v.draw(g5, 'M1140 360 H1240', c5.at(3, 0.3), STONE, 6, 0.4);
  v.pop(v.put(g5, P('bug'), 1100, 380, 0.25), c5.at(3, 1.2));
  v.bubble(g5, 'calling the hacker…', 1180, 300, c5.at(3, 2), c5.at(4, 0), 'bad', 15);
  v.pop(v.put(g5, K.chip('OUT: stop phoning home', 'good', 16), 1110, 500), c5.at(3, 3));
  [['allow-list (strongest)', 'good', 0], ['block-list of known bad', 'amb', 1]].forEach(([t, k, i]) => v.pop(v.put(g5, K.chip(t, k, 17), 640 + i * 330, 640), c5.at(4, 1 + i * 2)));

  // ---------- A gap in the defences ----------
  const c6 = C.chapter(6, { heading: 'Case study: a gap in the defences' });
  const g6 = c6.g;
  v.pop(v.put(g6, `<rect x="-300" y="-190" width="600" height="380" rx="24" fill="#0f3557" stroke="${STONE}" stroke-width="4"/>`, 900, 460), c6.at(0, 0.2));
  v.pop(v.put(g6, fw(280), 560, 460, 0.8), c6.at(0, 0.8));
  v.pop(v.put(g6, P('globe'), 430, 280, 0.45), c6.at(0, 0.4));
  [[800, 400], [960, 400], [1120, 400]].forEach(([x, y], i) => v.pop(v.put(g6, P('laptop'), x, y, 0.45), c6.at(0, 1.2 + i * 0.15)));
  const inf = v.put(g6, P('laptop') + `<g transform="translate(30 -60) scale(.5)">${P('bug')}</g>`, 1300, 580, 0.5);
  v.pop(inf, c6.at(1, 0.2)); v.slide(inf, c6.at(1, 0.6), -320, 0, 1.2);
  v.draw(g6, 'M980 560 C820 640 640 640 560 480 C520 380 460 320 430 290', c6.at(2, 1), RED, 4, 1.4, '10 8');
  v.stream(g6, 'data', 'bad', 960, 560, 440, 300, c6.at(2, 1.4), c6.at(3, 0), 0.9);
  v.bubble(g6, 'all quiet here 💤', 640, 220, c6.at(2, 4.4), c6.at(3, 0), 'plain', 16);
  v.pop(v.put(g6, K.chip('outbound rules', 'good', 18), 800, 690), c6.at(3, 1));
  v.pop(v.put(g6, K.chip('software firewalls', 'good', 18), 1060, 690), c6.at(3, 1.8));

  // ---------- Exam tip ----------
  C.chapter(7, S[7]);
};
