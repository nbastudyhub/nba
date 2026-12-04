/* Lesson 22 - Antivirus Detection Techniques: hand-made scenes. */
StudyVideo.scenes['lesson-22-a4-1-3-antivirus-detection-techniques'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const F = 'font-family="IBM Plex Sans, sans-serif" font-weight="800"', A = 'font-family="Anton, Impact, sans-serif"', M = 'font-family="IBM Plex Mono, monospace" font-weight="700"';
  const deer = `<path d="M-46 -20 q46 -40 92 0 v10 h-92 z" fill="#8a6a4a" stroke="${INK}" stroke-width="4"/><rect x="-56" y="-14" width="112" height="10" rx="5" fill="#8a6a4a" stroke="${INK}" stroke-width="4"/>`;
  const code = (rows, hi) => `<rect x="-130" y="-90" width="260" height="180" rx="10" fill="#0c1e30" stroke="${STONE}" stroke-width="4"/>` + rows.map((r, k) => `<text x="-112" y="${-56 + k * 32}" ${M} font-size="18" fill="${k === hi ? RED : '#8fc0e0'}">${r}</text>`).join('');
  const jail = `<rect x="-110" y="-110" width="220" height="220" rx="14" fill="#0f3557" stroke="${GOLD}" stroke-width="6"/>` + [-66, -22, 22, 66].map((x) => `<path d="M${x} -110 V110" stroke="${GOLD}" stroke-width="7"/>`).join('') + `<text y="140" text-anchor="middle" ${F} font-size="18" fill="${GOLD}">QUARANTINE</text>`;

  // ---------- Intro: Ram-sey the bug detective ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, P('magnifier'), 1020, 420, 0.8), c0.at(1, 1.6));
  const bg = v.pop(v.put(c0.g, P('bug'), 1160, 560, 0.45), c0.at(1, 2.4));
  v.walk(bg, c0.at(1, 2.8), 40, null, 1.2);

  // ---------- What is antivirus? ----------
  const c1 = C.chapter(1, { heading: 'What is antivirus?' });
  const g1 = c1.g;
  ['DETECT', 'PREVENT', 'RESPOND'].forEach((t, i) => v.pop(v.put(g1, K.chip(t, 'acc', 22), 560 + i * 245, 190), c1.at(0, 0.6 + i * 0.6)));
  const lap = v.pop(v.put(g1, P('laptop'), 805, 450, 1.1), c1.at(1, 0.2));
  ['virus', 'worm', 'trojan', 'spyware', 'ransomware'].forEach((t, i) => v.pop(v.put(g1, K.chip(t, i ? 'bad' : 'amb', 15), 470, 290 + i * 50), c1.at(1, 1.6 + i * 0.25)));
  [['opened', 1080, 300], ['downloaded', 1150, 380], ['run', 1080, 460]].forEach(([t, x, y], i) => v.pop(v.put(g1, K.chip(t, 'acc', 15), x, y), c1.at(1, 4.6 + i * 0.3)));
  v.hide(lap, c1.at(2, 0));
  const layers = [['antivirus', GOOD], ['firewall', STONE], ['access control', GOLD], ['training', '#a3bbd0']];
  layers.forEach(([t, col], i) => { v.pop(v.put(g1, `<rect x="-${200 - i * 30}" y="-24" width="${400 - i * 60}" height="48" rx="10" fill="#0f3557" stroke="${col}" stroke-width="4"/><text y="7" text-anchor="middle" ${F} font-size="18" fill="${col}">${t}</text>`, 805, 620 - i * 60), c1.at(2, 1.4 + i * 0.5)); });
  v.pop(v.put(g1, K.chip('no single method catches everything', 'amb', 16), 805, 680), c1.at(2, 4.6));

  // ---------- Virus signatures ----------
  const c2 = C.chapter(2, { heading: 'Virus signatures' });
  const g2 = c2.g;
  v.pop(v.put(g2, code(['4D 5A 90 00', 'E8 C3 7F 21', 'B8 13 00 CD', '90 90 EB FE'], 1), 600, 330, 1), c2.at(0, 0.3));
  v.pop(v.put(g2, P('fingerprint'), 820, 300, 0.6), c2.at(0, 2.2));
  v.text(g2, 'unique pattern', 820, 370, c2.at(0, 2.6), 17, GOLD);
  // database of signatures
  v.pop(v.put(g2, P('database'), 1110, 330, 0.8), c2.at(1, 1));
  v.text(g2, 'signature database', 1110, 420, c2.at(1, 1.2), 16, '#a3bbd0');
  const files = [['report.docx', false], ['game.exe', true], ['photo.jpg', false]];
  files.forEach(([t, bad], i) => {
    const y = 510 + i * 60;
    const f = v.pop(v.put(g2, K.chip(t, 'plain', 16), 600, y), c2.at(1, 2 + i * 0.4));
    v.pop(v.put(g2, bad ? K.cross(12) : K.tick(12), 720, y), c2.at(1, 3.2 + i * 0.3));
  });
  v.pop(v.put(g2, K.chip('MATCH → flagged', 'bad', 16), 880, 570), c2.at(1, 3.8));
  v.pop(v.put(g2, K.chip('fast + accurate for KNOWN malware', 'good', 17), 1000, 480), c2.at(2, 0.4));
  // new + polymorphic slip past
  const nw = v.pop(v.put(g2, P('bug'), 1180, 640, 0.35), c2.at(3, 0.8));
  v.pop(v.put(g2, K.chip('new? not in database', 'bad', 15), 1100, 690), c2.at(3, 1.2));
  const poly = v.pop(v.put(g2, P('bug'), 960, 640, 0.35), c2.at(3, 3));
  tl.to(poly, { rotation: 180, scale: 0.8, duration: 0.3, yoyo: true, repeat: 3 }, c2.at(3, 3.4));
  v.pop(v.put(g2, K.chip('update signatures!', 'good', 18), 1110, 200), c2.at(3, 5.4));

  // ---------- Scanning ----------
  const c3 = C.chapter(3, { heading: 'Three ways to scan' });
  const g3 = c3.g;
  const scans = [['ON-ACCESS', 'every open, save, download', P('eye'), 0], ['ON-DEMAND', 'you pick a file or drive', P('magnifier'), 1], ['SCHEDULED', 'at set times, e.g. overnight', P('clock'), 2]];
  scans.forEach(([t, sub, m, li], i) => {
    const x = 500 + i * 305;
    v.pop(v.put(g3, `<rect x="-140" y="-170" width="280" height="340" rx="16" fill="#0f3557" stroke="${STONE}" stroke-width="3"/>`, x, 420), c3.at(li, 0));
    v.pop(v.put(g3, K.chip(t, 'acc', 19), x, 290), c3.at(li, 0.2));
    v.pop(v.put(g3, m, x, 400, 0.55), c3.at(li, 0.5));
    v.text(g3, sub, x, 510, c3.at(li, 1), 17, PAPER, 20);
  });
  const beam = v.put(g3, `<rect x="-90" y="-4" width="180" height="8" rx="4" fill="${GOOD}" opacity=".8"/>`, 500, 330);
  v.pop(beam, c3.at(0, 1)); tl.to(beam, { y: '+=150', duration: 1, yoyo: true, repeat: 9 }, c3.at(0, 1.2));
  v.pop(v.put(g3, `<circle r="36" fill="#0c1e30" stroke="${GOLD}" stroke-width="4"/><path d="M-12 -14 a18 18 0 1 0 24 -4" stroke="${GOLD}" stroke-width="5" fill="none"/>`, 1180, 330, 0.8), c3.at(2, 1.2));
  v.pop(v.put(g3, K.chip('mix them: on-access never stops, scheduled catches the rest', 'good', 16), 805, 660), c3.at(2, 3));

  // ---------- Heuristic detection ----------
  const c4 = C.chapter(4, { heading: 'Heuristic detection: spotting the signs' });
  const g4 = c4.g;
  const det = v.pop(v.put(g4, P('person') + `<g transform="translate(0 -128)">${deer}</g>`, 520, 650, 0.8), c4.at(0, 0.4));
  v.pop(v.put(g4, P('magnifier'), 600, 470, 0.35), c4.at(0, 0.8));
  const zd = v.pop(v.put(g4, P('bug'), 1100, 600, 0.5), c4.at(0, 3));
  v.pop(v.put(g4, K.chip('zero-day: no signature yet', 'bad', 17), 1100, 690), c4.at(0, 3.4));
  const signs = [['changes system files', 1, 0.6], ['rapidly encrypting files', 1, 4], ['tries to hide', 2, 0.2], ['contacts unusual servers', 2, 1.4]];
  signs.forEach(([t, li, d], i) => v.pop(v.put(g4, K.chip('⚠ ' + t, 'amb', 17), 860, 220 + i * 60), c4.at(li, d)));
  // false positive: a safe program wrongly flagged
  const safe = v.pop(v.put(g4, P('gear'), 860, 520, 0.4), c4.at(3, 2.4));
  v.pop(v.put(g4, K.chip('safe program', 'good', 15), 860, 590), c4.at(3, 2.6));
  v.pop(v.put(g4, K.cross(14), 920, 480), c4.at(3, 3.4));
  v.pop(v.put(g4, K.chip('false positive!', 'bad', 18), 1100, 500), c4.at(3, 3.8));
  v.hide(zd, c4.at(3, 2));

  // ---------- Checksums ----------
  const c5 = C.chapter(5, { heading: 'Checksums: has the file changed?' });
  const g5 = c5.g;
  v.pop(v.put(g5, P('file'), 520, 330, 0.7), c5.at(0, 0.3));
  v.draw(g5, 'M600 330 H720', c5.at(0, 1.2), STONE, 5, 0.4);
  const sum = v.put(g5, `<rect x="-110" y="-30" width="220" height="60" rx="10" fill="#0c1e30" stroke="${GOOD}" stroke-width="4"/><text class="cs" y="9" text-anchor="middle" ${M} font-size="24" fill="${GOOD}">7f3a9c21</text>`, 850, 330);
  v.pop(sum, c5.at(0, 1.6));
  const cs = sum.querySelector('.cs');
  v.every((t) => { const x = (t > c5.at(0, 3.2) && t < c5.at(1, 0)) || t > c5.at(2, 2.6) ? 'e01b44d8' : '7f3a9c21'; if (cs.textContent !== x) { cs.textContent = x; cs.setAttribute('fill', x === '7f3a9c21' ? GOOD : RED); } });
  v.text(g5, 'one byte changed → totally different', 850, 400, c5.at(0, 3.4), 16, GOLD);
  // stored while clean
  v.pop(v.put(g5, P('database'), 1150, 330, 0.5), c5.at(1, 0.3));
  v.pop(v.put(g5, K.chip('stored while clean: 7f3a9c21', 'good', 16), 1000, 480), c5.at(1, 0.8));
  // later: recalculate
  v.pop(v.put(g5, K.chip('later: recalculated', 'acc', 16), 640, 480), c5.at(2, 0.4));
  v.pop(v.put(g5, K.chip('no match → may be infected', 'bad', 20), 805, 600), c5.at(2, 3));

  // ---------- Responding to threats ----------
  const c6 = C.chapter(6, { heading: 'Responding to a threat' });
  const g6 = c6.g;
  const th = v.pop(v.put(g6, P('bug'), 805, 330, 0.6), c6.at(0, 0.6));
  v.pop(v.put(g6, P('warn'), 520, 260, 0.45), c6.at(1, 0.3)); v.text(g6, 'warn + log', 520, 330, c6.at(1, 0.6), 17, PAPER);
  v.pop(v.put(g6, `<circle r="40" fill="${RED}" stroke="${INK}" stroke-width="5"/><rect x="-24" y="-8" width="48" height="16" fill="${PAPER}"/>`, 520, 460), c6.at(2, 0.2)); v.text(g6, 'stop it running', 520, 530, c6.at(2, 0.5), 17, PAPER);
  const jl = v.pop(v.put(g6, jail, 1100, 340, 0.8), c6.at(3, 0.4));
  v.slide(th, c6.at(3, 1), 295, 10, 0.8);
  v.pop(v.put(g6, K.chip('can\'t run · can be restored', 'good', 15), 1100, 480), c6.at(3, 2.4));
  v.pop(v.put(g6, P('trash'), 1100, 600, 0.45), c6.at(4, 0.4));
  v.pop(v.put(g6, K.chip('delete: safest, but permanent', 'bad', 15), 860, 640), c6.at(4, 1.6));

  // ---------- Case study ----------
  const c7 = C.chapter(7, { heading: 'Case study: the free font tool' });
  const g7 = c7.g;
  v.pop(v.put(g7, P('laptop'), 560, 420, 0.9), c7.at(0, 0.3));
  v.pop(v.put(g7, K.chip('FREE fonts!', 'amb', 18), 560, 230), c7.at(0, 1.2));
  v.pop(v.put(g7, K.chip('unverified website', 'bad', 15), 560, 280), c7.at(0, 2));
  [0, 1, 2].forEach((k) => v.pop(v.put(g7, P('file') + `<g transform="translate(26 22) scale(.6)">${K.padlock(false, RED)}</g>`, 470 + k * 90, 580, 0.3), c7.at(0, 3.6 + k * 0.3)));
  v.draw(g7, 'M650 360 C800 260 950 260 1100 300', c7.at(0, 5), RED, 4, 0.6, '10 8');
  v.pop(v.put(g7, P('server'), 1150, 330, 0.3), c7.at(0, 5.2));
  v.pop(v.put(g7, P('database'), 870, 520, 0.45), c7.at(1, 0.2)); v.pop(v.put(g7, K.chip('no signature', 'bad', 15), 870, 600), c7.at(1, 0.6));
  v.pop(v.put(g7, K.chip('heuristics: suspicious behaviour!', 'good', 16), 1050, 460), c7.at(1, 2.4));
  v.pop(v.put(g7, jail, 1120, 600, 0.5), c7.at(2, 0.4));
  v.pop(v.put(g7, K.chip('false positive? restore it', 'acc', 15), 870, 680), c7.at(2, 2.6));

  // ---------- Exam tip ----------
  C.chapter(8, S[8]);
};
