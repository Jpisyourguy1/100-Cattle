// POST /api/restore-finish {email, code} -> {pass, email}
import {json, body, cleanEmail, checkRestoreCode, makePass} from '../../server/lib.js';
export async function onRequestPost({request, env}) {
  const b = await body(request), email = cleanEmail(b.email);
  try {
    if (!email || !(await checkRestoreCode(env, email, b.code))) return json({error: 'bad_code'}, 400);
    return json({pass: await makePass(env, email), email});
  } catch (e) { console.error(e); return json({error: 'server'}, 500); }
}
