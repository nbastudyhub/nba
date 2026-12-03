/* Lesson 27 - WLAN Protection: the animated scenes. Narration and timings: lesson-27-a4-3-wlan-protection.json */
StudyVideo.scenes['lesson-27-a4-3-wlan-protection'] = function (v) {
  const { K, tl, at, end } = v;
  const CORNER = [165, 655, 0.52];
  const mono = 'font-family="IBM Plex Mono, monospace" font-weight="600"';

  // Expanding Wi-Fi rings around a point, looping between two times.
  function rings(parent, x, y, from, to, max = 1, color = '#629cc3') {
    const g = v.group(parent);
    g.setAttribute('transform', `translate(${x} ${y})`);
    for (let i = 0; i < 4; i++) {
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('r', 100); c.setAttribute('fill', 'none'); c.setAttribute('stroke', color); c.setAttribute('stroke-width', 5);
      g.appendChild(c);
      const reps = Math.max(0, Math.floor((to - from - i * 0.5) / 2) - 1);
      tl.fromTo(c, { attr: { r: 20 * max }, opacity: 0.9 }, { attr: { r: 100 * max + 60 }, opacity: 0, duration: 2, ease: 'none', repeat: reps }, from + i * 0.5);
      tl.set(c, { opacity: 0 }, to);
    }
    return g;
  }
  // A packet that slides from (x1,y1) to (x2,y2) again and again.
  function stream(parent, text, kind, x1, y1, x2, y2, from, to, every = 1.4) {
    for (let i = 0, t = from; t < to - 1; i++, t += every) {
      const p = v.put(parent, K.packet(text, kind), 0, 0);
      tl.fromTo(p, { x: x1, y: y1, autoAlpha: 0 }, { x: x2, y: y2, autoAlpha: 1, duration: 1.3, ease: 'power1.inOut' }, t);
      tl.to(p, { autoAlpha: 0, duration: 0.2 }, t + 1.3);
    }
  }

  // ---------- Intro ----------
  v.ram.x = 640; v.ram.y = 640; v.ram.s = 1.05;
  const intro = v.scene(0, at('w1'));
  const title = v.put(intro, K.chip('LESSON 27 · WLAN PROTECTION', 'acc', 26), 640, 80);
  v.pop(title, 0.3);
  v.wave(at('i1') + 0.2, 3);
  v.hop(at('i1') + 0.1);
  const bits = v.put(intro, K.bits(), 640, 330);
  tl.fromTo(bits, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: -10, duration: 0.6 }, at('i2') + 0.3);
  tl.to(bits, { y: -70, autoAlpha: 0, duration: 1.4 }, at('i2') + 1.4);
  const bq = v.put(intro, K.card(980, 150, '') + K.label('BIG QUESTION', 18, '#629cc3', 700).replace('<text', '<text y="-38"') +
    `<text y="4" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="30" fill="#f2f6fa">How do we stop strangers using,</text>` +
    `<text y="44" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="30" fill="#f2f6fa">or listening in on, a Wi-Fi network?</text>`, 640, 210);
  v.show(bq, at('i3') + 0.2);
  v.arms(at('i3') + 0.2, 20, -60);
  v.look(at('i3'), -0.6);
  v.look(end('i3'), 0);
  v.move(end('i3') - 0.2, ...CORNER, 0.9);
  v.arms(end('i3'), 20, -20);

  // ---------- Why Wi-Fi is at risk ----------
  const why = v.scene(at('w1'), at('m1'));
  v.pop(v.put(why, K.chip('WLAN = Wireless Local Area Network', 'acc', 24), 760, 70), at('w1') + 0.3);
  const office = v.pop(v.put(why, K.building('OFFICE', 340, 250), 620, 610), at('w1'));
  const router = v.pop(v.put(why, K.router(), 620, 470, 0.8), at('w1') + 0.6);
  rings(why, 620, 430, at('w1') + 1, at('w2'), 0.9);
  const pc = v.pop(v.put(why, K.laptop(), 520, 606, 0.6), at('w2'));
  const cable = v.put(why, '<path d="M520 560 C560 520 590 520 620 470" stroke="#f2b544" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="200" />', 0, 0);
  tl.fromTo(cable.firstChild, { attr: { 'stroke-dashoffset': 200 } }, { attr: { 'stroke-dashoffset': 0 }, duration: 0.8 }, at('w2') + 0.4);
  tl.fromTo(cable, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, at('w2') + 0.4);
  v.pop(v.put(why, K.chip('Wired: you must plug in inside', 'plain', 22), 620, 140), at('w2') + 0.6);
  const hk = v.pop(v.put(why, K.hacker(), 1110, 612, 0.95), at('w2') + 1.8);
  v.pop(v.put(why, K.label('CAR PARK', 18, '#a3bbd0', 700), 1110, 640), at('w2') + 1.8);
  const blocked = v.pop(v.put(why, K.cross(24), 1110, 430), at('w2') + 2.4);
  v.hide(blocked, at('w3'));
  rings(why, 620, 430, at('w3') + 0.2, at('m1'), 5.2);
  v.pop(v.put(why, K.chip('Wi-Fi goes through walls!', 'bad', 26), 1000, 210), at('w3') + 1.2);
  v.mood(at('w3') + 2, 'worried');
  v.look(at('w3') + 2, 1);
  tl.to(hk.querySelectorAll('.eye'), { attr: { ry: 7 }, duration: 0.2, repeat: 3, yoyo: true }, at('w3') + 3);
  v.mood(at('w4'), 'happy');
  v.look(at('w4'), 0);
  v.pop(v.put(why, K.shield(), 620, 300), at('w4') + 0.2);
  v.pop(v.put(why, K.chip('Protect it BEFORE an attack', 'good', 24), 620, 140), at('w4') + 0.5);
  v.point(at('w4') + 0.2, 2);

  // ---------- MAC address filtering ----------
  const mac = v.scene(at('m1'), at('s1'));
  v.pop(v.put(mac, K.chip('MAC address = the network card\'s unique ID', 'acc', 24), 760, 70), at('m1') + 0.4);
  v.pop(v.put(mac, K.router(), 800, 420, 1.1), at('m1'));
  v.pop(v.put(mac, K.laptop(), 470, 610, 0.9), at('m1') + 0.5);
  v.pop(v.put(mac, K.label('Your laptop', 20, '#f2f6fa', 700), 470, 645), at('m1') + 0.5);
  const myTag = v.pop(v.put(mac, K.packet('A4:5E:60:11', 'good'), 470, 480), at('m1') + 1.5);
  const list = v.pop(v.put(mac, K.card(260, 210, '') +
    `<text x="-100" y="-60" font-family="Anton, Impact, sans-serif" font-size="26" letter-spacing="2" fill="#f2f6fa">ALLOW LIST</text>` +
    `<text x="-100" y="-10" ${mono} font-size="22" fill="#4cc38a">✓ A4:5E:60:11</text>` +
    `<text x="-100" y="30" ${mono} font-size="22" fill="#4cc38a">✓ 3C:22:FB:9A</text>` +
    `<text x="-100" y="70" ${mono} font-size="22" fill="#4cc38a">✓ 91:0D:7E:42</text>`, 1110, 270), at('m2'));
  tl.to(myTag, { x: 330, y: -110, duration: 1, ease: 'power2.inOut' }, at('m2') + 1);
  v.pop(v.put(mac, K.tick(28), 880, 300), at('m2') + 2);
  v.hide(myTag, at('m2') + 2.2);
  v.pop(v.put(mac, K.hacker(), 1110, 612, 0.9), at('m2') + 2.4);
  const badTag = v.pop(v.put(mac, K.packet('7F:01:C2:3D', 'bad'), 1110, 450), at('m2') + 2.8);
  tl.to(badTag, { x: -260, y: -70, duration: 0.9, ease: 'power2.inOut' }, at('m2') + 3.4);
  const no = v.pop(v.put(mac, K.cross(28), 880, 300), at('m2') + 4.3);
  v.hide(badTag, at('m2') + 4.5);
  v.hide(no, at('m3') + 1.5);
  // spoofing: the hacker copies your address
  const copy = v.put(mac, K.packet('A4:5E:60:11', 'bad'), 1110, 450);
  v.pop(copy, at('m3') + 2.4);
  v.pop(v.put(mac, `<text text-anchor="middle" ${mono} font-size="20" fill="#ff5a5c">copied from the air…</text>`, 1110, 405), at('m3') + 2.4);
  tl.to(copy, { x: -260, y: -70, duration: 0.9, ease: 'power2.inOut' }, at('m3') + 4.2);
  v.pop(v.put(mac, K.chip('Spoofing! It lets them in', 'bad', 26), 700, 180), at('m3') + 5.2);
  v.mood(at('m3') + 4.8, 'worried');
  v.mood(end('m3') + 0.3, 'happy');

  // ---------- Hiding the SSID ----------
  const ssid = v.scene(at('s1'), at('e1'));
  v.pop(v.put(ssid, K.chip('SSID = the network\'s name', 'acc', 24), 1060, 90), at('s1') + 0.8);
  v.pop(v.put(ssid, K.phone(250, 440), 760, 370), at('s1'));
  v.put(ssid, K.label('Wi-Fi', 26, '#f2f6fa', 700), 760, 210);
  const names = ['CafeGuest', 'BT-Hub-4X2', 'VirginMedia-58', 'Galaxy-A54'];
  const rows = names.map((n, i) => {
    const r = v.put(ssid, `<rect x="-105" y="-26" width="210" height="52" rx="12" fill="#123c60"/>` +
      `<text x="-88" y="8" font-family="IBM Plex Sans, sans-serif" font-weight="600" font-size="20" fill="#f2f6fa">${n}</text>` +
      `<g transform="translate(86 14) scale(.7)">${K.bars(4 - (i % 3))}</g>`, 760, 270 + i * 64);
    v.show(r, at('s1') + 0.3 + i * 0.12, 12);
    return r;
  });
  const hl = v.put(ssid, '<rect x="-112" y="-31" width="224" height="62" rx="14" fill="none" stroke="#629cc3" stroke-width="4"/>', 760, 270);
  v.pop(hl, at('s1') + 2.5);
  v.hide(hl, at('s2'));
  tl.to(rows[0], { autoAlpha: 0, duration: 0.4 }, at('s2') + 0.5);
  rows.slice(1).forEach((r) => tl.to(r, { y: -64, duration: 0.5, ease: 'power2.inOut' }, at('s2') + 0.9));
  v.pop(v.put(ssid, K.chip('Hidden!', 'good', 24), 1050, 270), at('s2') + 1.2);
  const mag = v.put(ssid, K.magnifier(), 0, 0);
  tl.fromTo(mag, { x: 1200, y: 560, autoAlpha: 0 }, { x: 860, y: 300, autoAlpha: 1, duration: 1.2, ease: 'power2.out' }, at('s3') + 0.2);
  rows.slice(1).forEach((r) => tl.to(r, { y: 0, duration: 0.5, ease: 'power2.inOut' }, at('s3') + 1.3));
  tl.to(rows[0], { autoAlpha: 1, duration: 0.4 }, at('s3') + 1.6);
  v.pop(v.put(ssid, '<rect x="-112" y="-31" width="224" height="62" rx="14" fill="none" stroke="#ff5a5c" stroke-width="4"/>', 760, 270), at('s3') + 1.6);
  v.pop(v.put(ssid, K.chip('Found by a scanning tool', 'bad', 22), 1080, 360), at('s3') + 1.9);
  v.pop(v.put(ssid, K.chip('Weak on their own: just extra layers', 'plain', 24), 760, 80), at('s3') + 3.6);

  // ---------- WPA2 vs WPA3 ----------
  const enc = v.scene(at('e1'), at('p1'));
  v.pop(v.put(enc, K.chip('Encryption scrambles data in the air', 'acc', 24), 760, 70), at('e1') + 0.3);
  const air = v.group(enc);
  v.pop(v.put(air, K.laptop(), 430, 560, 0.9), at('e1'));
  v.pop(v.put(air, K.router(), 1110, 520, 1), at('e1') + 0.2);
  stream(air, 'password123', 'plain', 470, 420, 1060, 420, at('e1') + 0.6, at('e1') + 3.4, 1.3);
  v.pop(v.put(air, K.padlock(), 765, 300), at('e1') + 3.2);
  stream(air, 'x9#kQ!2v', 'good', 470, 420, 1060, 420, at('e1') + 3.6, at('e2'), 1.3);
  v.hide(air, at('e2') - 0.2);
  const badges = [['WEP', 'bad', 'old'], ['WPA', 'bad', 'old'], ['WPA2', 'acc', 'most used'], ['WPA3', 'gold', 'newest']];
  badges.forEach(([name, kind, note], i) => {
    const x = 470 + i * 200;
    const b = v.put(enc, K.chip(name, kind, 40), x, 300);
    const n = v.put(enc, K.label(note, 20, kind === 'bad' ? '#ff5a5c' : kind === 'gold' ? '#f2b544' : '#a3bbd0', 700), x, 360);
    const t = i < 2 ? at('e2') + 0.2 + i * 0.6 : i === 2 ? at('e2') + 3.6 : at('e4') + 0.2;
    v.pop(b, t); v.show(n, t + 0.2, 10);
    if (i < 2) v.pop(v.put(enc, K.cross(20), x + 62, 262), t + 0.3);
  });
  v.pop(v.put(enc, K.chip('1 shared password (Pre-Shared Key)', 'plain', 22), 870, 460), at('e3') + 0.3);
  v.pop(v.put(enc, K.chip('Weak passwords cracked offline', 'bad', 22), 870, 530), at('e3') + 2.3);
  v.pop(v.put(enc, K.chip('SAE: much better against guessing', 'good', 22), 870, 600), at('e4') + 3.4);
  v.pop(v.put(enc, K.chip('Some pre-2018 devices can\'t use it', 'plain', 20), 870, 170), at('e4') + 6.4);
  v.hop(at('e4') + 0.3);
  v.point(at('q1'), 2.4);

  // ---------- WPS ----------
  const wps = v.scene(at('p1'), at('a1'));
  v.pop(v.put(wps, K.chip('WPS = Wi-Fi Protected Setup', 'acc', 24), 760, 70), at('p1') + 0.4);
  v.pop(v.put(wps, K.router(), 700, 560, 1.7), at('p1'));
  const btn = v.pop(v.put(wps, '<circle r="30" fill="#f2b544" stroke="#0b1622" stroke-width="5"/><text y="7" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="20" fill="#0b1622">WPS</text>', 760, 470), at('p1') + 2.2);
  tl.to(btn, { scale: 0.85, duration: 0.15, yoyo: true, repeat: 3, transformOrigin: '50% 50%' }, at('p1') + 3);
  const pinBox = v.pop(v.put(wps, K.card(330, 150, '') + K.label('8-DIGIT PIN', 18, '#629cc3', 700).replace('<text', '<text y="-36"'), 1060, 330), at('p1') + 4.2);
  const pinText = v.put(wps, `<text class="pin" y="22" text-anchor="middle" ${mono} font-size="44" fill="#f2f6fa">1234 5670</text>`, 1060, 330);
  v.pop(pinText, at('p1') + 4.4);
  const hk2 = v.pop(v.put(wps, K.hacker(), 1160, 612, 0.8), at('p2') + 0.3);
  const cracking = v.pop(v.put(wps, K.chip('Cracking… a few hours', 'bad', 22), 1060, 200), at('p2') + 0.8);
  v.hide(cracking, at('p2') + 4.2);
  v.pop(v.put(wps, K.chip('CRACKED!', 'bad', 28), 1060, 200), at('p2') + 4.3);
  v.mood(at('p2') + 3.5, 'worried');
  v.every((t) => { // rolling digits while the attacker's tool guesses the PIN
    const el = pinText.querySelector('.pin');
    let s = '1234 5670';
    if (t > at('p2') + 0.8 && t < at('p2') + 4.3) { const n = Math.floor(t * 37) % 100000000; s = String(n * 7919 % 100000000).padStart(8, '0'); s = s.slice(0, 4) + ' ' + s.slice(4); }
    else if (t >= at('p2') + 4.3) s = '8237 4615';
    if (el.textContent !== s) el.textContent = s;
    el.setAttribute('fill', t >= at('p2') + 4.3 ? '#ff5a5c' : '#f2f6fa');
  });
  const sw = v.pop(v.put(wps, '<rect x="-70" y="-30" width="140" height="60" rx="30" fill="#123c60" stroke="#629cc3" stroke-width="4"/>' +
    '<text x="-110" y="9" text-anchor="end" font-family="Anton, Impact, sans-serif" font-size="26" letter-spacing="2" fill="#f2f6fa">WPS</text>', 700, 230), at('p3'));
  const knob = v.put(wps, '<circle r="23" fill="#f2b544" stroke="#0b1622" stroke-width="4"/>', 735, 230);
  v.pop(knob, at('p3'));
  tl.to(knob, { x: -70, duration: 0.4, ease: 'back.out(2)' }, at('p3') + 0.9);
  tl.to(knob.firstChild, { attr: { fill: '#2c5a80' }, duration: 0.3 }, at('p3') + 0.9);
  v.pop(v.put(wps, K.label('OFF', 26, '#4cc38a', 800), 830, 240), at('p3') + 1.1);
  v.mood(at('p3'), 'happy');

  // ---------- The attacks ----------
  // a1: meet the attacks
  const meet = v.scene(at('a1'), at('a2'));
  v.pop(v.put(meet, K.title('THE ATTACKS', 64), 760, 140), at('a1'));
  v.pop(v.put(meet, K.hacker(), 760, 600, 1.9), at('a1') + 0.2);
  v.mood(at('a1'), 'worried');
  // a2-a3: open hotspot and sniffing
  const sniff = v.scene(at('a2'), at('a4'));
  v.mood(at('a2'), 'happy');
  v.pop(v.put(sniff, K.router(), 560, 520, 1), at('a2'));
  v.pop(v.put(sniff, K.chip('FreeWiFi · no password · no encryption', 'bad', 22), 700, 70), at('a2') + 0.6);
  v.pop(v.put(sniff, K.padlock(true, '#ff5a5c'), 560, 330, 0.8), at('a2') + 1);
  v.pop(v.put(sniff, K.smallPhone(), 880, 560, 1.2), at('a2') + 0.3);
  stream(sniff, 'password123', 'plain', 860, 470, 600, 440, at('a2') + 1.5, at('a3') + 2, 1.5);
  v.pop(v.put(sniff, K.hacker(), 1140, 612, 0.9), at('a3') + 0.8);
  v.pop(v.put(sniff, K.chip('Wireless sniffing', 'bad', 26), 1060, 170), at('a3') + 1.2);
  v.pop(v.put(sniff, K.label('Wireshark', 18, '#ff5a5c', 700), 1140, 640), at('a3') + 1.2);
  stream(sniff, 'password123', 'plain', 860, 470, 600, 440, at('a3') + 2, at('a4'), 1.5);
  stream(sniff, 'card 4929…', 'bad', 860, 470, 1120, 470, at('a3') + 2.6, at('a4'), 1.5);
  // a4: piggybacking
  const pig = v.scene(at('a4'), at('a5'));
  v.pop(v.put(pig, K.house('Your house'), 540, 600), at('a4'));
  v.pop(v.put(pig, K.router(), 540, 520, 0.6), at('a4') + 0.3);
  v.pop(v.put(pig, K.house('Neighbour'), 1060, 600), at('a4') + 0.5);
  v.pop(v.put(pig, K.tv(), 1060, 560, 0.7), at('a4') + 0.8);
  v.pop(v.put(pig, '<path d="M590 480 C720 380 900 380 1010 470" stroke="#ff5a5c" stroke-width="5" stroke-dasharray="12 10" fill="none"/>', 0, 0), at('a4') + 2);
  v.pop(v.put(pig, K.chip('Piggybacking', 'bad', 30), 800, 120), at('a4') + 1);
  v.pop(v.put(pig, K.chip('Illegal: Computer Misuse Act 1990', 'plain', 22), 800, 190), at('a4') + 5.5);
  // a5-a8: the Evil Twin
  const twin = v.scene(at('a5'), at('f1'));
  v.mood(at('a5'), 'worried');
  v.pop(v.put(twin, K.chip('The Evil Twin', 'bad', 32), 800, 70), at('a5') + 0.3);
  v.pop(v.put(twin, K.router(), 520, 440, 1), at('a6'));
  v.pop(v.put(twin, K.chip('CafeWiFi', 'acc', 24), 520, 230), at('a6') + 0.4);
  v.pop(v.put(twin, K.bars(2), 520, 300, 1.3), at('a6') + 0.6);
  v.pop(v.put(twin, K.hacker(), 1100, 470, 0.9), at('a6') + 1.4);
  v.pop(v.put(twin, K.chip('CafeWiFi', 'bad', 24), 1100, 230), at('a6') + 2);
  v.pop(v.put(twin, K.bars(4, '#ff5a5c'), 1100, 300, 1.3), at('a6') + 4);
  v.pop(v.put(twin, K.smallPhone(), 810, 590, 1.2), at('a7'));
  const link = v.put(twin, '<path d="M840 540 L1050 420" stroke="#ff5a5c" stroke-width="5" stroke-dasharray="12 10"/>', 0, 0);
  v.pop(link, at('a7') + 0.6);
  stream(twin, 'login', 'bad', 830, 520, 1060, 420, at('a7') + 1.2, at('a8'), 1.1);
  stream(twin, 'card no.', 'bad', 830, 520, 1060, 420, at('a7') + 1.7, at('a8'), 1.1);
  v.pop(v.put(twin, K.warn(44), 810, 410), at('a8') + 0.6);
  v.pop(v.put(twin, K.chip('2 networks, same name = warning!', 'plain', 22), 810, 160), at('a8') + 1);
  v.mood(end('a8'), 'happy');
  v.point(at('q2'), 2.3);

  // ---------- How to fight back ----------
  const fix = v.scene(at('f1'), at('o1'));
  v.pop(v.put(fix, K.card(760, 470, 'FIGHT BACK CHECKLIST'), 790, 330), at('f1') + 0.3);
  const items = [['f2', 'Change default passwords & names'], ['f3', 'Allow list of trusted devices'], ['f4', 'VPN: an encrypted tunnel'], ['f5', 'WPA3 (or WPA2) + strong password'], ['f6', 'Firewall ON · WPS OFF']];
  items.forEach(([id, text], i) => {
    const y = 210 + i * 66;
    v.show(v.put(fix, `<text x="0" y="9" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="26" fill="#f2f6fa">${text}</text>`, 520, y), at(id) + 0.2, 14);
    v.pop(v.put(fix, K.tick(20), 480, y), at(id) + 0.5);
  });
  v.hop(at('f6') + 1.5);

  // ---------- Exam tip ----------
  const tip = v.scene(at('o1'), null);
  v.move(at('o1') - 0.3, 640, 650, 1, 0.9);
  v.pop(v.put(tip, K.chip('TOP EXAM TIP', 'gold', 30), 640, 70), at('o1') + 0.2);
  v.pop(v.put(tip, K.card(900, 150, '') +
    `<text y="-14" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="28" fill="#f2f6fa">Link the fix to the risk in the scenario</text>` +
    `<text y="30" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="600" font-size="24" fill="#a3bbd0">e.g. a VPN stops sniffed café Wi-Fi data being read</text>`, 640, 200), at('o1') + 1.5);
  v.wave(at('o2') + 0.3, 3);
  v.hop(at('o2') + 2.4);
};
