# Gumbicp coding

Personal site for **Gumbicp coding** — a one-person studio building web apps, internal tools, and small automations.

**Live:** https://pracacp-jpg.github.io/gumbicp-coding/

Static site, no build step, no dependencies. HTML, CSS, and plain JavaScript only.

## What's on it

- **Hero** — what the studio does and who it's for
- **What I build** — web apps, internal tools, automation
- **About me** — how the studio works, plus the three-step project flow
- **Examples** — CNC program simulator (featured), task tracker, client portal, booking, operations dashboard
- **Contact** — plain email, [`myslaw@gmx.com`](mailto:myslaw@gmx.com)

## Polish / English

The whole page switches between Polish and English from the `PL / EN` control in the header.

- Every translatable string is tagged in `index.html` with `data-i18n`, `data-i18n-html`, or `data-i18n-aria`.
- Both languages live in the `translations` object in `app.js`.
- The choice is saved in `localStorage` under `gumbicp-lang`. First visit follows the browser language and falls back to English.

To add or change copy, edit the matching key in **both** the `en` and `pl` blocks of `app.js`.

## Files

```
index.html   page structure, inline SVG figures, all data-i18n keys
styles.css   blueprint design system, layout, responsive rules
app.js       translations, language switching, menu, scroll state, footer year
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deployment

Pushes to `main` are published automatically by GitHub Pages. Nothing to build.

The site uses relative paths throughout, so it works both at the domain root and under a `/gumbicp-coding/` project subpath.

## Design

Technical drawing / blueprint identity: drafting-paper grid, navy ink, cobalt, yellow marker accent. Typefaces are Bricolage Grotesque and IBM Plex Mono.

## Contact

Email: [myslaw@gmx.com](mailto:myslaw@gmx.com) · Poland, working remotely · Polish and English
