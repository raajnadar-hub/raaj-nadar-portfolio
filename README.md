# RAAJ NADAR — AI-Powered Portfolio CMS (Starter)

This package keeps the existing Black & Gold portfolio as the public site and adds a separate admin area at `/admin/`.

## Included
- `index.html` — original uploaded website, with a progressive CMS content loader added. If the API is unavailable, the original embedded website remains visible.
- `admin/index.html` — private content editor, AI writing assistant, and setup guide.
- `functions/api/content.js` — public read-only content endpoint.
- `functions/api/admin/content.js` — protected content read/write API.
- `functions/api/admin/ai-draft.js` — protected Workers AI copywriting endpoint.
- `functions/_middleware.js` — allowlist check using Cloudflare Access identity headers.
- `schema.sql`, `seed.sql`, `content.default.json` — database setup and initial content.
- `wrangler.toml` — Cloudflare Pages bindings template.

## Required Cloudflare setup
1. Create a Cloudflare Pages project and upload/deploy this project.
2. Create a D1 database named `raaj-nadar-cms`.
3. Apply `schema.sql`, then `seed.sql`, to the D1 database.
4. In Pages Settings → Functions, add a D1 binding named `DB` pointing to the database.
5. Add a Workers AI binding named `AI`.
6. Add the environment variable `ADMIN_EMAILS` with the exact admin email address(es), comma-separated.
7. In Cloudflare Zero Trust, create an Access self-hosted application protecting **both** `/admin/*` and `/api/admin/*`. Allow only the intended admin email(s). Do not rely on the UI being hidden; protect the API routes too.
8. Deploy again and test `/api/content`, `/admin/`, save, and AI draft generation.

## Important
- This is a deployable starter scaffold, not a live deployment. No Cloudflare account, domain, database, Access policy, or API credentials were connected or changed here.
- The current admin editor edits the content JSON as a whole. This is intentionally a safe first milestone; individual form-based editors, media library/R2 uploads, SEO controls, audit history, backups, and analytics are follow-on modules.
- AI copy is a draft only. Verify factual claims, credits, dates, and names before publishing.
- Cloudflare Access must be configured before exposing the admin paths. The app does not provide a separate password login.
- The public website retains its original HTML content as a fallback if the CMS API is unavailable.
