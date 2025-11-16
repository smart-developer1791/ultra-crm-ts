# Ultra CRM – React + TypeScript + Vite + Apollo + Tailwind v4

[![React](https://img.shields.io/badge/React-19.2.0-blue?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2.2-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind v4](https://img.shields.io/badge/Tailwind_CSS-4.1.17-38BDF8?logo=tailwind-css)](https://tailwindcss.com/)
[![Apollo GraphQL](https://img.shields.io/badge/Apollo_Client-3.14.0-311C87?logo=apollographql)](https://www.apollographql.com/)
[![Sonner](https://img.shields.io/badge/Sonner-2.0.7-000000?logo=sonner)](https://sonner.emilkowal.ski/)
[![Lucide Icons](https://img.shields.io/badge/Lucide-0.553.0-000000?logo=lucide)](https://lucide.dev/)

**Ultra CRM** — a modern, fast, fully typed CRM interface with:
- **Client-side pagination, search, sorting**
- **Delete with confirmation (sonner toast)**
- **Responsive layout (table on desktop, cards on mobile)**
- **Dark mode**
- **Ready for scaling (GraphQL, Apollo, Zod-ready)**

---

## Live Demo

[https://ultra-crm-ts.vercel.app](https://ultra-crm-ts.vercel.app)

> Data from public GraphQL API: `https://graphqlzero.almansi.me/api`

---

## Features

| Feature | Status |
|---------|--------|
| React 19 + TypeScript | Done |
| Vite 7 + HMR | Done |
| Tailwind CSS v4 (zero-config) | Done |
| Apollo Client + GraphQL | Done |
| Sonner (toasts) | Done |
| Lucide Icons | Done |
| Dark Mode Toggle | Done |
| Responsive (Desktop Table / Mobile Cards) | Done |
| Search + Sort (Name/Email) | Done |
| Pagination | Done |
| Delete with Confirmation | Done |
| ESLint + Type-Checked Rules | Done |
| Aliases (`@components`, `@api`, `@hooks`, `@shared`, `@lib`) | Done |

---

## Project Structure

```text
src/
├── api/                # GraphQL queries
├── components/         # UI components
│   ├── dashboard/      # Dashboard, Table, Cards, etc.
│   └── ui/             # Reusable UI (ConfirmDialog, Spinner)
├── hooks/              # Custom hooks (useUsers)
├── lib/                # Apollo client
├── types/              # Schema types (User, etc.)
├── App.tsx             # Root + Apollo + ToastProvider
└── main.tsx            # Entry point
```

---

## Installation

```bash
git clone https://github.com/smart-developer1791/ultra-crm-ts.git
cd ultra-crm-ts
npm install
npm run dev
```

Open: [http://localhost:5173](http://localhost:5173)

---

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Build production bundle (`dist/`) |
| `npm run preview` | Serve production build locally |
| `npm run lint` | Run ESLint with type-checked rules |

---

## GraphQL API

```ts
// src/lib/apollo.ts
uri: 'https://graphqlzero.almansi.me/api'
```

> **Public test backend** — 10 users

> **Ready to replace with your own GraphQL endpoint**

---


## TODO (Future Releases)

| Task | Status | Plan |
|------|--------|------|
| LocalStorage sync | Pending | Persist deleted users in `localStorage` |
| CSV Export | Pending | `json2csv` on filtered data |
| Mock Edit Modal | Pending | `zod` + `sonner` + `react-hook-form` (no save) |
| Mock Add User | Pending | Mutation simulation + optimistic UI |
| Authentication | Pending | Clerk / Supabase (frontend-only) |
| Unit Tests | Pending | Vitest + React Testing Library |
| E2E Tests | Pending | Playwright |
| **Full CRUD** | Blocked | Requires custom GraphQL backend |
| **Server-side pagination/sorting** | Blocked | Requires backend with `first`, `skip`, `sort` |

---

## Technologies

| Technology | Version | Link |
|------------|---------|------|
| React | 19.2.0 | [react.dev](https://react.dev) |
| TypeScript | 5.9.3 | [typescriptlang.org](https://www.typescriptlang.org) |
| Vite | 7.2.2 | [vitejs.dev](https://vitejs.dev) |
| Tailwind CSS | 4.1.17 | [tailwindcss.com](https://tailwindcss.com) |
| Apollo Client | 3.14.0 | [apollographql.com](https://www.apollographql.com) |
| Sonner | 2.0.7 | [sonner.emilkowal.ski](https://sonner.emilkowal.ski) |
| Lucide | 0.553.0 | [lucide.dev](https://lucide.dev) |
