# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Next.js 16** website for **TWGAME**, a Minecraft multiplayer server (`play.twilightcraft.net`). The site provides real-time server status, player statistics, account binding, and server information pages. The entire site is in **Chinese (Simplified)**.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 with custom dark mode
- **Charts:** Recharts for player history visualization
- **API:** External FastAPI backend (proxied through Next.js API routes)

## Development Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

### Frontend Structure
- `app/` - Next.js App Router pages and API routes
- `lib/api.ts` - `ApiClient` class wrapping all FastAPI backend calls
- `app/components/` - Shared React components (Navigation, LiveStats, AccountBindingModal)
- API URL: `process.env.NEXT_PUBLIC_API_URL || 'http://119.91.5.67:8010'`

### API Routes (Next.js → FastAPI proxies)
| Route | Purpose |
|-------|---------|
| `GET /api/navigation` | Fetch navigation menu items |
| `GET /api/servers` | Get server status (players, TPS, memory) |
| `GET /api/player-stats` | Get player history (24h/7d) |

### Key Components
- `LiveStats.tsx` - Real-time server dashboard with Recharts AreaChart, 30s auto-refresh
- `Navigation.tsx` - Header with dynamic menu from API, theme toggle (dark mode persists to localStorage)
- `AccountBindingModal.tsx` - Two-step account binding flow (stub: shows "开发中" alert)

### Dark Mode
Uses Tailwind CSS v4 `@theme` directive with CSS custom properties. Theme stored in `localStorage` under `'theme'` key. Supported selectors: `html.dark` and `html[data-theme="dark"]`.

## Pages

| Path | Description |
|------|-------------|
| `/` | Home page with welcome banner and LiveStats |
| `/guide` | New player guide with installation steps |
| `/features` | Server features (placeholder - shows "建设中") |
| `/legal` | Terms of Service, Privacy Policy, Minor Protection |
| `/admin/navigation` | CRUD admin panel for navigation menu items |

## Backend Integration

The FastAPI backend runs separately and provides real data:
- Server status (player count, TPS, uptime, memory)
- Navigation menu items (stored in database)
- Player statistics over time

No authentication is implemented in the frontend for admin routes.
