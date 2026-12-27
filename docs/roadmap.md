# DevTrack — Master Roadmap

> Living document. Updated as tasks are added, revised, or removed (with reasons).
> Status is tracked in the **Master Checklist** at the bottom of this file.

---

## Scope

DevTrack is a personal learning and project management platform for developers. It helps a developer organize learning paths, track topics, keep notes, manage personal projects and monitor progress.

**Core modules:** Dashboard · Learning Paths · Topics & Lessons · Learning Notes · Personal Projects · Project Tasks · Progress Tracking.

---

## Technology Strategy

| Stage | Stack |
|---|---|
| Initial | Next.js (App Router), React, TypeScript, Tailwind CSS, static mock data |
| Intermediate | React state & event handling, forms & validation, browser persistence, advanced routing & error handling |
| Backend | Node.js, Express, middleware, controllers, REST APIs |
| Database | MongoDB, Mongoose |

**Explicitly out of scope for now:** Redux/RTK Query, authentication libraries, advanced state management, deployment until the final phase. Each new concept is taught immediately before it becomes necessary — never as an up-front course.

---

## Status Legend

`NOT STARTED · IN PROGRESS · NEEDS REVISION · COMPLETED`

Difficulty legend: `●○○ Easy · ●●○ Medium · ●●● Challenging`

---

## Knowledge Baseline

**Rely on:** Next.js App Router fundamentals (routing → global error handling), basic TypeScript, basic React components, basic backend server + middleware theory.

**Do not assume yet:** advanced React state/hooks/Context, TypeScript beyond basics, forms & validation, browser persistence, REST API architecture, controllers, database design, Mongoose, testing, deployment.

---

## Phases

### Phase 1 — Project Foundation
| ID | Task | What you build | Prereqs | Diff | Status |
|---|---|---|---|---|---|
| 1.1 | Initialize the Next.js project | Scaffold with TypeScript + Tailwind, clean default page | — | ●○○ | NOT STARTED |
| 1.2 | Project structure & route groups | Organize folders with private folders, route groups, file colocation | 1.1 | ●○○ | NOT STARTED |
| 1.3 | Domain data models | TypeScript types for LearningPath, Topic, Note, Project, Task, Progress | 1.1 | ●●○ | NOT STARTED |
| 1.4 | Static mock dataset | One `lib/data.ts` module with realistic DevTrack data | 1.3 | ●●○ | NOT STARTED |
| 1.5 | UI foundations | Reusable `Button`, `Card`, `Badge`, `PageHeader` primitives | 1.1 | ●●○ | NOT STARTED |

### Phase 2 — Application Layout and Navigation
| ID | Task | What you build | Prereqs | Diff | Status |
|---|---|---|---|---|---|
| 2.1 | Root layout & app shell | Persistent sidebar/header around all pages | 1.5 | ●●○ | NOT STARTED |
| 2.2 | Navigation & active links | `Link`-based nav with active-state highlighting | 2.1 | ●●○ | NOT STARTED |
| 2.3 | Route groups for layout control | Split shell layout from content-only sections | 2.1 | ●●○ | NOT STARTED |
| 2.4 | Metadata & page templates | Per-page titles + a `template.tsx` page transition | 2.1 | ●●○ | NOT STARTED |
| 2.5 | Dashboard page (static) | Cards showing mock counts and recent items | 2.1, 1.4 | ●●○ | NOT STARTED |

### Phase 3 — Learning Paths
| ID | Task | What you build | Prereqs | Diff | Status |
|---|---|---|---|---|---|
| 3.1 | Learning paths list page | `/learning` listing all paths from mock data | 2.2 | ●○○ | NOT STARTED |
| 3.2 | Learning path card | Reusable card linking to each path | 3.1 | ●○○ | NOT STARTED |
| 3.3 | Dynamic learning path page | `/learning/[slug]` reading `params` | 3.2 | ●●○ | NOT STARTED |
| 3.4 | Not-found for bad slugs | `notFound()` + styled `not-found.tsx` | 3.3 | ●●○ | NOT STARTED |
| 3.5 | Static generation of paths | `generateStaticParams` so paths pre-render | 3.3 | ●●● | NOT STARTED |

### Phase 4 — Topic Management
| ID | Task | What you build | Prereqs | Diff | Status |
|---|---|---|---|---|---|
| 4.1 | Topic list inside a path | `/learning/[slug]/topics` | 3.3 | ●●○ | NOT STARTED |
| 4.2 | Topic detail (nested dynamic route) | `/learning/[slug]/topics/[topicSlug]` | 4.1 | ●●○ | NOT STARTED |
| 4.3 | Learning notes on a topic | Display notes with catch-all support (`...segments`) | 4.2 | ●●○ | NOT STARTED |
| 4.4 | Topic progress display | Show completed vs remaining from mock data | 4.2 | ●●○ | NOT STARTED |

