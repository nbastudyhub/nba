// Study Hub: static site. Decks live in decks/*.json and are listed in decks/index.json.
// Progress is saved in this browser (localStorage) only.

const $ = id => document.getElementById(id);
function esc(s) { return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const ls = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

let index = [], current = null, progress = { answers: {} }, tab = 'learn', intent = null;
// Lets the AI helper (assistant.js) see which lesson is open.
window.studyHub = {
  get deck() { return current; },
  get index() { return index; },
  // Called by account.js after syncing, so the open lesson and pages show the merged progress.
  reloadProgress() {
    if (current) { progress = ls.get('sh-prog-' + current.id, { answers: {} }); if (!progress.answers) progress.answers = {}; renderExam(); renderLong(); }
    if (view === 'progress') renderProgress();
    updateRing(); renderShelf();
  }
};
const cache = {};

// ---------- Motion ----------
// Entrances rise in one after another (see "Motion" in style.css). Skipped when the device asks for reduced motion.
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function stagger(els, max = 12) {
  [...els].forEach((el, i) => {
    el.classList.remove('rise');
    if (i >= max) return; // further down the page: just appear
    el.style.setProperty('--i', i);
    void el.offsetWidth; // restart the animation
    el.classList.add('rise');
  });
}
// A quick pulse to confirm something changed, e.g. a score going up.
function bump(el) { if (!el) return; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }

// ---------- Shelf ----------
function renderShelf(animate = false) {
  const q = $('search').value.trim().toLowerCase();
  const list = index.filter(d => !q || [d.title, d.code, d.subject].join(' ').toLowerCase().includes(q) || contentHits.has(d.id));
  $('shelf').innerHTML = list.length
    ? list.map(d => {
        const m = d.title.match(/^Lesson\s+(\d+)\s*[-–:]\s*(.*)$/i);
        const num = m ? m[1].padStart(2, '0') : '•', name = m ? m[2] : d.title;
        const done = lessonStats(d).overall;
        return `<button class="deck" data-id="${esc(d.id)}" aria-pressed="${current && current.id === d.id}" aria-label="${esc(d.title)}, ${done}% done">
          <span class="deck-num">${num}</span>
          <span class="deck-body"><small>${esc(d.code || d.subject || 'Topic')}</small><span class="deck-name">${esc(name)}</span>
          <span class="deck-bar"><span class="${level(done)}" style="width:${done}%"></span></span></span>
        </button>`;
      }).join('')
    : '<p class="muted">No lessons match that search.</p>';
  $('shelf').querySelectorAll('.deck').forEach(b => b.onclick = () => { location.hash = b.dataset.id; });
  if (animate) stagger($('shelf').children, 8);
}

// ---------- Search inside lessons ----------
// Typing 3+ letters also searches the notes in every lesson (decks/search.json) and lists the
// sections that mention it. Tapping one opens that lesson's Learn tab at that section.
let searchIdx = null, contentHits = new Set(), searchTimer = null;
async function runSearch() {
  const raw = $('search').value.trim(), q = raw.toLowerCase(), out = $('search-results');
  contentHits = new Set();
  if (q.length < 3) { out.classList.add('hidden'); out.innerHTML = ''; renderShelf(true); return; }
  if (!searchIdx) {
    try { searchIdx = (await (await fetch('decks/search.json', { cache: 'no-cache' })).json()).lessons || []; }
    catch (e) { searchIdx = null; out.innerHTML = '<p class="muted">Couldn\'t search the notes. Check your connection.</p>'; out.classList.remove('hidden'); return; }
    if ($('search').value.trim().toLowerCase() !== q) return; // typing moved on while loading
  }
  const hits = [];
  for (const l of searchIdx) l.s.forEach(([h, t], i) => {
    const inHead = h.toLowerCase().includes(q), at = t.toLowerCase().indexOf(q);
    if (inHead || at >= 0) { hits.push({ l, i, h, t, at, inHead }); contentHits.add(l.id); }
  });
  hits.sort((a, b) => (b.inHead - a.inHead));
  const snip = (t, at) => {
    if (at < 0) return esc(t.slice(0, 120)) + (t.length > 120 ? '…' : '');
    const a = Math.max(0, at - 50), z = Math.min(t.length, at + q.length + 70);
    return (a ? '…' : '') + esc(t.slice(a, at)) + '<mark>' + esc(t.slice(at, at + q.length)) + '</mark>' + esc(t.slice(at + q.length, z)) + (z < t.length ? '…' : '');
  };
  const shown = hits.slice(0, 8);
  out.innerHTML = hits.length
    ? `<p class="sr-count">${hits.length} section${hits.length === 1 ? '' : 's'} in ${contentHits.size} lesson${contentHits.size === 1 ? '' : 's'} mention "${esc(raw)}"${hits.length > shown.length ? ` (showing the first ${shown.length})` : ''}</p>` +
      shown.map(x => `<button class="sr-item" data-id="${esc(x.l.id)}" data-sec="${x.i}"><span class="sr-where">${esc(x.l.title)} › ${esc(x.h)}</span><span class="sr-snip">${snip(x.t, x.at)}</span></button>`).join('')
    : `<p class="sr-count">No notes mention "${esc(raw)}". Try a shorter word, or ask the AI helper.</p>`;
  out.classList.remove('hidden');
  out.querySelectorAll('.sr-item').forEach(b => b.onclick = () => goToSection(b.dataset.id, +b.dataset.sec));
  stagger(out.children, 9);
  renderShelf(true);
}
function goToSection(id, sec) {
  intent = { sec };
  if (current && current.id === id && view === 'lessons') return applyIntent();
  location.hash = id;
}
// Open the Learn tab at one section and outline it for a moment.
function applyIntent() {
  if (!intent || typeof intent === 'string') return;
  const { sec } = intent; intent = null;
  showTab('learn');
  const el = $('learn').querySelectorAll('.sec, .callout')[sec];
  if (!el) return;
  requestAnimationFrame(() => {
    el.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'start' });
    el.classList.remove('found'); void el.offsetWidth; el.classList.add('found');
    setTimeout(() => el.classList.remove('found'), 2500);
  });
}
$('search').oninput = () => { clearTimeout(searchTimer); renderShelf(true); searchTimer = setTimeout(runSearch, 150); };
$('search').onkeydown = e => { if (e.key === 'Escape') { $('search').value = ''; runSearch(); } };

