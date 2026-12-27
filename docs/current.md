# DevTrack — Current Task

> Living file: always tells you exactly what to do next.

---

## Status

| Field | Value |
|---|---|
| **Current task** | **1.3 — Domain data models** |
| **Task status** | NOT STARTED — awaiting your proposed approach |
| **Prerequisites** | 1.1 ✅, 1.2 ✅ |
| **Difficulty** | ●●○ Medium |

**Completed:** 1.1 (Initialize project) ✅ · 1.2 (Folder structure & route groups) ✅

---

## Task 1.3 — Introduction

### Objective
Define the TypeScript types that describe DevTrack's core entities — the data contract for the whole app and (later) the API.

### What you need to build
- A `types/` module with TypeScript interfaces for:
  - `LearningPath` — a learning track (e.g. Next.js, Linux)
  - `Topic` — a topic inside a path (e.g. Routing)
  - `Note` — a learning or project note
  - `Project` — a personal project (e.g. Portfolio Website)
  - `Task` — a task inside a project
  - Progress representation (completion/status)
- Each entity: an identifier (`id`, `slug` where URL-facing), relationship fields, and meaningful fields (`title`, `description`, `status`, dates, etc.)

### Why we need this
Types are the contract every later task shares: mock data (1.4), components (1.5), pages (Phase 2–5), and eventually the API/database models. Getting the entity shapes right now prevents rework.

### Concepts involved
- TypeScript interfaces / type aliases.
- String literal union types (e.g. `"not-started" | "in-progress" | "completed"`).
- `id` vs `slug` — identity vs URL-friendly identifier.
- Relationships between entities (which entity references which, and by what key).
- Optional fields (`?`) and readability.

### Expected result
A `types/` module that compiles and accurately models DevTrack's data with relationships and progress states.

### Acceptance criteria
- Types compile (`npx tsc --noEmit` clean).
- Each entity has a clear identifier and relationship field(s).
- You can explain why `slug` is separate from `id`.
- Progress/status is typed (not a bare untyped string).

---

## Questions for you — answer before implementation (Step 2)

Answer in your own words so I can see what you understand:

1. **Which fields does each entity need?** Sketch `LearningPath`, `Topic`, `Note`, `Project`, `Task` — the fields you think each needs for the roadmap features (progress, notes, tasks, dashboard).
2. **How do you model relationships?** How does a `Topic` know which `LearningPath` it belongs to? How does a `Task` know its `Project`? A note — can it belong to a topic *or* a project? How would you type that?
3. **`id` vs `slug`:** why have both? Where is each used? Give a DevTrack example.
4. **How would you represent progress and status** (topic completed? project status? task status?) — what TypeScript type would you give them?
5. **Where will the types live** — one file or several? How will other files import them (use the `@/` alias)?
6. **Anything you're unsure about?**

---

## After you answer
I'll evaluate your model, suggest corrections, then you implement and I'll verify.
