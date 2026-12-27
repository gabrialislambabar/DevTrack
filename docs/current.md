# DevTrack — Current Task

> Living file: always tells you exactly what to do next.

---

## 📌 Status

| Field | Value |
|---|---|
| **Current task** | **1.3 — Domain data models** |
| **Task status** | `NEEDS REVISION` — answers reviewed; fix `lib/types.ts` + model tweaks |
| **Prerequisites** | 1.1 ✅ · 1.2 ✅ |
| **Difficulty** | ●●○ Medium |

**Progress:** 1.1 ✅ · 1.2 ✅ · **1.3 👈 you are here** · 1.4 · 1.5

---

## 🎯 Task 1.3 — Domain data models

### Objective
Define the TypeScript types describing DevTrack's core entities — the data contract for the whole app (and later the API).

### What you will build
A `types/` module with interfaces for:

- `LearningPath` — a learning track (e.g. Next.js, Linux)
- `Topic` — a topic inside a path (e.g. Routing)
- `Note` — a learning or project note
- `Project` — a personal project (e.g. Portfolio Website)
- `Task` — a task inside a project
- Progress / status types (completion, task status, etc.)

Each entity needs: identifier(s), relationship fields, and meaningful fields (`title`, `description`, `status`, dates…).

### Why we need it
Types are the contract every later task shares: mock data (1.4), components (1.5), pages (Phases 2–5), and eventually the API/DB models. Getting the shapes right now avoids rework.

### Concepts involved
- TypeScript interfaces / type aliases
- String-literal union types (e.g. `"not-started" | "in-progress" | "completed"`)
- `id` vs `slug` — identity vs URL-friendly identifier
- Entity relationships (which entity references which, by what key)
- Optional fields (`?`)

### Expected result
A `types/` module that compiles and accurately models DevTrack's data with relationships and progress states.

---

## ❓ Answer These Questions First (Step 2)

> Answer in your own words — this is how I see what you understand before giving guidance.

- [x] **Q1 — Entity fields.** Sketch the fields for each entity: `LearningPath`, `Topic`, `Note`, `Project`, `Task`. Think about what our roadmap features need (progress, notes, tasks, dashboard).
```
// lib/types.ts

// --- Status Unions (tailored per entity lifecycle) ---

export type TopicStatus = "not-started" | "in-progress" | "done";
export type ProjectStatus = "in-progress" | "deployed" | "dropped";
export type TaskStatus = "todo" | "in-progress" | "done";

// --- Core Entities ---

// 1. LearningPath (e.g., Linux, AWS, Docker, Distributed Systems)
export interface LearningPath {
  id: string;
  slug: string;          // e.g. "linux", "aws-cloud"
  title: string;
  description: string;
  status: TopicStatus;   // Mark whole path as done when finished
  createdAt: string;
}

// 2. Topic (Ordered list belonging to one LearningPath)
export interface Topic {
  id: string;
  pathId: string;        // Links to LearningPath.id
  slug: string;          // e.g. "processes-and-threads"
  title: string;
  order: number;         // 1, 2, 3... so topics display top to bottom
  status: TopicStatus;   // "not-started" | "in-progress" | "done"
}

// 3. Lesson (Opens inside a Topic)
export interface Lesson {
  id: string;
  topicId: string;       // Links to Topic.id
  title: string;
  content?: string;
  status: TopicStatus;   // "not-started" | "in-progress" | "done"
}

// 4. Project (User can create any project)
export interface Project {
  id: string;
  slug: string;          // e.g. "linux-bash-scripts"
  title: string;
  description: string;
  status: ProjectStatus; // "in-progress" | "deployed" | "dropped"
  createdAt: string;
  // Numerical progress (e.g., 54 / 100 = 54%) is calculated dynamically from Task[]
}

// 5. Task (Belongs to one Project, with created & due dates)
export interface Task {
  id: string;
  projectId: string;     // Links to Project.id
  title: string;
  status: TaskStatus;    // "todo" | "in-progress" | "done"
  createdAt: string;
  dueDate?: string;      // Date it needs to be completed (optional)
}

// 6. Note (Can belong to a LearningPath, a specific Topic, or a Project)
export interface Note {
  id: string;
  title: string;
  content: string;
  pathId?: string;       // Optional: belongs to a learning path
  topicId?: string;      // Optional: belongs to a specific topic
  projectId?: string;    // Optional: belongs to a project
  createdAt: string;
  updatedAt: string;
}

// --- Dashboard Types ---

export interface Streak {
  currentDays: number;        // Current consecutive days active
  longestDays: number;        // Best streak so far
  lastActiveDate: string;     // ISO date of the most recent active day
  activeDates: string[];      // List of dates the user was present (for calendar/heatmap)
}

export interface ProgressSummary {
  completed: number;
  total: number;
  percentage: number;         // 0–100 (e.g., Math.round((completed / total) * 100))
}

export interface DashboardLearningPath extends LearningPath {
  progress: ProgressSummary;  // Completed topics/lessons out of total
}

export interface DashboardProject extends Project {
  progress: ProgressSummary;  // Completed tasks out of total
}

export interface DashboardData {
  learningPaths: DashboardLearningPath[];
  projects: DashboardProject[];
  upcomingTasks: Task[];                // Filtered "todo" or "in-progress" tasks
  learningProgress: ProgressSummary;    // Total across all learning paths
  projectsProgress: ProgressSummary;    // Total across all projects
  collectiveProgress: ProgressSummary;  // Combined learning + project progress
  streak: Streak;
}
```

