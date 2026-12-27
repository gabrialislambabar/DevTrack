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
