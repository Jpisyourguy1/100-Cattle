// POST /api/verify {session_id} -> {pass, email}
// Stripe sends buyers back to /?paid={CHECKOUT_SESSION_ID}; the game posts that id here.
import {json, body, getSession, isGoodSession, makePass, cleanEmail} from '../../server/lib.js';
export async function onRequestPost({request, env}) {
  const {session_id} = await body(request);
  try {
    const s = await getSession(env, session_id);
    if (!isGoodSession(env, s)) return json({error: 'not_paid'}, 402);
    const email = cleanEmail(s.customer_details && s.customer_details.email) || 'session:' + s.id;
    return json({pass: await makePass(env, email), email: email.startsWith('session:') ? '' : email});
  } catch (e) { console.error(e); return json({error: 'server'}, 500); }
}
