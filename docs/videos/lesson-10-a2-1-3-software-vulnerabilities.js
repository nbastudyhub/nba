/* Lesson 10 - Software Vulnerabilities: hand-made scenes. */
StudyVideo.scenes['lesson-10-a2-1-3-software-vulnerabilities'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const mono = (t, size = 22, fill = INK, anchor = 'start', x = 0) => `<text x="${x}" text-anchor="${anchor}" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="${size}" fill="${fill}">${t}</text>`;
  const fingerprint = (col) => [14, 26, 38, 50].map((r) => `<path d="M${-r} 10 a${r} ${r + 6} 0 0 1 ${r * 2} 0" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('') + `<path d="M0 10 v30" stroke="${col}" stroke-width="7" stroke-linecap="round"/>`;
  const login = `<rect x="-200" y="-150" width="400" height="300" rx="14" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><text y="-104" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="28" fill="${INK}">LOG IN</text><text x="-170" y="-56" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="16" fill="#3f7aa3">Username</text><rect x="-170" y="-46" width="340" height="44" rx="8" fill="#e6eef5" stroke="#a3bbd0" stroke-width="3"/><text x="-170" y="26" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="16" fill="#3f7aa3">Password</text><rect x="-170" y="36" width="340" height="44" rx="8" fill="#e6eef5" stroke="#a3bbd0" stroke-width="3"/><rect x="-60" y="96" width="120" height="38" rx="10" fill="#3f7aa3"/>`;
  const shop = (cheap) => `<rect x="-150" y="-110" width="300" height="220" rx="12" fill="${PAPER}" stroke="${cheap ? RED : INK}" stroke-width="5"/><rect x="-150" y="-110" width="300" height="40" rx="12" fill="${cheap ? '#ffb3b4' : '#a3bbd0'}"/><text y="-84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="15" fill="${INK}">${cheap ? 'free-apps-4u.biz' : 'official-store.com'}</text><rect x="-40" y="-40" width="80" height="80" rx="18" fill="${GOOD}" stroke="${INK}" stroke-width="4"/><text y="80" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="20" fill="${INK}">${cheap ? 'FREE!!!' : 'Download'}</text>`;

  // ---------- Intro: a bug slips through a gap in code ----------
  const c0 = C.chapter(0, S[0]);
  const code = v.pop(v.put(c0.g, `<rect x="-130" y="-90" width="260" height="180" rx="10" fill="#0c1a2a" stroke="${INK}" stroke-width="5"/>` + ['if (ok) {', '  login();', '}', '/* TODO fix */'].map((l, i) => `<g transform="translate(-110 ${-50 + i * 34})">${mono(l, 18, i === 3 ? RED : GOOD)}</g>`).join(''), 1060, 440, 0.9), c0.at(1, 0));
  const bug = v.put(c0.g, P('bug'), 1280, 540, 0.4);
  v.pop(bug, c0.at(1, 1.2)); v.slide(bug, c0.at(1, 1.6), -160, -60, 1.2);

  // ---------- What is a software vulnerability? Four ways a flaw gets in ----------
  const c1 = C.chapter(1, { heading: 'Software vulnerability = a flaw that can be exploited' });
  const g1 = c1.g;
  const app = v.pop(v.put(g1, `<rect x="-90" y="-90" width="180" height="180" rx="36" fill="${STONE}" stroke="${INK}" stroke-width="6"/><text y="14" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="38" fill="${INK}">APP</text>`, 805, 400), c1.at(0, 0));
  v.draw(g1, 'M760 330 l20 26 l-14 18 l22 24', c1.at(0, 2), RED, 5, 0.5);
  [['Poor design', 'gear', 480, 250, 1], ['Poor OS choice', 'laptop', 1130, 250, 2], ['Poor habits', 'badusb', 480, 580, 3], ['Poor testing', 'magnifier', 1130, 580, 4]].forEach(([t, ic, x, y, li]) => {
    v.pop(v.put(g1, P(ic), x, y, 0.55), c1.at(li, 0.1));
    v.text(g1, t, x, y + 80, c1.at(li, 0.3), 20, RED);
    v.draw(g1, `M${x + (805 - x) * 0.25} ${y + (400 - y) * 0.25} L${x + (805 - x) * 0.7} ${y + (400 - y) * 0.7}`, c1.at(li, 0.4), RED, 4, 0.4, '10 8');
  });

  // ---------- Downloading safely: two download pages ----------
  const c2 = C.chapter(2, { heading: 'Before you install anything' });
  const g2 = c2.g;
  v.pop(v.put(g2, shop(true), 560, 330), c2.at(0, 0));
  v.pop(v.put(g2, K.cross(24), 690, 230), c2.at(0, 1.4));
  v.pop(v.put(g2, shop(false), 1050, 330), c2.at(0, 0.4));
  v.pop(v.put(g2, K.tick(24), 1180, 230), c2.at(0, 1.8));
  v.pop(v.put(g2, K.padlock(), 940, 250, 0.4), c2.at(1, 0.2));
  v.pop(v.put(g2, P('certificate'), 1050, 520, 0.6), c2.at(1, 1.8));
  v.pop(v.put(g2, P('shield'), 760, 560, 0.5), c2.at(2, 0.2));
  v.text(g2, 'scan it', 760, 650, c2.at(2, 0.4), 18, GOOD);
  v.pop(v.put(g2, fingerprint(GOLD), 560, 570, 0.8), c2.at(3, 0.2));
  v.text(g2, 'check the hash', 560, 650, c2.at(3, 0.4), 18, GOOD);

  // ---------- Hash checks: matching fingerprints ----------
  const c3 = C.chapter(3, { heading: 'A hash = a file\'s digital fingerprint' });
  const g3 = c3.g;
  v.pop(v.put(g3, P('file'), 520, 330, 0.9), c3.at(0, 0));
  v.pop(v.put(g3, fingerprint(STONE), 520, 500, 0.9), c3.at(0, 0.6));
  v.text(g3, 'a1f9…3c', 520, 590, c3.at(0, 0.8), 22, STONE);
  v.pop(v.put(g3, `<rect x="-60" y="-80" width="120" height="160" rx="6" fill="${PAPER}" stroke="${RED}" stroke-width="4"/><text y="0" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="30" fill="${RED}">Hello!</text>`, 800, 330, 0.75), c3.at(0, 2.6));
  v.pop(v.put(g3, fingerprint(RED), 800, 500, 0.9), c3.at(0, 3.2));
  v.text(g3, '77de…b0', 800, 590, c3.at(0, 3.4), 22, RED);
  v.text(g3, 'one letter changed!', 800, 220, c3.at(0, 3), 18, '#ffb3b4');
  const term = v.put(g3, `<rect x="-200" y="-50" width="400" height="100" rx="10" fill="#0c1a2a" stroke="${INK}" stroke-width="4"/><g transform="translate(-180 -10)">${mono('C:\\&gt; certutil -hashfile', 16, GOOD)}</g><g transform="translate(-180 22)">${mono('    app.exe SHA256', 16, GOOD)}</g>`, 1040, 330, 0.9);
  v.pop(term, c3.at(2, 0.4));
  v.pop(v.put(g3, `<text text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="18" fill="#a3bbd0">official website</text>`, 1080, 180), c3.at(1, 0));
  v.pop(v.put(g3, K.packet('a1f9…3c', 'good'), 1080, 220), c3.at(1, 0.3));
  v.pop(v.put(g3, K.packet('a1f9…3c', 'good'), 1080, 450), c3.at(2, 1.8));
  v.pop(v.put(g3, `<text text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="34" fill="${GOOD}">MATCH = SAFE</text>`, 1080, 540), c3.at(3, 0.6));
  v.pop(v.put(g3, `<text text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="26" fill="${RED}">no match = don't open it</text>`, 1080, 590), c3.at(3, 3));

  // ---------- Illegal copies, zero-days, old software ----------
  const c4 = C.chapter(4, { heading: 'More ways in' });
  const g4 = c4.g;
  const pirate = v.group(g4);
  v.pop(v.put(pirate, `<rect x="-80" y="-100" width="160" height="200" rx="10" fill="#1a2433" stroke="${RED}" stroke-width="5"/><circle cy="-30" r="34" fill="${PAPER}"/><circle cx="-12" cy="-34" r="8" fill="#1a2433"/><circle cx="12" cy="-34" r="8" fill="#1a2433"/><path d="M-30 40 l60 30 M30 40 l-60 30" stroke="${PAPER}" stroke-width="8" stroke-linecap="round"/>`, 560, 380), c4.at(0, 0));
  v.text(pirate, 'ILLEGAL COPY', 560, 520, c4.at(0, 0.2), 20, RED);
  v.pop(v.put(pirate, P('bug'), 640, 300, 0.35), c4.at(0, 2.2));
  v.pop(v.put(pirate, K.cross(18), 480, 280), c4.at(0, 1.2));
  v.text(pirate, 'no updates', 470, 240, c4.at(0, 1.3), 16, '#ffb3b4');
  const z = v.group(g4);
  v.pop(v.put(z, `<rect x="-130" y="-60" width="260" height="120" rx="14" fill="#3d1a2c" stroke="${RED}" stroke-width="5"/><text y="12" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="40" fill="${PAPER}">ZERO-DAY</text>`, 1050, 300), c4.at(1, 0));
  v.count(z, 1050, 450, 0, 30, c4.at(2, 0.4), c4.at(2, 3.4), (n) => 'day ' + Math.round(n) + ' without a fix', 30, RED);
  v.pop(v.put(z, P('hacker'), 1200, 600, 0.6), c4.at(2, 0.8));
  v.pop(v.put(g4, K.chip('outdated: known holes wide open', 'bad', 22), 805, 640), c4.at(3, 0.2));

  // ---------- SQL injection: a login box, step by step ----------
  const c5 = C.chapter(5, { heading: 'SQL injection: code typed into a form' });
  const g5 = c5.g;
  v.pop(v.put(g5, P('database'), 1130, 400, 0.9), c5.at(0, 0));
  v.text(g5, 'SQL', 1130, 500, c5.at(0, 1), 22, '#a3bbd0');
  const box = v.pop(v.put(g5, login, 660, 400), c5.at(1, 0));
  const typed = v.put(g5, `<text class="ty" x="-160" y="0" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="26" fill="${RED}"></text>`, 660, 382);
  const full = "' OR 1=1 --";
  const tTy = typed.querySelector('.ty');
  v.every((t) => { const k = Math.max(0, Math.min(full.length, Math.floor((t - c5.at(2, 2.6)) / 0.18))); const s = t < c5.at(2, 2.6) ? '' : full.slice(0, k); if (tTy.textContent !== s) tTy.textContent = s; });
  tl.fromTo(typed, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, c5.at(2, 2.5));
  const hl = (x, w, li, col) => { const r = v.put(g5, `<rect x="${-w / 2}" y="-22" width="${w}" height="44" rx="6" fill="none" stroke="${col}" stroke-width="4"/>`, x, 372); tl.fromTo(r, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, c5.at(li, 0.1)); v.hide(r, c5.at(li + 1, 0)); };
  hl(510, 28, 3, GOLD); hl(580, 100, 4, GOLD); hl(640, 46, 5, GOLD);
  v.pop(v.put(g5, `<rect x="-220" y="-30" width="440" height="60" rx="8" fill="#0c1a2a"/><text y="8" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="17" fill="${GOOD}">... name = '<tspan fill="${RED}">' OR 1=1 --</tspan>' AND pw = ...</text>`, 660, 620), c5.at(3, 0.4));
  v.pop(v.put(g5, K.chip('ends the text', 'gold', 18), 520, 210), c5.at(3, 0.4));
  v.hide(v.pop(v.put(g5, K.chip('always TRUE', 'gold', 18), 660, 210), c5.at(4, 0.4)), c5.at(6, 0));
  v.pop(v.put(g5, K.chip('ignore the rest', 'gold', 18), 820, 210), c5.at(5, 0.4));
  v.draw(g5, 'M880 400 L1040 400', c5.at(6, 0), RED, 6, 0.4);
  v.pop(v.put(g5, K.padlock(true, RED), 1130, 260, 0.6), c5.at(6, 0.6));
  v.bubble(g5, 'YES, come in!', 1130, 300, c5.at(6, 1), c5.at(7, 0), 'bad', 20);
  v.pop(v.put(g5, K.chip('validate input · parameterised queries', 'good', 22), 805, 140), c5.at(7, 0.4));
  v.pop(v.put(g5, K.shield(), 1130, 600, 0.5), c5.at(7, 1.2));

  // ---------- Chrome zero-day ----------
  const c6 = C.chapter(6, { heading: 'Case study: Google Chrome, 2022' });
  const g6 = c6.g;
  v.pop(v.put(g6, `<rect x="-130" y="-100" width="260" height="200" rx="12" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><rect x="-130" y="-100" width="260" height="40" rx="12" fill="#a3bbd0" stroke="${INK}" stroke-width="5"/>` + [0, 1, 2].map((k) => `<circle cx="${-110 + k * 18}" cy="-80" r="6" fill="${INK}"/>`).join('') + `<text y="30" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="34" fill="#3f7aa3">CHROME</text><text y="62" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="16" fill="#3f7aa3">web browser</text>`, 600, 400), c6.at(0, 0));
  v.draw(g6, 'M640 330 l18 24 l-12 16 l20 22', c6.at(0, 2), RED, 6, 0.5);
  v.text(g6, 'zero-day flaw', 600, 520, c6.at(0, 2.4), 22, RED);
  const ph = v.pop(v.put(g6, P('phish'), 900, 300, 0.7), c6.at(1, 0));
  v.slide(ph, c6.at(1, 1), 140, 120, 0.8);
  v.pop(v.put(g6, P('eye'), 1100, 450, 0.6), c6.at(1, 2.4));
  v.text(g6, 'spyware installed', 1100, 520, c6.at(1, 2.6), 20, RED);
  v.pop(v.put(g6, `<rect x="-200" y="-40" width="400" height="80" rx="14" fill="#0f3b3a" stroke="${GOOD}" stroke-width="5"/><text y="10" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="30" fill="${PAPER}">EMERGENCY PATCH</text>`, 805, 640), c6.at(2, 0.2));

  // ---------- Exam tip ----------
  C.chapter(7, S[7]);
};
