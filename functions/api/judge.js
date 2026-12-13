// POST /api/judge {id, answer} -> {match, pct, canon, nonsense}
// pct is the realistic number; the game marks it up before showing it.
// The same answer to the same question is cached, so it's judged once and every
// player gets the same number.
import {json, body} from '../../server/lib.js';
import {judge, byId, norm, MAX_ANSWER} from '../../server/judge.js';

const memo = new Map();

export async function onRequestPost({request, env, waitUntil}) {
  const b = await body(request), p = byId[b.id];
  const answer = typeof b.answer === 'string' ? b.answer.trim().slice(0, MAX_ANSWER) : '';
  if (!p || !norm(answer)) return json({error: 'bad_input'}, 400);
  if (!env.ANTHROPIC_API_KEY) return json({error: 'not_set_up'}, 503);

  const key = new Request(`https://judge.cache/${encodeURIComponent(p.id)}/${encodeURIComponent(norm(answer))}?v=${encodeURIComponent(env.CLAUDE_MODEL || 'default')}`);
  const cache = globalThis.caches && caches.default;   // Cloudflare's shared cache
  if (memo.has(key.url)) return json(memo.get(key.url)); // Netlify: remembered while the function stays warm
  if (cache) { const hit = await cache.match(key); if (hit) return json(await hit.json()); }

  try {
    const r = await judge(env, p, answer);
    if (!r) return json({error: 'no_verdict'}, 502);
    if (memo.size > 5000) memo.clear();
    memo.set(key.url, r);
    if (cache) waitUntil(cache.put(key, new Response(JSON.stringify(r), {headers: {'cache-control': 'max-age=2592000'}})));
    return json(r);
  } catch (e) { console.error(e); return json({error: 'server'}, 502); }
}
