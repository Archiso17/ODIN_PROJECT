# kunwarbikash.com.np

Personal site for **Bikash Kunwar** — systems administrator and DevOps engineer, Kathmandu.

Built with **Next.js 16 (App Router)** and TypeScript. Styling is one hand-written
stylesheet — no CSS framework, no component library. Deployed on Vercel.

## Stack

| Piece | Choice |
| --- | --- |
| Framework | Next.js 16, App Router, React 19 |
| Language | TypeScript (strict) |
| Styling | `app/globals.css` — plain CSS with custom properties |
| Fonts | `next/font` (Inter, JetBrains Mono) — self-hosted, no third-party requests |
| Hosting | Vercel |

## Structure

```
app/
  layout.tsx      html shell, fonts, metadata, JSON-LD, nav + footer
  page.tsx        composes the seven sections
  globals.css     all styling
  icon.svg        favicon
  robots.ts       /robots.txt
  sitemap.ts      /sitemap.xml
components/
  hero, about, skills, projects, approach, notes-cta, contact, footer   server components
  nav.tsx         client: scroll-spy
  reveal-observer.tsx  client: IntersectionObserver for the .reveal animation
  icons.tsx       inline SVG icon set
lib/
  content.ts      every piece of copy, typed — edit text here, not in JSX
```

## Local development

```powershell
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Editing content

All copy — stats, skill groups, projects, approach steps, links — lives in
`lib/content.ts`. Colours and spacing are custom properties at the top of
`app/globals.css`.

## Deploy

Vercel builds on every push to the production branch. No environment variables,
no server-side code — every route is statically prerendered.
