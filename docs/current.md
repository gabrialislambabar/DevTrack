# DevTrack — Current Task

> Living file: always tells you exactly what to do next.

---

## Status

| Field | Value |
|---|---|
| **Current task** | **1.2 — Project structure & route groups** |
| **Task status** | IN PROGRESS — hierarchy finalized, create directories next |
| **Prerequisites** | 1.1 — COMPLETED ✅ |
| **Difficulty** | ●○○ Easy |

---

## Done in this pass
- ✅ Comments updated: `/projects/portfolio-website`, `/projects/portfolio-website/tasks`, `/projects/portfolio-website/notes`
- ✅ Tree formatting cleaned; `ProgressBar.tsx` (shared) in `app/_components/`; `ProgressOverview.tsx` in `dashboard/_components/`
- ✅ Decision 4.1: **option (a)** — added `/learning/[slug]/topics` route (`topics/page.tsx`), with `TopicList.tsx` moved under `topics/_components/`

---

## 📝 Remaining To-Do List

### Part B — Create the directories
- [ ] Create the folder tree in `app/` per `docs/folder-hierarichy.md` (empty folders are fine; no layouts/pages yet; keep existing `app/page.tsx`)
- [ ] `_components/` folders: create now or when first component is added

### Part C — Report back
- [ ] Report when directories exist; I'll verify acceptance criteria and mark 1.2 COMPLETED

---

## ✅ Acceptance Criteria (Task 1.2)

- Documented structure in `docs/folder-hierarichy.md` matches DevTrack's URLs.
- Every folder justified: route group, route segment, or private folder.
- Dynamic segments consistent: `[slug]` for paths/projects, `[topicSlug]` for topics.
- Folders created in `app/`.

---

## Next after 1.2
Task **1.3 — Domain data models** (TypeScript types). Still Phase 1 — Phase 2 begins after 1.5.
