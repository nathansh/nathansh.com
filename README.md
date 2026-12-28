# nathansh.com

The personal site of Nathan Shubert-Harbison, senior agentic product engineer in Berlin. Live at [nathansh.com](https://nathansh.com).

## Stack

Next.js 15 (App Router, statically generated), React 19, TypeScript, Sass modules, IBM Plex Sans and IBM Plex Mono through `next/font`, `react-icons`, and Vercel Analytics. Deployed on Vercel.

## How it's built

- **One grid.** Everything sits on a 56px tile, drawn as a hairline grid behind the page. Widths are whole tiles and every height is a multiple of 28px, so section rules land on grid lines in CSS alone, with no layout script. The tokens and breakpoints live in [`app/style/variables.scss`](app/style/variables.scss).
- **Baseline rhythm.** Text sits on a 28px baseline grid over the tiles. Plex puts the baseline at half the line height plus 0.375em, so the `baseline-shift()` function offsets each type style until its baseline lands on a drawn line. Headings with a 56px line use a 56px period, so both of their lines land too.
- **Sections as routes.** Each section has its own path (`/process`, `/history`, `/experience`, `/stack`, `/projects`, and `/contact`), statically generated from [`app/sections.ts`](app/sections.ts). The slug doubles as the element id: a shared link opens at its section, and the URL follows the scroll.
- **Components.** `Containers/` holds the page sections, `Layout/` the shell and section frames, and `UI/` the reusable pieces: chips, the code panel, the avatar, and the like. Components with styles keep them in a colocated Sass module.
- **Motion.** `usePointerDrift` writes the pointer position to CSS custom properties once per frame, not through React state. Touch and reduced motion leave it at rest.
- **Generated assets.** The favicon is the hero's halftone avatar, rendered by [`scripts/favicon.mjs`](scripts/favicon.mjs) with sharp.

## Built with agents

The design was prototyped as standalone HTML in Cursor and Claude Code, then ported into this app, and the site is maintained the same way. [`AGENTS.md`](AGENTS.md) is the voice guide every agent follows when it writes copy for the site: audience, tone, mechanics, and the ordering rules for the tech pills.

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
npm run typecheck
npm run format:check
```

GitHub Actions runs the same checks on every pull request.

## Licence

The code is [MIT licensed](LICENSE). The written copy, photographs, favicon, share image, name, and branding are not: all rights reserved. Company logos belong to their owners.