// A small progress ring, e.g. ring(62) for 62%.
function ring(n, size = '') {
  const c = 2 * Math.PI * 18;
  return `<span class="ring ${size} ${level(n)}" role="img" aria-label="${n}% done"><svg viewBox="0 0 44 44" aria-hidden="true"><circle class="ring-bg" cx="22" cy="22" r="18"/><circle class="ring-fg" cx="22" cy="22" r="18" stroke-dasharray="${(n / 100 * c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 22 22)"/></svg><span class="ring-n">${n}<small>%</small></span></span>`;
}
function updateRing() {
  if (!current) return;
  const d = index.find(x => x.id === current.id);
  if (d) $('d-ring').innerHTML = ring(lessonStats(d).overall, 'lg') + '<span class="ring-cap">done</span>';
}

async function loadDeck(id) {
  if (!cache[id]) {
    const r = await fetch(`decks/${encodeURIComponent(id)}.json`, { cache: 'no-cache' });
    if (!r.ok) throw new Error('missing');
    cache[id] = await r.json();
  }
  return cache[id];
}

async function openDeck(id) {
  try { current = await loadDeck(id); current.id = id; }
  catch (e) { $('d-title').textContent = 'That topic could not be loaded.'; return; }
  progress = ls.get('sh-prog-' + id, { answers: {} });
  if (!progress.answers) progress.answers = {};
  // Videos finished before video progress was saved (older versions marked them in sh-vid-<id>).
  if (!progress.vidPct && ls.get('sh-vid-' + id, null)) { progress.vidPct = 100; save(); }
  ls.set('sh-last', id);
  if (view === 'lessons') document.title = current.title + ' · Study Hub';
  renderShelf();
  $('d-code').textContent = current.code || current.subject || '';
  // The lesson number stands out in red, e.g. "LESSON 18 - Physical Security Measures"
  const tm = current.title.match(/^(Lesson\s+\d+)(.*)$/i);
  $('d-title').innerHTML = tm ? `<span class="num">${esc(tm[1])}</span>${esc(tm[2])}` : esc(current.title);
  $('d-q').textContent = current.bigQuestion || '';
  // The Watch tab only shows on lessons that have a video (docs/videos/, flagged by build-index.mjs)
  const hasVideo = !!(index.find(d => d.id === id) || {}).video;
  $('watch-tab').classList.toggle('hidden', !hasVideo);
  if (window.StudyVideo) StudyVideo.unmount();
  if (tab === 'watch' && !hasVideo) tab = 'learn';
  renderLearn(); fcStart(); qzStart(); apStart(); renderExam(); renderLong(); showTab(tab); updateRing();
  // The progress ring fills up and the lesson heading eases in when a lesson opens.
  const r = $('d-ring'); r.classList.add('draw'); setTimeout(() => r.classList.remove('draw'), 1000);
  stagger(document.querySelectorAll('#deckview .hero'), 1);
  window.dispatchEvent(new CustomEvent('studyhub:deck', { detail: { id, title: current.title } }));
  applyIntent(); // arrived from a search result: open at that section
  // Arrived from "mistakes to fix" on the Progress page: go straight to them.
  if (intent === 'watch') { intent = null; if (hasVideo) showTab('watch'); }
  if (intent === 'mistakes') {
    intent = null;
    const m = progress.miss || {};
    if ((m.qz || []).length) { showTab('quiz'); qzStart(true); } else if ((m.ap || []).length) { showTab('apply'); apStart(true); }
  }
}

