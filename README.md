# BigMan Trading — one-page site

Next.js 15 static export. No server, no database: `npm run build` writes a plain folder of files.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # writes ./out
```

`out/` is the whole site. Point any static host at it (Vercel, Netlify, Cloudflare Pages, S3,
nginx) with no build step beyond `npm run build`.

## Where things are

| Path | What it is |
|---|---|
| `app/layout.jsx` | the head, the brand `:root`, the opening loader |
| `app/page.jsx` | the page: nav, hero, the seven sections, the footer |
| `public/page.css` | the palette and the little CSS that sits inside a visual |
| `public/assets/` | the design kit (system, motion, layout, moments, diagrams, icons) |
| `public/assets/iso/case-*.svg` | the four figures of the BigMan case, one per trade line |
| `public/assets/img/` | the photographs |
| `tools/build-cube.mjs` | rebuilds the four case figures (`node tools/build-cube.mjs`) |
| `PLAN.md` | the page plan: kind, palette, hero, moments, screen table |

## Before it goes live

1. **The domain.** Uncomment the `canonical` line in `app/layout.jsx` and set it.
2. **The share image.** `public/share.jpg` is the card picture for a shared link.
3. **The form.** It posts to `mailto:contact@bigman.biz`. Put a form service's address in
   `data-endpoint` on the `<form>` in `app/page.jsx` and the page will send and confirm in place.
4. **Photographs.** Four frames are stand-ins; see the handover notes for which to replace.
