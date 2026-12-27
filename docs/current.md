# DevTrack — Current Task

> This file always tells you exactly what to work on next. Updated as we progress.

---

## Status

| Field | Value |
|---|---|
| Current task | **1.2 — Project structure & route groups** |
| Task status | NOT STARTED — awaiting your proposed approach |
| Prerequisites | 1.1 (COMPLETED) |
| Difficulty | ●○○ Easy |

**Previous task:** 1.1 Initialize the Next.js project — **COMPLETED** (scaffold, Tailwind v4 wiring, clean page, metadata, TS + lint + dev server all verified).

---

## Task 1.2 — Introduction

### Objective
Decide and create DevTrack's folder structure in the `app/` directory using route groups, private folders, and file colocation — a structure that will hold all routes from Phases 2–5.

### What you need to build
- A planned structure mapping DevTrack's sections (dashboard, learning, projects, notes, etc.) to URLs.
- Route groups `(name)` where routes share a layout or organization.
- Private folders `_name` for non-routable colocated code (components, helpers).
- The actual folders/files created (folders can be empty for now if you want — we'll fill them in later tasks).

### Why we need this
A structure decided early keeps the codebase understandable as it grows, and it's exactly the App Router organization you studied. It also drives the layout hierarchy we'll build in Phase 2 and the URLs in Phase 3.

### Concepts involved
- Route groups `(name)` — organize routes without adding a URL segment, optionally attach a layout.
- Private folders `_name` — excluded from routing; used for colocating components/helpers with a route.
- File colocation — keeping route-specific code next to the route it serves.
- Folder-based URL mapping and root layout wrapping.

### Expected application behaviour
The structure matches the planned URL map: every route folder maps to a URL; route groups do not appear in the URL; private folders are never routable.

### Acceptance criteria
- A documented folder structure is in place (e.g. in `docs/` or `current.md`).
- Every folder is justified: route group vs route segment vs private folder.
- Structure matches the URLs DevTrack will use.

---

## Questions for you — answer these before implementation

This is **Step 2**: I want your proposed approach before any feedback or guidance.

1. **List DevTrack's sections and URLs.** What routes will the app need (dashboard, learning paths, topics, notes, projects, tasks, 404 page)? Write the URL map you expect.
2. **Which folders would be route groups, which are real URL segments, and which are private (`_`) folders?** Explain the reasoning for each.
3. **Where will shared vs route-specific components live?** How do you decide whether a component belongs in a private folder inside a route vs a shared location like `components/`?
4. **What layout hierarchy does your structure imply?** Which folders would get their own `layout.tsx`?
5. **Any uncertainty** about what should be routable or how groups/private folders affect URLs?

---

## After you answer
1. I'll evaluate your structure and point out issues or gaps (Step 3).
2. Then you implement the folders and report back.
3. I'll verify against the acceptance criteria, ask understanding questions, and mark 1.2 COMPLETED.