- [x] **Q2 — Relationships.** How does a `Topic` know which `LearningPath` it belongs to? How does a `Task` know its `Project`? Can a `Note` belong to a topic *or* a project — how would you type that?
```
Topic → LearningPath: Each Topic stores a pathId: string pointing to its parent LearningPath.id (e.g., "path-linux"). Using the unique id instead of the title ensures the relationship never breaks if a path is renamed.

Task → Project: Each Task stores a projectId: string pointing to its parent Project.id. On a project's page or tasks route, tasks are loaded by filtering where task.projectId === project.id.

Note → Topic or Project (Simple/Flexible Approach): Use optional foreign-key fields (?) on the Note interface so a note can link to a learning path, a topic, a project, or stand alone:

```


- [x] **Q3 — `id` vs `slug`.** Why have both? Where is each used? Give a DevTrack example.
```
Why have both?

    id is a permanent, internal identifier used by the app and database to uniquely identify records and connect relationships (pathId, projectId, topicId). Because it never changes, renaming a title will never break linked topics, tasks, or notes.

    slug is a human-readable, URL-safe version of a title (lowercase with hyphens, no spaces) used in the browser address bar for clean, shareable URLs.

Where is each used?

    id: Foreign keys (pathId, projectId), database lookups, React list keys (key={item.id}), and entities where readable URLs don't matter (like individual internal tasks or notes).

    slug: Dynamic route URLs (/learning/[slug], /learning/[slug]/topics/[topicSlug], /projects/[slug]).

DevTrack Example:
TypeScript

{
  id: "proj-02",                      // Permanent internal ID (used by tasks: projectId: "proj-02")
  slug: "linux-bash-scripts",         // Readable URL: /projects/linux-bash-scripts
  title: "Linux Bash Scripts",
  description: "Automation scripts for daily Linux workflows.",
  createdAt: "2026-12-28",
}

If you later rename the title to "Arch Linux Automation" and update the slug to "arch-linux-automation", the URL becomes /projects/arch-linux-automation, while every Task and Note referencing projectId: "proj-02" stays safely connected.

```

- [x] **Q4 — Progress & status.** How would you type topic completion, project status, task status? (Hint: think beyond a bare string.)
```
Instead of using a bare string (which allows typos and invalid values), I would define separate string literal union types for each entity so every lifecycle matches its real purpose:
TypeScript

// Topic completion (untouched -> actively learning -> completed)
export type TopicStatus = "not-started" | "in-progress" | "done";

// Project lifecycle (developer-friendly statuses)
export type ProjectStatus = "in-progress" | "deployed" | "dropped";

// Task status (action states)
export type TaskStatus = "todo" | "in-progress" | "done";

    Why separate unions: Each entity has different states—a project can be "deployed" or "dropped", whereas a topic is "not-started" until begun, and a task is "todo". TypeScript prevents invalid assignments (like marking a task as "deployed").

    Project progress (numerical & derived): Rather than hardcoding a percentage string inside Project, progress is calculated dynamically from its linked Task records using a ProgressSummary type (completed, total, and percentage). For example, if a project has 100 tasks and 54 have status: "done", the UI displays 54% completed (54 / 100), staying accurate automatically whenever a task changes status.

```

- [x] **Q5 — File organization.** One types file or several? Which path? How will other files import them (`@/` alias)?
```
One file or several? Start with one single types file (lib/types.ts). Because DevTrack is a small-to-medium project with a focused set of entities (LearningPath, Topic, Lesson, Project, Task, Note, and Dashboard summary types), keeping everything in one place avoids unnecessary file clutter and makes relationships easy to read at a glance. If the types grow significantly later, it can be split into a lib/types/ folder with an index.ts barrel export.

    File path: lib/types.ts at the project root (outside app/, so it stays separate from routes and UI components).

    How other files import them (@/ alias): Next.js configures @/* to point to the project root in tsconfig.json, so any page or component—regardless of folder depth—can import only the specific types it needs using import type:

TypeScript

import type { LearningPath, Topic } from "@/lib/types";
import type { Project, Task, ProgressSummary } from "@/lib/types";

```