// ---------- Tabs ----------
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => showTab(b.dataset.tab));
function showTab(t) {
  tab = t;
  document.querySelectorAll('nav.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t ? 'true' : 'false'));
  document.querySelectorAll('.pane').forEach(p => p.classList.toggle('hidden', p.id !== t));
  stagger($(t).children, 10);
  if (window.StudyVideo) { if (t === 'watch' && current) mountVideo(); else StudyVideo.pause(); }
}

// ---------- Video progress ----------
// The player (video.js) reports which 10-second pieces have been watched (p.vid.w, a string of 0s and 1s),
// where you got to (p.vid.pos) and the share watched (p.vidPct, 90%+ counts as the whole video).
function mountVideo() {
  const id = current.id, v = progress.vid || {};
  StudyVideo.mount($('sv-mount'), id, { watched: v.w || '', start: v.pos || 0, onWatch: (info) => saveVideo(id, info) });
}
function saveVideo(id, info) {
  const apply = p => {
    const pct = info.pct >= 90 ? 100 : info.pct;
    const old = p.vid || {};
    if (old.w === info.w && old.pos === info.pos && (p.vidPct || 0) >= pct) return false;
    p.vid = { w: info.w, pos: info.pos, at: Date.now() };
    p.vidPct = Math.max(p.vidPct || 0, pct);
    return true;
  };
  if (current && current.id === id) { if (apply(progress)) save(); return; }
  const p = ls.get('sh-prog-' + id, { answers: {} });
  if (!apply(p)) return;
  p._t = Date.now(); ls.set('sh-prog-' + id, p);
  if (window.onProgressSaved) window.onProgressSaved(id, p);
  renderShelf();
}

// ---------- Learn ----------
function renderLearn() {
  const p = current;
  $('learn').innerHTML = (p.sections || []).map(s => `
    <div class="card sec ${s.table ? 'tablebox' : ''}">
      <h3>${esc(s.heading)}</h3>
      ${s.text ? `<p>${esc(s.text)}</p>` : ''}
      ${s.points && s.points.length ? `<ul class="tight">${s.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      ${s.table ? `<table><thead><tr>${s.table.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : ''}
      ${s.diagram ? `<figure class="diagram"><a href="${esc(s.diagram.src)}" target="_blank" rel="noopener" title="Open the diagram full size"><img src="${esc(s.diagram.src)}" alt="${esc(s.diagram.alt)}" loading="lazy" decoding="async"></a><figcaption>${esc(s.diagram.caption || '')}<span class="zoom-hint"> Tap the diagram to enlarge it.</span></figcaption></figure>` : ''}
    </div>`).join('')
    + (p.keyIdea ? `<div class="callout"><strong>Key idea:</strong> ${esc(p.keyIdea)}</div>` : '')
    + `<div class="row"><span class="spacer"></span><button class="btn" id="to-flash">Next: Flashcards →</button></div>`;
  $('to-flash').onclick = () => { showTab('flash'); window.scrollTo(0, 0); };
}

// ---------- Flashcards (smart: spaced repetition) ----------
// Each card sits in a box from 0 (learning) to 5. "I knew it" moves it up a box and it comes back
// after a longer gap; "Still learning" sends it back to box 0 and it comes round again this session.
// Saved per lesson as progress.fc = { term: { b: box, d: time it is next due } }.
const FC_GAP_DAYS = [0, 1, 3, 7, 16, 35];
const DAY = 86400000;
let fcDeck = [], fcIdx = 0, fcFlipped = false, fcTotal = 0, fcAll = false;
const fcCard = $('fc-card');
const fcState = () => (progress.fc = progress.fc || {});
function fcStats() {
  const st = fcState(), now = Date.now(), cards = current.flashcards || [];
  let due = 0, fresh = 0, known = 0, next = Infinity;
  for (const [t] of cards) {
    const c = st[t];
    if (!c) { fresh++; continue; }
    if (c.b >= 1) known++;
    if (c.d <= now) due++; else next = Math.min(next, c.d);
  }
  return { due, fresh, known, next, total: cards.length };
}
// all = false: only cards that are due (and new ones). all = true: practise every card.
function fcStart(all = false) {
  const st = fcState(), now = Date.now(), cards = current.flashcards || [];
  fcAll = all; fcTotal = cards.length;
  const due = cards.filter(([t]) => st[t] && st[t].d <= now), fresh = cards.filter(([t]) => !st[t]);
  fcDeck = all ? shuffle(cards) : [...shuffle(due), ...shuffle(fresh)];
  fcIdx = 0; fcFlipped = false; fcRender();
}
function fcRender(flipping = false) {
  const s = fcStats();
  $('fc-count').textContent = `Known: ${s.known} / ${s.total}`;
  $('fc-sub').textContent = fcAll ? 'Practising every card' : `${fcDeck.length} to review now · ${s.fresh} new`;
  $('fc-bar').style.width = (s.total ? s.known / s.total * 100 : 0) + '%';
  if (!fcDeck.length) {
    fcCard.className = 'flash back';
    const when = s.next === Infinity ? '' : new Date(s.next).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    fcCard.innerHTML = `<div class="enter"><div class="term">${fcAll ? `All ${s.total} cards done` : 'All caught up'}</div><span class="hint">${when ? `Your next cards are due on ${esc(when)}. ` : ''}Press "Practise all" to go through every card anyway, or try the Quiz.</span></div>`;
    $('fc-actions').classList.add('hidden'); return;
  }
  $('fc-actions').classList.remove('hidden');
  const [t, d] = fcDeck[fcIdx];
  const c = fcState()[t];
  fcCard.className = 'flash' + (fcFlipped ? ' back' : '');
  const enter = flipping ? '' : ' class="enter"'; // a new card rises in; a flipped card turns over instead
  const tag = !c ? 'New card' : c.b === 0 ? 'Still learning' : `Box ${c.b} of 5`;
  fcCard.innerHTML = fcFlipped ? `<div${enter}><div class="def">${esc(d)}</div><span class="hint">${esc(t)}</span></div>` : `<div${enter}><span class="fc-tag">${tag}</span><div class="term">${esc(t)}</div><span class="hint">Tap or press Space to flip</span></div>`;
  $('fc-know').disabled = $('fc-again').disabled = !fcFlipped;
}
// Turn the card over in 3D: rotate to edge-on, swap the side, rotate back.
let fcTurning = false;
async function fcFlip() {
  if (!fcDeck.length || fcTurning) return;
  if (calm() || !fcCard.animate) { fcFlipped = !fcFlipped; fcRender(true); return; }
  fcTurning = true;
  try {
    await fcCard.animate([{ transform: 'perspective(900px) rotateY(0)' }, { transform: 'perspective(900px) rotateY(90deg)' }], { duration: 130, easing: 'cubic-bezier(.55,0,1,.45)' }).finished;
    fcFlipped = !fcFlipped; fcRender(true);
    await fcCard.animate([{ transform: 'perspective(900px) rotateY(-90deg)' }, { transform: 'perspective(900px) rotateY(0)' }], { duration: 200, easing: 'cubic-bezier(.22,1,.36,1)' }).finished;
  } catch (e) {}
  fcTurning = false;
}
fcCard.onclick = fcFlip;
fcCard.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); fcFlip(); } };
$('fc-know').onclick = () => {
  const [t] = fcDeck[fcIdx], st = fcState(), c = st[t] || { b: 0, d: 0 };
  c.b = Math.min(5, c.b + 1); c.d = Date.now() + FC_GAP_DAYS[c.b] * DAY; st[t] = c;
  fcDeck.splice(fcIdx, 1); if (fcIdx >= fcDeck.length) fcIdx = 0; fcFlipped = false;
  const known = fcStats().known;
  if (known > (progress.fcBest || 0)) progress.fcBest = known;
  save(); fcRender(); bump($('fc-count'));
};
$('fc-again').onclick = () => {
  const [t] = fcDeck[fcIdx], st = fcState();
  st[t] = { b: 0, d: Date.now() }; save();
  fcDeck.push(fcDeck.splice(fcIdx, 1)[0]); if (fcIdx >= fcDeck.length) fcIdx = 0; fcFlipped = false; fcRender();
};
$('fc-reset').onclick = () => fcStart(true);

