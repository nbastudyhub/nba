/* Lesson 9 - System Vulnerabilities: hand-made scenes. */
StudyVideo.scenes['lesson-9-a2-1-system-vulnerabilities'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const castle = `<rect x="-200" y="-200" width="400" height="200" fill="#12406a" stroke="${INK}" stroke-width="6"/>` + [-200, -120, -40, 40, 120].map((x) => `<rect x="${x}" y="-236" width="40" height="40" fill="#12406a" stroke="${INK}" stroke-width="5"/>`).join('') + `<path d="M-40 0 V-90 a40 40 0 0 1 80 0 V0 Z" fill="#0c3052" stroke="${INK}" stroke-width="5"/>`;
  const crack = `<path d="M0 -60 l14 20 l-12 14 l16 22 l-10 16" stroke="${RED}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const pcBox = (w = 520, h = 260) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="18" fill="#1e5f8e" stroke="${INK}" stroke-width="6"/>`;
  const portDoor = (n, open) => `<rect x="-38" y="-56" width="76" height="112" rx="6" fill="#0c3052" stroke="${INK}" stroke-width="4"/><g class="leaf"><rect x="-34" y="-52" width="68" height="104" rx="4" fill="${open ? '#3f7aa3' : '#123c60'}" stroke="${INK}" stroke-width="3"/></g><text y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="20" fill="${PAPER}">${n}</text>`;
  const url = (n) => `<rect x="-280" y="-30" width="560" height="60" rx="30" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><text class="u" x="-250" y="10" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="26" fill="${INK}">school.com/profile/${n}</text>`;

  // ---------- Intro: a magnifier inspects Ram-sey, finds nothing ----------
  const c0 = C.chapter(0, S[0]);
  const mg = v.put(c0.g, P('magnifier'), 1100, 300, 0.8);
  v.pop(mg, c0.at(1, 0.2)); v.slide(mg, c0.at(1, 0.6), -320, 140, 1.2);
  v.slide(mg, c0.at(1, 2.2), 0, 0, 0.8); v.hop(c0.at(1, 2.6));

  // ---------- What is a vulnerability? A castle with a crack in its wall ----------
  const c1 = C.chapter(1, { heading: 'Vulnerability = a weakness that can be exploited' });
  const g1 = c1.g;
  v.pop(v.put(g1, castle, 805, 600), c1.at(0, 0));
  const cr = v.draw(g1, 'M640 470 l14 20 l-12 14 l16 22 l-10 16', c1.at(0, 1.4), RED, 5, 0.6);
  const sneak = v.put(g1, P('hacker'), 380, 620, 0.6);
  v.pop(sneak, c1.at(0, 2.4)); v.walk(sneak, c1.at(0, 3), 200, -50, 1.2); v.hide(sneak, c1.at(0, 4.3), 0.2);
  v.pop(v.put(g1, P('laptop'), 1150, 420, 0.6), c1.at(1, 0));
  v.pop(v.put(g1, K.chip('unpatched', 'bad', 18), 1150, 320), c1.at(1, 0.4));
  v.text(g1, 'the weak link', 1150, 470, c1.at(1, 1.2), 18, RED);
  v.pop(v.put(g1, K.chip('NETWORK', 'acc', 22), 610, 180), c1.at(2, 0.2));
  v.pop(v.put(g1, K.chip('PEOPLE · POLICIES · PROCESSES', 'gold', 22), 1010, 180), c1.at(2, 1.8));

  // ---------- Ports and firewalls: a computer with numbered doors ----------
  const c2 = C.chapter(2, { heading: 'Ports: doors into a computer' });
  const g2 = c2.g;
  v.pop(v.put(g2, pcBox(), 900, 470), c2.at(0, 0));
  const ports = [['21', 0], ['22', 0], ['25', 0], ['53', 0], ['80', 1], ['443', 1]].map(([n, o], i) => v.pop(v.put(g2, portDoor(n, o), 690 + i * 84, 460), c2.at(0, 0.6 + i * 0.25)));
  v.pop(v.put(g2, K.chip('80 = web · 443 = secure web', 'acc', 20), 900, 290), c2.at(0, 5));
  const fw = v.pop(v.put(g2, P('wall'), 520, 520, 0.8), c2.at(1, 0));
  const hk = v.pop(v.put(g2, P('hacker'), 380, 600, 0.7), c2.at(2, 0));
  const scan = v.put(g2, `<rect x="-6" y="-60" width="12" height="120" fill="${RED}" opacity=".5"/>`, 690, 460);
  tl.fromTo(scan, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, c2.at(2, 0.6));
  tl.to(scan, { x: 420, duration: 2, ease: 'none', repeat: 1, yoyo: true }, c2.at(2, 0.6));
  v.hide(scan, c2.at(3, 0));
  v.pop(v.put(g2, K.chip('OPEN!', 'bad', 18), 1110, 370), c2.at(2, 2.2));
  const sneaky = v.put(g2, K.packet('😇 normal web', 'bad'), 420, 420);
  tl.fromTo(sneaky, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, c2.at(3, 0.4));
  v.slide(sneaky, c2.at(3, 0.6), 650, 40, 1.6);
  v.hide(sneaky, c2.at(3, 2.4));
  ports.slice(0, 4).forEach((p, i) => { tl.to(p.querySelector('.leaf rect'), { attr: { fill: '#0c3052' }, duration: 0.2 }, c2.at(4, 0.4 + i * 0.2)); v.pop(v.put(g2, K.padlock(), 690 + i * 84, 440, 0.3), c2.at(4, 0.4 + i * 0.2)); });
  v.pop(v.put(g2, K.tick(20), 520, 380), c2.at(4, 1.8));

  // ---------- Unpatched software & USB drives ----------
  const c3 = C.chapter(3, { heading: 'Two classic weak spots' });
  const g3 = c3.g;
  v.draw(g3, 'M805 130 V700', c3.at(0, 0), '#2c5a80', 4, 0.5);
  const lap = v.pop(v.put(g3, P('laptop'), 580, 460, 1), c3.at(0, 0.2));
  const upd = v.pop(v.put(g3, `<rect x="-120" y="-36" width="240" height="72" rx="12" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><text y="-4" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="18" fill="${INK}">Update available</text><text y="22" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="15" fill="#a3bbd0">Remind me later…</text>`, 580, 280), c3.at(0, 0.8));
  const usb = v.pop(v.put(g3, P('usb'), 1040, 440, 1), c3.at(0, 4));
  tl.to(usb, { y: 200, rotation: 60, autoAlpha: 0.2, duration: 0.8, ease: 'power2.in', transformOrigin: '50% 50%' }, c3.at(0, 5.2));
  const intr = v.pop(v.put(g3, P('hacker'), 440, 620, 0.6), c3.at(1, 0.2));
  v.draw(g3, 'M480 560 L560 500', c3.at(1, 0.6), RED, 5, 0.4);
  const bad = v.put(g3, P('badusb'), 1040, 440, 1);
  v.pop(bad, c3.at(1, 3)); v.pop(v.put(g3, P('bug'), 1100, 360, 0.35), c3.at(1, 3.6));
  tl.to(upd, { autoAlpha: 0, duration: 0.3 }, c3.at(2, 0.4));
  v.pop(v.put(g3, `<rect x="-120" y="-30" width="240" height="60" rx="12" fill="#0f3b3a" stroke="${GOOD}" stroke-width="4"/><text y="8" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="20" fill="${PAPER}">Installing patch…</text>`, 580, 280), c3.at(2, 0.6));
  v.hide(intr, c3.at(2, 1.2));
  v.pop(v.put(g3, K.padlock(), 1040, 330, 0.5), c3.at(2, 3.2));
  v.text(g3, 'rules + encryption', 1040, 600, c3.at(2, 3.4), 20, GOOD);

  // ---------- Poor access controls ----------
  const c4 = C.chapter(4, { heading: 'Poor access controls' });
  const g4 = c4.g;
  ['READ', 'WRITE', 'EXECUTE', 'MODIFY'].forEach((t, i) => v.pop(v.put(g4, K.chip(t, 'acc', 20), 520 + i * 190, 200), c4.at(0, 2.6 + i * 0.5)));
  // broken access control: a student opens the staff folder
  const s1 = v.group(g4);
  v.pop(v.put(s1, P('file'), 900, 420, 0.9), c4.at(1, 0));
  v.text(s1, 'STAFF ONLY', 900, 520, c4.at(1, 0.2), 20, GOLD);
  const stu = v.pop(v.put(s1, P('person'), 600, 520, 0.8), c4.at(1, 0.4));
  v.walk(stu, c4.at(1, 1), 180, null, 0.9);
  v.pop(v.put(s1, K.cross(20), 1000, 340), c4.at(1, 2));
  v.hide(s1, c4.at(2, 0));
  // weak password
  const s2 = v.group(g4);
  v.pop(v.put(s2, `<rect x="-200" y="-36" width="400" height="72" rx="10" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><text x="-180" y="10" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="28" fill="${INK}">password123</text>`, 805, 420), c4.at(2, 0));
  v.pop(v.put(s2, K.chip('cracked in 1 second', 'bad', 20), 805, 510), c4.at(2, 1.2));
  v.hide(s2, c4.at(3, 0));
  // privilege escalation: a crown appears on a normal user
  const s3 = v.group(g4);
  const usr = v.pop(v.put(s3, P('insider'), 805, 560, 1), c4.at(3, 0));
  v.text(s3, 'normal user', 805, 600, c4.at(3, 0.2), 18, '#a3bbd0');
  const crown = v.put(s3, `<path d="M-30 0 L-30 -30 L-15 -15 L0 -36 L15 -15 L30 -30 L30 0 Z" fill="${GOLD}" stroke="${INK}" stroke-width="4"/>`, 805, 420);
  tl.fromTo(crown, { autoAlpha: 0, y: -100 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'bounce.out' }, c4.at(3, 1.4));
  v.pop(v.put(s3, K.chip('ADMIN', 'bad', 22), 960, 400), c4.at(3, 2));
  v.hide(s3, c4.at(4, 0));
  // IDOR: change the number in the URL
  const s4 = v.group(g4);
  const bar = v.put(s4, url(123), 805, 330);
  v.pop(bar, c4.at(4, 0));
  const u = bar.querySelector('.u');
  v.every((t) => { const n = t > c4.at(4, 2) ? 124 : 123; const sx = `school.com/profile/${n}`; if (u.textContent !== sx) u.textContent = sx; u.setAttribute('fill', n === 124 ? '#c0392b' : INK); });
  v.pop(v.put(s4, P('person'), 680, 580, 0.8), c4.at(4, 0.4));
  v.text(s4, 'me', 680, 620, c4.at(4, 0.5), 18, '#a3bbd0');
  v.pop(v.put(s4, P('staff'), 930, 580, 0.8), c4.at(4, 2.4));
  v.text(s4, "someone else's profile!", 930, 620, c4.at(4, 2.6), 18, RED);

  // ---------- Organisational vulnerabilities ----------
  const c5 = C.chapter(5, { heading: "Not every weakness is technical" });
  const g5 = c5.g;
  v.pop(v.put(g5, P('building'), 805, 660, 0.8), c5.at(0, 0));
  const ppl = v.pop(v.put(g5, P('worried'), 520, 420, 0.8), c5.at(1, 0));
  v.pop(v.put(g5, P('phish'), 520, 260, 0.5), c5.at(1, 0.6));
  v.text(g5, 'PEOPLE: no training', 520, 470, c5.at(1, 0.4), 18, RED);
  v.pop(v.put(g5, `<rect x="-60" y="-76" width="120" height="152" rx="6" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><text y="-10" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="50" fill="#a3bbd0">???</text>`, 805, 330), c5.at(2, 0));
  v.text(g5, 'POLICIES: unclear rules', 805, 440, c5.at(2, 0.3), 18, RED);
  v.pop(v.put(g5, `<rect x="-80" y="-50" width="160" height="100" rx="10" fill="#0f3557" stroke="${RED}" stroke-width="4" stroke-dasharray="10 8"/><text y="8" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="16" fill="${RED}">no incident plan</text>`, 1090, 330), c5.at(3, 0));
  v.text(g5, 'PROCESS', 1090, 420, c5.at(3, 0.3), 18, RED);
  v.pop(v.put(g5, K.chip('human error: a top cause of breaches', 'bad', 22), 805, 160), c5.at(3, 3.2));

  // ---------- Policies that help: a rulebook hands out shields ----------
  const c6 = C.chapter(6, { heading: 'Policies that help' });
  const g6 = c6.g;
  const pol = [['Password policy', 'key', 0], ['Password manager', 'padlock', 0, 3], ['Patch management', 'gear', 1], ['Access control', 'keycard', 1, 3], ['Incident response', 'warn', 2], ['Training', 'staff', 2, 3], ['BYOD', 'phone', 3]];
  pol.forEach(([t, ic, li, d = 0.3], i) => {
    const x = 500 + (i % 4) * 205, y = i < 4 ? 330 : 560;
    v.pop(v.put(g6, `<rect x="-95" y="-90" width="190" height="180" rx="16" fill="#0f3557" stroke="${GOOD}" stroke-width="3"/>`, x, y), c6.at(li, d));
    v.pop(v.put(g6, P(ic), x, y - 20 + (ic === 'staff' ? 30 : 0), ic === 'staff' ? 0.5 : 0.45), c6.at(li, d + 0.2));
    v.text(g6, t, x, y + 60, c6.at(li, d + 0.3), 17, PAPER, 16);
  });

  // ---------- Exam method: the till system chain ----------
  const c7 = C.chapter(7, { heading: 'Exam method: Cause → Risk → Impact → Response' });
  const g7 = c7.g;
  const till = v.pop(v.put(g7, `<rect x="-90" y="-70" width="180" height="140" rx="12" fill="#1e5f8e" stroke="${INK}" stroke-width="5"/><rect x="-70" y="-52" width="140" height="56" rx="4" fill="#0c3052"/><text y="-16" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="16" fill="${GOOD}">£3.20</text><rect x="-90" y="70" width="180" height="30" rx="6" fill="#a5733a" stroke="${INK}" stroke-width="4"/>`, 805, 250), c7.at(0, 1.6));
  v.text(g7, 'school canteen till', 805, 360, c7.at(0, 2), 20, '#a3bbd0');
  const chain = [['CAUSE', 'old, unpatched software', 'bad'], ['RISK', 'attacker uses the known weakness', 'amb'], ['IMPACT', 'card data stolen, tills down', 'bad'], ['RESPONSE', 'patch management policy', 'good']];
  chain.forEach(([h, sub, kind], i) => {
    const x = 470 + i * 225, col = kind === 'good' ? GOOD : kind === 'amb' ? GOLD : RED;
    v.pop(v.put(g7, `<rect x="-100" y="-80" width="200" height="160" rx="16" fill="#0f3557" stroke="${col}" stroke-width="4"/><text y="-40" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="24" letter-spacing="2" fill="${col}">${h}</text>` + StudyVideo.wrap(sub, 16).map((l, k) => `<text y="${4 + k * 24}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="17" fill="${PAPER}">${l}</text>`).join(''), x, 540), c7.at(i + 1, 0.1));
    if (i) v.draw(g7, `M${x - 122} 540 h20`, c7.at(i + 1, 0), STONE, 5, 0.2);
  });
  v.pop(v.put(g7, P('bug'), 890, 230, 0.3), c7.at(2, 0.6));
  v.shake(till, c7.at(3, 0.4), 5);

  // ---------- Exam tip ----------
  C.chapter(8, S[8]);
};
