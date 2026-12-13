# Putting 100 Cattle online: payments and the answer judge

The site is in `src/`. A small server in `functions/api/` does two jobs:
- it checks every $5 purchase with Stripe and restores purchases on new devices by email;
- it asks Claude how many of 100 people would give each answer (the **answer judge**).

It's set up for **Netlify** (`netlify.toml` and `netlify/functions/`). The same code also runs on Cloudflare Pages (`wrangler.toml`, `functions/`) if you ever switch.

## Two ways to upload to Netlify

- **Just the website** (`upload/100cattle-website.zip`): drag it onto app.netlify.com/drop, or onto your site's **Deploys** page. The game, daily rounds and sharing all work. Payments and the AI judge don't, because drag-and-drop uploads can't include server functions. Answers are scored with the listed-answer matching instead.
- **Everything** (`upload/100cattle-full-netlify.zip`): this needs Netlify to build the project, which drag-and-drop doesn't do. Either:
  1. unzip it, put the folder on GitHub, and in Netlify choose **Add new site → Import an existing project** and pick the repo (Netlify reads `netlify.toml`, so leave the build settings as they are); or
  2. unzip it and, from that folder, run `npx netlify-cli deploy --prod` in a terminal.

## What the server does

| Endpoint | What it does |
|---|---|
| `POST /api/verify` | Stripe sends buyers back to `/?paid=<checkout id>`. The game sends that id here, and the server asks Stripe whether it was a finished, paid checkout from your $5 link. If so, it returns a signed **pass**. |
| `POST /api/check` | On every visit, the game re-checks its saved pass. A fake or edited pass is thrown out. |
| `POST /api/restore-start` | "Already paid? Get it back": the server searches Stripe for a paid checkout with that email and, only if one exists, emails an 8-letter code. It gives the same answer either way, so nobody can find out who paid. |
| `POST /api/restore-finish` | The right code (good for 10–20 minutes) gives that device a pass. |
| `POST /api/judge` | Sends the question and the player's answer to Claude, which returns a realistic "how many of 100 people said this". The game marks that number up before showing it (`ragebait` in `content.js`). Repeated answers are remembered while the server is warm (on Cloudflare: cached for 30 days), so common answers are cheap and get the same number. |

There's no database. Passes and codes are signed with your `PASS_SECRET`, so nobody can make one without it.

## Setup, about 20 minutes

1. **Stripe redirect.** In the Stripe dashboard, open your $5 payment link → **After payment** → **Don't show confirmation page** → redirect to:
   ```
   https://100cattle.io/?paid={CHECKOUT_SESSION_ID}
   ```
   Type `{CHECKOUT_SESSION_ID}` exactly like that; Stripe fills it in.
2. **Payment link id.** On the same page, copy the link's id (starts with `plink_`).
3. **Stripe key.** Developers → API keys → **Create restricted key**. Give it **Checkout Sessions: Read** and nothing else, then copy it (starts with `rk_live_`).
4. **Email for restore codes.** Make a free account at resend.com, add and verify the domain `100cattle.io`, and create an API key (starts with `re_`).
5. **Netlify.** Deploy the full project as above (GitHub import or the Netlify CLI).
6. **Secrets.** In Netlify: Site configuration → **Environment variables** → Add a variable, and add each of these. Mark them as secret where Netlify offers it, then trigger a new deploy so the functions pick them up:

   | Name | Value |
   |---|---|
   | `STRIPE_SECRET_KEY` | the `rk_live_...` key from step 3 |
   | `PAYMENT_LINK_ID` | the `plink_...` id from step 2 |
   | `PASS_SECRET` | any long random string (40+ characters). Never change it, or every buyer loses their pass. |
   | `RESEND_API_KEY` | the `re_...` key from step 4 |
   | `MAIL_FROM` | `100 Cattle <herd@100cattle.io>` |
   | `ANTHROPIC_API_KEY` | a Claude API key from platform.claude.com → API keys |
   | `CLAUDE_MODEL` | optional. Leave it out to use `claude-opus-5-5`; set `claude-haiku-5-5` to make judging far cheaper and faster |

7. **Domain.** Netlify: Domain management → Add a domain → `100cattle.io`.
8. **Test it.** Buy it once yourself, check you land back on the site with "You're in. Play forever.", then open the site in a private window and use **Already paid? Get it back**. Refund yourself in Stripe afterward.

## What the answer judge costs

Each new answer is one Claude call. On the default model (Claude Opus 5.5) that's very roughly **1 cent per new answer, about 4 cents per round** if every answer is new. Common answers get cached, so real costs come in lower. At 10,000 rounds a day that could still be a few hundred dollars a day, so before a big launch:
- set `CLAUDE_MODEL` to `claude-haiku-5-5`, which costs about 1/40th as much and answers faster (try a few rounds first to check the estimates still feel right);
- turn on rate limiting for `/api/judge` if your Netlify plan has it (Site configuration → Security), so nobody can run up your bill;
- set a monthly spend limit on platform.claude.com.

If the judge is down, out of credit or not set up, the game quietly falls back to matching the listed answers (anything unlisted counts as 4 real people, which shows as 56%), so it never breaks.

## Limits worth knowing

- **Refunds don't take unlimited away.** A pass is permanent once issued. Refunded buyers keep it unless you change `PASS_SECRET`, which logs out *everyone*.
- **The questions still live in the page.** Someone who knows how to edit a web page's code can still switch unlimited on in their own browser. Stopping that means serving unlimited questions from the server, which is a bigger change. The casual trick of adding `#paid` to the address no longer works.
- **The claude.ai preview can't take payments.** It has no server, so **Pay $5** works but the unlock only happens on the real site.
