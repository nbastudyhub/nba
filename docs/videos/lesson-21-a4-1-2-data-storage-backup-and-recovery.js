/* Lesson 21 - Data Storage, Backup & Recovery: hand-made scenes. */
StudyVideo.scenes['lesson-21-a4-1-2-data-storage-backup-and-recovery'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const F = 'font-family="IBM Plex Sans, sans-serif" font-weight="800"', A = 'font-family="Anton, Impact, sans-serif"';
  const fire = `<path d="M0 40 C-40 40 -46 0 -20 -30 C-16 -10 -6 -6 0 -10 C-4 -40 10 -60 24 -70 C20 -40 46 -26 40 6 C36 30 20 40 0 40 Z" fill="#ff8a3d" stroke="${INK}" stroke-width="4"/><path d="M0 36 C-16 36 -20 16 -8 2 C-4 12 4 12 8 4 C14 16 14 34 0 36 Z" fill="${GOLD}"/>`;
  const drop = `<path d="M0 -40 C20 -10 30 6 30 18 A30 30 0 0 1 -30 18 C-30 6 -20 -10 0 -40 Z" fill="${STONE}" stroke="${INK}" stroke-width="4"/>`;
  const bar = (w, col) => `<rect x="0" y="-16" width="${w}" height="32" rx="6" fill="${col}" stroke="${INK}" stroke-width="3"/>`;
  const disk = (col, x) => `<g transform="translate(${x} 0)"><ellipse cy="-50" rx="40" ry="12" fill="${col}" stroke="${INK}" stroke-width="4"/><path d="M-40 -50 V40 A40 12 0 0 0 40 40 V-50" fill="${col}" stroke="${INK}" stroke-width="4"/></g>`;
  const box = `<path d="M-70 -30 L0 -60 L70 -30 L70 50 L0 80 L-70 50 Z" fill="#a37b52" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-70 -30 L0 0 L70 -30 M0 0 V80" stroke="${INK}" stroke-width="4" fill="none"/><text x="-36" y="34" text-anchor="middle" ${A} font-size="18" fill="${PAPER}" transform="skewY(22)">2019</text>`;

  // ---------- Intro: Ram-sey hugs a little copy of himself ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, P('ram'), 1060, 420, 0.7), c0.at(1, 0.6));
  v.pop(v.put(c0.g, `<path d="M0 20 C-30 -10 -30 -40 0 -26 C30 -40 30 -10 0 20 Z" fill="${RED}"/>`, 1060, 300), c0.at(1, 1.6));
  v.pop(v.put(c0.g, P('database'), 1180, 560, 0.5), c0.at(2, 1));

  // ---------- What is a backup? ----------
  const c1 = C.chapter(1, { heading: 'What is a backup?' });
  const g1 = c1.g;
  const orig = v.pop(v.put(g1, P('database'), 560, 360, 0.7), c1.at(0, 0.3)); v.text(g1, 'original', 560, 440, c1.at(0, 0.5), 18, '#a3bbd0');
  const copy = v.put(g1, P('database'), 560, 360, 0.7); v.pop(copy, c1.at(0, 1.6)); v.slide(copy, c1.at(0, 1.8), 500, 0, 1);
  v.text(g1, 'copy, stored separately', 1060, 440, c1.at(0, 3), 18, GOOD);
  v.pop(v.put(g1, P('cloud'), 1060, 250, 0.6), c1.at(1, 0.6));
  v.pop(v.put(g1, P('clock'), 820, 250, 0.4), c1.at(1, 1.2)); v.text(g1, 'every night', 820, 320, c1.at(1, 1.4), 16, GOLD);
  const threats = [[K.cross(14), 'hardware fail'], [P('trash'), 'deletion'], [P('padlock'), 'ransomware'], [fire, 'fire'], [drop, 'flood'], [P('hacker'), 'theft']];
  threats.forEach(([m, t], i) => {
    const x = 460 + i * 150, y = 590;
    v.pop(v.put(g1, m, x, y, t === 'theft' ? 0.3 : t === 'hardware fail' ? 1 : 0.4), c1.at(2, 0.3 + i * 0.4));
    v.text(g1, t, x, y + 60, c1.at(2, 0.4 + i * 0.4), 15, '#a3bbd0');
  });
  v.pop(v.put(g1, K.chip('never tested = can\'t be trusted', 'bad', 18), 805, 170), c1.at(2, 4.4));

  // ---------- Three types of backup: a week of bars ----------
  const c2 = C.chapter(2, { heading: 'Full, differential, incremental' });
  const g2 = c2.g;
  const days = ['Sun', 'Mon', 'Tue', 'Wed'];
  days.forEach((d, i) => v.text(g2, d, 640 + i * 150, 200, c2.at(0, 0.3 + i * 0.1), 18, '#a3bbd0'));
  const kinds = [['FULL', [120, 120, 120, 120], STONE, 1, 'easy restore · slow · most space'], ['DIFFERENTIAL', [120, 30, 60, 90], GOLD, 2, 'grows every day'], ['INCREMENTAL', [120, 30, 30, 30], GOOD, 3, 'fastest · smallest · chain!']];
  const incBars = [];
  kinds.forEach(([t, ws, col, li, note], r) => {
    const y = 290 + r * 150;
    v.pop(v.put(g2, K.chip(t, 'acc', 16), 470, y), c2.at(li, 0));
    ws.forEach((w, i) => { const b = v.put(g2, bar(w, i === 0 ? STONE : col), 580 + i * 150, y); v.show(b, c2.at(li, 0.6 + i * 0.5), 0); tl.fromTo(b, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.4 }, c2.at(li, 0.6 + i * 0.5)); if (li === 3) incBars.push(b); });
    v.text(g2, note, 805, y + 50, c2.at(li, 3), 16, col === STONE ? PAPER : col);
  });
  // lose one incremental: the chain breaks
  tl.to(incBars[2], { autoAlpha: 0.15, duration: 0.3 }, c2.at(3, 5));
  v.pop(v.put(g2, K.cross(14), 895, 590), c2.at(3, 5.1));
  tl.to(incBars[3], { autoAlpha: 0.4, duration: 0.3 }, c2.at(3, 5.6));
  v.pop(v.put(g2, `<path d="M-30 0 l12 -8 l8 14 l10 -14 l8 8" stroke="${RED}" stroke-width="5" fill="none"/>`, 1090, 560), c2.at(3, 5.6));

  // ---------- Where to store backups ----------
  const c3 = C.chapter(3, { heading: 'Where to keep backups' });
  const g3 = c3.g;
  const spots = [['ONSITE', P('building'), 500, 1, 0.45], ['OFFSITE', P('house'), 805, 2, 0.45], ['CLOUD', P('cloud'), 1110, 3, 0.7]];
  spots.forEach(([t, m, x, li, s]) => {
    v.pop(v.put(g3, `<rect x="-140" y="-200" width="280" height="400" rx="16" fill="#0f3557" stroke="${STONE}" stroke-width="3"/>`, x, 440), c3.at(0, 0.4 + (li - 1) * 0.3));
    v.pop(v.put(g3, K.chip(t, 'acc', 20), x, 270), c3.at(li, 0));
    v.pop(v.put(g3, m, x, t === 'CLOUD' ? 380 : 450, s), c3.at(li, 0.3));
  });
  v.pop(v.put(g3, K.chip('fast restore', 'good', 15), 500, 520), c3.at(1, 0.8));
  const f3 = v.put(g3, fire, 500, 400, 1.2); v.pop(f3, c3.at(1, 2.6)); tl.to(f3, { scaleY: 1.1, duration: 0.2, yoyo: true, repeat: 9, transformOrigin: '50% 100%' }, c3.at(1, 2.8));
  v.pop(v.put(g3, K.chip('same disaster hits it', 'bad', 15), 500, 570), c3.at(1, 3));
  v.pop(v.put(g3, K.chip('safe from local disasters', 'good', 15), 805, 520), c3.at(2, 0.6));
  v.pop(v.put(g3, K.chip('slower to get back', 'bad', 15), 805, 570), c3.at(2, 1.8));
  v.pop(v.put(g3, K.chip('offsite · anywhere', 'good', 15), 1110, 520), c3.at(3, 0.6));
  v.pop(v.put(g3, K.chip('needs internet', 'bad', 15), 1110, 570), c3.at(3, 2.8));
  v.pop(v.put(g3, K.chip('rely on the provider', 'bad', 15), 1110, 620), c3.at(3, 4));

  // ---------- Strategies & recovery sites ----------
  const c4 = C.chapter(4, { heading: 'Automated backups & recovery sites' });
  const g4 = c4.g;
  const clk = v.pop(v.put(g4, P('clock'), 560, 260, 0.6), c4.at(0, 0.3));
  v.pop(v.put(g4, P('gear'), 680, 260, 0.45), c4.at(0, 0.6));
  v.pop(v.put(g4, K.chip('runs on a schedule', 'good', 16), 620, 350), c4.at(0, 1.6));
  v.pop(v.put(g4, K.tick(14) , 760, 350), c4.at(0, 4));
  v.text(g4, 'did it work?', 900, 350, c4.at(0, 3.6), 17, GOLD);
  // main site down, hot vs warm
  const main = v.pop(v.put(g4, P('building'), 470, 660, 0.4), c4.at(1, 0.2)); v.pop(v.put(g4, K.cross(14), 470, 520), c4.at(1, 0.8));
  const hot = v.pop(v.put(g4, P('building'), 760, 660, 0.4), c4.at(1, 3.4)); v.pop(v.put(g4, K.chip('HOT: working + live data', 'bad', 15), 760, 460), c4.at(1, 3.6));
  v.pop(v.put(g4, P('database'), 830, 590, 0.3), c4.at(1, 4));
  const warm = v.pop(v.put(g4, P('building'), 1080, 660, 0.4), c4.at(1, 5.4)); v.pop(v.put(g4, K.chip('WARM: hardware, no data', 'amb', 15), 1080, 460), c4.at(1, 5.6));
  v.text(g4, 'minutes · £££', 760, 690, c4.at(2, 0.4), 18, GOOD);
  v.text(g4, 'hours · £', 1080, 690, c4.at(2, 3.4), 18, GOLD);

  // ---------- RAID vs backup vs archive ----------
  const c5 = C.chapter(5, { heading: 'RAID vs backup vs archive' });
  const g5 = c5.g;
  const cols5 = [['RAID', 500, 1, 'keeps it running'], ['BACKUP', 805, 2, 'gets it back'], ['ARCHIVE', 1110, 3, 'keeps old data']];
  cols5.forEach(([t, x, li, sub]) => { v.pop(v.put(g5, K.chip(t, 'acc', 22), x, 200), c5.at(li === 1 ? 0 : li, li === 1 ? 0.4 : 0)); v.text(g5, sub, x, 640, c5.at(li, 1), 18, GOLD); });
  const r = v.pop(v.put(g5, disk('#1e5f8e', -60) + disk('#1e5f8e', 0) + disk('#1e5f8e', 60), 500, 420, 0.9), c5.at(1, 0.4));
  v.pop(v.put(g5, K.cross(12), 450, 380), c5.at(1, 2.2)); v.text(g5, 'one disk fails: fine', 500, 520, c5.at(1, 2.4), 15, GOOD);
  const rw = v.put(g5, `<rect x="-120" y="-80" width="240" height="160" rx="10" fill="${RED}" opacity=".35"/>`, 500, 410);
  v.pop(rw, c5.at(1, 5.2)); v.blink(rw, c5.at(1, 5.4), 3);
  v.pop(v.put(g5, P('padlock'), 500, 400, 0.4), c5.at(1, 5.4));
  v.pop(v.put(g5, K.chip('NOT a backup!', 'bad', 18), 500, 580), c5.at(1, 7));
  v.pop(v.put(g5, P('database'), 805, 380, 0.6), c5.at(2, 0.3)); v.pop(v.put(g5, `<path d="M-50 0 a50 50 0 1 1 15 35" stroke="${GOOD}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-50 0 l-12 -18 M-50 0 l18 -8" stroke="${GOOD}" stroke-width="7" stroke-linecap="round"/>`, 805, 350), c5.at(2, 1));
  v.pop(v.put(g5, K.chip('separate copy', 'good', 16), 805, 520), c5.at(2, 1.4));
  v.pop(v.put(g5, box, 1110, 400, 0.9), c5.at(3, 0.3));
  v.pop(v.put(g5, K.chip('legal: 6 years', 'acc', 16), 1110, 520), c5.at(3, 2.6));
  v.pop(v.put(g5, K.chip('not the latest data', 'bad', 16), 1110, 570), c5.at(3, 3.8));

  // ---------- Three types of recovery ----------
  const c6 = C.chapter(6, { heading: 'Three types of recovery' });
  const g6 = c6.g;
  const rec = [['FILE RESTORE', P('file'), 'one deleted spreadsheet', 0, 0.55], ['IMAGE RESTORE', P('disk'), 'an update broke the OS', 1, 0.6], ['BARE-METAL', P('server'), 'the server burned down', 2, 0.4]];
  rec.forEach(([t, m, ex, li, s], i) => {
    const x = 500 + i * 305;
    v.pop(v.put(g6, `<rect x="-140" y="-210" width="280" height="420" rx="16" fill="#0f3557" stroke="${STONE}" stroke-width="3"/>`, x, 430), c6.at(li, 0));
    v.pop(v.put(g6, K.chip(t, 'acc', 18), x, 260), c6.at(li, 0.2));
    const ic = v.pop(v.put(g6, m, x, t === 'BARE-METAL' ? 450 : 390, s), c6.at(li, 0.5));
    v.text(g6, ex, x, 560, c6.at(li, 2.4), 16, GOLD, 18);
  });
  // size of each restore grows
  [30, 90, 240].forEach((w, i) => { const b = v.put(g6, bar(w, GOOD), 500 + i * 305 - w / 2, 610); v.show(b, c6.at(i, 1.4), 0); tl.fromTo(b, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 0.5 }, c6.at(i, 1.4)); });
  v.pop(v.put(g6, fire, 1180, 470, 0.6), c6.at(2, 3.6));
  v.pop(v.put(g6, K.chip('onto NEW hardware', 'good', 15), 805, 690), c6.at(2, 3.2));

  // ---------- Sunrise Logistics ----------
  const c7 = C.chapter(7, { heading: 'Case study: Sunrise Logistics' });
  const g7 = c7.g;
  [[460, 260], [560, 260], [660, 260], [460, 340], [560, 340], [660, 340]].forEach(([x, y], i) => { v.pop(v.put(g7, P('file'), x, y, 0.35), c7.at(0, 0.3 + i * 0.1)); v.pop(v.put(g7, K.padlock(false, RED), x + 20, y + 10, 0.2), c7.at(0, 1.2 + i * 0.15)); });
  v.count(g7, 1050, 280, 0, 2, c7.at(0, 2.6), c7.at(0, 4), (n) => Math.round(n) + ' days down', 34, RED);
  const fixes = [['used RAID, thought it was a backup', 'take real backups', 1, 2.4], ['only backup in the same room', 'copy offsite / cloud', 2, 3.8], ['no recovery site', 'warm or hot site', 3, 2]];
  fixes.forEach(([p, f, li, d], i) => {
    const y = 460 + i * 80;
    v.pop(v.put(g7, K.chip(p, 'bad', 16), 600, y), c7.at(li, 0.2));
    v.draw(g7, `M800 ${y} h50`, c7.at(li, d), GOOD, 5, 0.3);
    v.pop(v.put(g7, K.chip(f, 'good', 16), 1000, y), c7.at(li, d + 0.3));
  });

  // ---------- Exam tip ----------
  C.chapter(8, S[8]);
};
