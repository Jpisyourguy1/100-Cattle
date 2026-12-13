// POST /api/check {pass} -> {ok}
import {json, body, readPass} from '../../server/lib.js';
export async function onRequestPost({request, env}) {
  const {pass} = await body(request);
  try { return json({ok: !!(await readPass(env, pass))}); }
  catch (e) { console.error(e); return json({error: 'server'}, 500); }
}
