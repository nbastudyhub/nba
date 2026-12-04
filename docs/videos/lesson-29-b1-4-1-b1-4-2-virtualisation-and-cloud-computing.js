/* Lesson 29 - Virtualisation & Cloud Computing: hand-made scenes. */
StudyVideo.scenes['lesson-29-b1-4-1-b1-4-2-virtualisation-and-cloud-computing'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const F = 'font-family="IBM Plex Sans, sans-serif" font-weight="800"', A = 'font-family="Anton, Impact, sans-serif"', M = 'font-family="IBM Plex Mono, monospace" font-weight="700"';
  const vm = (t, col) => `<rect x="-70" y="-60" width="140" height="120" rx="12" fill="#0c3052" stroke="${col}" stroke-width="5"/><rect x="-56" y="-46" width="112" height="22" rx="4" fill="${col}"/><text y="-30" text-anchor="middle" ${F} font-size="14" fill="${INK}">${t}</text>` + [0, 1, 2].map((k) => `<rect x="${-50 + k * 36}" y="-6" width="28" height="28" rx="5" fill="#1e5f8e"/>`).join('') + `<text y="48" text-anchor="middle" ${F} font-size="11" fill="#a3bbd0">OS + apps</text>`;
  const hyper = `<rect x="-300" y="-30" width="600" height="60" rx="12" fill="#1e5f8e" stroke="${GOLD}" stroke-width="5"/><text y="9" text-anchor="middle" ${A} font-size="26" fill="${PAPER}">HYPERVISOR</text>`;
  const metal = `<rect x="-320" y="-40" width="640" height="80" rx="12" fill="#3f4d5c" stroke="${INK}" stroke-width="5"/><text y="10" text-anchor="middle" ${F} font-size="20" fill="${PAPER}">physical server: CPU · RAM · storage</text>`;
  const sandbox = `<rect x="-130" y="-80" width="260" height="160" rx="10" fill="#e8c88a" stroke="${INK}" stroke-width="5"/>` + [0, 1, 2, 3].map((k) => `<circle cx="${-90 + k * 60}" cy="${(k % 2) * 30 - 20}" r="4" fill="#b8955a"/>`).join('');
  const box3 = (rows, hi) => rows.map((r, k) => `<rect x="-90" y="${-120 + k * 50}" width="180" height="44" rx="6" fill="${k < hi ? '#3f7aa3' : '#0c3052'}" stroke="${STONE}" stroke-width="3"/><text y="${-92 + k * 50}" text-anchor="middle" ${F} font-size="14" fill="${PAPER}">${r}</text>`).join('');

  // ---------- Intro ----------
  const c0 = C.chapter(0, S[0]);
  [[1000, 340], [1150, 340], [1075, 480]].forEach(([x, y], i) => v.pop(v.put(c0.g, vm('VM ' + (i + 1), [STONE, GOOD, GOLD][i]), x, y, 0.8), c0.at(1, 0.6 + i * 0.4)));
  v.pop(v.put(c0.g, K.chip('shared memory: me!', 'gold', 15), 1075, 590), c0.at(1, 2.6));

  // ---------- What is virtualisation? (a stack) ----------
  const c1 = C.chapter(1, { heading: 'What is virtualisation?' });
  const g1 = c1.g;
  const m1 = v.pop(v.put(g1, metal, 805, 620, 1), c1.at(0, 0.4));
  const vms = [['Windows', STONE, 580], ['Linux', GOOD, 805], ['Server', GOLD, 1030]].map(([t, col, x], i) => v.pop(v.put(g1, vm(t, col), x, 330, 1.1), c1.at(0, 3 + i * 0.4)));
  v.hide(v.pop(v.put(g1, K.chip('each acts like its own computer', 'acc', 17), 805, 180), c1.at(1, 0.6)), c1.at(3, 1.8));
  const hv = v.pop(v.put(g1, hyper, 805, 500), c1.at(2, 0.3));
  ['CPU', 'RAM', 'storage'].forEach((t, i) => { const p = v.put(g1, K.packet(t, 'acc'), 0, 0); tl.fromTo(p, { x: 805, y: 600, autoAlpha: 0 }, { x: [580, 805, 1030][i], y: 420, autoAlpha: 1, duration: 1 }, c1.at(2, 2 + i * 0.5)); tl.to(p, { autoAlpha: 0, duration: 0.2 }, c1.at(3, 0)); });
  // the catch: server breaks
  v.shake(m1, c1.at(3, 0.6), 6);
  v.pop(v.put(g1, K.cross(16), 1080, 620), c1.at(3, 1));
  vms.forEach((e, i) => tl.to(e, { autoAlpha: 0.25, duration: 0.3 }, c1.at(3, 1.4 + i * 0.2)));
  v.pop(v.put(g1, K.chip('every VM stops', 'bad', 18), 805, 180), c1.at(3, 2));

  // ---------- Uses ----------
  const c2 = C.chapter(2, { heading: 'Uses of virtualisation' });
  const g2 = c2.g;
  const uses = [['save money, space, energy', P('server'), 0, 0.4], ['test software safely', P('bug'), 1, 0.5], ['keep an old OS running', P('clock'), 2, 0.5], ['back up + restore fast', P('database'), 3, 0.55]];
  uses.forEach(([t, m, li, s], i) => {
    const x = 570 + (i % 2) * 460, y = 300 + Math.floor(i / 2) * 230;
    v.pop(v.put(g2, `<rect x="-210" y="-90" width="420" height="180" rx="16" fill="#0f3557" stroke="${STONE}" stroke-width="3"/>`, x, y), c2.at(li, 0));
    v.pop(v.put(g2, m, x - 120, y + (t.startsWith('save') ? 40 : 0), s), c2.at(li, 0.3));
    v.text(g2, t, x + 60, y, c2.at(li, 0.6), 18, PAPER, 16);
  });
  v.pop(v.put(g2, K.chip('gone wrong? delete the VM', 'good', 14), 1090, 360), c2.at(1, 2.8));
  v.pop(v.put(g2, `<text ${M} font-size="14" fill="#a3bbd0">.vmdk .vmx</text>`, 1050, 590), c2.at(3, 1));

  // ---------- Security benefits ----------
  const c3 = C.chapter(3, { heading: 'Security benefits' });
  const g3 = c3.g;
  // segmentation: fire doors
  const segs = [500, 680, 860].map((x, i) => v.pop(v.put(g3, `<rect x="-80" y="-60" width="160" height="120" rx="10" fill="#0f3557" stroke="${STONE}" stroke-width="3"/>`, x, 300), c3.at(0, 0.4 + i * 0.2)));
  [590, 770].forEach((x) => v.pop(v.put(g3, `<rect x="-6" y="-70" width="12" height="140" fill="${RED}"/>`, x, 300), c3.at(0, 2.6)));
  const atk = v.pop(v.put(g3, P('bug'), 500, 300, 0.35), c3.at(0, 3.4)); v.shake(atk, c3.at(0, 4), 4);
  v.text(g3, 'segmentation: like fire doors', 680, 390, c3.at(0, 1.2), 16, GOLD);
  // isolation: one VM infected, others fine
  [['VM 1', 1, RED], ['VM 2', 2, GOOD], ['VM 3', 3, GOOD]].forEach(([t, k, col], i) => v.pop(v.put(g3, vm(t, col), 1000 + (i % 2) * 160, 260 + Math.floor(i / 2) * 140, 0.75), c3.at(1, 0.4 + i * 0.2)));
  v.pop(v.put(g3, P('bug'), 1000, 250, 0.25), c3.at(1, 2.6));
  v.text(g3, 'isolation', 1240, 400, c3.at(1, 1), 16, GOLD);
  // sandbox
  v.pop(v.put(g3, sandbox, 560, 560, 0.8), c3.at(2, 0.4));
  const sus = v.pop(v.put(g3, P('file'), 560, 560, 0.35), c3.at(2, 1.2));
  v.pop(v.put(g3, P('eye'), 680, 480, 0.3), c3.at(2, 2.4));
  v.text(g3, 'sandboxing', 560, 650, c3.at(2, 0.8), 16, GOLD);
  // container vs VM
  const ct = v.pop(v.put(g3, `<rect x="-90" y="-50" width="180" height="100" rx="8" fill="#1e5f8e" stroke="${INK}" stroke-width="5"/><path d="M-90 -16 h180 M-90 18 h180 M-40 -50 v100 M30 -50 v100" stroke="${INK}" stroke-width="3"/><text y="76" text-anchor="middle" ${F} font-size="14" fill="${PAPER}">app + everything it needs</text>`, 900, 560, 0.8), c3.at(3, 0.6));
  v.pop(v.put(g3, K.chip('shares the host OS: not a full VM!', 'amb', 15), 900, 680), c3.at(3, 4));
  // fewer services
  v.count(g3, 1170, 560, 12, 3, c3.at(4, 1), c3.at(4, 3.4), (n) => Math.round(n) + ' services', 26, GOOD);
  v.text(g3, 'fewer ways in', 1170, 610, c3.at(4, 3.4), 16, GOOD);

  // ---------- Cloud computing: IaaS, PaaS, SaaS ----------
  const c4 = C.chapter(4, { heading: 'Cloud computing: rent, don\'t buy' });
  const g4 = c4.g;
  v.pop(v.put(g4, P('cloud'), 805, 250, 0.8), c4.at(0, 0.4));
  ['storage', 'processing', 'software'].forEach((t, i) => v.pop(v.put(g4, K.chip(t, 'acc', 15), 620 + i * 185, 340), c4.at(0, 1.6 + i * 0.5)));
  const layers = ['apps', 'data', 'OS', 'VMs', 'hardware'];
  const models = [['IaaS', 3, 1, 'rent VMs, manage the OS'], ['PaaS', 2, 2, 'build + run your apps'], ['SaaS', 0, 3, 'just use it, e.g. Microsoft 365']];
  models.forEach(([t, mine, li, sub], i) => {
    const x = 520 + i * 285;
    v.pop(v.put(g4, K.chip(t, 'acc', 20), x, 420), c4.at(li, 0.2));
    v.pop(v.put(g4, box3(layers, mine).replace(/fill="#3f7aa3"/g, `fill="${GOLD}" fill-opacity=".55"`), x, 600, 0.55), c4.at(li, 0.6));
    v.text(g4, sub, x, 690, c4.at(li, 1.4), 14, '#a3bbd0', 26);
  });
  v.pop(v.put(g4, K.chip('gold = you manage it', 'gold', 14), 1150, 250), c4.at(1, 2));
  v.pop(v.put(g4, K.chip('IaaS → SaaS: you manage less', 'good', 14), 1150, 300), c4.at(3, 5.6));

  // ---------- Cloud security issues ----------
  const c5 = C.chapter(5, { heading: 'Four cloud security issues' });
  const g5 = c5.g;
  const iss = [['WRONG SETTINGS', '"anyone with the link"', P('file'), 1], ['RELIANCE ON PROVIDER', 'hacked or down? your data too', P('cloud'), 2], ['INSECURE APIs', 'leaked key skips the login', P('key'), 3], ['ACCOUNT HIJACKING', 'phishing · reused passwords', P('hacker'), 4]];
  iss.forEach(([t, sub, m, li], i) => {
    const x = 570 + (i % 2) * 460, y = 290 + Math.floor(i / 2) * 220;
    v.pop(v.put(g5, `<rect x="-215" y="-90" width="430" height="180" rx="16" fill="#3d1a2c" stroke="${RED}" stroke-width="3"/>`, x, y), c5.at(li, 0));
    v.pop(v.put(g5, m, x - 140, y + (t.startsWith('ACCOUNT') ? 40 : 0), t.startsWith('RELIANCE') ? 0.45 : 0.4), c5.at(li, 0.3));
    v.pop(v.put(g5, K.chip(t, 'bad', 15), x + 55, y - 30), c5.at(li, 0.2));
    v.text(g5, sub, x + 55, y + 30, c5.at(li, 0.8), 15, PAPER, 22);
  });
  v.pop(v.put(g5, K.chip('fix: MFA · unique passwords · one admin per person', 'good', 16), 805, 680), c5.at(4, 4.4));

  // ---------- Exam tip ----------
  C.chapter(6, S[6]);
};
