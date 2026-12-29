# oqlc-website

Source of **https://oqlcglobal.com** — Online Quran Learning Center (OQLC).
Static HTML/CSS/JS site, no build step. Private repository.

## Deploy process

- **Netlify project:** `onlinequranlearningcenter` (this serves oqlcglobal.com).
- **NEVER** deploy to the duplicate project `onlinequranlearningcenter20` —
  it does not serve the live domain.
- Publish directory is the repo root (`.`), configured in `netlify.toml`.
- Redirects: `_redirects`. Headers/security: `_headers`. Do not duplicate
  them in `netlify.toml`.
- After every production deploy: **purge the Cloudflare cache** for
  oqlcglobal.com, then verify the homepage and the changed page live
  (phone + desktop) before calling it done.
- Do not remove analytics/verification snippets (GTM/GA4, Search Console
  meta) — they are intentional.
- Rollback: redeploy the previous commit / use Netlify's deploy rollback.

## Rules

- No secrets in this repo: no API keys, passwords, tokens, `.env` files.
  Secrets live in Netlify environment variables / secure vault only.
- No student personal data (names, contacts, schedules, payment info) —
  not even in this private repo.
- Public contact details already on the site (info@oqlcglobal.com, the
  published WhatsApp/payment number) are intentional; do not add new
  personal numbers without the owner's approval.
- Pricing copy on the homepage/pricing sections is frozen — minor polish
  only, no fee changes without the owner's decision.

## Structure

- `index.html` — homepage; course pages (`hifz.html`, `arabic.html`, …)
- `blog/` — articles; `free-tools/` — Qaida PWA and tools
- `resources/` — free printable resources (HTML + PDF)
- `sitemap.xml`, `robots.txt`, `llms.txt`, `site.webmanifest`
