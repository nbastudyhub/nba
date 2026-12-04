/* Lesson 15 - Tools to Assess Vulnerabilities: hand-made scenes. */
StudyVideo.scenes['lesson-15-a2-4-tools-to-assess-vulnerabilities'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const car = `<path d="M-140 -30 h280 v40 h-280 z M-90 -30 l36 -44 h120 l36 44" fill="#3f7aa3" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="-80" cy="12" r="24" fill="#20262e" stroke="${INK}" stroke-width="4"/><circle cx="80" cy="12" r="24" fill="#20262e" stroke="${INK}" stroke-width="4"/>`;
  const clip = (title) => `<rect x="-110" y="-140" width="220" height="280" rx="10" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><rect x="-40" y="-154" width="80" height="28" rx="6" fill="#a3bbd0" stroke="${INK}" stroke-width="4"/><text y="-100" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="20" fill="${INK}">${title}</text>`;
  const portBox = (n, state) => { const col = { open: RED, closed: STONE, filtered: '#3f4d5c' }[state]; return `<rect x="-60" y="-60" width="120" height="120" rx="10" fill="#0f3557" stroke="${col}" stroke-width="5"/><text y="-10" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="26" fill="${PAPER}">${n}</text><text y="30" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="20" fill="${col === '#3f4d5c' ? '#a3bbd0' : col}">${state.toUpperCase()}</text>`; };
  const reg = `<rect x="-200" y="-120" width="400" height="240" rx="10" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><rect x="-200" y="-120" width="400" height="36" rx="10" fill="#a3bbd0"/><text x="-184" y="-96" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="16" fill="${INK}">Registry</text>`
    + [['Startup', 'Teams.exe'], ['Antivirus', 'ON'], ['Firewall', 'ON']].map(([k, val], i) => `<text x="-180" y="${-44 + i * 50}" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="18" fill="${INK}">${k}</text><text class="r${i}" x="180" y="${-44 + i * 50}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="18" fill="#3f7aa3">${val}</text>`).join('');

  // ---------- Intro: Ram-sey in a white hat ----------
  const c0 = C.chapter(0, S[0]);
  v.hide(v.pop(v.put(c0.g, `<path d="M-90 0 h180 M-60 0 v-50 a60 30 0 0 1 120 0 v50" fill="${PAPER}" stroke="${INK}" stroke-width="6"/>`, 640, 352), c0.at(1, 0.4)), c0.at(2, 0));
  v.pop(v.put(c0.g, P('magnifier'), 1050, 420, 0.8), c0.at(1, 1.2));

  // ---------- Vulnerability assessment vs pen test ----------
  const c1 = C.chapter(1, { heading: 'Find the weaknesses first' });
  const g1 = c1.g;
  const service = v.group(g1);
  v.put(service, car, 805, 440, 1.2);
  tl.fromTo(service, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c1.at(0, 0));
  ['open ports', 'missing patches', 'wrong settings'].forEach((t, i) => v.pop(v.put(service, K.chip(t, 'gold', 18), 560 + i * 245, 280), c1.at(0, 1 + i * 1)));
  v.pop(v.put(service, `<path d="M-40 0 h80 M20 -20 l20 20 l-20 20" stroke="${PAPER}" stroke-width="8" fill="none"/>`, 1150, 440), c1.at(0, 4.6));
  v.text(service, 'like a car service', 805, 570, c1.at(0, 5), 22, '#a3bbd0');
  v.hide(service, c1.at(1, 0));
  v.draw(g1, 'M805 140 V690', c1.at(1, 0), '#2c5a80', 4, 0.4);
  v.pop(v.put(g1, K.chip('VULNERABILITY ASSESSMENT', 'good', 20), 580, 160), c1.at(1, 0.2));
  v.pop(v.put(g1, clip('WEAKNESSES'), 580, 420, 0.9), c1.at(1, 0.4));
  [0, 1, 2].forEach((k) => v.pop(v.put(g1, `<text x="-80" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="18" fill="${INK}">${k + 1}. ${['port 3389', 'no patch', 'weak setting'][k]}</text>`, 580, 360 + k * 50), c1.at(1, 1 + k * 0.4)));
  v.pop(v.put(g1, K.chip('PEN TEST', 'gold', 20), 1040, 160), c1.at(1, 2.8));
  const eh = v.pop(v.put(g1, P('hacker'), 1040, 520, 0.8), c1.at(1, 3.2));
  v.pop(v.put(g1, `<path d="M-50 0 h100 M-30 0 v-30 a30 16 0 0 1 60 0 v30" fill="${PAPER}" stroke="${INK}" stroke-width="5"/>`, 1040, 395), c1.at(1, 3.6));
  v.text(g1, 'with permission', 1040, 600, c1.at(1, 4.2), 18, GOOD);
  v.text(g1, 'broad · automated', 580, 640, c1.at(2, 0.4), 20, PAPER);
  v.text(g1, 'deep · manual', 1040, 640, c1.at(2, 3.6), 20, PAPER);
  v.pop(v.put(g1, K.padlock(true, RED), 1170, 300, 0.4), c1.at(3, 2.4));

  // ---------- Port scanner: knock knock ----------
  const c2 = C.chapter(2, { heading: 'Tool 1: port scanner' });
  const g2 = c2.g;
  const states = [['80', 'open', 1], ['443', 'closed', 2], ['22', 'filtered', 3], ['3389', 'open', 4]];
  states.forEach(([n, st, li], i) => v.pop(v.put(g2, portBox(n, st), 480 + i * 210, 420), c2.at(i ? li : 0, i ? 0.2 : 0.6)));
  const knock = v.put(g2, P('magnifier'), 480, 300, 0.5);
  v.pop(knock, c2.at(0, 1.4));
  states.forEach(([, , li], i) => { if (i) v.slide(knock, c2.at(li, 0), i * 210, 0, 0.5); });
  v.bubble(g2, 'I\'m listening!', 480, 340, c2.at(1, 0.4), c2.at(2, 0), 'plain', 16);
  v.bubble(g2, 'nobody here', 690, 340, c2.at(2, 0.4), c2.at(3, 0), 'plain', 16);
  v.pop(v.put(g2, P('wall'), 900, 560, 0.45), c2.at(3, 0.4));
  v.pop(v.put(g2, P('hacker'), 1150, 640, 0.5), c2.at(4, 3));
  v.text(g2, 'Remote Desktop', 1110, 500, c2.at(4, 2.6), 18, RED);
  v.pop(v.put(g2, K.chip('password-guessing target!', 'bad', 18), 1000, 220), c2.at(4, 4.2));

  // ---------- Mapper & registry checker ----------
  const c3 = C.chapter(3, { heading: 'Tools 2 and 3' });
  const g3 = c3.g;
  const map = v.group(g3);
  const nodes = [[805, 240, 'router'], [600, 380, 'router'], [1010, 380, 'router'], [480, 560, 'laptop'], [700, 560, 'server'], [910, 560, 'laptop'], [1130, 560, 'laptop']];
  [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].forEach(([a, b], i) => v.draw(map, `M${nodes[a][0]} ${nodes[a][1]} L${nodes[b][0]} ${nodes[b][1]}`, c3.at(0, 0.6 + i * 0.2), STONE, 3, 0.4));
  nodes.forEach(([x, y, ic], i) => v.pop(v.put(map, P(ic), x, y + (ic === 'server' ? 40 : ic === 'router' ? 10 : 30), ic === 'server' ? 0.4 : 0.5), c3.at(0, 0.4 + i * 0.25)));
  const rogue = v.put(map, P('router'), 1170, 250, 0.5);
  v.pop(rogue, c3.at(1, 0.6)); v.draw(map, 'M1010 380 L1170 260', c3.at(1, 0.8), RED, 3, 0.4, '8 6');
  v.pop(v.put(map, `<circle r="60" fill="none" stroke="${RED}" stroke-width="5"/>`, 1170, 240), c3.at(1, 1.4));
  v.text(map, 'rogue access point!', 1170, 330, c3.at(1, 1.6), 18, RED);
  v.hide(map, c3.at(2, 0));
  const rg = v.pop(v.put(g3, reg, 805, 420), c3.at(2, 0.2));
  const r0 = rg.querySelector('.r0'), r1 = rg.querySelector('.r1');
  v.every((t) => { const bad = t > c3.at(2, 4.6); const a = bad ? 'malware.exe' : 'Teams.exe', b = t > c3.at(2, 5.6) ? 'OFF' : 'ON'; if (r0.textContent !== a) { r0.textContent = a; r0.setAttribute('fill', bad ? '#c0392b' : '#3f7aa3'); } if (r1.textContent !== b) { r1.textContent = b; r1.setAttribute('fill', b === 'OFF' ? '#c0392b' : '#3f7aa3'); } });
  v.pop(v.put(g3, P('magnifier'), 1080, 440, 0.6), c3.at(2, 7));
  v.pop(v.put(g3, K.chip('changes found → undo them', 'good', 20), 805, 610), c3.at(2, 8));

  // ---------- Website scanner ----------
  const c4 = C.chapter(4, { heading: 'Tool 4: website vulnerability scanner' });
  const g4 = c4.g;
  v.pop(v.put(g4, `<rect x="-230" y="-170" width="460" height="340" rx="12" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><rect x="-230" y="-170" width="460" height="40" rx="12" fill="#a3bbd0" stroke="${INK}" stroke-width="5"/><text x="-150" y="-144" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="15" fill="${INK}">college.ac.uk</text>`, 620, 420), c4.at(0, 0));
  const beam = v.put(g4, `<rect x="-226" y="-4" width="452" height="8" fill="${GOOD}" opacity=".7"/>`, 620, 290);
  tl.fromTo(beam, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, c4.at(0, 1));
  tl.to(beam, { y: 260, duration: 1.4, yoyo: true, repeat: 5, ease: 'sine.inOut' }, c4.at(0, 1));
  v.hide(beam, c4.at(4, 2));
  v.pop(v.put(g4, clip('REPORT'), 1080, 420, 0.95), c4.at(0, 3));
  [['SQL injection', 1], ['XSS', 2], ['weak TLS', 3], ['/admin exposed', 4]].forEach(([t, li], k) => {
    v.pop(v.put(g4, `<text x="-90" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="19" fill="#c0392b">⚠ ${t}</text>`, 1080, 360 + k * 46), c4.at(li, 0.1));
    v.pop(v.put(g4, P('bug'), 520 + (k % 2) * 200, 360 + Math.floor(k / 2) * 120, 0.3), c4.at(li, 0.2));
  });

  // ---------- Detection & management software ----------
  const c5 = C.chapter(5, { heading: 'Tool 5: detection & management software' });
  const g5 = c5.g;
  const devs = [0, 1, 2].map((k) => v.pop(v.put(g5, P('laptop'), 480, 280 + k * 150, 0.5), c5.at(0, 0.3 + k * 0.2)));
  v.pop(v.put(g5, P('database'), 480, 640, 0.0001), c5.at(0, 0));
  [['CVE-2026-1', 9.8, RED], ['CVE-2026-2', 6.1, GOLD], ['CVE-2026-3', 3.2, STONE]].forEach(([n, score, col], k) => {
    const row = v.put(g5, `<rect x="-200" y="-34" width="400" height="68" rx="10" fill="#0f3557" stroke="${col}" stroke-width="4"/><text x="-180" y="8" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="20" fill="${PAPER}">${n}</text><rect class="bar" x="20" y="-10" width="0" height="20" rx="6" fill="${col}"/><text x="186" y="8" text-anchor="end" font-family="Anton, Impact, sans-serif" font-size="24" fill="${col}">${score}</text>`, 940, 260 + k * 120);
    v.show(row, c5.at(0, 2 + k * 0.4), 10);
    tl.to(row.querySelector('.bar'), { attr: { width: score * 12 }, duration: 0.7 }, c5.at(1, 0.4 + k * 0.4));
  });
  v.pop(v.put(g5, K.chip('FIX FIRST', 'bad', 18), 1210, 200), c5.at(2, 0.4));
  v.pop(v.put(g5, K.tick(18), 1170, 260), c5.at(3, 0.4));
  v.text(g5, 'fixed ✓', 1080, 330, c5.at(3, 0.6), 16, GOOD);

  // ---------- Assessing users ----------
  const c6 = C.chapter(6, { heading: 'Tool 6: testing people' });
  const g6 = c6.g;
  v.pop(v.put(g6, P('laptop'), 520, 320, 0.6), c6.at(1, 0));
  v.pop(v.put(g6, K.chip('update pending', 'gold', 16), 520, 230), c6.at(1, 0.6));
  const ph = v.pop(v.put(g6, P('phish'), 1080, 300, 0.6), c6.at(2, 0));
  v.pop(v.put(g6, P('person'), 920, 340, 0.6), c6.at(2, 0.6));
  v.bubble(g6, '*click*', 920, 240, c6.at(2, 1.2), c6.at(3, 0), 'bad', 18);
  v.pop(v.put(g6, P('door'), 700, 640, 0.5), c6.at(3, 0));
  const tester = v.pop(v.put(g6, P('staff'), 520, 640, 0.6), c6.at(3, 0.2));
  v.walk(tester, c6.at(3, 0.8), 140, null, 0.8);
  v.pop(v.put(g6, `<rect x="-44" y="-40" width="88" height="80" fill="#ffe27a" stroke="${INK}" stroke-width="3"/><text y="6" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="${INK}">pw: 1234</text>`, 1080, 560), c6.at(4, 1.6));

  // ---------- Limits of automated tools ----------
  const c7 = C.chapter(7, { heading: 'Why no single tool is enough' });
  const g7 = c7.g;
  const robo = v.pop(v.put(g7, `<rect x="-70" y="-80" width="140" height="120" rx="20" fill="#a3bbd0" stroke="${INK}" stroke-width="6"/><circle cx="-26" cy="-30" r="14" fill="${PAPER}"/><circle cx="26" cy="-30" r="14" fill="${PAPER}"/><circle cx="-26" cy="-30" r="6" fill="${INK}"/><circle cx="26" cy="-30" r="6" fill="${INK}"/><rect x="-30" y="4" width="60" height="10" rx="5" fill="${INK}"/>`, 805, 360), c7.at(0, 0));
  v.text(g7, 'SCANNER', 805, 470, c7.at(0, 0.2), 20, '#a3bbd0');
  const zd = v.put(g7, P('bug'), 1100, 380, 0.5);
  v.pop(zd, c7.at(0, 1.6)); v.slide(zd, c7.at(0, 2.2), -600, 0, 1.6);
  v.text(g7, 'zero-day: missed', 500, 300, c7.at(0, 3.6), 18, RED);
  v.bubble(g7, 'DANGER!', 805, 260, c7.at(1, 0.3), c7.at(2, 0), 'plain', 18);
  v.pop(v.put(g7, P('file'), 1000, 560, 0.45), c7.at(1, 0.6));
  v.text(g7, 'false positive: harmless file', 1000, 640, c7.at(1, 1), 17, GOLD);
  v.bubble(g7, 'all fine!', 805, 260, c7.at(2, 0.3), c7.at(3, 0), 'plain', 18);
  v.pop(v.put(g7, P('bug'), 600, 560, 0.4), c7.at(2, 0.6));
  v.text(g7, 'false negative: real threat', 600, 640, c7.at(2, 1), 17, RED);
  v.pop(v.put(g7, P('staff'), 1120, 380, 0.6), c7.at(3, 2.2));
  v.pop(v.put(g7, K.chip('tools + trained people', 'good', 22), 805, 180), c7.at(3, 2.8));

  // ---------- Exam tip ----------
  C.chapter(8, S[8]);
};
