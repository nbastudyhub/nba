/* Lesson 11 - Operating Systems and Mobile Devices: hand-made scenes. */
StudyVideo.scenes['lesson-11-a2-1-4-5-operating-systems-and-mobile-devices'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const phone = (w = 200, h = 360, fill = '#0f3557') => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="#0c1a2a" stroke="${INK}" stroke-width="6"/><rect class="scr" x="${-w / 2 + 12}" y="${-h / 2 + 16}" width="${w - 24}" height="${h - 32}" rx="16" fill="${fill}"/>`;
  const box = (t, col) => `<rect x="-110" y="-50" width="220" height="100" rx="14" fill="#0f3557" stroke="${col}" stroke-width="4"/><text y="8" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="22" letter-spacing="1" fill="${PAPER}">${t}</text>`;
  const pkg = `<rect x="-26" y="-22" width="52" height="44" rx="6" fill="${GOOD}" stroke="${INK}" stroke-width="4"/><path d="M-26 -6 H26 M0 -22 V22" stroke="${INK}" stroke-width="3"/>`;
  const chip = `<rect x="-90" y="-90" width="180" height="180" rx="12" fill="#20262e" stroke="${INK}" stroke-width="6"/><rect x="-60" y="-60" width="120" height="120" rx="6" fill="#3f4d5c"/>` + [-70, -35, 0, 35, 70].map((p) => `<rect x="${p - 6}" y="-110" width="12" height="20" fill="#a3bbd0"/><rect x="${p - 6}" y="90" width="12" height="20" fill="#a3bbd0"/><rect x="-110" y="${p - 6}" width="20" height="12" fill="#a3bbd0"/><rect x="90" y="${p - 6}" width="20" height="12" fill="#a3bbd0"/>`).join('') + `<text y="10" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="26" fill="${PAPER}">CPU</text>`;

  // ---------- Intro: an update arrow tries to reach an old laptop and stops ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, P('laptop'), 1100, 600, 0.7), c0.at(1, 0));
  const up = v.put(c0.g, pkg, 900, 300);
  v.pop(up, c0.at(1, 0.6)); v.slide(up, c0.at(1, 1), 120, 120, 0.8);
  v.pop(v.put(c0.g, K.cross(20), 1020, 420), c0.at(1, 2));
  v.hide(up, c0.at(1, 2.2), 0.2);

  // ---------- OS vulnerabilities: the OS layer, and a calendar running out ----------
  const c1 = C.chapter(1, { heading: 'The operating system (OS)' });
  const g1 = c1.g;
  const layers = [['APPS', STONE, 260], ['OPERATING SYSTEM', GOLD, 380], ['HARDWARE', '#a3bbd0', 500]];
  layers.forEach(([t, col, y], i) => v.pop(v.put(g1, `<rect x="-260" y="-46" width="520" height="92" rx="14" fill="#0f3557" stroke="${col}" stroke-width="4"/><text y="10" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="28" letter-spacing="2" fill="${PAPER}">${t}</text>`, 805, y), c1.at(0, 0.2 + i * 0.6)));
  v.draw(g1, 'M640 360 l16 24 l-12 14', c1.at(1, 1.6), RED, 5, 0.4);
  v.pop(v.put(g1, P('hacker'), 1170, 420, 0.6), c1.at(1, 2));
  const cal = v.group(g1);
  tl.fromTo(cal, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c1.at(2, 0));
  v.put(cal, `<rect x="-480" y="-280" width="960" height="560" rx="20" fill="#03203C" opacity=".95"/>`, 805, 420);
  v.put(cal, `<rect x="-140" y="-120" width="280" height="240" rx="14" fill="${PAPER}" stroke="${INK}" stroke-width="6"/><rect x="-140" y="-120" width="280" height="60" rx="14" fill="${RED}"/><text y="-80" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="26" fill="${PAPER}">SUPPORT ENDS</text>`, 805, 400);
  v.count(cal, 805, 420, 2014, 2025, c1.at(2, 0.3), c1.at(2, 2.4), (n) => Math.round(n), 64, INK);
  v.text(cal, 'END OF LIFE', 805, 480, c1.at(2, 2.6), 26, RED);
  v.text(cal, 'no more security updates · holes stay open', 805, 600, c1.at(2, 3.2), 22, '#ffb3b4', 50);

  // ---------- Why people don't upgrade ----------
  const c2 = C.chapter(2, { heading: "Why old systems hang around" });
  const g2 = c2.g;
  v.pop(v.put(g2, `<rect x="-120" y="-70" width="240" height="140" rx="8" fill="#0c1a2a" stroke="${INK}" stroke-width="5"/><text x="-100" y="-30" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="16" fill="${GOOD}">C:\\&gt; _</text>`, 560, 280), c2.at(0, 1.6));
  v.text(g2, 'command line', 560, 380, c2.at(0, 1.8), 18, '#a3bbd0');
  v.pop(v.put(g2, P('laptop'), 1050, 300, 0.8), c2.at(0, 2.2));
  v.text(g2, 'graphical', 1050, 380, c2.at(0, 2.4), 18, '#a3bbd0');
  [['coin', 'cost', 1, 0.3], ['gear', "software won't work", 1, 1.6], ['disk', 'old hardware', 2, 0.3]].forEach(([ic, t, li, d], i) => { v.pop(v.put(g2, P(ic), 520 + i * 285, 520, 0.6), c2.at(li, d)); v.text(g2, t, 520 + i * 285, 600, c2.at(li, d + 0.2), 19, RED); });
  [['gear', 'auto-updates'], ['shield', 'anti-malware'], ['wall', 'firewall']].forEach(([ic, t], i) => { const tx = v.pop(v.put(g2, K.chip(t + ' ON', 'good', 20), 520 + i * 285, 660), c2.at(3, 0.4 + i * 0.7)); });

  // ---------- Real-world attacks: a timeline of disasters ----------
  const c3 = C.chapter(3, { heading: 'When patches weren\'t installed' });
  const g3 = c3.g;
  v.draw(g3, 'M360 600 H1250', c3.at(0, 0), STONE, 5, 1);
  const ev = [['2003', 'Blaster', 'worm crashed millions', 'bug', 0], ['2008', 'Conficker', 'built a botnet', 'bot', 1], ['2017', 'WannaCry', 'ransomware, hit the NHS', 'padlock', 2], ['2018', 'Spectre & Meltdown', 'flaws in the CPU itself', 'gear', 3]];
  ev.forEach(([yr, name, sub, ic, li], i) => {
    const x = 440 + i * 230;
    v.pop(v.put(g3, `<circle r="12" fill="${RED}"/>`, x, 600), c3.at(li, 0));
    v.text(g3, yr, x, 640, c3.at(li, 0.1), 22, PAPER);
    v.pop(v.put(g3, li === 2 ? K.padlock(false, RED) : li === 3 ? chip : P(ic), x, 360, li === 3 ? 0.55 : li === 2 ? 0.8 : 0.7), c3.at(li, 0.3));
    v.text(g3, name, x, 470, c3.at(li, 0.5), 22, RED, 14);
    v.text(g3, sub, x, 530, c3.at(li, 0.9), 16, '#a3bbd0', 18);
  });
  // WannaCry: spreads with no file opened
  v.draw(g3, 'M770 300 q60 -60 120 0', c3.at(2, 3), RED, 4, 0.5, '8 8');

  // ---------- Mobile devices & OEMs: an update relay race ----------
  const c4 = C.chapter(4, { heading: "Who sends your phone's updates?" });
  const g4 = c4.g;
  const ph = v.pop(v.put(g4, phone(), 1140, 430), c4.at(0, 0));
  [0, 1, 2].forEach((i) => { const a = v.put(g4, `<rect x="-24" y="-24" width="48" height="48" rx="12" fill="${[STONE, GOOD, GOLD][i]}"/>`, 1110 + (i % 2) * 60, 340 + Math.floor(i / 2) * 70); v.pop(a, c4.at(0, 1 + i * 0.3)); tl.to(a, { rotation: 360, duration: 0.6, transformOrigin: '50% 50%' }, c4.at(0, 2.2 + i * 0.2)); });
  v.text(g4, 'apps update themselves', 1140, 650, c4.at(0, 2), 18, GOOD);
  const hops = [['GOOGLE / APPLE', 460, 1], ['PHONE MAKER (OEM)', 700, 2], ['NETWORK', 920, 2]];
  hops.forEach(([t, x, li], i) => v.pop(v.put(g4, box(t, i ? GOLD : STONE), x, 260), c4.at(li, i === 2 ? 2 : 0.1)));
  const fix = v.put(g4, pkg, 460, 360);
  v.pop(fix, c4.at(1, 0.6));
  v.slide(fix, c4.at(2, 0.4), 240, 0, 0.8);
  v.slide(fix, c4.at(2, 2.6), 460, 0, 0.8);
  v.text(g4, 'approve…', 700, 340, c4.at(2, 1.4), 18, GOLD);
  v.count(g4, 720, 500, 0, 90, c4.at(3, 0.2), c4.at(3, 2.6), (n) => 'waiting: ' + Math.round(n) + ' days', 30, RED);
  v.pop(v.put(g4, P('hacker'), 1140, 690, 0.45), c4.at(3, 1));

  // ---------- A phone's life cycle: one phone, ageing ----------
  const c5 = C.chapter(5, { heading: 'The life cycle of a mobile device' });
  const g5 = c5.g;
  const stages = [['RELEASE', STONE], ['ACTIVE UPDATES', GOOD], ['END OF SUPPORT', GOLD], ['RISK GROWS', RED]];
  stages.forEach(([t, col], i) => {
    const x = 470 + i * 225;
    v.pop(v.put(g5, phone(130, 230, i === 3 ? '#3d1a2c' : '#0f3557'), x, 420), c5.at(i, 0.1));
    v.pop(v.put(g5, `<rect x="-100" y="-22" width="200" height="44" rx="10" fill="#0f3557" stroke="${col}" stroke-width="3"/><text y="7" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="17" letter-spacing="1" fill="${PAPER}">${t}</text>`, x, 590), c5.at(i, 0.2));
    if (i) v.draw(g5, `M${x - 160} 420 h50`, c5.at(i, 0), STONE, 5, 0.3);
  });
  v.pop(v.put(g5, `<text text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="40" fill="${GOLD}">NEW!</text>`, 470, 420), c5.at(0, 0.6));
  [0, 1, 2].forEach((k) => { const u = v.put(g5, pkg, 695, 260); tl.fromTo(u, { autoAlpha: 0, y: -60 }, { autoAlpha: 1, y: 140, duration: 0.6, ease: 'power2.in' }, c5.at(1, 0.4 + k * 0.6)); tl.to(u, { autoAlpha: 0, duration: 0.1 }, c5.at(1, 1 + k * 0.6)); });
  v.pop(v.put(g5, K.tick(22), 920, 420), c5.at(2, 2.4));
  v.text(g5, 'still works!', 920, 320, c5.at(2, 2.6), 18, GOOD);
  [0, 1, 2].forEach((k) => v.pop(v.put(g5, P('bug'), 1110 + (k - 1) * 38, 380 + (k % 2) * 60, 0.25), c5.at(3, 1 + k * 0.4)));

  // ---------- Reducing the risk ----------
  const c6 = C.chapter(6, { heading: 'Reducing the risk' });
  const g6 = c6.g;
  const old = v.pop(v.put(g6, phone(150, 260, '#3d1a2c'), 560, 400), c6.at(0, 0));
  tl.to(old, { x: -260, autoAlpha: 0, duration: 0.6 }, c6.at(0, 1.6));
  const nw = v.put(g6, phone(150, 260), 820, 400); tl.fromTo(nw, { autoAlpha: 0, x: 200 }, { autoAlpha: 1, x: 0, duration: 0.6 }, c6.at(0, 1.6));
  v.pop(v.put(g6, K.chip('auto-updates ON', 'good', 20), 820, 250), c6.at(1, 0.2));
  v.pop(v.put(g6, `<rect x="-120" y="-60" width="240" height="120" rx="10" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><text y="-16" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="18" fill="${INK}">Updates until:</text><text y="30" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="36" fill="${GOOD}">2032</text>`, 1120, 300), c6.at(2, 0.2));
  v.pop(v.put(g6, P('database'), 1120, 560, 0.6), c6.at(3, 0.2));
  v.pop(v.put(g6, K.cross(18), 1120, 470), c6.at(3, 0.8));
  v.text(g6, 'no unsupported devices near sensitive data', 960, 660, c6.at(3, 1), 17, '#ffb3b4', 46);
  v.pop(v.put(g6, K.chip('MDM: tracks every device', 'acc', 22), 805, 160), c6.at(4, 0.2));

  // ---------- Exam tip ----------
  C.chapter(7, S[7]);
};