// ---------- Multiple-choice runner (Quiz + Apply) ----------
// Wrong answers are kept in progress.miss[pre] (by question text) until you get them right,
// so "Retry my mistakes" can go back over just those.
function makeRunner(pre, getItems, qText) {
  let order = [], i = 0, score = 0, mistakesOnly = false;
  const misses = () => { const m = (progress.miss = progress.miss || {}); return (m[pre] = m[pre] || []); };
  function missButton() {
    const n = misses().filter(k => getItems().some(it => qText(it) === k)).length, b = $(pre + '-miss');
    b.textContent = mistakesOnly ? 'Back to all questions' : `Retry my mistakes (${n})`;
    b.classList.toggle('hidden', !mistakesOnly && !n);
    b.onclick = () => start(!mistakesOnly);
  }
  function start(onlyMistakes = false) {
    mistakesOnly = onlyMistakes;
    const keys = new Set(misses());
    order = shuffle(getItems().filter(it => !onlyMistakes || keys.has(qText(it))));
    i = 0; score = 0; render();
  }
  function render() {
    const box = $(pre + '-box');
    missButton();
    $(pre + '-score').textContent = `Score: ${score}`;
    $(pre + '-bar').style.width = (order.length ? i / order.length * 100 : 0) + '%';
    if (!order.length) { box.innerHTML = `<p class="muted">${mistakesOnly ? 'No mistakes left to fix. Nice work!' : 'No questions in this topic yet.'}</p>`; $(pre + '-pos').textContent = ''; return; }
    if (i >= order.length) {
      $(pre + '-pos').textContent = 'Finished';
      const pct = Math.round(score / order.length * 100), left = misses().length;
      if (!mistakesOnly && score > (progress[pre + 'Best'] || 0)) { progress[pre + 'Best'] = score; save(); }
      const msg = mistakesOnly
        ? (left ? `${left} still to fix. Read the explanations again, then have another go.` : 'Every mistake fixed. Great work!')
        : pct >= 85 ? 'Excellent. You\'re ready for the next section.' : pct >= 60 ? 'Good work. Retry your mistakes, then re-read the Learn tab for anything still unclear.' : 'Keep going. Retry your mistakes, and go back through Learn and the Flashcards.';
      box.innerHTML = `<div class="big">${score} / ${order.length}</div><p>${msg}</p><div class="row"><button class="btn ${left ? 'ghost' : ''}" id="${pre}-again">${mistakesOnly ? 'All questions' : 'Try again'}</button>${left ? `<button class="btn" id="${pre}-fix">Retry my mistakes (${left})</button>` : ''}</div>`;
      $(pre + '-again').onclick = () => start(false);
      if (left) $(pre + '-fix').onclick = () => start(true);
      stagger(box.children); return;
    }
    const it = order[i];
    $(pre + '-pos').textContent = `${mistakesOnly ? 'Mistake' : 'Question'} ${i + 1} of ${order.length}`;
    box.innerHTML = `<h3 style="white-space:pre-line">${esc(qText(it))}</h3><div class="options">${it.o.map((o, j) => `<button class="opt" data-i="${j}">${esc(o)}</button>`).join('')}</div><div id="${pre}-fb"></div>`;
    box.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(+b.dataset.i));
    stagger([box.querySelector('h3'), ...box.querySelectorAll('.opt')]);
  }
  function answer(j) {
    const it = order[i], btns = $(pre + '-box').querySelectorAll('.opt');
    if (btns[0].disabled) return;
    btns.forEach((b, k) => { b.disabled = true; if (k === it.a) b.classList.add('right'); else if (k === j) b.classList.add('wrong'); });
    const ok = j === it.a; if (ok) score++;
    const key = qText(it), m = misses(), had = m.includes(key);
    if (!ok && !had) { m.push(key); save(); }
    if (ok && had) { m.splice(m.indexOf(key), 1); save(); }
    $(pre + '-score').textContent = `Score: ${score}`; if (ok) bump($(pre + '-score'));
    $(pre + '-fb').innerHTML = `<div class="feedback"><strong>${ok ? (had ? 'Correct. Mistake fixed!' : 'Correct.') : 'Not quite.'}</strong> ${esc(it.e)}${!ok ? ' <span class="muted">(Saved to your mistakes.)</span>' : ''}</div><div class="row" style="margin-top:12px"><span class="spacer"></span><button class="btn" id="${pre}-next">Next →</button></div>`;
    const nx = $(pre + '-next'); nx.focus(); nx.onclick = () => { i++; render(); };
  }
  return start;
}
const qzStart = makeRunner('qz', () => current.quiz || [], it => it.q);
const apRun = makeRunner('ap', () => (current.apply && current.apply.items) || [], it => it.task);
function apStart(onlyMistakes = false) {
  const a = current.apply || {};
  $('ap-title').textContent = a.title || 'Apply it';
  $('ap-intro').textContent = a.intro || 'Use what you\'ve learned on real situations.';
  apRun(onlyMistakes);
}
// How many mistakes a lesson has left to fix (for the Progress page).
function mistakeCount(p) { const m = (p && p.miss) || {}; return (m.qz || []).length + (m.ap || []).length; }