- [x] **Q6 — Uncertainties.** Anything you're unsure about?
```
Anything that I am unsure about is that, not really, I am not unsure about anything at all right now. But I do want to say that I do not know much about TypeScript types, but I can make them. I have the pseudo code, like I have the thought in my mind what I want my project to be like and what I needed to have. So I will have the types decided and I do understand the basic reasoning of types, how they are made and what purpose are they serving. But I mainly know about making them. I currently don't know much about how to use them, but I will learn it later. Because for now I was learn I had to make the decide the types and I learned how to make the types and specifically for the project I just learned them and I made them. So I can do I can when there is time for me to use them, then I will be easily able to use them.
```

---

## 🧪 Evaluation of Your Answers (Step 3) — ✅ Strong

### What's right
- Per-entity status unions (`TopicStatus`, `ProjectStatus`, `TaskStatus`) — correct instinct; prevents invalid strings.
- Relationships via `id` (`pathId`, `projectId`, `topicId`) — correct; survives renames.
- `id` vs `slug` — correct and well explained (permanent internal key vs URL-friendly; tasks stay linked when title/slug changes).
- Progress derived, not stored — correct (`ProgressSummary` computed from tasks/topics).
- One `lib/types.ts` + `import type { … } from "@/lib/types"` — good; uses `@/` alias. ✅
- Bonus: added `Lesson` — roadmap module is "Topics and Lessons"; good catch.

### Model adjustments
1. **Naming:** `LearningPath.status` reuse of `TopicStatus` is misleading — define `LearningPathStatus` (or one shared `ProgressStatus`) and `LessonStatus`. Status type names should match the entity.
2. **Note ownership:** `pathId` on `Note` has no screen now (we removed `/learning/[slug]/notes`). Decide: notes belong to a topic (`topicId`) or project (`projectId`), and `pathId` is only for notes shown in global `/notes` — or drop `pathId`. Optional FKs allow a note with both or none; fine for now, note it for later validation.
3. **Scope:** `Streak` is **not a roadmap feature** — drop it (or ask to add to roadmap). Dashboard DTO types (`DashboardData`, `DashboardLearningPath`, …) can wait until Task 2.5; keep `ProgressSummary`.

### 🐞 Problems found in `lib/types.ts` (`npx tsc --noEmit` → 14 errors)
- The file currently contains **mock data** (top comment says `// lib/mock-data.ts`), not the interfaces. That's Task 1.4 content in Task 1.3's file — hence "no exported member named `LearningPath`".
- `status: Status` — **a type is not a value** (`TS2693`). In a data object write a literal: `status: "todo"` etc.
- Once the types exist, the data will also fail on:
  - `Project` missing required `slug`
  - `Topic` missing required `order`
  - `Task` missing required `createdAt`
  - `Note` missing required `createdAt`
  - `LearningPath` has `progress` field not present in the model (model has `status`)
  - duplicate `id: "path-linux"` on the Docker path → should be `"path-devops"` (topics reference `path-devops`)

---

## 📝 Your To-Do Plan

### Step 1 — Fix the types file
- [ ] Put **only** type definitions (interfaces + unions) in `lib/types.ts`
- [ ] Apply model tweaks: `LearningPathStatus` wording, decide Note ownership (`pathId`?), drop `Streak`, defer Dashboard DTOs
- [ ] Move the mock data OUT of `lib/types.ts` (keep for Task 1.4 in `lib/data.ts` or set aside for now)

### Step 2 — Fix the data (if you keep it now)
- [ ] `status: Status` → literal values (`"todo"` / `"in-progress"` / `"done"`)
- [ ] Fix duplicate id `path-linux` → `path-devops`
- [ ] Add missing required fields (`slug`, `order`, `createdAt`)

### Step 3 — Verify & report
- [ ] `npx tsc --noEmit` clean
- [ ] Report back — I verify acceptance criteria + ask understanding questions
- [ ] Mark 1.3 `COMPLETED` in `docs/roadmap.md`

---

## ✅ Acceptance Criteria (Task 1.3)

- [ ] Types compile — `npx tsc --noEmit` clean
- [ ] Each entity has a clear identifier and relationship field(s)
- [ ] You can explain why `slug` is separate from `id`
- [ ] Progress/status is typed (not a bare untyped string)

---

## ➡️ Next After 1.3
**Task 1.4 — Static mock dataset** (`lib/data.ts`). Still Phase 1 — Phase 2 begins after 1.5.
