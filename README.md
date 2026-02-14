# VideoAgent Studio

A read-only film production dashboard for managing AI-generated video scenes, shots, and assets. Built with **Next.js 16**, **React 19**, **Tailwind CSS**, and **shadcn/ui**.

![status](https://img.shields.io/badge/status-alpha-orange)

---

## Overview

VideoAgent Studio is a visual production control panel designed for AI-driven film production workflows. It provides a centralized view of:

- **Scenes** — Organized by acts, each containing a screenplay excerpt, shots, asset bindings, and rendered video outputs
- **Shots** — Individual camera setups within a scene, with versioned prompts, `@image` token bindings to assets, and dependency tracking between shots
- **Assets** — Characters, props, and environments used across the production, with cross-reference tracking
- **Outputs** — Rendered video outputs per shot with metadata (seed, duration, status, notes) and in-app preview

### Key Features

| Feature | Description |
|---|---|
| **Scene Browser** | Paginated sidebar with search, grouped by act, showing thumbnails and status badges |
| **Shot Management** | Expandable shot rows with full prompt display, `@image` token highlighting, asset bindings |
| **Prompt Versioning** | Multiple prompt versions per shot with active version indicator |
| **Dependency Graph** | Shot-to-shot dependency modes: `none`, `previous_shot`, `specific_shot`, `specific_video` |
| **Asset Gallery** | Grid view with sort (usage / alpha / type / recent) and search |
| **Asset Detail** | Cross-reference view showing which scenes and shots use each asset |
| **Video Preview** | Modal video player with metadata (duration, seed, created date, notes) |
| **Dark Theme** | Full dark mode with neutral palette and accent colors |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack dev) |
| UI Library | [React 19](https://react.dev/) |
| Component Kit | [shadcn/ui](https://ui.shadcn.com/) (50+ components) |
| Primitives | [Radix UI](https://www.radix-ui.com/) |
| Styling | [Tailwind CSS 3.4](https://tailwindcss.com/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Fonts | [Geist](https://vercel.com/font) (Sans + Mono) |
| Package Manager | [pnpm](https://pnpm.io/) |

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **pnpm** ≥ 8 (`npm install -g pnpm`)

### Install & Run

```bash
# Install dependencies
pnpm install

# Start dev server (Turbopack)
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) — the root page redirects to `/dashboard`.

---

## Project Structure

```
videoagent_studio/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout (Geist fonts, dark mode)
│   ├── page.tsx                # Root → redirects to /dashboard
│   ├── globals.css             # Tailwind base + CSS variables
│   ├── dashboard/
│   │   └── page.tsx            # Main dashboard (server component)
│   └── assets/
│       ├── page.tsx            # Asset gallery page
│       └── [asset_id]/
│           └── page.tsx        # Individual asset detail
│
├── components/                 # React components
│   ├── dashboard.tsx           # Dashboard shell (sidebar + detail)
│   ├── scene-sidebar.tsx       # Scene list sidebar (search, pagination)
│   ├── scene-detail.tsx        # Scene detail view (tabs, shots, outputs)
│   ├── project-header.tsx      # Top navigation bar
│   ├── asset-gallery.tsx       # Asset grid with sort/filter
│   ├── asset-detail.tsx        # Individual asset view
│   ├── theme-provider.tsx      # Theme context
│   ├── tabs/                   # Tab-specific components
│   │   ├── script-tab.tsx
│   │   ├── prompt-tab.tsx
│   │   ├── assets-tab.tsx
│   │   ├── dependencies-tab.tsx
│   │   └── outputs-tab.tsx
│   └── ui/                     # shadcn/ui primitives (50+ files)
│
├── lib/                        # Shared utilities
│   ├── types.ts                # TypeScript interfaces (Project, Scene, Shot, Asset, etc.)
│   ├── data.ts                 # Data layer (currently hardcoded mock data)
│   └── utils.ts                # cn() utility for class merging
│
├── data/                       # Static data files
│   ├── project.json            # Project metadata
│   ├── assets/                 # Asset definitions
│   ├── scenes/                 # Scene JSON files
│   └── outputs/                # Output metadata per scene
│
├── hooks/                      # Custom React hooks
│   ├── use-mobile.tsx
│   └── use-toast.ts
│
├── styles/
│   └── globals.css             # Additional global styles
│
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.mjs
└── components.json             # shadcn/ui configuration
```

---

## Data Model

```mermaid
erDiagram
    PROJECT ||--o{ ACT : contains
    PROJECT ||--o{ SCENE : "scene_order"
    SCENE ||--o{ SHOT : contains
    SHOT ||--o{ ASSET_BINDING : has
    SHOT ||--o{ SHOT_OUTPUT : produces
    SHOT ||--o| SHOT : "depends_on"
    ASSET_BINDING }o--|| ASSET : references

    PROJECT {
        string title
        string[] scene_order
    }
    SCENE {
        string id
        string act
        string title
        enum status
        string script_raw
        string cover_thumbnail
    }
    SHOT {
        string id
        string title
        object prompt
        object depends_on
    }
    ASSET {
        string id
        enum type
        string name
        string thumb
        string description
    }
    SHOT_OUTPUT {
        string id
        string thumbnail
        string video
        enum status
        number duration_sec
        string seed
    }
```

---

## Routes

| Path | Description |
|---|---|
| `/` | Redirects to `/dashboard` |
| `/dashboard` | Main scene browser with sidebar and detail view |
| `/dashboard?scene=S01&shot=S01-01` | Deep link to specific scene/shot |
| `/assets` | Asset gallery with search and sorting |
| `/assets/:asset_id` | Individual asset detail with usage cross-references |

---

## License

Private — All rights reserved.