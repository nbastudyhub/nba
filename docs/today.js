// Study Hub: Today's revision (#today). A short mixed set from every lesson: flashcards that are due
// (spaced repetition, the same boxes as each lesson's Flashcards tab), then new cards from lessons you've
// started, plus quiz and Apply-it questions, starting with your mistakes. Answers update each lesson's own
// progress. Finished days are kept in the "daily" progress record ({ days: ["YYYY-MM-DD", …] }), which syncs
// to your account like a lesson, for the streak.
// Uses helpers from app.js: $, esc, shuffle, ls, index, current, progress, save, loadDeck, lessonStats,
// FC_GAP_DAYS, DAY, stagger, bump, calm.
(function () {
  const CARDS = 10, QUESTIONS = 5, KEY = 'sh-prog-daily';
  let set = [], pos = 0, flipped = false, tally = null, building = false;

  const dayStr = (t = new Date()) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
  const daily = () => ls.get(KEY, { days: [] });
  function streak() {
    const days = new Set(daily().days || []), d = new Date();
    if (!days.has(dayStr(d))) d.setDate(d.getDate() - 1); // today not done yet: the streak still counts up to yesterday
    let n = 0;
    while (days.has(dayStr(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  const doneToday = () => (daily().days || []).includes(dayStr());
  function markDone() {
    const p = daily(), days = new Set(p.days || []);
    days.add(dayStr());
    p.days = [...days].sort().slice(-400); p._t = Date.now();
    ls.set(KEY, p);
    if (window.onProgressSaved) window.onProgressSaved('daily', p);
  }
  window.todayStatus = () => ({ done: doneToday(), streak: streak() }); // for the Progress page

  // Change one lesson's saved progress (the open lesson goes through app.js so its screen stays right).
  function editLesson(id, fn) {
    if (current && current.id === id) { fn(progress); save(); return; }
    const p = ls.get('sh-prog-' + id, { answers: {} });
    fn(p); p._t = Date.now(); ls.set('sh-prog-' + id, p);
    if (window.onProgressSaved) window.onProgressSaved(id, p);
  }
  const lessonProg = (id) => (current && current.id === id ? progress : ls.get('sh-prog-' + id, {}));

  // ---------- choosing today's set ----------
  // Take turns between lessons, so a set isn't all from one lesson.
  function spread(items) {
    const groups = new Map();
    for (const it of items) { if (!groups.has(it.id)) groups.set(it.id, []); groups.get(it.id).push(it); }
    const lists = shuffle([...groups.values()].map(shuffle)), out = [];
    while (lists.some((l) => l.length)) for (const l of lists) if (l.length) out.push(l.shift());
    return out;
  }
  async function buildSet() {
    const decks = (await Promise.all(index.map((d) => loadDeck(d.id).then((x) => ({ meta: d, deck: x })).catch(() => null)))).filter(Boolean);
    const now = Date.now(), due = [], freshStarted = [], freshOther = [], missQ = [], startedQ = [], otherQ = [];
    for (const { meta, deck } of decks) {
      const p = lessonProg(meta.id), st = p.fc || {}, started = lessonStats(meta).started || (p.vidPct || 0) > 0;
      const short = meta.title.replace(/^Lesson\s+(\d+)\s*-\s*/i, 'L$1 · ');
      for (const [t, d] of deck.flashcards || []) {
        const item = { kind: 'card', id: meta.id, lesson: short, t, d };
        const c = st[t];
        if (c && c.d <= now) due.push({ ...item, at: c.d });
        else if (!c) (started ? freshStarted : freshOther).push(item);
      }
      const miss = p.miss || {};
      for (const [pre, items] of [['qz', deck.quiz || []], ['ap', (deck.apply && deck.apply.items) || []]]) {
        for (const it of items) {
          const q = pre === 'qz' ? it.q : it.task, item = { kind: 'q', id: meta.id, lesson: short, pre, q, it };
          if ((miss[pre] || []).includes(q)) missQ.push(item);
          else if (pre === 'qz') (started ? startedQ : otherQ).push(item);
        }
      }
    }
    due.sort((a, b) => a.at - b.at);
    // New cards: from lessons you've started, plus a taste of the next lessons (in lesson order) once those run low.
    const nextUp = [...new Set(freshOther.map((x) => x.id))].slice(0, 2);
    const fs = spread(freshStarted), fo = spread(freshOther.filter((x) => nextUp.includes(x.id)));
    const cards = [...due, ...fs.slice(0, CARDS - 3), ...fo, ...fs.slice(CARDS - 3)].slice(0, CARDS);
    const qs = [...spread(missQ), ...spread(startedQ), ...spread(otherQ.filter((x) => nextUp.includes(x.id)))].slice(0, QUESTIONS);
    // Mix them: two cards, then a question.
    const out = [], c = shuffle(cards), q = shuffle(qs);
    while (c.length || q.length) { out.push(...c.splice(0, 2)); if (q.length) out.push(q.shift()); }
    return { items: out, due: due.length, mistakes: missQ.length };
  }

  // ---------- the page ----------
  async function render() {
    const box = $('td-body');
    if (!box) return;
    if (set.length && pos < set.length) return renderItem();
    const s = streak(), done = doneToday();
    $('td-streak').innerHTML = `<span class="td-flame${s ? '' : ' off'}" aria-hidden="true">🔥</span><span><strong>${s}</strong> day${s === 1 ? '' : 's'} in a row</span>${done ? '<span class="td-done">Done today ✓</span>' : ''}`;
    if (building) return;
    box.innerHTML = '<p class="muted">Picking today\'s cards and questions…</p>';
    building = true;
    let plan;
    try { plan = await buildSet(); } catch (e) { plan = null; }
    building = false;
    if (!plan || !plan.items.length) { box.innerHTML = '<p class="muted">Couldn\'t load the lessons. Check your connection and try again.</p>'; return; }
    const nc = plan.items.filter((x) => x.kind === 'card').length, nq = plan.items.length - nc;
    const lessons = new Set(plan.items.map((x) => x.id)).size;
    box.innerHTML = `<div class="card td-start">
      <h2>${done ? 'Fancy another set?' : 'Today\'s set'}</h2>
      <p>${nc} flashcard${nc === 1 ? '' : 's'} and ${nq} question${nq === 1 ? '' : 's'} from ${lessons} lesson${lessons === 1 ? '' : 's'}. About 5 minutes.</p>
      <ul class="td-why">${plan.due ? `<li>${plan.due} card${plan.due === 1 ? ' is' : 's are'} due for review</li>` : ''}${plan.mistakes ? `<li>${Math.min(plan.mistakes, nq)} of your mistakes to fix</li>` : ''}<li>Your answers count towards each lesson's progress</li></ul>
      <button class="btn" id="td-go" type="button">${done ? 'Start another set' : 'Start'}</button>
    </div>`;
    $('td-go').onclick = () => { set = plan.items; pos = 0; flipped = false; tally = { known: 0, cards: 0, right: 0, qs: 0 }; renderItem(); };
    stagger(box.children, 4);
  }

  function header() {
    const it = set[pos];
    return `<div class="row td-head"><span class="code">${esc(it.lesson)}</span><span class="spacer"></span><span class="muted">${pos + 1} of ${set.length}</span></div>
      <div class="progress"><div style="width:${pos / set.length * 100}%"></div></div>`;
  }

  function renderItem() {
    const box = $('td-body');
    if (pos >= set.length) return finish();
    const it = set[pos];
    if (it.kind === 'card') {
      box.innerHTML = `${header()}<div class="flash td-card${flipped ? ' back' : ''}" id="td-card" tabindex="0" role="button" aria-label="Flashcard. Press to flip.">
          ${flipped ? `<div class="enter"><div class="def">${esc(it.d)}</div><span class="hint">${esc(it.t)}</span></div>` : `<div class="enter"><span class="fc-tag">Flashcard</span><div class="term">${esc(it.t)}</div><span class="hint">Tap or press Space to flip</span></div>`}
        </div>
        <div class="row td-acts"><button class="btn ghost" id="td-again" ${flipped ? '' : 'disabled'}>Still learning</button><span class="spacer"></span><button class="btn" id="td-know" ${flipped ? '' : 'disabled'}>I knew it</button></div>`;
      const card = $('td-card');
      const flip = () => { flipped = !flipped; renderItem(); const c = $('td-card'); if (c) c.focus(); };
      card.onclick = flip;
      card.onkeydown = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
      $('td-know').onclick = () => cardDone(true);
      $('td-again').onclick = () => cardDone(false);
      if (!flipped) card.focus();
    } else {
      box.innerHTML = `${header()}<div class="card"><h3 style="white-space:pre-line">${esc(it.q)}</h3><div class="options">${it.it.o.map((o, j) => `<button class="opt" data-i="${j}">${esc(o)}</button>`).join('')}</div><div id="td-fb"></div></div>`;
      box.querySelectorAll('.opt').forEach((b) => b.onclick = () => answer(+b.dataset.i));
      stagger(box.querySelectorAll('.opt'), 6);
    }
  }

  // Same boxes as the Flashcards tab: "knew it" moves the card up a box and spaces it out; "still learning" resets it.
  function cardDone(knew) {
    const it = set[pos];
    tally.cards++; if (knew) tally.known++;
    editLesson(it.id, (p) => {
      const st = (p.fc = p.fc || {}), c = st[it.t] || { b: 0, d: 0 };
      if (knew) { c.b = Math.min(5, c.b + 1); c.d = Date.now() + FC_GAP_DAYS[c.b] * DAY; } else { c.b = 0; c.d = Date.now(); }
      st[it.t] = c;
      const known = Object.values(st).filter((x) => x.b >= 1).length;
      if (known > (p.fcBest || 0)) p.fcBest = known;
    });
    pos++; flipped = false; renderItem();
  }

  function answer(j) {
    const it = set[pos], btns = $('td-body').querySelectorAll('.opt');
    if (btns[0].disabled) return;
    const ok = j === it.it.a;
    btns.forEach((b, k) => { b.disabled = true; if (k === it.it.a) b.classList.add('right'); else if (k === j) b.classList.add('wrong'); });
    tally.qs++; if (ok) tally.right++;
    let had = false;
    editLesson(it.id, (p) => {
      const m = (p.miss = p.miss || {}), list = (m[it.pre] = m[it.pre] || []);
      had = list.includes(it.q);
      if (!ok && !had) list.push(it.q);
      if (ok && had) list.splice(list.indexOf(it.q), 1);
    });
    $('td-fb').innerHTML = `<div class="feedback"><strong>${ok ? (had ? 'Correct. Mistake fixed!' : 'Correct.') : 'Not quite.'}</strong> ${esc(it.it.e)}${!ok ? ' <span class="muted">(Saved to that lesson\'s mistakes.)</span>' : ''}</div>
      <div class="row" style="margin-top:12px"><span class="spacer"></span><button class="btn" id="td-next">${pos + 1 < set.length ? 'Next →' : 'Finish'}</button></div>`;
    const nx = $('td-next'); nx.focus(); nx.onclick = () => { pos++; renderItem(); };
  }

  function finish() {
    const first = !doneToday();
    markDone();
    const s = streak(), t = tally;
    set = []; pos = 0;
    $('td-streak').innerHTML = `<span class="td-flame" aria-hidden="true">🔥</span><span><strong>${s}</strong> day${s === 1 ? '' : 's'} in a row</span><span class="td-done">Done today ✓</span>`;
    if (first) bump($('td-streak'));
    $('td-body').innerHTML = `<div class="card td-start">
      <h2>${first ? 'Done for today!' : 'Another set done!'}</h2>
      <p>You knew <strong>${t.known} of ${t.cards}</strong> flashcards and got <strong>${t.right} of ${t.qs}</strong> questions right.</p>
      <p class="muted">${t.right < t.qs ? 'Wrong answers are saved to each lesson\'s mistakes, and they\'ll come back in tomorrow\'s set. ' : ''}Cards you knew come back in a few days, so you remember them for longer.</p>
      <div class="row"><button class="btn ghost" id="td-more" type="button">Do another set</button><a class="btn" href="#progress">See my progress</a></div>
    </div>`;
    $('td-more').onclick = render;
    stagger($('td-body').children, 4);
  }

  window.addEventListener('studyhub:view', (e) => { if (e.detail.view === 'today') render(); });
})();
