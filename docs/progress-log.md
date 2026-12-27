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
