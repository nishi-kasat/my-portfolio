# Portfolio

Personal my-portfolio website for Nishi Kasat, built with React, Vite and Tailwind CSS.

## Technical Overview

A single-page React application compiled by Vite, styled entirely with Tailwind CSS utility classes. There is no backend or database — all content (projects, experience, skills) is defined as static data inside the components and rendered client-side.

## Application Purpose

The site presents Nishi's background, work experience, projects and skills, and provides a way for visitors to get in touch (email, WhatsApp, LinkedIn, GitHub).

## Core Functionality / Sections

The page is a single scrollable view (`src/App.jsx`) made up of these sections, each with its own `id` for anchor navigation:

- **Navbar** — sticky header with scroll-spy navigation that highlights the section currently in view, and a light/dark mode toggle persisted to `localStorage`.
- **Hero** — intro heading, short bio line, and an email CTA.
- **About** — bio text plus education cards (IIT Madras, Vijaybhoomi University) and a leadership summary.
- **Experience** — a timeline of three roles (Edge-AI Intern, Co-Founder, Content Creator) with org, period and description.
- **Projects** — three "featured" project cards (Document Q&A Research Assistant, Placement Portal, HandGuard) followed by a grid of six more projects, each linking out to its GitHub repository.
- **Skills** — skills grouped into categories (Languages, GenAI & AI, Machine Learning, Web Development, Databases, DevOps & MLOps).
- **Contact** — contact details and links (email, WhatsApp, LinkedIn, GitHub).

## Frontend Architecture

- **Entry point**: `src/main.jsx` mounts `<App />` into `#root` (defined in `index.html`).
- **Root component**: `src/App.jsx` holds the dark-mode state (stored in `localStorage` under the `theme` key) and renders the section components in order.
- **Components** (`src/components/`): `Navbar`, `Hero`, `About`, `Experience`, `Projects`, `Skills`, `Contact`, and a small shared `Eyebrow` label component used as a section heading prefix.
- **Routing**: none — navigation is done via in-page anchor links (`#home`, `#about`, etc.) and `Navbar`'s scroll-spy logic, which tracks scroll position to highlight the active link.
- **Styling**: Tailwind CSS utility classes throughout, with `darkMode: "class"` configured in `tailwind.config.js`. A custom `plum` color palette and custom font families (`Space Grotesk`, `Inter`, `JetBrains Mono`, loaded from Google Fonts in `index.html`) are defined under `theme.extend` in `tailwind.config.js`.

## Technology Stack

From `package.json`:

- **React** 18.3 / **React DOM** 18.3
- **Vite** 5 with `@vitejs/plugin-react`
- **Tailwind CSS** 3.4, with **PostCSS** and **Autoprefixer**

No routing, state management, or testing libraries are included.

## Project Structure

```
.
├── index.html              # HTML entry point, fonts, meta tags
├── public/
│   ├── favicon.png
│   └── profile.jpeg
├── src/
│   ├── main.jsx             # React entry point
│   ├── App.jsx               # Root component, dark-mode state, section layout
│   ├── index.css             # Tailwind directives / global styles
│   └── components/
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Experience.jsx
│       ├── Projects.jsx
│       ├── Skills.jsx
│       ├── Contact.jsx
│       └── Eyebrow.jsx
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Installation

Requires Node.js and npm.

```bash
npm install
```

### Development server

```bash
npm run dev
```

### Production build

```bash
npm run build
```

### Preview the production build locally

```bash
npm run preview
```

These scripts are defined as-is in `package.json`.

## Deployment

The site is deployed on [Vercel](https://vercel.com), as a standard static Vite build (`npm run build`, output served from `dist/`). Live site: [https://portfolio-nishi-kasats-projects.vercel.app](https://portfolio-nishi-kasats-projects.vercel.app)