### Phase 5 — Project Management
| ID | Task | What you build | Prereqs | Diff | Status |
|---|---|---|---|---|---|
| 5.1 | Projects list page | `/projects` from mock data | 3.1 | ●○○ | NOT STARTED |
| 5.2 | Project detail page | `/projects/[slug]` | 5.1 | ●●○ | NOT STARTED |
| 5.3 | Project tasks view | `/projects/[slug]/tasks` | 5.2 | ●●○ | NOT STARTED |
| 5.4 | Project notes view | Notes inside a project, reusing the note component | 5.2 | ●●○ | NOT STARTED |

### Phase 6 — Search and Organization
| ID | Task | What you build | Prereqs | Diff | Status |
|---|---|---|---|---|---|
| 6.1 | Query-string search | Search inputs driven by `searchParams` | 5.2 | ●●○ | NOT STARTED |
| 6.2 | Tag / status filtering | Filter lists via URL params | 6.1 | ●●○ | NOT STARTED |
| 6.3 | Sorting options | Sort by name/date/progress via URL | 6.1 | ●●○ | NOT STARTED |
| 6.4 | Programmatic navigation | `useRouter` for clearing filters / jumping to results | 6.2 | ●●○ | NOT STARTED |

### Phase 7 — Advanced Next.js Routing
| ID | Task | What you build | Prereqs | Diff | Status |
|---|---|---|---|---|---|
| 7.1 | Catch-all notes archive | `/notes/[...slug]` with nested segments | 4.3 | ●●● | NOT STARTED |
| 7.2 | Multiple root layouts | A focused "reader" area with its own root layout | 2.3 | ●●● | NOT STARTED |
| 7.3 | Route groups cleanup | Organize features into route groups with shared layouts | 7.2 | ●●○ | NOT STARTED |
| 7.4 | Nav architecture review | Refactor nav to scale across sections | 7.3 | ●●○ | NOT STARTED |

### Phase 8 — Loading and Error Management
| ID | Task | What you build | Prereqs | Diff | Status |
|---|---|---|---|---|---|
| 8.1 | Loading UI & skeletons | `loading.tsx` + skeleton components per route | 7.3 | ●●○ | NOT STARTED |
| 8.2 | Recoverable segment errors | `error.tsx` with `reset()` | 8.1 | ●●○ | NOT STARTED |
| 8.3 | Nested & layout error boundaries | Scoped error handling for specific sections | 8.2 | ●●● | NOT STARTED |
| 8.4 | Global error handling | `global-error.tsx` | 8.3 | ●●○ | NOT STARTED |

### Phase 9 — Data Persistence
| ID | Task | What you build | Prereqs | Diff | Status |
|---|---|---|---|---|---|
| 9.1 | React state fundamentals | `useState`, events, controlled components (taught here) | 8.4 | ●●○ | NOT STARTED |
| 9.2 | Forms & validation | Add/edit topic and task forms | 9.1 | ●●○ | NOT STARTED |
| 9.3 | Browser persistence | Persist progress/notes with `localStorage` | 9.2 | ●●● | NOT STARTED |
| 9.4 | Mark topics complete | Toggle completion and live progress updates | 9.3 | ●●○ | NOT STARTED |
| 9.5 | Notes CRUD in browser | Create/edit/delete notes locally | 9.3 | ●●○ | NOT STARTED |

### Phase 10 — Backend Development
| ID | Task | What you build | Prereqs | Diff | Status |
|---|---|---|---|---|---|
| 10.1 | Express server basics | Node + Express skeleton with one route (taught) | 9.5 | ●●○ | NOT STARTED |
| 10.2 | Middleware | Logging, JSON parsing, error-handling middleware | 10.1 | ●●○ | NOT STARTED |
| 10.3 | Routers & controllers | Split routes from controller logic | 10.2 | ●●○ | NOT STARTED |
| 10.4 | REST API design | Full CRUD endpoints for DevTrack resources | 10.3 | ●●● | NOT STARTED |
| 10.5 | Connect frontend → API | `fetch` from Next.js to Express, CORS | 10.4 | ●●● | NOT STARTED |

### Phase 11 — MongoDB Integration
| ID | Task | What you build | Prereqs | Diff | Status |
|---|---|---|---|---|---|
| 11.1 | MongoDB & Mongoose setup | Connection, `.env`, first model | 10.5 | ●●○ | NOT STARTED |
| 11.2 | Schemas & relationships | Topic↔Path, Task↔Project references | 11.1 | ●●● | NOT STARTED |
| 11.3 | CRUD against the DB | Replace in-memory data in controllers | 11.2 | ●●● | NOT STARTED |
| 11.4 | Replace mock data in frontend | Frontend reads live data | 11.3 | ●●● | NOT STARTED |
| 11.5 | Validation & error responses | Consistent API errors & input validation | 11.3 | ●●○ | NOT STARTED |

