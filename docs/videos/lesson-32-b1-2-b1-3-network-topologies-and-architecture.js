/* Lesson 32 - Network Topologies and Architecture: hand-made scenes. */
StudyVideo.scenes['lesson-32-b1-2-b1-3-network-topologies-and-architecture'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const F = 'font-family="IBM Plex Sans, sans-serif" font-weight="800"', A = 'font-family="Anton, Impact, sans-serif"';
  const sw = (col = '#1e5f8e') => `<rect x="-60" y="-20" width="120" height="40" rx="8" fill="${col}" stroke="${INK}" stroke-width="4"/>` + [0, 1, 2, 3, 4].map((k) => `<rect x="${-46 + k * 20}" y="-6" width="12" height="10" rx="2" fill="#0c3052"/><circle cx="${-40 + k * 20}" cy="12" r="2.5" fill="${GOOD}"/>`).join('');
  const screen = `<rect x="-34" y="-26" width="68" height="46" rx="5" fill="#20262e" stroke="${INK}" stroke-width="4"/><rect x="-26" y="-18" width="52" height="30" rx="2" fill="#0c3052"/><path d="M-12 26 h24" stroke="${INK}" stroke-width="5"/>`;
  const dead = `<rect x="-26" y="-18" width="52" height="30" rx="2" fill="#000" opacity=".85"/>`;
  const ap = `<circle r="22" fill="#123c60" stroke="${STONE}" stroke-width="4"/><path d="M-10 -2 q10 -11 20 0 M-5 4 q5 -5 10 0" stroke="${PAPER}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const waves = (col) => [0, 1, 2].map((k) => `<path d="M${10 + k * 16} -${18 + k * 10} a${24 + k * 14} ${24 + k * 14} 0 0 1 0 ${36 + k * 20}" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round" opacity="${1 - k * 0.25}"/>`).join('');
  const box = (w, h, col, fill = '#0f3557') => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="${fill}" stroke="${col}" stroke-width="4"/>`;
  const pc = (g, x, y, s = 0.38) => v.put(g, P('laptop'), x, y + 50 * s, s); // laptop centred on (x, y)

  // ---------- Intro ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, sw(), 1060, 420, 0.7), c0.at(1, 0.3));
  [[940, 330], [1180, 330], [940, 520], [1180, 520]].forEach(([x, y], i) => { v.draw(c0.g, `M1060 420 L${x} ${y}`, c0.at(1, 0.6 + i * 0.2), STONE, 3, 0.3); v.pop(pc(c0.g, x, y), c0.at(1, 0.7 + i * 0.2)); });

  // ---------- Star ----------
  const c1 = C.chapter(1, { heading: 'Star topology' });
  const g1 = c1.g;
  const hub = v.pop(v.put(g1, sw(), 805, 420), c1.at(0, 1));
  const spots = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const a = Math.PI * 2 * k / 8; return [805 + 300 * Math.cos(a), 420 + 175 * Math.sin(a)]; });
  const pcs = spots.map(([x, y], i) => { v.draw(g1, `M805 420 L${x} ${y}`, c1.at(0, 2 + i * 0.12), STONE, 3, 0.3); return v.pop(pc(g1, x, y), c1.at(0, 2.1 + i * 0.12)); });
  // one broken cable: only that device drops
  v.pop(v.put(g1, K.cross(14), 805 + 150 * Math.cos(Math.PI * 2 * 3 / 8), 420 + 88 * Math.sin(Math.PI * 2 * 3 / 8)), c1.at(1, 0.6));
  tl.to(pcs[3], { autoAlpha: 0.25, duration: 0.3 }, c1.at(1, 0.9));
  const nw = v.put(g1, P('laptop'), 1230, 330, 0.38); v.pop(nw, c1.at(1, 2.6)); v.text(g1, '+ easy to add', 1200, 240, c1.at(1, 2.8), 16, GOOD);
  // switch dies: everyone offline
  v.shake(hub, c1.at(2, 0.8), 5);
  v.pop(v.put(g1, K.cross(18), 805, 420), c1.at(2, 1.4));
  pcs.forEach((p, i) => tl.to(p, { autoAlpha: 0.25, duration: 0.3 }, c1.at(2, 1.6 + i * 0.08)));
  v.pop(v.put(g1, K.chip('single point of failure', 'bad', 18), 805, 180), c1.at(2, 4));

  // ---------- Extended star and hierarchical ----------
  const c2 = C.chapter(2, { heading: 'Extended star and hierarchical (tree)' });
  const g2 = c2.g;
  const ext = [];
  ext.push(v.pop(v.put(g2, sw(GOLD), 805, 220, 0.9), c2.at(0, 1)));
  [560, 805, 1050].forEach((x, i) => {
    ext.push(v.draw(g2, `M805 238 L${x} 342`, c2.at(0, 1.6 + i * 0.2), STONE, 3, 0.3));
    ext.push(v.pop(v.put(g2, sw(), x, 360, 0.7), c2.at(0, 1.8 + i * 0.2)));
    ext.push(v.text(g2, 'floor ' + (i + 1), x, 410, c2.at(0, 2 + i * 0.2), 15, '#a3bbd0'));
    [-60, 60].forEach((dx) => { ext.push(v.draw(g2, `M${x} 375 L${x + dx} 470`, c2.at(0, 2.6), STONE, 3, 0.3)); ext.push(v.pop(pc(g2, x + dx, 490, 0.32), c2.at(0, 2.8))); });
  });
  ext.push(v.pop(v.put(g2, K.chip('EXTENDED STAR: a star of stars', 'acc', 17), 805, 620), c2.at(0, 3)));
  ext.forEach((e) => v.hide(e, c2.at(1, 0)));
  // hierarchical: three layers
  const lay = [['CORE', 210, GOLD], ['DISTRIBUTION', 350, STONE], ['ACCESS', 490, STONE]];
  lay.forEach(([t, y], i) => v.text(g2, t, 1190, y + 6, c2.at(1, 3 + i * 1.2), 15, i ? '#a3bbd0' : GOLD));
  v.pop(v.put(g2, sw(GOLD), 805, 210, 0.9), c2.at(1, 3));
  [[620, 350], [990, 350]].forEach(([x, y], i) => { v.draw(g2, `M805 228 L${x} ${y - 16}`, c2.at(1, 4 + i * 0.2), STONE, 4, 0.3); v.pop(v.put(g2, sw(), x, y, 0.7), c2.at(1, 4.2 + i * 0.2)); });
  [[530, 620], [710, 620], [900, 990], [1080, 990]].forEach(([x, from], i) => { v.draw(g2, `M${from} 366 L${x} 476`, c2.at(1, 5.2 + i * 0.15), STONE, 3, 0.3); v.pop(v.put(g2, sw('#0c3052'), x, 490, 0.5), c2.at(1, 5.4 + i * 0.15)); });
  // keep A&E apart from admin
  v.pop(v.put(g2, box(330, 130, RED, 'rgba(255,90,92,.08)'), 620, 560), c2.at(2, 1.2)); v.pop(v.put(g2, K.chip('A&E', 'bad', 16), 620, 650), c2.at(2, 1.4));
  v.pop(v.put(g2, box(330, 130, STONE, 'rgba(98,156,195,.08)'), 990, 560), c2.at(2, 1.8)); v.pop(v.put(g2, K.chip('Admin', 'acc', 16), 990, 650), c2.at(2, 2));
  v.pop(v.put(g2, P('wall'), 805, 610, 0.3), c2.at(2, 2.6));

  // ---------- Mesh, wireless mesh and ad-hoc ----------
  const c3 = C.chapter(3, { heading: 'Mesh, wireless mesh and ad-hoc' });
  const g3 = c3.g;
  const mp = [[560, 260], [800, 220], [1040, 260], [1100, 450], [800, 500], [520, 450]];
  const links = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 4], [1, 4], [1, 3], [2, 4], [5, 1]];
  const meshEls = [];
  links.forEach(([a, b], i) => meshEls.push(v.draw(g3, `M${mp[a][0]} ${mp[a][1]} L${mp[b][0]} ${mp[b][1]}`, c3.at(0, 0.6 + i * 0.08), STONE, 3, 0.3)));
  mp.forEach(([x, y], i) => meshEls.push(v.pop(pc(g3, x, y), c3.at(0, 0.5 + i * 0.1))));
  // the 0→1 link breaks; data goes 0→4→1 instead
  meshEls.push(v.pop(v.put(g3, K.cross(12), 680, 240), c3.at(0, 3.2)));
  const pk = v.put(g3, K.packet('data', 'good'), 0, 0); meshEls.push(pk);
  tl.fromTo(pk, { x: 560, y: 260, autoAlpha: 0 }, { x: 800, y: 500, autoAlpha: 1, duration: 1 }, c3.at(0, 3.8));
  tl.to(pk, { x: 800, y: 220, duration: 1 }, c3.at(0, 4.8)); tl.to(pk, { autoAlpha: 0, duration: 0.3 }, c3.at(0, 6));
  meshEls.forEach((e) => v.hide(e, c3.at(1, 0)));
  // wireless mesh in a house: no dead spots
  const house = v.pop(v.put(g3, `<path d="M-320 0 V-260 L0 -400 L320 -260 V0 Z" fill="#0f3557" stroke="${STONE}" stroke-width="6" stroke-linejoin="round"/>`, 805, 660), c3.at(1, 0.2));
  const aps = [[620, 400], [990, 400], [990, 580], [620, 580]];
  const apEls = aps.map(([x, y], i) => { const a = v.pop(v.put(g3, ap, x, y), c3.at(1, 0.8 + i * 0.3)); return a; });
  const apLinks = aps.map(([x, y], i) => v.draw(g3, `M${x} ${y} L${aps[(i + 1) % 4][0]} ${aps[(i + 1) % 4][1]}`, c3.at(1, 2 + i * 0.2), GOOD, 3, 0.3, '8 6'));
  const pe = v.pop(v.put(g3, P('person'), 805, 620, 0.4), c3.at(1, 3)); v.pop(v.put(g3, K.tick(12), 850, 540), c3.at(1, 3.6));
  const h1 = v.pop(v.put(g3, K.chip('more hops = slower', 'amb', 15), 680, 300), c3.at(2, 0.4));
  const h2 = v.pop(v.put(g3, K.chip('secure every point', 'bad', 15), 940, 300), c3.at(2, 1.8));
  [h1, h2, house, ...apEls, ...apLinks, pe].forEach((e) => v.hide(e, c3.at(3, 0)));
  // ad-hoc: phone hotspot to a laptop
  v.pop(v.put(g3, P('phone'), 640, 420, 0.6), c3.at(3, 0.6));
  v.pop(v.put(g3, waves(GOLD), 690, 400, 0.8), c3.at(3, 1.2));
  v.pop(pc(g3, 960, 420, 0.6), c3.at(3, 1.4));
  v.pop(v.put(g3, K.chip('no router, no switch', 'acc', 16), 805, 560), c3.at(3, 2.4));
  v.pop(v.put(g3, K.chip('quick, but hard to control', 'bad', 16), 805, 610), c3.at(3, 5));

  // ---------- Logical bus and ring ----------
  const c4 = C.chapter(4, { heading: 'How data moves: logical bus and ring' });
  const g4 = c4.g;
  v.draw(g4, 'M470 220 H1180', c4.at(0, 0.6), STONE, 6, 0.6);
  const busPcs = [540, 700, 860, 1020, 1150].map((x, i) => { v.draw(g4, `M${x} 220 V250`, c4.at(0, 1 + i * 0.1), STONE, 3, 0.2); return v.pop(pc(g4, x, 280, 0.32), c4.at(0, 1.1 + i * 0.1)); });
  const bp = v.put(g4, K.packet('for PC 4', 'acc'), 0, 0);
  tl.fromTo(bp, { x: 480, y: 195, autoAlpha: 0 }, { x: 1170, y: 195, autoAlpha: 1, duration: 2.4, ease: 'none' }, c4.at(0, 2.6)); tl.to(bp, { autoAlpha: 0, duration: 0.3 }, c4.at(0, 5.2));
  [540, 700, 860, 1150].forEach((x, i) => v.bubble(g4, '?', x, 248, c4.at(0, 3 + i * 0.4), c4.at(1, 0), 'plain', 14));
  v.pop(v.put(g4, K.tick(10), 1050, 250), c4.at(0, 4.8));
  // ring with a token going round
  v.pop(v.put(g4, `<circle r="120" fill="none" stroke="${STONE}" stroke-width="5"/>`, 860, 530), c4.at(1, 0.4));
  const rp = [0, 1, 2, 3, 4].map((k) => { const a = -Math.PI / 2 + Math.PI * 2 * k / 5; return [860 + 120 * Math.cos(a), 530 + 120 * Math.sin(a)]; });
  const ringPcs = rp.map(([x, y], i) => v.pop(pc(g4, x, y, 0.3), c4.at(1, 0.8 + i * 0.12)));
  const tok = v.put(g4, `<circle r="13" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>`, 0, 0); v.pop(tok, c4.at(1, 2.6));
  const t0 = c4.at(1, 2.6), tStop = c4.at(2, 1.2);
  v.every((t) => { const tt = Math.min(t, tStop); const a = -Math.PI / 2 + (tt - t0) * 1.6; tok.setAttribute('transform', `translate(${(860 + 120 * Math.cos(a)).toFixed(1)} ${(530 + 120 * Math.sin(a)).toFixed(1)})`); });
  v.text(g4, 'token', 1050, 440, c4.at(1, 3), 15, GOLD);
  v.pop(v.put(g4, K.chip('no collisions', 'good', 15), 1120, 620), c4.at(1, 5.6));
  tl.to(ringPcs[2], { autoAlpha: 0.25, duration: 0.3 }, c4.at(2, 0.8));
  v.pop(v.put(g4, K.cross(12), rp[2][0] + 34, rp[2][1] - 20), c4.at(2, 1));
  v.pop(v.put(g4, K.chip('one breaks = the ring stops', 'bad', 15), 600, 620), c4.at(2, 2));

  // ---------- Peer-to-peer ----------
  const c5 = C.chapter(5, { heading: 'Peer-to-peer (P2P)' });
  const g5 = c5.g;
  const pp = [[620, 280], [990, 280], [990, 500], [620, 500]];
  const p2p = [];
  [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]].forEach(([a, b], i) => p2p.push(v.draw(g5, `M${pp[a][0]} ${pp[a][1]} L${pp[b][0]} ${pp[b][1]}`, c5.at(0, 3 + i * 0.1), STONE, 3, 0.3)));
  pp.forEach(([x, y], i) => p2p.push(v.pop(pc(g5, x, y, 0.45), c5.at(0, 3 + i * 0.15))));
  p2p.push(v.pop(v.put(g5, K.chip('no server: all equal', 'acc', 17), 805, 180), c5.at(0, 4)));
  v.stream(g5, '♪', 'good', 640, 290, 970, 490, c5.at(1, 0.8), c5.at(2, 0), 0.9);
  v.stream(g5, '♪', 'good', 970, 290, 640, 490, c5.at(1, 1.3), c5.at(2, 0), 0.9);
  p2p.push(v.pop(v.put(g5, K.chip('Napster, 1999', 'gold', 16), 805, 640), c5.at(1, 3.6)));
  p2p.forEach((e) => v.hide(e, c5.at(2, 2)));
  // grow to many PCs: each set up by hand
  for (let k = 0; k < 15; k++) { const x = 500 + (k % 5) * 150, y = 260 + Math.floor(k / 5) * 130; v.pop(pc(g5, x, y, 0.3), c5.at(2, 2.2 + k * 0.05)); v.pop(v.put(g5, P('gear'), x + 36, y - 26, 0.14), c5.at(2, 3 + k * 0.05)); }
  v.pop(v.put(g5, K.chip('200 staff? each PC set up by hand ✗', 'bad', 16), 805, 660), c5.at(2, 4));

  // ---------- Client/server and thin client ----------
  const c6 = C.chapter(6, { heading: 'Client/server vs thin client' });
  const g6 = c6.g;
  v.draw(g6, 'M805 160 V700', c6.at(0, 0), '#2c5a80', 4, 0.4);
  v.pop(v.put(g6, K.chip('CLIENT/SERVER', 'acc', 17), 610, 180), c6.at(0, 0.2));
  v.pop(v.put(g6, P('server'), 610, 330, 0.5), c6.at(0, 0.6));
  [500, 610, 720].forEach((x, i) => { v.draw(g6, `M610 340 L${x} 440`, c6.at(0, 1 + i * 0.2), STONE, 3, 0.3); v.pop(pc(g6, x, 470, 0.32), c6.at(0, 1.2 + i * 0.2)); });
  ['files', 'login', 'email'].forEach((t, i) => v.stream(g6, t, 'acc', 610, 350, [500, 610, 720][i], 440, c6.at(0, 2 + i * 0.5), c6.at(1, 2), 1.6));
  v.pop(v.put(g6, P('staff'), 470, 330, 0.4), c6.at(1, 0.3)); v.pop(v.put(g6, P('gear'), 520, 250, 0.2), c6.at(1, 0.6));
  v.pop(v.put(g6, K.chip('accounts · updates · backups', 'good', 14), 610, 580), c6.at(1, 1.2));
  v.pop(v.put(g6, K.chip('£ costs more, needs IT staff', 'amb', 14), 610, 630), c6.at(1, 4));
  // thin client
  v.pop(v.put(g6, K.chip('THIN CLIENT', 'acc', 17), 1020, 180), c6.at(2, 0.2));
  const ts = v.pop(v.put(g6, P('server'), 1020, 330, 0.5), c6.at(2, 0.6));
  v.text(g6, 'does all the work', 1020, 360, c6.at(2, 1), 14, GOLD);
  const scr = [920, 1020, 1120].map((x, i) => { v.draw(g6, `M1020 370 L${x} 440`, c6.at(2, 1.2 + i * 0.2), STONE, 3, 0.3); v.pop(v.put(g6, screen, x, 470, 0.9), c6.at(2, 1.4 + i * 0.2)); return x; });
  v.text(g6, 'supermarket tills', 1020, 530, c6.at(2, 3), 15, '#a3bbd0');
  v.pop(v.put(g6, K.chip('cheap · data stays on server', 'good', 14), 1020, 580), c6.at(3, 0.6));
  v.shake(ts, c6.at(3, 3), 5); v.pop(v.put(g6, K.cross(14), 1060, 290), c6.at(3, 3.4));
  scr.forEach((x, i) => v.pop(v.put(g6, dead, x, 466, 0.9), c6.at(3, 3.6 + i * 0.15)));
  v.pop(v.put(g6, K.chip('server down = every till stops', 'bad', 14), 1020, 630), c6.at(3, 4));

  // ---------- Riverside Hotel ----------
  const c7 = C.chapter(7, { heading: 'Case study: the Riverside Hotel' });
  const g7 = c7.g;
  v.pop(v.put(g7, P('building'), 610, 690, 0.75), c7.at(0, 0.2));
  v.pop(v.put(g7, `<rect x="-110" y="-30" width="220" height="60" rx="30" fill="#3f7aa3" stroke="${INK}" stroke-width="4"/><path d="M-80 -2 q20 -12 40 0 t40 0 t40 0 t40 0" stroke="${PAPER}" stroke-width="3" fill="none"/>`, 1040, 640), c7.at(0, 0.6));
  v.text(g7, 'pool', 1040, 690, c7.at(0, 0.8), 14, '#a3bbd0');
  const hap = [[520, 330], [700, 330], [520, 480], [700, 480], [930, 560], [1150, 560]];
  hap.forEach(([x, y], i) => v.pop(v.put(g7, ap, x, y, 0.8), c7.at(0, 1.6 + i * 0.25)));
  [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [4, 5]].forEach(([a, b], i) => v.draw(g7, `M${hap[a][0]} ${hap[a][1]} L${hap[b][0]} ${hap[b][1]}`, c7.at(0, 3 + i * 0.15), GOOD, 3, 0.3, '8 6'));
  v.pop(v.put(g7, K.chip('wireless mesh: Wi-Fi even by the pool', 'good', 15), 1000, 470), c7.at(0, 4));
  // reception PCs share one live booking record on a server
  v.pop(v.put(g7, P('server'), 1060, 260, 0.45), c7.at(1, 0.6));
  [860, 920, 980].forEach((x, i) => { v.pop(pc(g7, x, 255, 0.22), c7.at(1, 0.9 + i * 0.2)); v.draw(g7, `M${x} 262 L1040 262`, c7.at(1, 1.2), STONE, 2, 0.3); });
  v.pop(v.put(g7, K.chip('3 reception PCs → 1 server', 'acc', 15), 1060, 170), c7.at(1, 1.4));
  v.pop(v.put(g7, K.chip('no double-booking', 'good', 15), 975, 330), c7.at(1, 4));
  v.pop(v.put(g7, K.padlock(), 1150, 240, 0.3), c7.at(2, 0.6)); v.text(g7, 'payments locked away from guest Wi-Fi', 1000, 400, c7.at(2, 1.2), 14, GOLD, 40);
  v.pop(v.put(g7, P('server'), 1200, 260, 0.35), c7.at(3, 4)); v.pop(v.put(g7, K.chip('+ backup server', 'good', 14), 1175, 330), c7.at(3, 4.4));

  // ---------- Exam tip ----------
  C.chapter(8, S[8]);
};
