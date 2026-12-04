/* Lesson 8 - An Ever-Evolving Threat Landscape: hand-made scenes. */
StudyVideo.scenes['lesson-8-a1-4-an-ever-evolving-threat-landscape'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const radar = `<circle r="200" fill="#0a2a46" stroke="${GOOD}" stroke-width="4"/><circle r="130" fill="none" stroke="${GOOD}" stroke-width="2" opacity=".5"/><circle r="60" fill="none" stroke="${GOOD}" stroke-width="2" opacity=".5"/><path d="M-200 0 H200 M0 -200 V200" stroke="${GOOD}" stroke-width="2" opacity=".4"/>`;
  const sweep = `<path d="M0 0 L200 0 A200 200 0 0 0 141 -141 Z" fill="${GOOD}" opacity=".35"/>`;
  const blip = (col = RED) => `<circle r="12" fill="${col}"/><circle r="22" fill="none" stroke="${col}" stroke-width="3" opacity=".6"/>`;
  const oldPc = `<rect x="-70" y="-90" width="140" height="110" rx="8" fill="#c9c1a5" stroke="${INK}" stroke-width="5"/><rect x="-56" y="-76" width="112" height="76" rx="4" fill="#1a3a2a"/><text x="-48" y="-46" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="${GOOD}">&gt;_ VIRUS</text><rect x="-90" y="22" width="180" height="26" rx="4" fill="#c9c1a5" stroke="${INK}" stroke-width="4"/>`;
  const label = (t, col) => `<rect x="-90" y="-24" width="180" height="48" rx="10" fill="#0f3557" stroke="${col}" stroke-width="3"/><text y="8" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="24" letter-spacing="2" fill="${PAPER}">${t}</text>`;

  // ---------- Intro: Ram-sey tries to sit still, then fidgets ----------
  const c0 = C.chapter(0, S[0]);
  v.hop(c0.at(1, 2.2)); v.look(c0.at(1, 2.6), 1); v.look(c0.at(1, 3.2), -1); v.look(c0.at(2, 0), 0);

  // ---------- The threat landscape: a radar full of blips ----------
  const c1 = C.chapter(1, { heading: 'The threat landscape' });
  const g1 = c1.g;
  v.pop(v.put(g1, radar, 805, 420), c1.at(0, 0));
  const sw = v.put(g1, sweep, 805, 420);
  tl.fromTo(sw, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c1.at(0, 0.2));
  tl.to(sw, { rotation: 360 * 4, duration: 14, ease: 'none', transformOrigin: '0% 0%' }, c1.at(0, 0.2));
  [['malware', 700, 330], ['phishing', 900, 360], ['DDoS', 760, 520], ['ransomware', 920, 500], ['insider', 820, 280]].forEach(([t, x, y], i) => {
    v.pop(v.put(g1, blip(), x, y), c1.at(i < 3 ? 0 : 1, 0.5 + i * 0.5));
    v.text(g1, t, x, y - 30, c1.at(i < 3 ? 0 : 1, 0.7 + i * 0.5), 16, '#ffb3b4');
  });
  const mail = v.group(g1);
  tl.fromTo(mail, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, c1.at(2, 0));
  v.put(mail, `<rect x="-480" y="-280" width="960" height="560" rx="20" fill="#03203C" opacity=".95"/>`, 805, 420);
  v.pop(v.put(mail, `<rect x="-220" y="-110" width="440" height="220" rx="12" fill="${PAPER}" stroke="${RED}" stroke-width="5"/><text y="-50" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="34" fill="${INK}">🎁 YOU'VE WON A FREE GIFT!</text><rect x="-90" y="10" width="180" height="50" rx="10" fill="${RED}"/><text y="44" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="24" fill="${PAPER}">CLAIM NOW</text>`, 805, 360), c1.at(2, 0.2));
  ['Don\'t click', 'Report it', 'Delete it'].forEach((t, i) => v.pop(v.put(mail, K.chip(t, 'good', 24), 560 + i * 245, 580), c1.at(2, 3 + i * 0.6)));

  // ---------- Why threats keep changing: a timeline marches forward ----------
  const c2 = C.chapter(2, { heading: 'Why threats keep changing' });
  const g2 = c2.g;
  v.draw(g2, 'M380 260 H1240', c2.at(1, 0), STONE, 6, 1.2);
  [['1970s', 420, oldPc, 0.7], ['today', 1180, P('padlock').replace(new RegExp(GOLD, 'g'), RED), 1]].forEach(([t, x, m, s], i) => { v.pop(v.put(g2, m, x, 180, s), c2.at(1, 0.5 + i * 2)); v.text(g2, t, x, 300, c2.at(1, 0.6 + i * 2), 20, '#a3bbd0'); });
  const crook = v.put(g2, P('hacker'), 420, 440, 0.6);
  v.pop(crook, c2.at(1, 0.6)); v.walk(crook, c2.at(1, 1), 760, null, 2.6);
  v.text(g2, 'criminals adapt', 805, 510, c2.at(1, 1.6), 22, RED);
  v.pop(v.put(g2, P('globe'), 470, 600, 0.9), c2.at(2, 0));
  v.text(g2, 'politics', 470, 690, c2.at(2, 0.3), 20, '#a3bbd0');
  v.pop(v.put(g2, P('law'), 700, 600, 0.8), c2.at(3, 0));
  v.text(g2, 'new laws', 700, 690, c2.at(3, 0.3), 20, '#a3bbd0');
  v.pop(v.put(g2, P('gear'), 930, 600, 0.8), c2.at(4, 0));
  v.text(g2, 'new tech', 930, 690, c2.at(4, 0.3), 20, '#a3bbd0');
  const bk = v.pop(v.put(g2, P('disk'), 1150, 600, 0.8), c2.at(4, 2.2));
  v.pop(v.put(g2, K.padlock(false, RED), 1150, 600, 0.4), c2.at(4, 3.2));
  v.text(g2, 'backups attacked!', 1150, 690, c2.at(4, 3.4), 20, RED);

  // ---------- NCSC ----------
  const c3 = C.chapter(3, { heading: 'NCSC: the UK\'s cyber security centre' });
  const g3 = c3.g;
  v.pop(v.put(g3, label('NCSC', GOOD), 805, 220), c3.at(0, 1));
  v.pop(v.put(g3, `<path d="M-60 0 L0 -60 L60 0 V60 H-60 Z" fill="#12406a" stroke="${INK}" stroke-width="5"/>`, 640, 400), c3.at(1, 0.2));
  v.text(g3, 'UK · 2016', 640, 480, c3.at(1, 0.6), 22, PAPER);
  v.pop(v.put(g3, label('GCHQ', STONE), 970, 400), c3.at(1, 2.4));
  v.draw(g3, 'M880 400 H720', c3.at(1, 3), STONE, 4, 0.5);
  v.pop(v.put(g3, P('news'), 805, 400, 0.8), c3.at(2, 0.6));
  const tips = [['3 random words', 'key'], ['password manager', 'padlock'], ['2-step verification', 'phone'], ['install updates', 'gear']];
  tips.forEach(([t, ic], i) => { v.pop(v.put(g3, P(ic), 470 + i * 220, 580, 0.45), c3.at(3, 0.5 + i * 1.3)); v.text(g3, t, 470 + i * 220, 660, c3.at(3, 0.7 + i * 1.3), 19, GOOD); });
  const words = v.put(g3, `<text text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="22" fill="${GOLD}">TeaPigletRocket</text>`, 470, 500);
  v.pop(words, c3.at(3, 1.2));

  // ---------- NIST: a five-step cycle ----------
  const c4 = C.chapter(4, { heading: 'NIST: the Cybersecurity Framework' });
  const g4 = c4.g;
  v.pop(v.put(g4, label('NIST · USA · 1901', GOLD).replace('-90', '-130').replace('180', '260'), 805, 160), c4.at(0, 0.6));
  const steps = [['IDENTIFY', 'magnifier', STONE], ['PROTECT', 'shield', GOOD], ['DETECT', 'eye', GOLD], ['RESPOND', 'warn', RED], ['RECOVER', 'disk', GOOD]];
  const R = 210, cx = 805, cy = 450;
  steps.forEach(([t, ic, col], i) => {
    const a = -Math.PI / 2 + i * (2 * Math.PI / 5), x = cx + R * Math.cos(a), y = cy + R * Math.sin(a) * 0.8;
    const n = v.put(g4, `<circle r="62" fill="#0f3557" stroke="${col}" stroke-width="5"/><g transform="translate(0 -12) scale(.38)">${P(ic)}</g><text y="38" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="16" letter-spacing="1" fill="${PAPER}">${t}</text>`, x, y);
    v.pop(n, c4.at(2 + i, 0));
    const a2 = a + 2 * Math.PI / 5, x2 = cx + R * Math.cos(a2), y2 = cy + R * Math.sin(a2) * 0.8;
    v.draw(g4, `M${x + (x2 - x) * 0.35} ${y + (y2 - y) * 0.35} L${x + (x2 - x) * 0.65} ${y + (y2 - y) * 0.65}`, c4.at(2 + i, 0.4), col, 5, 0.3);
  });
  v.text(g4, 'used worldwide', cx, cy, c4.at(1, 0.6), 22, '#a3bbd0');

  // ---------- OWASP Top 10 ----------
  const c5 = C.chapter(5, { heading: 'OWASP: the Top 10 web app risks' });
  const g5 = c5.g;
  v.pop(v.put(g5, label('OWASP', STONE), 560, 200), c5.at(0, 0.4));
  v.text(g5, 'non-profit · no government', 560, 260, c5.at(0, 2), 18, '#a3bbd0');
  const board = v.pop(v.put(g5, `<rect x="-230" y="-200" width="460" height="400" rx="14" fill="#0f3557" stroke="${STONE}" stroke-width="4"/><text y="-160" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="26" letter-spacing="2" fill="${PAPER}">TOP 10</text>`, 1010, 430), c5.at(1, 0));
  ['Broken access control', 'Cryptographic failures', 'Injection (SQL)', 'Security misconfiguration', 'Outdated components'].forEach((t, i) => {
    const row = v.put(g5, `<text x="-200" y="0" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="20" fill="${i === 2 ? GOLD : PAPER}">${i + 1}. ${t}</text>`, 1010, 330 + i * 52);
    v.show(row, c5.at([1, 1, 2, 3, 3][i], [0.8, 3.4, 0.2, 0.2, 2][i]), 8);
  });
  const form = v.pop(v.put(g5, `<rect x="-150" y="-30" width="300" height="60" rx="8" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><text x="-136" y="8" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="18" fill="${RED}">' OR 1=1 --</text>`, 560, 420), c5.at(2, 1.6));
  v.text(g5, 'typed into a form', 560, 480, c5.at(2, 2), 18, '#a3bbd0');
  v.pop(v.put(g5, K.chip('TalkTalk, 2015', 'bad', 24), 560, 560), c5.at(4, 0));
  v.count(g5, 560, 620, 0, 157000, c5.at(4, 1.4), c5.at(4, 4), (n) => Math.round(n).toLocaleString('en-GB') + ' customers', 26, RED);
  v.count(g5, 560, 670, 0, 400000, c5.at(4, 4.6), c5.at(4, 7.4), (n) => '£' + Math.round(n).toLocaleString('en-GB') + ' fine', 26, GOLD);

  // ---------- Exam tip ----------
  C.chapter(6, S[6]);
};
