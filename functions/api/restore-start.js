// POST /api/restore-start {email} -> {ok:true}
// Emails a code only if that email bought unlimited. Always answers the same,
// so nobody can use this to find out who paid.
import {json, body, cleanEmail, looksLikeEmail, emailHasPaid, restoreCode, sendCode} from '../../server/lib.js';
export async function onRequestPost({request, env}) {
  const email = cleanEmail((await body(request)).email);
  if (!looksLikeEmail(email)) return json({error: 'bad_email'}, 400);
  try { if (await emailHasPaid(env, email)) await sendCode(env, email, await restoreCode(env, email)); }
  catch (e) { console.error(e); return json({error: 'server'}, 500); }
  return json({ok: true});
}