// ---------- Exam ----------
let saveTimer = null, pendingSave = null;
function save() {
  clearTimeout(saveTimer);
  const id = current.id, p = progress;
  p._t = Date.now(); // when this lesson's progress last changed, for syncing between devices
  pendingSave = () => {
    ls.set('sh-prog-' + id, p); pendingSave = null;
    if (window.onProgressSaved) window.onProgressSaved(id, p);
    if (current && current.id === id) updateRing();
    renderShelf();
  };
  saveTimer = setTimeout(pendingSave, 500);
}
// Save straight away if the page is closed or hidden mid-typing.
const flushSave = () => { if (pendingSave) { clearTimeout(saveTimer); pendingSave(); } };
addEventListener('pagehide', flushSave);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushSave(); });
// Exam score for one question: the AI's mark if it has marked it, otherwise the ticked points.
const qScore = (item, st) => !st ? 0 : Math.min(item.m, st.ai ? st.ai.score : (st.ticks || []).length);
function aiResultHtml(item, r) {
  return `<div class="row"><strong>AI mark</strong><span class="spacer"></span><span class="big score" style="font-size:28px">${r.score} / ${r.max}</span></div>
    ${r.awarded.length ? `<p class="ai-h">Points you earned</p><ul class="tight">${r.awarded.map(i => `<li>✓ ${esc(item.pts[i])}</li>`).join('')}</ul>` : ''}
    ${r.feedback ? `<p class="ai-h">What went well</p><p>${esc(r.feedback)}</p>` : ''}
    ${r.score < r.max && r.improve ? `<p class="ai-h">To get full marks</p><p>${esc(r.improve)}</p>` : ''}
    <p class="muted small-note">AI marking can make mistakes. Check it against the mark scheme, and go with your teacher if they disagree.</p>`;
}
function aiErrorText(status, code) {
  if (status === 404 && !code) return 'AI marking only works on the main site: nbastudyhub.pages.dev';
  if (code === 'not_configured') return 'AI marking isn\'t switched on yet.';
  if (code === 'rate_limited') return 'You\'ve used the AI a lot in the last few minutes. Try again shortly.';
  if (code === 'busy') return 'Lots of people are using the AI right now. Try again in a minute.';
  if (code === 'bad_request') return 'Your answer is too long to mark. Keep it under 3,000 characters.';
  return 'Sorry, the AI couldn\'t mark that. Please try again.';
}
function renderExam() {
  const list = $('exam-list'); list.innerHTML = '';
  let lastSc = null;
  (current.exam || []).forEach((item, idx) => {
    const qid = 'e' + idx;
    if (item.sc && item.sc !== lastSc) { const s = document.createElement('div'); s.className = 'scenario'; s.innerHTML = `<strong>Scenario:</strong> ${esc(item.sc)}`; list.appendChild(s); }
    lastSc = item.sc || lastSc;
    const st = progress.answers[qid] || { text: '', ticks: [] };
    const c = document.createElement('div'); c.className = 'card';
    c.innerHTML = `
      <div class="row" style="align-items:flex-start"><h3 style="white-space:pre-line;flex:1">${esc(item.q)}</h3><span class="marks">(${item.m} mark${item.m > 1 ? 's' : ''})</span></div>
      <textarea aria-label="Your answer" placeholder="Write your answer here first…">${esc(st.text)}</textarea>
      <div class="row" style="margin-top:10px">
        <button class="btn ghost small" data-act="scheme">Show mark scheme</button>
        <button class="btn small" data-act="ai">Mark my answer with AI</button>
        <span class="status" data-role="ainote"></span>
      </div>
      <div class="ai-result ${st.ai ? '' : 'hidden'}" data-role="ai">${st.ai ? aiResultHtml(item, st.ai) : ''}</div>
      <div class="scheme hidden" data-role="scheme">
        <p style="margin:0 0 4px"><strong>Mark scheme</strong> (tick what you got${item.pts.length > item.m ? `, max ${item.m}` : ''}):</p>
        ${item.pts.map((pt, i) => `<label><input type="checkbox" data-i="${i}" ${st.ticks.includes(i) ? 'checked' : ''}><span>${esc(pt)}</span></label>`).join('')}
        ${item.tip ? `<div class="dstar"><strong>Top-grade tip:</strong> ${esc(item.tip)}</div>` : ''}
      </div>`;
    list.appendChild(c);
    const entry = () => (progress.answers[qid] = progress.answers[qid] || { text: '', ticks: [] });
    const ta = c.querySelector('textarea');
    ta.oninput = () => { entry().text = ta.value; save(); };
    const sch = c.querySelector('[data-role=scheme]'), sb = c.querySelector('[data-act=scheme]');
    sb.onclick = () => { const h = sch.classList.toggle('hidden'); sch.classList.toggle('open', !h); sb.textContent = h ? 'Show mark scheme' : 'Hide mark scheme'; };
    c.querySelectorAll('input[type=checkbox]').forEach(cb => cb.onchange = () => {
      const e = entry(), i = +cb.dataset.i; e.ticks = e.ticks.filter(x => x !== i); if (cb.checked) e.ticks.push(i);
      if (e.ai) e.ai.score = Math.min(item.m, e.ticks.length); // your own ticks win
      save(); exTotal();
    });
    const note = c.querySelector('[data-role=ainote]'), aiBox = c.querySelector('[data-role=ai]'), aiBtn = c.querySelector('[data-act=ai]');
    aiBtn.onclick = async () => {
      if (!ta.value.trim()) { note.textContent = 'Write an answer first.'; return; }
      const deckId = current.id;
      aiBtn.disabled = true; note.textContent = 'Marking…';
      try {
        const res = await fetch('api/mark', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ deckId, index: idx, answer: ta.value }) });
        let r = {}; try { r = await res.json(); } catch (e) {}
        if (!current || current.id !== deckId) return; // moved to another lesson meanwhile
        if (res.ok && Number.isInteger(r.score)) {
          const e = entry(); e.ai = { score: r.score, max: r.max, awarded: r.awarded, feedback: r.feedback, improve: r.improve, text: ta.value };
          e.ticks = r.awarded.slice();
          c.querySelectorAll('input[type=checkbox]').forEach(cb => { cb.checked = e.ticks.includes(+cb.dataset.i); });
          aiBox.innerHTML = aiResultHtml(item, e.ai); aiBox.classList.remove('hidden'); bump(aiBox.querySelector('.score'));
          note.textContent = ''; save(); exTotal();
        } else note.textContent = aiErrorText(res.status, r.error);
      } catch (e) { note.textContent = 'Couldn\'t connect. Check your internet and try again.'; }
      aiBtn.disabled = false; aiBtn.textContent = 'Mark again';
    };
    if (st.ai) aiBtn.textContent = 'Mark again';
  });
  exTotal();
}
// ---------- Long answers (level-marked) ----------
// Same levels as functions/api/mark.js: e.g. 8 marks = Level 1 (1-2), Level 2 (3-5), Level 3 (6-8).
const bands = m => { const a = Math.floor(m / 3), b = Math.floor(2 * m / 3); return [[1, a], [a + 1, b], [b + 1, m]]; };
const LEVELS = [
  'Basic knowledge with little reasoning. Points are general, not linked to the scenario. Any judgement is unsupported.',
  'Accurate knowledge with some developed reasoning. Some points are applied to the scenario. A judgement is given but only partly supported.',
  'Thorough, accurate knowledge with well-developed reasoning. Applied to the scenario throughout, looking at more than one side. A clear judgement fully supported by your reasoning.'
];
const longScore = (item, st) => !st ? 0 : Math.min(item.m, st.self !== undefined && st.self !== '' ? +st.self : st.ai ? st.ai.score : 0);
function longAiHtml(item, r) {
  return `<div class="row"><strong>AI mark: Level ${r.level}</strong><span class="spacer"></span><span class="big score" style="font-size:28px">${r.score} / ${r.max}</span></div>
    ${r.feedback ? `<p class="ai-h">What went well</p><p>${esc(r.feedback)}</p>` : ''}
    ${r.score < r.max && r.improve ? `<p class="ai-h">To reach the next level</p><p>${esc(r.improve)}</p>` : ''}
    <p class="muted small-note">The points you covered are ticked in "What to include". AI marking can make mistakes; go with your teacher if they disagree.</p>`;
}
function renderLong() {
  const items = current.long || [], list = $('long-list');
  $('long-wrap').classList.toggle('hidden', !items.length);
  list.innerHTML = '';
  items.forEach((item, idx) => {
    const qid = 'L' + idx, st = progress.answers[qid] || { text: '' };
    const b = bands(item.m), covered = (st.ai && st.ai.covered) || [];
    const c = document.createElement('div'); c.className = 'card long-card';
    c.innerHTML = `
      ${item.sc ? `<div class="scenario"><strong>Scenario:</strong> ${esc(item.sc)}</div>` : ''}
      <div class="row" style="align-items:flex-start;margin-top:12px"><h3 style="flex:1">${esc(item.q)}</h3><span class="marks">(${item.m} marks)</span></div>
      <textarea class="long-text" aria-label="Your long answer" placeholder="Plan first: 3 or 4 points, each explained and linked to the scenario, then a judgement…">${esc(st.text)}</textarea>
      <div class="row small-note muted"><span data-role="words"></span></div>
      <div class="row" style="margin-top:6px">
        <button class="btn ghost small" data-act="guide">Show what to include</button>
        <button class="btn small" data-act="ai">${st.ai ? 'Mark again' : 'Mark my answer with AI'}</button>
        <span class="status" data-role="ainote"></span>
      </div>
      <div class="ai-result ${st.ai ? '' : 'hidden'}" data-role="ai">${st.ai ? longAiHtml(item, st.ai) : ''}</div>
      <div class="scheme hidden" data-role="guide">
        <p style="margin:0 0 4px"><strong>Indicative content</strong> (you don't need every point to reach Level 3):</p>
        <ul class="tight long-pts">${item.pts.map((pt, i) => `<li class="${covered.includes(i) ? 'got' : ''}">${esc(pt)}</li>`).join('')}</ul>
        <table class="levels"><tbody>${LEVELS.map((l, i) => `<tr><td><strong>Level ${i + 1}</strong><br><span class="muted">${b[i][0]}–${b[i][1]} marks</span></td><td>${esc(l)}</td></tr>`).join('')}</tbody></table>
        ${item.tip ? `<div class="dstar"><strong>Top-grade tip:</strong> ${esc(item.tip)}</div>` : ''}
        <label class="self-mark">Mark it yourself: <select data-role="self"><option value="">–</option>${Array.from({ length: item.m + 1 }, (_, n) => `<option value="${n}" ${st.self !== undefined && st.self !== '' && +st.self === n ? 'selected' : ''}>${n}</option>`).join('')}</select> / ${item.m}</label>
      </div>`;
    list.appendChild(c);
    const entry = () => (progress.answers[qid] = progress.answers[qid] || { text: '' });
    const ta = c.querySelector('textarea'), words = c.querySelector('[data-role=words]');
    const count = () => { const n = (ta.value.trim().match(/\S+/g) || []).length; words.textContent = `${n} word${n === 1 ? '' : 's'}${n && n < 150 ? ' · top answers are usually 250+ words' : ''}`; };
    count();
    ta.oninput = () => { entry().text = ta.value; count(); save(); };
    const guide = c.querySelector('[data-role=guide]'), gb = c.querySelector('[data-act=guide]');
    gb.onclick = () => { const h = guide.classList.toggle('hidden'); guide.classList.toggle('open', !h); gb.textContent = h ? 'Show what to include' : 'Hide what to include'; };
    c.querySelector('[data-role=self]').onchange = e => { entry().self = e.target.value; save(); longTotal(); };
    const note = c.querySelector('[data-role=ainote]'), aiBox = c.querySelector('[data-role=ai]'), aiBtn = c.querySelector('[data-act=ai]');
    aiBtn.onclick = async () => {
      if (ta.value.trim().length < 40) { note.textContent = 'Write a fuller answer first.'; return; }
      const deckId = current.id;
      aiBtn.disabled = true; note.textContent = 'Marking…';
      try {
        const res = await fetch('api/mark', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ deckId, index: idx, kind: 'long', answer: ta.value }) });
        let r = {}; try { r = await res.json(); } catch (e) {}
        if (!current || current.id !== deckId) return;
        if (res.ok && Number.isInteger(r.score)) {
          const e = entry(); e.ai = { score: r.score, max: r.max, level: r.level, covered: r.covered || [], feedback: r.feedback, improve: r.improve, text: ta.value };
          delete e.self; c.querySelector('[data-role=self]').value = '';
          aiBox.innerHTML = longAiHtml(item, e.ai); aiBox.classList.remove('hidden'); bump(aiBox.querySelector('.score'));
          c.querySelectorAll('.long-pts li').forEach((li, i) => li.classList.toggle('got', e.ai.covered.includes(i)));
          note.textContent = ''; save(); longTotal();
        } else note.textContent = r.error === 'bad_request' ? 'Your answer is too long to mark. Keep it under 6,000 characters.' : aiErrorText(res.status, r.error);
      } catch (e) { note.textContent = 'Couldn\'t connect. Check your internet and try again.'; }
      aiBtn.disabled = false; aiBtn.textContent = 'Mark again';
    };
  });
  longTotal();
}
function longTotal() {
  let t = 0;
  (current.long || []).forEach((it, i) => { t += longScore(it, progress.answers['L' + i]); });
  if ((progress.longScore || 0) !== t && (progress.longScore !== undefined || t > 0)) { progress.longScore = t; save(); }
}

