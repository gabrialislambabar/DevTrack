// lib/mock-data.ts
import type {
  LearningPath,
  Topic,
  Project,
  Task,
  Note,
} from "@/lib/types";

export type Status = "todo" | "in-progress" | "done";

// 1. Learning Paths (Top-level courses/tracks)
export const learningPaths: LearningPath[] = [
  {
    id: "path-nextjs",
    slug: "nextjs",
    title: "Next.js App Router",
    description: "Master file-system routing, layouts, server components, and data fetching.",
    progress: 65,
    createdAt: "2026-12-01",
  },
  {
    id: "path-linux",
    slug: "linux",
    title: "Linux & Shell Scripting",
    description: "Understand processes, threads, memory isolation, and Bash automation.",
    progress: 40,
    createdAt: "2026-12-10",
  },
  {
    id: "path-linux",
    slug: "devops",
    title: "Docker & Kubernetes",
    description: "Learn deployment and network managment",
    progress: 20,
    createdAt: "2026-12-27",
  },
];

// 2. Topics (Each topic links to a LearningPath via pathId)
export const topics: Topic[] = [
  {
    id: "topic-routing",
    pathId: "path-nextjs",
    slug: "routing",
    title: "App Router & Nested Layouts",
    status: Status,
  },
  {
    id: "topic-dynamic",
    pathId: "path-nextjs",
    slug: "dynamic-routes",
    title: "Dynamic Segments & Catch-All Routes",
    status: Status,
  },
  {
    id: "topic-processes",
    pathId: "path-linux",
    slug: "processes-and-threads",
    title: "Processes vs. Threads",
    status: Status,
  },
  {
    id: "topic-file-systems",
    pathId: "path-linux",
    slug: "file-system-hirerachy",
    title: "file system learning",
    status: Status,
  },
  {
    id: "topic-containerization",
    pathId: "path-devops",
    slug: "docker-container",
    title: "docker containerization leaning",
    status: Status,
  }
];

// 3. Projects (Standalone personal builds)
export const projects: Project[] = [
  {
    id: "proj-devtrack",
    title: "DevTrack",
    description: "Personal dashboard to track learning paths, projects, tasks, and notes.",
    status: "in-progress",
    createdAt: "2026-12-20",
  },
  {
    id: "proj-portfolio",
    title: "Portfolio Website",
    description: "Developer portfolio showcasing full-stack projects and technical writing.",
    status: "done",
    createdAt: "2026-11-15",
  },
];

// 4. Tasks (Each task links to a Project via projectId)
export const tasks: Task[] = [
  {
    id: "task-1",
    projectId: "proj-devtrack",
    title: "Set up App Router folder structure",
    status: Status,
  },
  {
    id: "task-2",
    projectId: "proj-devtrack",
    title: "Create TypeScript interfaces in lib/types.ts",
    status: Status,
  },
  {
    id: "task-3",
    projectId: "proj-devtrack",
    title: "Build dashboard progress bars",
    status: Status,
  },
  {
    id: "task-4",
    projectId: "proj-portfolio",
    title: "Deploy to Vercel",
    status: Status,
  },
];

// 5. Notes (Optionally linked to a LearningPath, a Project, or both)
export const notes: Note[] = [
  {
    id: "note-1",
    title: "How Route Groups Work",
    content: "Wrapping a folder name in parentheses like (app) lets you share a layout without adding the folder name to the URL.",
    pathId: "path-nextjs",
    updatedAt: "2026-12-26",
  },
  {
    id: "note-2",
    title: "DevTrack Folder Naming Rules",
    content: "Keep page-specific components inside co-located _components folders so Next.js ignores them during routing.",
    projectId: "proj-devtrack",
    updatedAt: "2026-12-27",
  },
  {
    id: "note-3",
    title: "Catch-All Segments",
    content: "Using [...notes] captures nested URL paths as a string array in params.notes.",
    pathId: "path-nextjs",
    projectId: "proj-devtrack",
    updatedAt: "2026-12-28",
  },
];
