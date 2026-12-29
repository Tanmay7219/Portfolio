# Tanmay Sarode — React Developer Portfolio

A responsive, component-based portfolio for a Java Full Stack Developer fresher. Built with **React + Vite**, with JavaScript/JSX, CSS, and portfolio content kept in separate files.

## Technology stack

- React — reusable UI components and state-driven interactions
- JavaScript (ES modules / JSX) — application behaviour
- CSS — responsive layout, themes, animations, and visual design
- Vite — local development server and production build
- Lucide React — interface icons

## Folder structure

```text
tanmay_react_portfolio/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── Tanmay_Sarode_Resume.pdf
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── data/
    │   └── portfolio.js
    └── components/
        ├── About.jsx
        ├── CommandPalette.jsx
        ├── Contact.jsx
        ├── DeveloperTerminal.jsx
        ├── Education.jsx
        ├── Experience.jsx
        ├── Footer.jsx
        ├── Header.jsx
        ├── Hero.jsx
        ├── ProjectModal.jsx
        ├── Projects.jsx
        ├── SectionTitle.jsx
        └── SkillsExplorer.jsx
```

## Run locally

Install Node.js (LTS), then open a terminal in this folder and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Create a production build

```bash
npm run build
npm run preview
```

The production website is generated in the `dist/` folder. Deploy that folder to Netlify, Vercel, or GitHub Pages (configure the base path if deploying under a repository subpath).

## Interactive features

- Responsive navigation and active-section highlighting
- Dark/light theme switch (saved in local browser storage)
- Keyboard command palette: `Ctrl + K` (or `⌘ + K` on macOS)
- Searchable skills explorer with category filters
- Project category filters and accessible project case-study dialogs
- Developer terminal with safe profile commands (`help`, `about`, `skills`, `projects`, `experience`, `contact`, `clear`)
- Scroll progress bar and reveal-on-scroll motion
- Contact form that prepares a `mailto:` message in the visitor's email application
- Resume PDF link

## Personal details to review before publishing

Open `src/data/portfolio.js` and verify the following:

1. Set `profile.linkedin` to your exact public LinkedIn URL. It is currently blank rather than an invented profile link.
2. Confirm the GitHub URL in `profile.github` and update it if needed.
3. Confirm project implementation status and technologies. In particular, the Green Software Analyzer is marked as **ongoing** and its proposed functionality is not described as completed.
4. Confirm internship dates and the education details/marks before applying.

The contact form is front-end only. It opens the visitor's email application; it does not submit information to a server or store contact messages.
