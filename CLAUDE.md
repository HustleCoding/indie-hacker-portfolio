# CLAUDE.md — AI Assistant Guide

This file provides a comprehensive guide for AI assistants working in this repository. It covers the codebase structure, conventions, development workflow, and key patterns to follow when making changes.

---

## Project Overview

**Indie Hacker Portfolio** — a minimal, single-page portfolio site for a product engineer/indie hacker. Built with Next.js App Router and Tailwind CSS. Designed around a monospace/brutalist aesthetic.

- **Owner:** Florin (GitHub: HustleCoding)
- **Live site:** Deployed on Vercel
- **Origin:** Scaffolded via [v0.app](https://v0.app), then customized
- **Package manager:** `pnpm` (always use pnpm, never npm or yarn)

---

## Directory Structure

```
indie-hacker-portfolio/
├── app/                        # Next.js App Router
│   ├── api/
│   │   └── github/route.ts     # GitHub GraphQL API route
│   ├── globals.css             # Global Tailwind CSS + theme variables
│   ├── layout.tsx              # Root layout (fonts, metadata, analytics)
│   └── page.tsx                # Home page — primary entry point
├── components/                 # Reusable React components (kebab-case)
│   ├── agent-footer.tsx        # Footer: social links + "Copy for AI" button
│   ├── github-contributions.tsx# GitHub heatmap (client component)
│   ├── shipping-log.tsx        # Projects table (server component)
│   ├── status-badge.tsx        # Pulsing "Building" badge
│   └── theme-provider.tsx      # next-themes wrapper
├── lib/
│   └── utils.ts                # cn() helper (clsx + tailwind-merge)
├── public/                     # Static assets
│   ├── llms.txt                # Machine-readable profile for AI agents
│   ├── florin-profile.png      # Profile image used for favicon/OG
│   ├── apple-icon.png
│   └── icon.svg / icon-*.png  # Favicon variants
├── styles/
│   └── globals.css             # Legacy — not actively used
├── .env.example                # Required environment variables template
├── AGENTS.md                   # Brief conventions reference
├── CLAUDE.md                   # This file
├── README.md                   # Human-facing setup & customization guide
├── components.json             # Shadcn/ui config
├── next.config.mjs             # Next.js config
├── package.json
├── pnpm-lock.yaml
├── postcss.config.mjs
└── tsconfig.json
```

---

## Development Commands

Always use `pnpm`. The lockfile is `pnpm-lock.yaml`.

| Command | Purpose |
|---|---|
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start dev server at `http://localhost:3000` |
| `pnpm build` | Create production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint (note: ESLint may not be fully configured) |

**Validation workflow** (no test suite exists):
1. Run `pnpm dev` and visually verify changes
2. Run `pnpm build` to confirm no build errors
3. Check all routes and UI interactions manually

---

## Key Files — What They Do

### `app/page.tsx`
The entire homepage. To change the owner's name, bio, or toolkit section, edit here. Composes `ShippingLog`, `GithubContributions`, `StatusBadge`, and `AgentFooter`.

### `components/shipping-log.tsx`
Hardcoded project list rendered as a table. Each project entry has:
```ts
{
  name: string;
  url: string;
  description: string;
  status: "active" | "open-source" | "wip" | "sold";
  year: number;
  links?: { label: string; url: string }[];
  highlight?: boolean;
}
```
To add/edit/remove projects, update the `projects` array at the top of this file. Do not change the component's rendering logic unless the data shape changes.

### `app/api/github/route.ts`
GET `/api/github?username={username}` — fetches GitHub contribution data via GraphQL.
- Requires `GITHUB_TOKEN` env variable (classic Personal Access Token, `read:user` scope)
- Returns `{ totalContributions, weeks: [{ days: [{ date, count, level }] }] }`
- `level` is a numeric 0–4 mapping from GitHub's `NONE/FIRST_QUARTILE/…/FOURTH_QUARTILE`

### `components/github-contributions.tsx`
Client component (`"use client"`). Calls `/api/github` on mount, renders a contribution heatmap. Shows the last 30 weeks. Handles loading, error, and empty states.

### `components/agent-footer.tsx`
Client component. Contains:
- Social links (GitHub, X/Twitter, email)
- Link to `/llms.txt`
- "Copy for AI" button — fetches `llms.txt` and writes to clipboard

### `public/llms.txt`
Plain-text profile intended for AI agents and LLM context windows. Update this file whenever the owner's projects, stack, or contact info changes. It is referenced by the "Copy for AI" button.

### `app/layout.tsx`
Sets up:
- IBM Plex Mono font (Google Fonts)
- SEO metadata (title, description, Open Graph, Twitter card)
- Favicon configuration
- Vercel Analytics (`<Analytics />`)

### `lib/utils.ts`
Exports `cn(...inputs)` — combines `clsx` and `tailwind-merge`. Use it for all conditional className composition throughout the codebase.

---

## Coding Conventions

### TypeScript & React
- All files use TypeScript. Avoid `any`; define interfaces for data shapes.
- Use **named exports** for components: `export function ComponentName() {}`
- Use **default exports** for App Router files: `app/page.tsx`, `app/layout.tsx`
- Prefer server components (no `"use client"`) unless interactivity or browser APIs are needed.
- Client components that require `"use client"` are currently: `agent-footer.tsx`, `github-contributions.tsx`, `theme-provider.tsx`

### File & Folder Naming
- Component files: **kebab-case** (`shipping-log.tsx`, `status-badge.tsx`)
- Component names: **PascalCase** (`ShippingLog`, `StatusBadge`)
- App Router files follow Next.js conventions: `page.tsx`, `layout.tsx`, `route.ts`

### Imports
- Use path aliases defined in `tsconfig.json`:
  ```ts
  import { cn } from "@/lib/utils"
  import { StatusBadge } from "@/components/status-badge"
  ```
- Never use relative paths like `../../components/...`

### Indentation & Formatting
- **2 spaces** for indentation
- Avoid reformatting code that you are not directly changing

### Styling
- Use **Tailwind CSS utility classes** for all styling
- Use `cn()` from `@/lib/utils` for conditional or merged class names
- Custom design tokens live in `app/globals.css` under `@theme { ... }`
- The design system uses **CSS custom properties** for theming (light/dark mode)
- No border radius (`--radius: 0`) — brutalist aesthetic, do not add rounded corners
- Primary font is IBM Plex Mono throughout — keep the monospace look

### Color / Theme System
CSS variables are defined in `app/globals.css`. Key tokens:
- `--background`, `--foreground` — page background/text
- `--muted`, `--muted-foreground` — secondary text, subdued UI
- `--border` — border color
- Dark mode overrides are in `.dark { ... }` block

---

## Architecture Patterns

### Server vs. Client Components
| Component | Type | Why |
|---|---|---|
| `page.tsx` | Server | Static page shell |
| `layout.tsx` | Server | Metadata + providers |
| `ShippingLog` | Server | Static data, no interactivity |
| `StatusBadge` | Server | Pure display |
| `GithubContributions` | Client | Fetches data on mount, uses useState |
| `AgentFooter` | Client | Clipboard API, useState for copy feedback |
| `ThemeProvider` | Client | next-themes requires client context |

### API Routes
Only one API route exists: `app/api/github/route.ts`. It is a Next.js Route Handler (App Router). To add new API endpoints, create `app/api/<name>/route.ts` and export named HTTP method handlers (`GET`, `POST`, etc.).

### No State Management Library
State is local (`useState`). There is no Redux, Zustand, or React Context used beyond `ThemeProvider`. Keep additions simple and local.

### No Form/Chart/Icon Usage Currently
`react-hook-form`, `zod`, `recharts`, `lucide-react`, and most Radix UI components are installed but not actively used — they came from the v0.app scaffold. Do not remove them from `package.json`, but do not add unnecessary complexity by using them without a clear need.

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GITHUB_TOKEN` | Yes (for heatmap) | GitHub Personal Access Token (classic), `read:user` scope |

- Store locally in `.env.local` (not committed — listed in `.gitignore`)
- Use `.env.example` as the template
- On Vercel: add via the Environment Variables UI in project settings
- The GitHub heatmap degrades gracefully if the token is missing (shows an error message in the UI)

---

## Commit & PR Guidelines

Follow [Conventional Commits](https://www.conventionalcommits.org/):
- `feat: add new project to shipping log`
- `fix: correct GitHub API error handling`
- `chore: update dependencies`
- `docs: update llms.txt with new project`
- `style: adjust spacing on mobile footer`

**PR descriptions should include:**
- What changed and why
- Screenshots for any UI changes
- Note if the change originated from a v0.app prompt

---

## Customization Cheat Sheet

| What to change | Where |
|---|---|
| Name, bio, toolkit section | `app/page.tsx` |
| Projects list | `components/shipping-log.tsx` (edit `projects` array) |
| Social links / contact | `components/agent-footer.tsx` + `public/llms.txt` |
| Status badge text | `components/status-badge.tsx` |
| AI-readable profile | `public/llms.txt` |
| SEO metadata, OG image | `app/layout.tsx` |
| Favicon | `public/` + `app/layout.tsx` `icons` config |
| GitHub username for heatmap | `app/page.tsx` (prop passed to `GithubContributions`) |
| Global styles / color tokens | `app/globals.css` |

---

## Security Notes

- **Never commit secrets.** The only secret this project uses is `GITHUB_TOKEN`.
- Use `.env.local` locally; never commit it.
- The `GITHUB_TOKEN` is read server-side only (in `app/api/github/route.ts`). It is never exposed to the client.
- `next.config.mjs` sets `ignoreBuildErrors: true` and `unoptimized: true` for images — acceptable for this project size, but note it if debugging build issues.

---

## Tech Stack Summary

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Font | IBM Plex Mono (Google Fonts) |
| Theming | next-themes |
| Analytics | Vercel Analytics |
| Component library | Radix UI (installed, minimal use) |
| Package manager | pnpm |
| Deployment | Vercel |