function exTotal() {
  let t = 0, m = 0;
  (current.exam || []).forEach((it, i) => { m += it.m; t += qScore(it, progress.answers['e' + i]); });
  if ($('ex-total').textContent !== String(t) && progress.examScore !== undefined && t > progress.examScore) bump($('ex-total'));
  $('ex-total').textContent = t; $('ex-max').textContent = '/ ' + m;
  if (progress.examScore !== t) { // for the progress page; don't create a record just to store 0
    const had = progress.examScore !== undefined;
    progress.examScore = t;
    if (had || t > 0) save();
  }
}

// ---------- Pages: lessons / progress / glossary ----------
let view = 'lessons';
function showView(v) {
  view = v;
  document.body.dataset.view = v;
  $('deckview').classList.toggle('hidden', v !== 'lessons');
  $('shelf').classList.toggle('hidden', v !== 'lessons');
  $('shelf-head').classList.toggle('hidden', v !== 'lessons');
  $('progressview').classList.toggle('hidden', v !== 'progress');
  $('glossaryview').classList.toggle('hidden', v !== 'glossary');
  $('todayview').classList.toggle('hidden', v !== 'today');
  $('accountview').classList.toggle('hidden', v !== 'account');
  $('adminview').classList.toggle('hidden', v !== 'admin');
  document.querySelectorAll('.view-link').forEach(a => a.setAttribute('aria-current', a.dataset.view === v ? 'page' : 'false'));
  if (v === 'progress') { renderProgress(); document.title = 'My progress · Study Hub'; }
  if (v === 'glossary') { renderGlossary(); document.title = 'Glossary · Study Hub'; }
  if (v === 'account') document.title = 'Account · Study Hub';
  if (v === 'admin') document.title = 'Admin · Study Hub';
  if (v === 'today') document.title = 'Today\'s revision · Study Hub';
  if (v === 'lessons' && current) document.title = current.title + ' · Study Hub';
  window.dispatchEvent(new CustomEvent('studyhub:view', { detail: { view: v } }));
  if (v !== 'lessons') stagger($(v + 'view').children, 4);
  window.scrollTo(0, 0);
}
// ---------- Menu (☰) ----------
// Lessons, Progress, Glossary and Admin live in a drop-down menu in the top bar.
const menuBtn = $('menu-btn'), menu = $('main-menu');
function setMenu(open) {
  menu.hidden = !open; menuBtn.setAttribute('aria-expanded', String(open));
  if (open) { const first = menu.querySelector('.view-link:not(.hidden)'); if (first) first.focus(); stagger(menu.querySelectorAll('.view-link:not(.hidden)'), 6); }
}
menuBtn.onclick = e => { e.stopPropagation(); setMenu(menu.hidden); };
menu.addEventListener('click', e => { if (e.target.closest('.view-link')) setMenu(false); });
document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target) && e.target !== menuBtn) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
document.querySelector('.view-link[data-view=lessons]').onclick = e => {
  e.preventDefault();
  const id = (current && current.id) || ls.get('sh-last', null) || (index[0] && index[0].id);
  if (id) location.hash = id;
};

