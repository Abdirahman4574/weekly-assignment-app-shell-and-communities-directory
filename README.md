# The App Shell and Communities Directory

A React + TypeScript + Vite workspace for the **App Shell and Communities Directory** weekly assignment.

## Assignment checklist

- [x] Organised `apps/web/src` into `core/` (layout, pages, components) and `modules/` (empty for now).
- [x] Added `core/modules.tsx` with the `PlatformModule` interface and feature-flag filtering.
- [x] Added `AppShell` with a header, navigation, enabled-module links, and `<Outlet />`.
- [x] Added a searchable `CommunitiesPage` and reusable `CommunityCard`.
- [x] Added `CommunityPage`, which reads the `:id` route parameter.
- [x] Added `NotFoundPage` and wired routes in `App.tsx`.
- [x] Added tests for the feature-flag filter.

## Project structure

```text
app-shell-communities-directory/
├── apps/
│   └── web/
│       ├── public/
│       ├── src/
│       │   ├── core/
│       │   │   ├── components/
│       │   │   │   ├── CommunityCard.tsx
│       │   │   │   └── community-data.ts
│       │   │   ├── layout/
│       │   │   │   └── AppShell.tsx
│       │   │   ├── pages/
│       │   │   │   ├── CommunitiesPage.tsx
│       │   │   │   ├── CommunityPage.tsx
│       │   │   │   └── NotFoundPage.tsx
│       │   │   ├── modules.test.ts
│       │   │   └── modules.tsx
│       │   ├── modules/                 # Empty until feature modules are added
│       │   ├── App.tsx
│       │   ├── main.tsx
│       │   └── styles.css
│       ├── index.html
│       ├── package.json
│       ├── tsconfig.json
│       └── vite.config.ts
├── package.json
└── README.md
```

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Run locally

From the project root:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Validate the project

```bash
npm run typecheck
npm test
npm run build
```

## Routes

- `/` redirects to `/communities`.
- `/communities` displays the searchable directory.
- `/communities/:id` displays one community using the route parameter.
- Any other path displays the not-found page.

## Feature modules

The `apps/web/src/modules/` directory is intentionally empty for this assignment. Register a module in `apps/web/src/core/modules.tsx` after its implementation and route are ready. A module appears in the shell navigation only when the feature flag named by its `featureFlag` property is set to `true`.

Example environment flags are documented in `apps/web/.env.example`. Copy that file to `apps/web/.env` only when you need to configure local feature flags.

## Community data

The directory currently uses sample data in `apps/web/src/core/components/community-data.ts` so all pages can be explored immediately. Replace that data source with your backend API when the community endpoints are ready. The community detail route already uses the community `id` in the URL.
