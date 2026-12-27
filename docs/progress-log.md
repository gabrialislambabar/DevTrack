# DevTrack — Progress Log

> Journal of our sessions. Important decisions, questions, mistakes and knowledge gaps are recorded here.

---

## Current State

| Field | Value |
|---|---|
| Current task ID | 1.1 — Initialize the Next.js project (IN PROGRESS) |
| Active session | Session 2 |
| Project directory | Contains `docs/` only |

---

## Session Log

### Session 1 — Roadmap created
- Created `docs/roadmap.md` (master roadmap + checklist) and `docs/progress-log.md`.
- Reviewed by developer.

### Session 2 — Task 1.1 approach reviewed
- Developer answered the six approach questions for Task 1.1.
- Evaluation given: approach correct overall; two conceptual corrections (layout scope/children, Tailwind is compiled CSS not inline styles).
- Implementation steps handed over; status set to IN PROGRESS.

### Session 3 — Scaffold inspected
- Verified scaffold in place: Next.js 16.5.3, React 19, TS strict, ESLint, Tailwind v4 (turbopack loader).
- Confirmed: no `src/` (root `app/`), alias `@/* -> ./*` in `tsconfig.json`.
- `npx tsc --noEmit` and `npm run lint` both pass.
- Remaining for 1.1: clear boilerplate in `app/page.tsx`, metadata still default, package name still `my-app`.

### Session 4 — Task 1.1 COMPLETED
- Developer replaced `app/page.tsx` with a DevTrack starter page and updated `metadata` title/description.
- Chosen scaffold: TypeScript, Tailwind CSS, App Router, ESLint.
- Added `suppressHydrationWarning` to `<body>` in `app/layout.tsx` to silence a browser-extension-injected hydration warning.
- Learned: `metadata` is for document head/SEO, not routing; layout owns globals.css import, fonts, metadata and the `{children}` slot.
- Verified: `npx tsc --noEmit` clean, Tailwind styling visible, dev server running. Task 1.1 marked COMPLETED.

### Session 5 — Task 1.2 approach reviewed
- Developer wrote proposed structure in `docs/folder-hierarichy.md`.
- Reviewed: route groups and dynamic routes understood; needs revision on out-of-scope routes (auth/profile/settings/marketing extras), missing nested topic/task/note routes, `[topicId]` → `[slug]`, private `_components` folders, `/` duplicate-page conflict.

### Session 6 — Hierarchy revised (round 2)
- Removed (auth)/(marketing); added nested topic & project-task routes; added ProgressBar.
- Still to fix: remove profile/settings; rename dynamic segments to `[slug]`/`[topicSlug]`; add root `app/page.tsx`; add project notes and notes catch-all (planned); add private `_components` folders.
- Open questions: should `/` be landing or dashboard? Keep `/projects/new` as future route?

### Session 7 — Hierarchy round 3
- Approved: `app/_components` private folder, root landing page kept, `(app)` group, nested learning routes, notes catch-all, removed profile/settings.
- Remaining: projects `[id]`→`[slug]`, `[topicslug]`→`[topicSlug]`, add `projects/[slug]/notes`, state route-private `_components` rule; then create folders.
- Reminded: next is Task 1.3 (still Phase 1), not Phase 2.

### Session 8 — Hierarchy round 4 approved
- Structure approved; route-private `_components/` pattern applied consistently; project notes route added.
- Tiny cleanups: stale `[id]`/`[topicslug]` comments, re-add shared `ProgressBar`, remove unplanned `learning/[slug]/notes` (recommended).
- Next: create directories, report, mark 1.2 COMPLETED.

### Session 9 — Hierarchy finalized
- Fixed comments/tree formatting; Task 4.1 resolved as option (a): added `/learning/[slug]/topics` page, `TopicList` moved to `topics/_components/`.
- `ProgressBar` shared in `app/_components/`; `ProgressOverview` dashboard-only.
- Remaining: create directories in `app/`.

### Session 10 — Task 1.2 COMPLETED
- Directories created; naming fixed (`[learningSlug]`, `[projectSlug]`, `projects/new`); doc name synced.
- Empty `_components/` folders left in place (harmless; convention is to create on first use).
- Task 1.2 marked COMPLETED. Task 1.3 introduced; approach questions issued.

### Session 11 — Task 1.3 answers evaluated
- Developer answered Q1–Q6 strongly: unions, id/slug, FK relationships, derived progress, single `lib/types.ts` with `import type`.
- Feedback: rename LearningPath status type, decide Note `pathId`, drop `Streak` (not roadmap), defer Dashboard DTOs.
- Implementation issue: `lib/types.ts` contains mock data (Task 1.4) not types; tsc failed (missing types imports, `status: Status` used as value, duplicate id, missing fields). Hints given for correction.

---

## Decisions

- **Roadmap is the master plan.** Tasks are followed in order; changes explained before applying.
- **Mock data first**; API/database only in Phases 10–11.
- **Components:** build our own simple UI primitives first (1.5); third-party component libraries considered only later and only if understood.
- **Styling:** Tailwind, simple but consistent; developer types all code, instructor guides and reviews.

---

## Knowledge Gaps & Areas for Revision

- **Layout scope:** understands shared layout UI, but initially thought a specific page's element could be added via the root layout. Clarified: nested layouts wrap their folder segment; layouts render `children`.
- **Tailwind mechanism:** initially described as "inline styling" — it is actually build-time compiled CSS utility classes (static class strings only).
- **Testing:** knows Playwright by name; testing is out of scope until Phase 12.

---

## Mistakes Encountered

_(None yet.)_

---

## Completed Milestones

_(None yet.)_

---

## Questions & Discussion Notes

- Would like styling to be simple but attractive; considering AI-assisted styling. Decision: teach Tailwind fundamentals + reusable primitives; AI used for guidance/review, not to replace understanding.
- Unsure how imported third-party components adapt to own data; unsure about cross-file state -> addressed: props & React state taught before needed (1.5, Phase 9).
