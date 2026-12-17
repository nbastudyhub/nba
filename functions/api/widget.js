// Study Hub widget summary.
// GET /api/widget?user=NAME: a short, read-only summary of one student's progress, for the iPhone widget.
//   Only for students who switched "Let my widget see my progress" on (users.widget_share). Anyone else,
//   or a username that doesn't exist, gets the same "not_shared" answer, so this can't be used to find accounts.
//   No answers, marks or AI feedback: only counts, the overall %, the lesson to do next and the days of Today's revision.
// GET /api/widget?me=1 (signed in): is sharing on? POST /api/widget { share } (signed in): switch it on or off.
import { json, allowedOrigin, readJson, rateLimited, clientIp } from "../../lib/shared.js";
import { ensureSchema, currentUser, validUsername } from "../../lib/auth.js";
import { lessonDone } from "./leaderboard.js";

// 200, not 404: an iPhone refuses to install a widget whose first request gets a 4xx.
const NOT_SHARED = () => json({ shared: false });

// The same "started" test as the Progress page: any score above 0, or any saved answer.
const started = (data) => !!data && (["fcBest", "qzBest", "apBest", "examScore", "longScore", "vidPct"].some((k) => Number(data[k]) > 0) || Object.keys(data.answers || {}).length > 0);

export function summary(decks, rows) {
  const byDeck = new Map(rows.map((r) => { let d = null; try { d = JSON.parse(r.data); } catch { /* skip */ } return [r.deck_id, d]; }));
  const stats = decks.map((d) => { const data = byDeck.get(d.id); const done = lessonDone(d, data); return { d, pct: Math.round(done.pct), complete: done.complete, started: started(data) }; });
  const total = stats.length, overall = total ? Math.round(stats.reduce((a, x) => a + x.pct, 0) / total) : 0;
  // The lesson to do next, as the Progress page's "Revise next": the weakest started lesson under 100%, else the first not started.
  const pool = stats.filter((x) => x.started && x.pct < 100);
  const next = pool.length ? pool.reduce((a, b) => (b.pct < a.pct ? b : a)) : stats.find((x) => !x.started) || null;
  const daily = byDeck.get("daily");
  const days = Array.isArray(daily && daily.days) ? daily.days.filter((x) => typeof x === "string" && /^\d{4}-\d{2}-\d{2}$/.test(x)).slice(-60) : [];
  return {
    lessons: total, complete: stats.filter((x) => x.complete).length, started: stats.filter((x) => x.started).length, overall,
    next: next ? { id: next.d.id, title: next.d.title, pct: next.pct, started: next.started } : null,
    each: stats.map((x) => x.pct), // each lesson's %, in lesson order, for the widget's dots
    days,
  };
}

async function db(env) {
  if (!env.DB) return null;
  await ensureSchema(env.DB);
  return env.DB;
}

export async function onRequestGet({ env, request }) {
  const DB = await db(env);
  if (!DB) return json({ error: "accounts_off" }, 503);
  const url = new URL(request.url);
  if (url.searchParams.get("me")) {
    const me = await currentUser(DB, request);
    if (!me) return json({ error: "signed_out" }, 401);
    const row = await DB.prepare("SELECT widget_share FROM users WHERE id = ?").bind(me.id).first();
    return json({ share: !!(row && row.widget_share), username: me.username });
  }
  if (rateLimited("widget:" + clientIp(request), 60)) return json({ error: "rate_limited" }, 429);
  const username = String(url.searchParams.get("user") || "").trim().toLowerCase();
  if (!validUsername(username)) return NOT_SHARED();
  const user = await DB.prepare("SELECT id, username, widget_share FROM users WHERE username = ?").bind(username).first();
  if (!user || !user.widget_share) return NOT_SHARED();
  let decks = [];
  try { const res = await env.ASSETS.fetch(new URL("/decks/index.json", request.url)); if (res.ok) decks = (await res.json()).decks || []; } catch { decks = []; }
  if (!decks.length) return json({ error: "no_lessons" }, 503);
  const { results } = await DB.prepare("SELECT deck_id, data FROM progress WHERE user_id = ?").bind(user.id).all();
  return new Response(JSON.stringify({ shared: true, username: user.username, ...summary(decks, results || []), at: Date.now() }),
    { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
}

export async function onRequestPost({ env, request }) {
  if (!allowedOrigin(request)) return json({ error: "forbidden" }, 403);
  const DB = await db(env);
  if (!DB) return json({ error: "accounts_off" }, 503);
  const me = await currentUser(DB, request);
  if (!me) return json({ error: "signed_out" }, 401);
  const body = await readJson(request);
  if (!body || typeof body.share !== "boolean") return json({ error: "bad_request" }, 400);
  await DB.prepare("UPDATE users SET widget_share = ? WHERE id = ?").bind(body.share ? 1 : 0, me.id).run();
  return json({ ok: true, share: body.share });
}
