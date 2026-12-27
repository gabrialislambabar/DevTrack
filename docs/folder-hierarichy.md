devtrack/
└── app/
    ├── layout.tsx                          # Root layout (<html>, <body>, Geist fonts, metadata)
    ├── globals.css                         # Global Tailwind styles
    ├── not-found.tsx                       # Custom 404 page
    ├── page.tsx                            # "/" -> Root landing page or redirect to /dashboard
    │
    ├── _components/                        # Only truly global layout components
    │   ├── Navbar.tsx
    │   ├── Sidebar.tsx
    │   ├── Footer.tsx
    │   └── ProgressBar.tsx
    │
    └── (app)/                              # Route Group: URL ignores "(app)"
        ├── layout.tsx                      # App shell (persistent sidebar + top bar)
        │
        ├── dashboard/
        │   ├── _components/                # Dashboard-only components
        │   │   ├── ActiveProjectsCard.tsx
        │   │   └── ProgressOverview.tsx
        │   └── page.tsx                    # "/dashboard"
        │
        ├── learning/
        │   ├── _components/                # All learning paths components
        │   │   └── LearningPathCard.tsx
        │   ├── page.tsx                    # "/learning"
        │   └── [learningSlug]/
        │       ├── page.tsx                # "/learning/nextjs" -> Path overview
        │       └── topics/
        │           ├── _components/        # Topic list components
        │           │   └── TopicList.tsx
        │           ├── page.tsx            # "/learning/nextjs/topics" -> Topics list for this path
        │           └── [topicSlug]/
        │               ├── _components/    # Topic detail & lesson components
        │               │   └── LessonChecklist.tsx
        │               └── page.tsx        # "/learning/nextjs/topics/routing" -> Topic details & lessons
        │
        ├── projects/
        │   ├── _components/                # All projects list components
        │   │   └── ProjectCard.tsx
        │   ├── page.tsx                    # "/projects"
        │   ├── new/
        │   │   ├── _components/            # New project form components
        │   │   │   └── CreateProjectForm.tsx
        │   │   └── page.tsx                # "/projects/new"
        │   └── [projectSlug]/
        │       ├── _components/            # Single project detail components
        │       │   └── ProjectHeader.tsx
        │       ├── page.tsx                # "/projects/portfolio-website" -> Project detail, progress & tasks summary
        │       ├── tasks/
        │       │   ├── _components/        # Project tasks components
        │       │   │   └── TaskBoard.tsx
        │       │   └── page.tsx            # "/projects/portfolio-website/tasks" -> Full task list for this project
        │       └── notes/
        │           ├── _components/        # Project notes components
        │           │   └── ProjectNotesList.tsx
        │           └── page.tsx            # "/projects/portfolio-website/notes" -> Notes for this project
        │
        └── notes/
            ├── _components/                # Global notes list components
            │   └── NotesList.tsx
            ├── page.tsx                    # "/notes"
            └── [...notes]/
                ├── _components/            # Individual/nested note viewer components
                │   └── NoteViewer.tsx
                └── page.tsx                # "/notes/aws-cloud/iam" -> Catch-all note route
