# Trueward Recovery website

Static site for truewardrecovery.com. Private repo.

## Status: STRUCTURE COMPLETE — COPY IS PLACEHOLDER

The structure, design, logo, buttons, links, and HTTPS setup are built.
**All visible wording on the site is draft placeholder copy. KD is
rewriting the words himself. Do not treat any on-page wording as final.**
When his rewrite arrives, swap it into `index.html` — structure and
styling do not change.

## Stack

- Plain HTML + CSS only. No backend, no API routes, no JavaScript.
- No contact form, no inputs of any kind. The site collects nothing
  from visitors. Contact is the email address shown as text and the
  "Start Your Case" button linking the Google intake form.
- Served over HTTPS (Vercel Hobby provides the certificate free and
  automatically). Verify SSL is on in the Vercel dashboard after
  connecting the repo.

## Files

- `index.html` — the whole site (hero, value strip, what we help with,
  what we cannot do, how it works in 3 plain steps, contact, footer)
- `styles.css` — dark navy + steel blue theme
- `assets/logo.jpg` — the real Trueward V2 logo (file is JPEG data;
  renamed from `.png` because the source file is JPEG bytes)
- `assets/emblem.png` — V2 emblem, used as the favicon

## Deploy

Connect this repo in Vercel (Import Project), then point
truewardrecovery.com at it from GoDaddy DNS. No DNS changes have been
made from here.

## Local sync note (for future pushes)

The first commit was created through GitHub's Contents API, so GitHub
signed it and its SHA cannot be reproduced locally. The local repo in
`~/workspace/trueward-website/` therefore carries an UNSIGNED
reconstruction of the same history: identical trees, messages, authors,
and dates, but different commit SHAs. Content matches remote exactly;
SHAs do not. Future pushes must read the parent SHA and base tree from
the GitHub API (remote), never from local HEAD, and must rebuild the
local history from remote metadata the same way after each push.
