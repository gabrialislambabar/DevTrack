devtrack/
├── app/
│ ├── layout.tsx # Root layout (<html>, <body>, Geist fonts, metadata)
│ ├── globals.css # Global Tailwind styles
│ ├── not-found.tsx # Custom 404 page
│ │
│ ├── (marketing)/ # Route Group: URL ignores "(marketing)"
│ │ ├── layout.tsx # Public navbar + footer
│ │ └── page.tsx # "/" -> Landing page
│ │
│ ├── (auth)/ # Route Group: URL ignores "(auth)"
│ │ ├── layout.tsx # Centered minimal layout (no sidebar/navbar)
│ │ ├── login/
│ │ │ └── page.tsx # "/login"
│ │ └── signup/
│ │ └── page.tsx # "/signup"
│ │
│ └── (app)/ # Route Group: URL ignores "(app)"
│ ├── layout.tsx # App shell (persistent sidebar + top bar)
│ ├── dashboard/
│ │ └── page.tsx # "/dashboard" -> Overview stats & recent activity
│ ├── learning/
│ │ ├── page.tsx # "/learning" -> List of learning tracks
│ │ └── [topicId]/
│ │ └── page.tsx # "/learning/nextjs" -> Dynamic track detail
│ ├── projects/
│ │ ├── page.tsx # "/projects" -> All projects list
│ │ ├── new/
│ │ │ └── page.tsx # "/projects/new" -> Create project page
│ │ └── [id]/
│ │ └── page.tsx # "/projects/123" -> Dynamic project detail
│ ├── notes/
│ │ ├── page.tsx # "/notes" -> All notes list
│ │ └── [noteId]/
│ │ └── page.tsx # "/notes/abc" -> Dynamic note view/editor
│ ├── profile/
│ │ └── page.tsx # "/profile" -> User profile & bio
│ └── settings/
│ └── page.tsx # "/settings" -> Preferences & account settings
│
└── components/ # Reusable UI components (outside app/)
├── Navbar.tsx
├── Sidebar.tsx
└── Footer.tsx

---

---

---

Here, we have a distinction that, the dashboard, learning, projects, notes, profile, settings pages will have a sidebar. So, they are placed in (app) directory which are route groups. This route group will enable to assign different layout.tsx for different hierarichy and so, the url will not be affected.
And the marketing route group is for placing pages like peicing, about, contact information, blogs etc because here, we want to introduce a navbar and footer which will be shared on those pages.
The auth route group will have login and sign in without any navbar nor footer.

And the learning, projects, notes pages will have a slug /projects/[id] etc because this can have multiple pages for projects, multiple pages for learning and multiple pages for notes. So, we want to keep things simple and so, we will introduve these things. These will be dynamic routes.

And the components folder will have the react components for navbar, dashboard, sidebar and all the components for individual pages.
