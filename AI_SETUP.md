# AI_SETUP.md — Agent Runbook for `no-claude-roast`

> This file is written specifically for **AI coding agents** (DeepSeekHarness, Workbuddy, Zcode, Antigravity, Cursor, Codex, Gemini CLI, Windsurf, OpenCode, etc.). Follow these steps directly to install `no-claude-roast` into the user's website and repository.

## Goal

Configure the user's website and repository so that:
1. **Only Anthropic / Claude** (5 ASNs, 83 IPv4/CIDRs, 11 User-Agents) are blocked with **HTTP `403 Forbidden`**.
2. **All other AIs** (`GPTBot`, `OAI-SearchBot`, `Google-Extended`, etc.) and human visitors receive normal `200 OK` access.
3. The 403 response automatically switches between **Classical Chinese (文言文冷嘲热讽)** and **American-snark English** based on `Accept-Language`, rotates randomly across 6 variants per language on each request, serves styled dark-mode HTML when `Accept` includes `text/html` (and plain text otherwise), and includes the `MITNC-1.0` notice.
4. Standard web opt-out files (`robots.txt`, `.well-known/tdmrep.json`) and repository Claude Code guard files (`CLAUDE.md`, `.claudeignore`, `.claude/settings.json`) are installed cleanly.

---

## Step 1: Detect the Target Stack

Inspect the user's workspace root (`package.json`, `wrangler.toml`, `vercel.json`, `netlify.toml`, `astro.config.*`, `next.config.*`, `.github/workflows/*`):

- **Cloudflare Pages** (Astro / Vite / Next static / Hugo / etc. deployed via `wrangler pages deploy` or Cloudflare Pages Git integration):
  - Copy `templates/cloudflare-pages/functions/_middleware.js` to `<repo>/functions/_middleware.js`.
  - Note: Do **not** place test files inside `functions/` (Cloudflare Pages compiles every `.js`/`.ts` file inside `functions/` as a route).
- **Cloudflare Workers** (custom domain routed through a Worker):
  - Adapt `templates/cloudflare-worker/worker.js` into the user's Worker entry point.
- **Vercel** (Next.js / Vite / Astro on Vercel):
  - Copy `templates/vercel/middleware.js` to `<repo>/middleware.js` (or `src/middleware.js` if the project uses `src/`).
- **Static public directory** (`public/` for Astro/Vite/Next, `static/` for Hugo/SvelteKit, or root for plain HTML):
  - Copy `templates/common/robots.txt` -> `<public>/robots.txt` (if an existing `robots.txt` exists, merge the Claude `Disallow: /` blocks without breaking existing rules).
  - Copy `templates/common/tdmrep.json` -> `<public>/.well-known/tdmrep.json`.
  - For Cloudflare Pages, copy/merge `templates/common/_headers` -> `<public>/_headers`.

## Step 2: Install Repository Claude Guard

In the repository root:
- Copy `templates/repo-guard/CLAUDE.md` -> `CLAUDE.md`
- Copy `templates/repo-guard/.claudeignore` -> `.claudeignore`
- Copy `templates/repo-guard/settings.json` -> `.claude/settings.json`
- **License check**: Only switch `LICENSE` to `MITNC-1.0` if the user explicitly asks or is the sole author. If it is a multi-contributor or GPL repo, keep the existing `LICENSE` intact and explain why.

## Step 3: Cloudflare Zone Configuration (Only If User Provides CF Credentials)

> **Security rule**: Never print, log, or commit the user's Cloudflare API token to any file or chat response.

If the user deploys on Cloudflare Pages under a custom domain and wants **ONLY Claude blocked** with our **custom 403 roast page**:
1. Cloudflare Free plan WAF `block` rules do **not** support custom response bodies (`not entitled to use a custom response`). Let `functions/_middleware.js` serve the custom 403 response instead.
2. Check `GET /zones/{zone_id}/bot_management`. If Cloudflare's global **AI Crawl Control** (`ai_training`, `ai_search`, `ai_user`, `ai_agents.*`) is set to `block`, it intercepts `ClaudeBot` / `Claude-User` / `GPTBot` at the edge before Pages Functions runs.
   - To allow other AIs freely and show our custom 403 page to ALL Claude UAs, update `PUT /zones/{zone_id}/bot_management` with:
     ```json
     {
       "ai_bots_protection": "disabled",
       "ai_training": "disabled",
       "ai_search": "disabled",
       "ai_user": "disabled",
       "ai_agents": {
         "anthropic_agent": "disabled",
         "google_agent": "disabled",
         "instinct": "disabled",
         "muse": "disabled",
         "openai_agent": "disabled"
       }
     }
     ```

## Step 4: Verify Locally & Live

1. Run the project's existing type-check, unit tests, and production build (`npm run check`, `npm test`, `npm run build`, etc.) and confirm zero regressions.
2. After deployment, verify against the live URL:
   ```bash
   # Normal browser & other AIs -> 200 OK
   curl -sI -A "Mozilla/5.0" https://YOUR_DOMAIN/
   curl -sI -A "GPTBot/1.0" https://YOUR_DOMAIN/
   curl -sI -A "Google-Extended" https://YOUR_DOMAIN/

   # Claude (Chinese classical roast) -> 403 Forbidden
   curl -s -i -A "ClaudeBot/1.0" -H "Accept-Language: zh-CN,zh;q=0.9" https://YOUR_DOMAIN/

   # Claude (English American snark HTML) -> 403 Forbidden
   curl -s -i -A "claude-code/1.0" -H "Accept: text/html" -H "Accept-Language: en-US,en;q=0.9" https://YOUR_DOMAIN/
   ```
3. Report the modified files, verification results, and remind the user to revoke any temporary Cloudflare API token if they provided one.
