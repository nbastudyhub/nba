/* Lesson 5 - Social Engineering: hand-made scenes. */
StudyVideo.scenes['lesson-5-a1-2-4-social-engineering'] = function (v) {
  const { K, tl } = v;
  const C = v.chapters, S = v.data.scenes, I = StudyVideo.ICONS, P = (n) => I[n].m;
  const INK = '#0b1622', RED = '#ff5a5c', STONE = '#629cc3', GOOD = '#4cc38a', GOLD = '#f2b544', PAPER = '#f2f6fa';
  const phone = (w = 200, h = 360) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="#0c1a2a" stroke="${INK}" stroke-width="6"/><rect x="${-w / 2 + 12}" y="${-h / 2 + 16}" width="${w - 24}" height="${h - 32}" rx="16" fill="#0f3557"/>`;
  const msg = (t, x, y, col = '#a3bbd0', ink = INK, w = 260) => { const ln = StudyVideo.wrap(t, 24); const h = ln.length * 24 + 20; return { m: `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="${col}"/>` + `<g>${StudyVideo.lines(ln, 18, ink, 700, 1.3)}</g>`, x, y }; };
  const email = (from, subj, body, bad) => `<rect x="-230" y="-150" width="460" height="300" rx="12" fill="${PAPER}" stroke="${bad ? RED : INK}" stroke-width="5"/><rect x="-230" y="-150" width="460" height="44" rx="12" fill="#a3bbd0"/><text x="-210" y="-120" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="18" fill="${INK}">From: ${from}</text><text x="-210" y="-70" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="22" fill="${INK}">${subj}</text>` + StudyVideo.wrap(body, 40).map((l, i) => `<text x="-210" y="${-30 + i * 28}" font-family="IBM Plex Sans, sans-serif" font-weight="500" font-size="19" fill="${INK}">${l}</text>`).join('');
  const rod = (len) => `<path d="M0 0 L${len} -${len * 0.6}" stroke="#7a5226" stroke-width="8" stroke-linecap="round"/><path d="M${len} -${len * 0.6} V60" stroke="#a3bbd0" stroke-width="2"/><path d="M-8 60 a8 8 0 0 0 16 0 v-10" stroke="#a3bbd0" stroke-width="4" fill="none" transform="translate(${len} 0)"/>`;
  const fish = (s, col) => `<g transform="scale(${s})"><path d="M-50 0 C-20 -34 30 -34 50 0 C30 34 -20 34 -50 0 Z M50 0 L80 -24 V24 Z" fill="${col}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><circle cx="-24" cy="-6" r="6" fill="${INK}"/></g>`;

  // ---------- Intro: the hacker skips the computer and talks to the person ----------
  const c0 = C.chapter(0, S[0]);
  v.pop(v.put(c0.g, P('laptop'), 1000, 600, 0.6), c0.at(1, 0));
  const hk = v.pop(v.put(c0.g, P('hacker'), 1180, 620, 0.6), c0.at(1, 0.2));
  v.pop(v.put(c0.g, K.cross(18), 1000, 480), c0.at(1, 1));
  v.pop(v.put(c0.g, P('person'), 860, 620, 0.6), c0.at(1, 1.8));
  v.bubble(c0.g, 'hi friend!', 1180, 500, c0.at(1, 2.2), c0.at(2, 0.5), 'bad', 18);

  // ---------- What is social engineering? A con artist and a 'helpful' victim ----------
  const c1 = C.chapter(1, { heading: 'Social engineering: hacking PEOPLE' });
  const g1 = c1.g;
  const con = v.pop(v.put(g1, P('insider'), 540, 600, 1), c1.at(0, 0));
  const vic = v.pop(v.put(g1, P('staff'), 1060, 600, 1), c1.at(0, 0.3));
  v.bubble(g1, "I'm from IT, quick favour?", 540, 450, c1.at(1, 0), c1.at(2, 0), 'plain', 20);
  v.bubble(g1, 'sure, happy to help!', 1060, 450, c1.at(1, 2.6), c1.at(2, 0), 'plain', 20);
  [['engage', 1], ['gain trust', 2], ['get the info', 3]].forEach(([t, k], i) => { const st = v.pop(v.put(g1, K.chip(`${i + 1} ${t}`, i === 2 ? 'bad' : 'acc', 22), 560 + i * 250, 200), c1.at(2, 0.2 + i * 1)); });
  const heart = v.put(g1, `<path d="M0 20 C-40 -10 -30 -40 0 -24 C30 -40 40 -10 0 20 Z" fill="${RED}"/>`, 800, 420);
  v.pop(heart, c1.at(2, 1.3)); v.slide(heart, c1.at(2, 1.6), 200, 0, 0.7); v.hide(heart, c1.at(2, 2.4));
  const pw = v.put(g1, K.packet('password', 'bad'), 1000, 400);
  v.pop(pw, c1.at(2, 2.3)); v.slide(pw, c1.at(2, 2.6), -420, 0, 0.8);
  v.pop(v.put(g1, `<path d="M-120 0 H120" stroke="#a3bbd0" stroke-width="8"/>` + [-100, -50, 0, 50, 100].map((x, i) => `<rect x="${x - 18}" y="-14" width="36" height="28" rx="14" fill="none" stroke="${i === 4 ? RED : '#a3bbd0'}" stroke-width="7"/>`).join(''), 1060, 300), c1.at(3, 0.2));
  v.text(g1, 'humans: the weakest link', 1060, 350, c1.at(3, 0.6), 20, RED);

  // ---------- Phishing, vishing, smishing: same bait, three channels ----------
  const c2 = C.chapter(2, { heading: 'Same trick, three channels' });
  const g2 = c2.g;
  const r2 = v.pop(v.put(g2, rod(120), 470, 600), c2.at(0, 0));
  const e1 = v.pop(v.put(g2, email('security@barc1ays-bank.co', 'Verify your password', 'Click below to keep your account open. bit.ly/x7k', true), 870, 380, 0.9), c2.at(0, 0.4));
  v.hide(v.pop(v.put(g2, K.chip('PHISHING: email', 'bad', 22), 870, 150), c2.at(0, 0.6)), c2.at(1, 0));
  v.hide(e1, c2.at(1, 0));
  const ph = v.pop(v.put(g2, phone(220, 380), 870, 400), c2.at(1, 0));
  v.hide(v.text(g2, 'IT SUPPORT', 870, 320, c2.at(1, 0.3), 26, PAPER), c2.at(2, 0));
  v.hide(v.text(g2, 'incoming call…', 870, 360, c2.at(1, 0.4), 18, '#a3bbd0'), c2.at(2, 0));
  tl.to(ph, { rotation: 6, duration: 0.07, yoyo: true, repeat: 11, transformOrigin: '50% 50%' }, c2.at(1, 0.4));
  v.bubble(g2, "what's your login?", 1120, 330, c2.at(1, 2.4), c2.at(2, 0), 'bad', 20);
  v.hide(v.pop(v.put(g2, K.chip('VISHING: voice call', 'bad', 22), 870, 150), c2.at(1, 0.6)), c2.at(2, 0));
  const sms = msg("Your parcel's been redirected. Pay the unpaid fee: postoffice-redelivery.info", 870, 420);
  const smsEl = v.put(g2, sms.m, 870, 420);
  tl.fromTo(smsEl, { autoAlpha: 0, scale: 0.6, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2)' }, c2.at(2, 0.4));
  v.pop(v.put(g2, K.chip('SMISHING: text message', 'bad', 22), 870, 150), c2.at(2, 0.2));

  // ---------- Spot the tells: a magnifier circles each clue ----------
  const c3 = C.chapter(3, { heading: 'Spot the tells' });
  const g3 = c3.g;
  v.pop(v.put(g3, email('HMRC-refunds@gov-uk-repay.com', 'URGENT: pay your £250 fine', 'Hi there, you are owed a £312 tax rebate! Pay the fine today or face arrest. Update your bank details: gov.uk-repay.com', true), 860, 390, 1.15), c3.at(0, 0.2));
  const ring = (x, y, w, h, li) => v.draw(g3, `M${x - w / 2} ${y} a${w / 2} ${h / 2} 0 1 0 ${w} 0 a${w / 2} ${h / 2} 0 1 0 ${-w} 0`, c3.at(li, 0.2), GOLD, 5, 0.6);
  ring(860, 300, 400, 54, 1); v.pop(v.put(g3, K.chip('urgency / threat', 'gold', 18), 1130, 240), c3.at(1, 0.8));
  ring(680, 345, 140, 44, 2); v.pop(v.put(g3, K.chip('not personal', 'gold', 18), 520, 230), c3.at(2, 0.6));
  ring(710, 452, 210, 40, 3); v.pop(v.put(g3, K.chip('look-alike link', 'gold', 18), 640, 520), c3.at(3, 0.6));
  ring(930, 355, 210, 40, 4); v.pop(v.put(g3, K.chip('surprise rebate', 'gold', 18), 1140, 560), c3.at(4, 0.6));
  v.pop(v.put(g3, `<rect x="-120" y="-46" width="240" height="92" rx="46" fill="${RED}" stroke="${INK}" stroke-width="5"/><text y="14" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="40" fill="${PAPER}">STOP &amp; CHECK</text>`, 860, 640), c3.at(5, 1.4));

  // ---------- Spear phishing & whaling: fishing with a net, a spear, then for a whale ----------
  const c4 = C.chapter(4, { heading: 'Phishing → spear phishing → whaling' });
  const g4 = c4.g;
  v.pop(v.put(g4, `<path d="M300 300 q60 -20 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" stroke="${STONE}" stroke-width="5" fill="none"/><rect x="300" y="300" width="960" height="400" fill="#0a3a63" opacity=".5"/>`, 0, 0), c4.at(0, 0));
  const school = [];
  for (let i = 0; i < 8; i++) { const f = v.put(g4, fish(0.5, STONE), 420 + (i % 4) * 90, 420 + Math.floor(i / 4) * 80); school.push(f); v.pop(f, c4.at(0, 0.2 + i * 0.1)); tl.to(f, { x: 20, duration: 1, yoyo: true, repeat: 3, ease: 'sine.inOut' }, c4.at(0, 0.6)); }
  v.pop(v.put(g4, `<path d="M-160 -100 h320 l-40 220 h-240 Z" fill="none" stroke="#a3bbd0" stroke-width="3" stroke-dasharray="10 10"/>`, 570, 470), c4.at(0, 0.6));
  v.text(g4, 'lots of people', 570, 640, c4.at(0, 0.9), 20, '#a3bbd0');
  const nemo = v.pop(v.put(g4, fish(0.8, GOLD), 880, 470), c4.at(1, 0));
  v.text(g4, 'Jack', 880, 530, c4.at(1, 0.3), 20, GOLD);
  const spear = v.put(g4, `<path d="M0 0 L-140 -140" stroke="#a3bbd0" stroke-width="7" stroke-linecap="round"/><path d="M0 0 l-20 -6 l6 -20 z" fill="#a3bbd0"/>`, 860, 450);
  tl.fromTo(spear, { autoAlpha: 0, x: 80, y: 80 }, { autoAlpha: 1, x: 0, y: 0, duration: 0.5, ease: 'power3.in' }, c4.at(1, 1.6));
  v.bubble(g4, '"Jack, confirm your details…"', 880, 380, c4.at(1, 2.4), c4.at(2, 0.2), 'bad', 18);
  const whale = v.put(g4, `<path d="M-160 0 C-120 -90 80 -90 140 -20 L200 -70 L190 10 L220 60 L150 20 C80 80 -120 70 -160 0 Z" fill="#3f7aa3" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><circle cx="-90" cy="-20" r="9" fill="${INK}"/>`, 1100, 560, 0.8);
  tl.fromTo(whale, { autoAlpha: 0, y: 120 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'back.out(1.5)' }, c4.at(2, 0.2));
  v.pop(v.put(g4, `<path d="M-30 0 L-30 -30 L-15 -15 L0 -36 L15 -15 L30 -30 L30 0 Z" fill="${GOLD}" stroke="${INK}" stroke-width="4"/>`, 1030, 500), c4.at(2, 1.4));
  v.text(g4, 'the CEO', 1100, 640, c4.at(2, 1.6), 22, GOLD);

  // ---------- Pretexting: a character + a situation ----------
  const c5 = C.chapter(5, { heading: 'Pretexting: a made-up story' });
  const g5 = c5.g;
  const scammer = v.pop(v.put(g5, P('hacker'), 520, 600, 0.9), c5.at(0, 0));
  const costume = v.put(g5, `<rect x="-36" y="-70" width="72" height="22" rx="6" fill="${PAPER}" stroke="${INK}" stroke-width="3"/><text y="-53" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="13" fill="${INK}">BANK</text>`, 520, 600, 0.9);
  v.pop(costume, c5.at(1, 0.6));
  v.pop(v.put(g5, K.chip('CHARACTER', 'bad', 20), 520, 260), c5.at(1, 0.4));
  v.pop(v.put(g5, P('warn'), 860, 330, 1), c5.at(1, 2.6));
  v.pop(v.put(g5, K.chip('SITUATION', 'bad', 20), 860, 220), c5.at(1, 2.4));
  v.bubble(g5, 'your account’s been hacked!', 860, 450, c5.at(1, 3.2), c5.at(3, 0), 'bad', 18);
  const victim = v.pop(v.put(g5, P('worried'), 1150, 600, 0.9), c5.at(0, 0.4));
  v.bubble(g5, "don't worry, I'll fix it…", 520, 450, c5.at(2, 0.4), c5.at(3, 0), 'plain', 18);
  const card = v.put(g5, P('keycard'), 1150, 420, 0.7);
  v.pop(card, c5.at(3, 0.4));
  v.draw(g5, 'M1200 420 q60 -60 0 -120', c5.at(3, 1.6), GOOD, 5, 0.5);
  v.pop(v.put(g5, `<rect x="-60" y="-30" width="120" height="60" rx="12" fill="#0f3b3a" stroke="${GOOD}" stroke-width="4"/><text y="8" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="20" fill="${PAPER}">0800…</text>`, 1150, 280), c5.at(3, 2));
  v.text(g5, 'call back on the number on your card', 1000, 160, c5.at(3, 2.4), 20, GOOD);

  // ---------- DNS spoofing: a phone book with a forged entry ----------
  const c6 = C.chapter(6, { heading: 'DNS spoofing: the wrong address' });
  const g6 = c6.g;
  const book = v.pop(v.put(g6, `<rect x="-170" y="-130" width="340" height="260" rx="10" fill="${PAPER}" stroke="${INK}" stroke-width="6"/><rect x="-170" y="-130" width="340" height="44" rx="10" fill="${GOLD}" stroke="${INK}" stroke-width="6"/><text y="-100" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="22" fill="${INK}">DNS PHONE BOOK</text>`, 805, 420), c6.at(0, 0));
  [['google.com', '142.250.1.1'], ['bank.com', '93.184.2.10'], ['bbc.co.uk', '151.101.0.81']].forEach(([n, ip], i) => v.show(v.put(g6, `<text x="-150" y="0" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="20" fill="${INK}">${n}</text><text class="ip" x="150" y="0" text-anchor="end" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="20" fill="#3f7aa3">${ip}</text>`, 805, 370 + i * 55), c6.at(0, 1.5 + i * 0.4), 6));
  const me = v.pop(v.put(g6, P('laptop'), 440, 600, 0.7), c6.at(1, 0));
  v.draw(g6, 'M480 540 Q 560 440 630 420', c6.at(1, 0.6), STONE, 4, 0.5);
  v.bubble(g6, 'where is bank.com?', 440, 480, c6.at(1, 0.3), c6.at(2, 0), 'plain', 18);
  const hk6 = v.put(g6, P('hacker'), 1150, 620, 0.7); v.pop(hk6, c6.at(2, 0));
  const forge = v.put(g6, `<rect x="-70" y="-16" width="140" height="32" rx="4" fill="#3d1a2c"/><text y="8" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-weight="700" font-size="20" fill="${RED}">6.6.6.6</text>`, 1100, 400);
  tl.fromTo(forge, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, c6.at(2, 0.5));
  v.slide(forge, c6.at(2, 0.8), -195, 25, 0.9);
  const fake = v.put(g6, `<rect x="-130" y="-90" width="260" height="180" rx="10" fill="${PAPER}" stroke="${RED}" stroke-width="5"/><rect x="-130" y="-90" width="260" height="34" rx="10" fill="#a3bbd0"/><text x="-110" y="-66" font-family="IBM Plex Mono, monospace" font-size="15" font-weight="700" fill="${RED}">bank.com  ⚠ Not secure</text><text y="10" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="28" fill="#3f7aa3">BANK LOGIN</text><rect x="-90" y="34" width="180" height="22" rx="4" fill="#a3bbd0"/>`, 1110, 230);
  v.pop(fake, c6.at(3, 0.3));
  v.stream(g6, 'card no.', 'bad', 500, 530, 1050, 300, c6.at(3, 1.6), c6.at(4, 0), 0.9);
  v.hide(book, c6.at(4, 0));
  const flag = v.put(g6, `<rect x="-240" y="-60" width="480" height="120" rx="16" fill="#3d1a2c" stroke="${RED}" stroke-width="5"/><text y="-8" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="800" font-size="28" fill="${PAPER}">⚠ Your connection is not secure</text><text y="30" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="600" font-size="20" fill="#ffb3b4">no security certificate</text>`, 760, 430);
  v.pop(flag, c6.at(4, 0.3)); v.blink(flag, c6.at(4, 1.5), 3);

  // ---------- Exam tip ----------
  C.chapter(7, S[7]);
};