### Phase 12 — Testing, Deployment and Portfolio
| ID | Task | What you build | Prereqs | Diff | Status |
|---|---|---|---|---|---|
| 12.1 | Testing fundamentals | Unit test a pure utility (taught) | 11.5 | ●●○ | NOT STARTED |
| 12.2 | Component & API tests | Test key components and endpoints | 12.1 | ●●● | NOT STARTED |
| 12.3 | Environment configuration | Dev/prod env vars for both apps | 11.5 | ●●○ | NOT STARTED |
| 12.4 | Deployment | Vercel (frontend), Render/Railway (API), Atlas (DB) | 12.2 | ●●● | NOT STARTED |
| 12.5 | README & portfolio write-up | Architecture, decisions, demo link, screenshots | 12.4 | ●●○ | NOT STARTED |

---

## Phase 1 — Detailed Tasks

### 1.1 Initialize the Next.js project
- **Description:** Scaffold DevTrack with `create-next-app` (TypeScript, Tailwind, App Router), clear the boilerplate page, and run it locally.
- **Why:** Every later task depends on a working, clean baseline. Getting tooling right now prevents confusing errors later.
- **Concepts:** Next.js App Router project structure, TypeScript config, Tailwind config, dev server.
- **Prerequisites:** None.
- **Expected result:** `npm run dev` shows a blank/starter page with no boilerplate clutter.
- **Acceptance criteria:** Project runs without errors; TypeScript and Tailwind are active (you can apply a Tailwind class and see it work); you can explain what `app/page.tsx` and `app/layout.tsx` do.
- **Difficulty:** ●○○

### 1.2 Project structure & route groups
- **Description:** Design DevTrack's folder layout using route groups, private folders, and file colocation.
- **Why:** A structure decided early keeps the codebase understandable as it grows — and this is the App Router organization you studied.
- **Concepts:** Route groups `(name)`, private folders `_name`, file colocation, layout organization.
- **Prerequisites:** 1.1.
- **Expected result:** A documented folder structure for the routes built in Phases 2–5.
- **Acceptance criteria:** You can explain why each folder is a route group vs private folder; structure matches the planned URLs.
- **Difficulty:** ●○○

### 1.3 Domain data models
- **Description:** Define TypeScript types/interfaces for the core DevTrack entities.
- **Why:** Types are the contract the whole app (and later the API) shares; getting them right now saves rework.
- **Concepts:** TypeScript interfaces, union types, `id`/`slug` patterns, relationships (`Topic` belongs to a `LearningPath`, `Task` belongs to a `Project`), progress fields.
- **Prerequisites:** 1.1.
- **Expected result:** A `types/` module describing at least LearningPath, Topic, Note, Project, Task.
- **Acceptance criteria:** Types compile; each entity has a clear identifier and relationship field; you can explain why `slug` is separate from `id`.
- **Difficulty:** ●●○

### 1.4 Static mock dataset
- **Description:** Write a `lib/data.ts` exporting realistic DevTrack sample data (a Next.js path with topics, a Portfolio Website project with tasks, some notes).
- **Why:** Static data lets us build and test the entire frontend before any backend exists.
- **Concepts:** Typed data exports, data relationships, data access helpers (e.g., `getLearningPaths()`).
- **Prerequisites:** 1.3.
- **Expected result:** Pages can import and render the mock data; helper functions return the right items.
- **Acceptance criteria:** Data is fully typed; helpers for list + single-lookup by slug exist; you can identify where mock data will later be replaced by API calls.
- **Difficulty:** ●●○

### 1.5 UI foundations
- **Description:** Build a small set of reusable presentational components (Button, Card, Badge, PageHeader) using Tailwind.
- **Why:** Consistent primitives prevent copy-paste UI and make later pages fast to assemble.
- **Concepts:** React components with props, TypeScript prop types, Tailwind utility classes, component composition.
- **Prerequisites:** 1.1.
- **Expected result:** A `components/ui/` folder with reusable components you can render in isolation.
- **Acceptance criteria:** Each component accepts typed props; you reuse them across at least one demo page without duplication; you can explain why these are separate from page components.
- **Difficulty:** ●●○

---

## What You'll Learn in Milestone 1

- A running, clean Next.js + TypeScript + Tailwind app.
- A project structure you understand and can defend.
- A typed model of DevTrack's domain and a mock dataset to build on.
- Reusable UI primitives — your first component library.

Concepts practiced: App Router organization, route groups/private folders, TypeScript modeling & relationships, typed data access, props-driven components.

---

## Final Learning Objective

By completing DevTrack you should be able to independently:
- Build a Next.js App Router application.
- Organize a project structure.
- Create reusable React components.
- Implement nested and dynamic routing.
- Manage navigation and URL parameters.
- Implement interactive features.
- Handle loading, errors and missing routes.
- Build a basic Express backend, understand middleware and controllers.
- Connect a database and implement CRUD operations.
- Deploy and document an application.
- Explain your technical decisions in a software engineering interview.
