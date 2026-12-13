// Netlify version of POST /api/judge: runs the same code as functions/api/judge.js
import {onRequestPost} from '../../functions/api/judge.js';

export default async (req, context) => {
  if (req.method !== 'POST') return new Response('Method not allowed', {status: 405});
  return onRequestPost({request: req, env: process.env, waitUntil: p => (context && context.waitUntil ? context.waitUntil(p) : p)});
};

export const config = {path: '/api/judge'};