// ---------- My progress ----------
const pct = (a, b) => b ? Math.min(100, Math.round(a / b * 100)) : null;
function lessonStats(d) {
  const p = ls.get('sh-prog-' + d.id, {});
  const parts = [
    ['Flashcards', p.fcBest || 0, d.cards],
    ['Quiz', p.qzBest || 0, d.quiz],
    ['Apply it', p.apBest || 0, d.apply],
    ['Exam', p.examScore || 0, d.marks],
    ['Long answer', p.longScore || 0, d.long],
    ['Video', p.vidPct || 0, d.video ? 100 : 0]
  ].filter(x => x[2]);
  const ps = parts.map(x => pct(x[1], x[2]));
  const overall = ps.length ? Math.round(ps.reduce((a, b) => a + b, 0) / ps.length) : 0;
  const started = parts.some(x => x[1] > 0) || Object.keys(p.answers || {}).length > 0;
  return { parts, overall, started };
}
const level = n => n >= 80 ? 'good' : n >= 50 ? 'mid' : n > 0 ? 'low' : 'none';
function renderProgress() {
  const stats = index.map(d => ({ d, ...lessonStats(d), miss: mistakeCount(ls.get('sh-prog-' + d.id, {})) }));
  const started = stats.filter(x => x.started).length;
  const avg = stats.length ? Math.round(stats.reduce((a, x) => a + x.overall, 0) / stats.length) : 0;
  // Revise next: the weakest lesson you've started; if none started yet, the first lesson.
  const pool = stats.filter(x => x.started && x.overall < 100);
  const next = pool.length ? pool.reduce((a, b) => b.overall < a.overall ? b : a) : stats.find(x => !x.started) || null;
  const weakest = next && next.parts.length ? next.parts.reduce((a, b) => pct(b[1], b[2]) < pct(a[1], a[2]) ? b : a) : null;
  // Continue watching: the video you watched most recently and haven't finished.
  const part = stats.map(x => ({ x, v: ls.get('sh-prog-' + x.d.id, {}) })).filter(o => o.x.d.video && o.v.vid && o.v.vid.at && (o.v.vidPct || 0) < 100 && o.v.vid.pos > 3)
    .sort((a, b) => b.v.vid.at - a.v.vid.at)[0];
  const fmtT = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  const td = window.todayStatus ? window.todayStatus() : null;
  const today = td ? `<a class="pv-watch" href="#today"><span class="code">TODAY'S REVISION${td.streak ? ` · 🔥 ${td.streak} DAY${td.streak === 1 ? '' : 'S'}` : ''}</span><strong>${td.done ? 'Done for today ✓' : 'Not done yet today'}</strong><span class="muted">${td.done ? 'Come back tomorrow to keep your streak going.' : 'About 5 minutes of flashcards and questions from all your lessons.'}</span></a>` : '';
  const cont = part ? `<a class="pv-watch" href="#${esc(part.x.d.id)}" data-watch="1"><span class="code">CONTINUE WATCHING</span><strong>${esc(part.x.d.title)}</strong><span class="muted">From ${fmtT(part.v.vid.pos)} · ${part.v.vidPct || 0}% watched</span></a>` : '';
  $('pv-next').innerHTML = `<div class="row"><div class="row" style="gap:16px">${ring(avg, 'lg')}<div><div class="code">OVERALL</div><div class="muted">${started} of ${stats.length} lessons started</div></div></div><span class="spacer"></span>
    ${next ? `<div class="next-box"><div class="code">REVISE NEXT</div><strong>${esc(next.d.title)}</strong><div class="muted">${next.started ? `Weakest area: ${esc(weakest[0])} (${pct(weakest[1], weakest[2])}%)` : 'You haven\'t started this one yet.'}</div><a class="btn small" href="#${esc(next.d.id)}">Open lesson</a></div>` : '<div class="next-box"><strong>Everything is at 100%. Amazing work!</strong></div>'}</div><div class="pv-more">${today}${cont}</div>`;
  $('pv-list').innerHTML = stats.map(x => `
    <div class="card pv-card">
      <div class="row pv-head">${ring(x.overall, 'sm')}<a class="pv-title" href="#${esc(x.d.id)}">${esc(x.d.title)}</a></div>
      ${x.miss ? `<a class="pv-miss" href="#${esc(x.d.id)}" data-miss="1">${x.miss} mistake${x.miss === 1 ? '' : 's'} to fix →</a>` : ''}
      <div class="pv-bars">${x.parts.map(([name, got, of]) => { const n = pct(got, of); return `
        <div class="pv-bar"><span>${name}</span><div class="progress"><div class="${level(n)}" style="width:${n}%"></div></div><span class="score">${name === 'Video' ? got + '%' : got + '/' + of}</span></div>`; }).join('')}
      </div>
    </div>`).join('');
  stagger($('pv-list').children, 10);
  if (window.renderLeaderboard) window.renderLeaderboard(); // account.js
  $('pv-list').querySelectorAll('[data-miss]').forEach(a => a.addEventListener('click', () => { intent = 'mistakes'; }));
  $('pv-next').querySelectorAll('[data-watch]').forEach(a => a.addEventListener('click', () => { intent = 'watch'; }));
}
$('pv-reset').onclick = () => {
  const b = $('pv-reset');
  if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Tap again to delete all progress and answers'; setTimeout(() => { b.dataset.sure = ''; b.textContent = 'Reset all progress'; }, 4000); return; }
  index.forEach(d => { try { localStorage.removeItem('sh-prog-' + d.id); } catch (e) {} });
  if (window.onProgressReset) window.onProgressReset(index.map(d => d.id)); // clears your account's copy too
  if (current) { progress = { answers: {} }; renderExam(); renderLong(); }
  b.dataset.sure = ''; b.textContent = 'Reset all progress'; renderProgress();
};

