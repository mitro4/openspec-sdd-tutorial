# OpenSpec Tutorial

An interactive step-by-step web course on **OpenSpec** and **Spec-Driven Development (SDD)**.
12 mini-lessons in **two languages** (Russian / English) with a spec sandbox,
quizzes, diagrams, and progress tracking.

## Getting started

Requires [Node.js](https://nodejs.org) 20.19.0 or newer.

```bash
npm install        # install dependencies
npm run dev        # start the dev server (http://localhost:4321)
```

Other commands:

```bash
npm run build      # build the static site into dist/
npm run preview    # preview the built version
```

## What's inside

- **12 lessons** — from “Why SDD?” to “Summary and best practices”
- **🌐 Bilingual (RU / EN)** — a language switcher in the sidebar; URLs are locale-scoped: `/ru/`, `/en/`
- **🧪 Spec sandbox** — write spec/delta right in the browser, with structure validation (lessons 4, 6, 8)
- **✅ Quizzes** — questions with instant feedback at the end of each lesson
- **📊 Progress** — saved in `localStorage`, visible in the sidebar
- **🎨 Mermaid diagrams** — lifecycle, delta operations, mindmap
- **🌗 Dark/light theme** — a toggle + auto by system preference

## Project structure

```
src/
├── content/
│   ├── config.ts              # lesson collection schema (frontmatter)
│   ├── lessons-ru/01…12*.md   # Russian lessons (Markdown)
│   └── lessons-en/01…12*.md   # English lessons (Markdown)
├── i18n/ui.ts                 # UI string dictionary (ru/en) + helpers
├── components/
│   ├── Quiz.astro             # quiz (vanilla TS island)
│   ├── SpecSandbox.astro      # spec editor with validation
│   ├── Sidebar.astro          # menu + progress + language switcher
│   ├── LessonNav.astro        # prev/next navigation
├── layouts/Tutorial.astro     # shell: head, lang, theme, progress, mermaid
├── pages/
│   ├── index.astro            # redirect to the default language (→ /ru/)
│   └── [lang]/
│       ├── index.astro        # locale landing page
│       └── lessons/[slug].astro  # locale lesson page
└── styles/global.css          # styles + themes
```

## Bilingual support (RU / EN)

Content lives in two collections: `lessons-ru` and `lessons-en`. Filenames are
identical (slugs match), so the language switcher takes you to the same lesson
in the other language. UI strings (buttons, labels, validation messages) live
in the dictionary `src/i18n/ui.ts`, via the function `t(lang, key)`. The root
`/` redirects to `/ru/`.

## How to add or edit a lesson

Lessons are plain Markdown files in `src/content/lessons-ru/` (and `lessons-en/`
for the translation). In the frontmatter:

- `order` — sequence number
- `title`, `description`, `duration`, `icon` — metadata
- `quiz:` — array of questions `{ question, options[], correctIndex, explanation }`
- `sandbox:` — `{ mode: "spec"|"delta", starter: "…" }` for the sandbox

The content goes in the file body. The quiz and sandbox appear automatically
after the main text, provided they are defined in the frontmatter.

## About OpenSpec

OpenSpec is an open-source Spec-Driven Development framework by the company Fission.
It helps you agree with your AI assistant on **what** to build **before** writing code.

- 🌐 https://openspec.dev
- 💻 https://github.com/Fission-AI/OpenSpec
- 📦 `npm install -g @fission-ai/openspec@latest`

> Note: OpenSpec is **not** OpenCode (a separate AI agent). OpenSpec works
> **with** any AI assistant, including OpenCode.

## Deploying to GitHub Pages (free demo)

The project is already configured for deployment via GitHub Actions (workflow in
`.github/workflows/deploy.yml`). The demo will be available for free at
`https://USERNAME.github.io/openspec-tutorial/`.

### First-time deployment steps

1. Create a repository on GitHub (e.g. `openspec-tutorial`) and push the
   `develop` branch:
   ```bash
   git remote add origin git@github.com:USERNAME/openspec-tutorial.git
   git push -u origin develop
   ```
2. On GitHub, open **Settings → Pages** and under **Build and deployment →
   Source** select **GitHub Actions**.
3. The workflow runs automatically on every push to `develop`/`main`. The built
   site will be available at the link from the **Actions** tab.

### How the base path works

For project-pages the site is served from a subpath (`/openspec-tutorial/`), so
`astro.config.mjs` reads `SITE_URL` and `BASE_URL` from environment variables.
The workflow computes them from the repository name (handling both user-pages
`USERNAME.github.io` and project-pages). Locally (`npm run dev`) the root `/`
is used.

---

Built with [Astro](https://astro.build).
