# Trueward Recovery website

Static site for truewardrecovery.com. Private repo.

## Status: LIVE — KD'S FINAL COPY

All visible wording is KD's final copy, delivered verbatim Dec 5, 2026
(`TRUEWARD-WEBSITE-COPY-FINAL.md` in the Trueward goal files). Do not
rewrite, paraphrase, or add wording without his approval.

## Stack

- Plain HTML + CSS only. No backend, no API routes, no JavaScript
  frameworks. The only script-free interactivity is the native HTML
  `<details>` FAQ accordion.
- No on-site form, no inputs of any kind. The site collects nothing
  from visitors. Every assessment button links to the live Google
  intake form ("Trueward Recovery — Start Your Case"), which is the
  assessment backend for now.
- Brand: Midnight Navy #091725, Arctic Teal #16B8A5, Steel Blue
  #A9C2CE, Pale Ice #E8EFF3, Deep Slate #172D40. Logo V3.
- Hosting: GitHub Pages (free). No Vercel, no paid service.

## Files

- `index.html` — Home: hero (REGAIN ACCESS. MOVE FORWARD.), intro, Why Trueward
- `services.html` — Recovery services + who we can help / cannot help
- `how-it-works.html` — The 5-step process
- `pricing.html` — Success-only pricing (20% / $0 / $0)
- `security.html` — Security Center
- `about.html` — About Trueward (with V3 lockup panel)
- `faq.html` — Frequently asked questions
- `contact.html` — Contact (phone, email, location, service area)
- `styles.css` — V3 brand theme
- `assets/logo.png` — V3 horizontal lockup (header), transparent background
- `assets/logo-lockup.png` — V3 stacked lockup (About page), transparent background
- `assets/emblem.png` — V3 emblem, used as the favicon

## Deliberately left out (do not add without KD's call)

- Client Login link — no customer portal exists yet.
- Privacy Policy / Terms of Service links — no real legal documents
  exist yet; never write placeholder legal pages.
- On-site assessment form — the Google intake form is the backend.
- Testimonials, statistics, reviews, security badges, guarantees —
  none exist and none are claimed.

## Deploy

GitHub Pages serves the `main` branch. No DNS changes have been made
from here; pointing truewardrecovery.com at the Pages site is a
separate step (GoDaddy DNS) when KD says go.

## Local sync note (for future pushes)

Local main now matches remote main EXACTLY (same SHAs, not just same
trees). The original seed commit was created through GitHub's Contents
API with an America/Chicago (-0600) timezone offset, which is why the
first local reconstruction had a different SHA; the chain was rebuilt
from remote metadata on Dec 5, 2026 and the SHAs now agree. Future
pushes should still read the parent SHA and base tree from the GitHub
API (remote) as the safety check, and re-sync local main with
`git commit-tree` (message via `printf '%s'`, no trailing newline)
and `git update-ref refs/heads/main <sha>` after each push.
