// Shared code for the 100 Cattle payment server (Cloudflare Pages Functions).
// Secrets live in Cloudflare's environment variables, never in this repo:
//   STRIPE_SECRET_KEY  restricted Stripe key with "Checkout Sessions: Read"
//   PAYMENT_LINK_ID    the plink_... id of the $5 payment link
//   PASS_SECRET        any long random string; signs passes and restore codes
//   RESEND_API_KEY     Resend key for sending restore codes
//   MAIL_FROM          sender, e.g. "100 Cattle <herd@100cattle.io>"

const enc = new TextEncoder();
const b64u = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

export const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: {'content-type': 'application/json', 'cache-control': 'no-store'}
});

export async function body(request) {
  try { const o = await request.json(); return o && typeof o === 'object' ? o : {}; } catch { return {}; }
}

export const cleanEmail = e => (typeof e === 'string' ? e.trim().toLowerCase() : '');
export const looksLikeEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length <= 254;

async function hmac(secret, msg) {
  if (!secret || secret.length < 16) throw new Error('PASS_SECRET missing or too short');
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), {name: 'HMAC', hash: 'SHA-256'}, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(msg)));
}
function same(a, b) {               // constant-time compare
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

// A pass is a signed note saying "this email bought unlimited". Lifetime, no expiry.
export async function makePass(env, email) {
  const payload = b64u(enc.encode(JSON.stringify({v: 1, e: email, t: Date.now()})));
  return payload + '.' + b64u(await hmac(env.PASS_SECRET, 'pass|' + payload));
}
export async function readPass(env, pass) {
  if (typeof pass !== 'string' || pass.length > 2000) return null;
  const [payload, sig] = pass.split('.');
  if (!payload || !sig) return null;
  if (!same(sig, b64u(await hmac(env.PASS_SECRET, 'pass|' + payload)))) return null;
  try { const o = JSON.parse(new TextDecoder().decode(unb64u(payload))); return o && o.v === 1 && o.e ? o : null; }
  catch { return null; }
}

// Restore codes: 8 letters/digits, valid for the current and previous 10-minute window.
// 32^8 possibilities makes guessing hopeless without storing attempts.
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const WINDOW = 10 * 60 * 1000;
async function codeFor(env, email, slot) {
  const h = await hmac(env.PASS_SECRET, 'code|' + email + '|' + slot);
  let s = ''; for (let i = 0; i < 8; i++) s += ABC[h[i] % 32];
  return s;
}
export const restoreCode = (env, email, now = Date.now()) => codeFor(env, email, Math.floor(now / WINDOW));
export async function checkRestoreCode(env, email, code, now = Date.now()) {
  code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (code.length !== 8) return false;
  const slot = Math.floor(now / WINDOW);
  return same(code, await codeFor(env, email, slot)) || same(code, await codeFor(env, email, slot - 1));
}

// ---------- Stripe ----------
async function stripe(env, path) {
  if (!env.STRIPE_SECRET_KEY) throw new Error('STRIPE_SECRET_KEY missing');
  const r = await fetch('https://api.stripe.com/v1/' + path, {headers: {authorization: 'Bearer ' + env.STRIPE_SECRET_KEY}});
  if (r.status === 404) return null;
  if (!r.ok) throw new Error('Stripe ' + r.status);
  return r.json();
}
// Counts only finished, paid checkouts from our $5 link.
export function isGoodSession(env, s) {
  return !!s && s.object === 'checkout.session' && s.status === 'complete' && s.payment_status === 'paid'
    && (!env.PAYMENT_LINK_ID || s.payment_link === env.PAYMENT_LINK_ID);
}
export async function getSession(env, id) {
  if (typeof id !== 'string' || !/^cs_(live|test)_[A-Za-z0-9]{10,200}$/.test(id)) return null;
  return stripe(env, 'checkout/sessions/' + encodeURIComponent(id));
}
export async function emailHasPaid(env, email) {
  const q = new URLSearchParams({'customer_details[email]': email, status: 'complete', limit: '20'});
  if (env.PAYMENT_LINK_ID) q.set('payment_link', env.PAYMENT_LINK_ID);
  const list = await stripe(env, 'checkout/sessions?' + q);
  return !!(list && Array.isArray(list.data) && list.data.some(s => isGoodSession(env, s)));
}

// ---------- Email ----------
export async function sendCode(env, email, code) {
  if (!env.RESEND_API_KEY || !env.MAIL_FROM) throw new Error('RESEND_API_KEY or MAIL_FROM missing');
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {authorization: 'Bearer ' + env.RESEND_API_KEY, 'content-type': 'application/json'},
    body: JSON.stringify({
      from: env.MAIL_FROM, to: [email],
      subject: '100 Cattle code: ' + code,
      text: `Your code: ${code}\n\nType it into 100 Cattle to get unlimited back on this device. It works for 10 minutes.\n\nDidn't ask for this? Ignore it.`
    })
  });
  if (!r.ok) throw new Error('Resend ' + r.status);
}