// ---------- Glossary ----------
let glossary = null;
async function renderGlossary() {
  if (!glossary) {
    $('gv-list').innerHTML = '<p class="muted">Loading…</p>';
    try { glossary = (await (await fetch('decks/glossary.json', { cache: 'no-cache' })).json()).terms || []; }
    catch (e) { $('gv-list').innerHTML = '<p class="muted">Couldn\'t load the glossary. Check your connection and try again.</p>'; return; }
  }
  const titles = Object.fromEntries(index.map(d => [d.id, d.title]));
  const q = $('gv-search').value.trim().toLowerCase();
  // Terms whose name matches come first, then terms that only mention it in the definition.
  const list = !q ? glossary : [...glossary.filter(g => g.term.toLowerCase().includes(q)), ...glossary.filter(g => !g.term.toLowerCase().includes(q) && g.def.toLowerCase().includes(q))];
  $('gv-count').textContent = q ? `${list.length} term${list.length === 1 ? '' : 's'} match "${$('gv-search').value.trim()}"` : `${glossary.length} key terms from ${index.length} lessons`;
  let letter = '';
  $('gv-list').innerHTML = list.length ? list.map(g => {
    const L = /[a-z]/i.test(g.term[0]) ? g.term[0].toUpperCase() : '#';
    const head = !q && L !== letter ? `<h2 class="gv-letter">${letter = L}</h2>` : '';
    return `${head}<div class="gv-item"><dt>${esc(g.term)}</dt><dd>${esc(g.def)} <a class="gv-from" href="#${esc(g.id)}">${esc(titles[g.id] || 'Open lesson')}</a></dd></div>`;
  }).join('') : '<p class="muted">No key terms match that. Try a shorter word, or ask the AI helper.</p>';
  stagger($('gv-list').children, 14);
}
$('gv-search').oninput = () => renderGlossary();

// ---------- Install as an app ----------
let installEvent = null;
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; $('install-btn').classList.remove('hidden'); });
if (!isStandalone() && /iphone|ipad|ipod/i.test(navigator.userAgent)) $('install-btn').classList.remove('hidden');
$('install-btn').onclick = async () => {
  if (installEvent) { installEvent.prompt(); await installEvent.userChoice; installEvent = null; $('install-btn').classList.add('hidden'); }
  else $('install-tip').classList.toggle('hidden');
};
addEventListener('appinstalled', () => $('install-btn').classList.add('hidden'));
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// ---------- Start ----------
function route() {
  if (document.documentElement.classList.contains('gated')) return showView('account'); // sign in first (account.js)
  const h = location.hash.slice(1);
  if (h === 'progress' || h === 'glossary' || h === 'today' || h === 'account' || h === 'admin') return showView(h);
  if (h && index.some(d => d.id === h)) { showView('lessons'); return openDeck(h); }
  showView('lessons');
}
window.addEventListener('hashchange', route);
(async function init() {
  try {
    const r = await fetch('decks/index.json', { cache: 'no-cache' });
    index = (await r.json()).decks || [];
  } catch (e) { $('d-title').textContent = 'Couldn\'t load the topic list. Check your connection and refresh to try again.'; return; }
  renderShelf(true);
  const h = location.hash.slice(1), last = ls.get('sh-last', null);
  const id = [h, last].find(x => x && index.some(d => d.id === x)) || (index[0] && index[0].id);
  if (id) openDeck(id); else $('d-title').textContent = 'No topics yet.';
  if (document.documentElement.classList.contains('gated')) showView('account');
  else if (h === 'progress' || h === 'glossary' || h === 'today' || h === 'account' || h === 'admin') showView(h); else showView('lessons');
})();
