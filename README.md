# Jack's Game

A short daily browser game designed to be shared. Working concept: **100 Cattle**, where you match answers with your friends and the world.

- `docs/GAME_PLAN.md`: concept, viral loops, MVP roadmap, launch plan
- `src/index.html`: the playable v0.1 game (open it, or run a local server in `src/`)
- `assets/`: images, sounds, share-card art
- `docs/PROMPT_REVIEW.md`: comedy review of every prompt and the brain types
- `src/data/content.js`: **the template**. Every prompt, herd type and piece of site text lives here
- `functions/api/` + `server/` (+ `netlify/functions/` for Netlify): the small server: checks $5 purchases with Stripe, restores them by email, and runs the AI answer judge (`server/judge.js`)
- `docs/PAYMENTS.md`: **how to put it online** on Netlify, with Stripe, Resend and the Claude API
- `upload/`: ready-to-upload zips
