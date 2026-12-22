# Jonathan Borja — Full-Stack Developer Portfolio

Personal portfolio website for **Jonathan Borja**, a full-stack developer in Salt Lake City, Utah, building practical web tools for small businesses — backed by 20+ years leading multi-unit operations and running a digital marketing agency. Bilingual English/Spanish.

**Live site:** [jborja-one.github.io](https://jborja-one.github.io)
**LinkedIn:** [linkedin.com/in/jonathan-borja-1a9959172](https://www.linkedin.com/in/jonathan-borja-1a9959172/)
**Email:** jborja.one@gmail.com

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
![CSS Modules](https://img.shields.io/badge/CSS_Modules-scoped_styles-1572B6?logo=css3&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub_Pages-222222?logo=github&logoColor=white)

---

## About this project

This portfolio was rebuilt from scratch in December 2026 as a modern React single-page application. It presents my background, experience, skills, and projects, and serves as the home base for the full-stack projects I'm building next — starting with **LeadDesk Bilingual**, a bilingual lead and job-management system for small service businesses, built for a real HVAC company.

The site is fully data-driven: profile, experience, skills, and projects live in plain JavaScript data files, so updating content never requires touching component markup.

## Features

- **Hero** with photo, headline, quick stats, and calls to action
- **About & Experience** — career history rendered from structured data, with highlights per role
- **Skills** — grouped by Frontend, Backend, Tools & Workflow, and Business & Leadership
- **Projects** — horizontal cards with status (In progress / Planned), each linking to its own case-study route
- **Project case-study pages** — dynamic `/projects/:slug` routes powered by React Router
- **Contact section** with a controlled form (React `useState`)
- **Responsive design** — mobile-first layout, tested at phone, tablet, and desktop widths
- **Accessible** — semantic HTML, keyboard-friendly navigation, visible focus states
- **Subtle hover effects** on project cards, skill rows, and experience items
- **Custom 404 page**, plus an SPA fallback so deep links and refreshes work on GitHub Pages
- **Automatic deployment** — every push to `main` builds and publishes via GitHub Actions

## Tech stack

| Area | Tools |
| --- | --- |
| Frontend | React 19, JavaScript (ES6+), HTML5, CSS3 |
| Routing | React Router 7 |
| Styling | CSS Modules + design tokens (CSS custom properties) |
| Build tool | Vite 8 |
| Linting | ESLint (react-hooks, react-refresh) |
| Hosting / CI | GitHub Pages + GitHub Actions |
| Also in my toolkit | Redux Toolkit, Node.js, Express, MongoDB, REST APIs, SQL, Tailwind CSS, Material UI, Bootstrap |

## Project structure

```
.
├── .github/workflows/deploy.yml   # Build + deploy to GitHub Pages on push to main
├── public/
│   ├── favicon.svg
│   └── jonathan-borja.jpg         # Hero headshot
├── src/
│   ├── components/
│   │   ├── layout/                # Header, Footer, Section wrapper
│   │   └── sections/              # Hero, About, Experience, Skills, Projects, Contact
│   ├── data/
│   │   ├── profile.js             # Name, headline, links, stats
│   │   ├── experience.js          # Work history + highlights
│   │   ├── skills.js              # Skill groups
│   │   └── projects.js            # Projects (slug, stack, status)
│   ├── pages/
│   │   ├── HomePage.jsx           # Single-page home with all sections
│   │   ├── ProjectPage.jsx        # /projects/:slug case study
│   │   └── NotFoundPage.jsx       # 404
│   ├── App.jsx                    # Route definitions
│   ├── index.css                  # Design tokens + global styles
│   └── main.jsx                   # App entry point
├── index.html
└── vite.config.js
```

Each component has a matching `.module.css` file, keeping styles scoped and collision-free.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home — Hero, About, Experience, Skills, Projects, Contact |
| `/projects` | Redirects to `/#projects` |
| `/projects/:slug` | Individual project case study |
| `*` | 404 page |

## Getting started

Prerequisites: [Node.js](https://nodejs.org/) 18+ and npm.

```bash
# Clone the repository
git clone https://github.com/jborja-one/jborja-one.github.io.git
cd jborja-one.github.io

# Install dependencies
npm install

# Start the development server
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

### Available scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot module replacement |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Deployment

The site deploys automatically to **GitHub Pages** through GitHub Actions (`.github/workflows/deploy.yml`):

1. Push to the `main` branch.
2. The workflow installs dependencies, runs `npm run build`, and publishes `dist/`.
3. A `404.html` copy of the app shell is included so client-side routes (like `/projects/leaddesk-bilingual`) survive refreshes and direct visits.

Live at **[jborja-one.github.io](https://jborja-one.github.io)**.

## Design decisions

- **Data-driven content** — all copy lives in `src/data/`, so the site updates by editing data, not JSX.
- **CSS Modules over a framework** — this site deliberately uses hand-written, scoped CSS with design tokens to keep the bundle small and the design fully custom. (Tailwind and Material UI are used in my other projects.)
- **Clean and professional** — one accent color, generous whitespace, no pill badges; skills and projects use horizontal rows/cards for fast scanning.
- **Honest project status** — projects are labeled *In progress* or *Planned*; nothing is presented as finished before it is.

## Roadmap

- [ ] Add downloadable tech-tailored résumé (PDF)
- [ ] Expand project case studies as each project ships
- [ ] **LeadDesk Bilingual** — bilingual CRM for service businesses: customers, quotes, invoices with shareable payment links, scheduling, EN/ES customer communication *(in progress)*
- [ ] **BranchOps** — multi-unit operations dashboard *(planned)*
- [ ] **ContentApprove** — content calendar with client approval workflow *(planned)*
- [ ] Optional backend for the portfolio (contact-form storage, content API)

## About me

I'm a full-stack developer (App Academy) and freelance web developer/agency owner since 2019, with a B.A. in Business Administration and Marketing from DeVry University. Before returning to tech full-time, I spent 20+ years in multi-unit operations leadership — training teams, opening locations, improving processes, and owning P&L results. That mix is the point: I build software for the kinds of businesses I've actually run.

Customer service is my strongest skill, and I work in both English and Spanish.

## Contact

- **Email:** [jborja.one@gmail.com](mailto:jborja.one@gmail.com)
- **LinkedIn:** [Jonathan Borja](https://www.linkedin.com/in/jonathan-borja-1a9959172/)
- **GitHub:** [@jborja-one](https://github.com/jborja-one)
- **Location:** Salt Lake City, Utah

---

*Built with React, Vite, and CSS Modules. © Jonathan Borja.*
