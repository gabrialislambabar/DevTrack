# DevTrack — Current Task

> This file always tells you exactly what to work on next. Updated as we progress.

---

## Status

| Field | Value |
|---|---|
| Current task | **1.1 — Initialize the Next.js project** |
| Task status | IN PROGRESS — approach reviewed, implementation steps below |
| Prerequisites | None |
| Difficulty | ●○○ Easy |

---

## Task 1.1 — Introduction

### Objective
Get a clean, working DevTrack Next.js project running locally with TypeScript and Tailwind CSS configured, ready to build on top of.

### What you need to build
- A freshly scaffolded Next.js app using the **App Router**.
- **TypeScript** enabled.
- **Tailwind CSS** installed and working.
- The default boilerplate page cleared out so the app starts clean.
- The dev server starts without errors.

### Why we need this
Every later task depends on a working baseline. Getting the tooling and project layout right at the start prevents confusing errors later.

### Concepts involved
- Next.js App Router project structure (`app/` folder, `layout.tsx`, `page.tsx`).
- `create-next-app` scaffolding options.
- TypeScript configuration basics.
- Tailwind CSS setup and how utility classes reach a component.
- Running and reading the Next.js dev server.

### Expected application behaviour
Running the dev server and opening the app shows a clean starter page (no Next.js marketing boilerplate). A Tailwind class applied to an element visibly styles it.

---

## Your approach & evaluation (Steps 2–3)

### Q1 — Steps to complete Task 1.1
> "We need to create a nextjs app, i will run the npm command to create-next-app and we will have a working next app."

**Correct direction, missing detail:** creating the app is one step. The task also needs: verifying TypeScript + Tailwind are wired, clearing the boilerplate, starting the dev server, and checking the page renders.

### Q2 — Files and responsibilities
> "My project will contain the app directory ... layout.tsx is the file that ... make some features consistent throughout the project, like the Navbar and footer. And it is also used to introduce some changes that need to be for a specific page like an ad just below the navbar for a specific page ... page.tsx is the file that contains the code for a page."

**Correct on `page.tsx` and shared layout UI.** Sharpen layout scope:

1. **Layouts are scoped to segments.** The root layout wraps ALL routes. A layout in a nested folder wraps only that folder's routes. You don't inject a page-specific element via the root layout — create a nested layout in that route's folder, or put it in the page itself.
2. **Every layout receives `children`** and must render `{children}` — that's the slot where the wrapped page appears.

### Q3 — Root URL resolution
Correct: folder-based routing; `page.tsx` renders the route, `layout.tsx` wraps it.

### Q4 — Tailwind's role
**Correction:** Tailwind is **not** inline styling. It compiles utility classes into a real CSS stylesheet at build time. `className="p-4"` references a generated CSS rule (no `style="..."` attribute). Implication: class names must be complete static strings — no runtime string concatenation like `p-${size}`, because Tailwind scans source for known class names.

### Q5 — Verification
Better checks: dev server terminal output, browser at `localhost:3000`, the Next.js error overlay, optionally `npm run build`. Playwright is browser automation / E2E testing — not needed here; testing arrives in Phase 12.

### Q6 — Uncertainties noted
- **Third-party components (shadcn/ui etc.):** valid later. A pasted component is still React code taking props. Don't copy code you can't explain. We'll build simple primitives ourselves in 1.5 before considering libraries.
- **State between files:** not needed yet — Phase 9, fundamentals first.
- **"Build everything, optimize later":** good shipping instinct. Phase order handles the mock-data → API migration deliberately (Phases 9–11). Don't optimise prematurely, but don't build on concepts you haven't learned.
- **Styling:** Tailwind basics + reusable components gives simple + attractive. I'll teach patterns and review; you type it.

---

## Implementation Steps (Step 4) — do these yourself

1. **Read the docs:** Next.js official "Installation" page — `create-next-app` options (TypeScript, ESLint, Tailwind, App Router, `src/` directory, import alias).
2. **Scaffold inside this folder.** `docs/` is safe — `create-next-app` tolerates an existing `docs` directory. Decide on `src/` and import alias and note your choice.
3. **Inspect the generated project:** list files; read `package.json` scripts, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, and the Tailwind setup. Confirm how Tailwind is wired.
4. **Run the dev server** and open the app in the browser. Observe what renders.
5. **Clear the boilerplate:** replace `app/page.tsx` with a minimal DevTrack starter page — a heading plus one element styled with Tailwind to prove styling works. Keep it tiny.
6. **Verify:**
   - Dev server starts with no errors.
   - Page renders at `/` with your heading.
   - The Tailwind-styled element visibly shows the styling.
   - Optionally run `npm run build`.
7. **Report back** with: your chosen scaffold options, the files you touched, the key code you wrote in `page.tsx`, and the verification results.

### Acceptance criteria (verified together after you report)
- Project runs without errors.
- TypeScript and Tailwind are active (a Tailwind class visibly works).
- You can explain what `app/page.tsx` and `app/layout.tsx` do.

---

## After you report
I'll review your work, verify the acceptance criteria, ask a few understanding questions, and only then mark 1.1 COMPLETED and move to 1.2.
