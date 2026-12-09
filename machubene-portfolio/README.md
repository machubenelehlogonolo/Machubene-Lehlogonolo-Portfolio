# Machubene Lehlogonolo Samuel — Developer Portfolio

A responsive, dark-themed developer portfolio for presenting Machubene's background, skills, projects, education, certificates, and contact information.

## What the project includes

- **Welcome page:** introduction, links into the main sections, and highlights for software development, continuous learning, and problem solving.
- **About Me:** a responsive introduction with a gradient name heading, developer-themed code card, interest labels, and biography.
- **Technical Skills:** technology cards with category filters for languages, web technologies, databases, and tools/platforms.
- **Projects:** a card for this portfolio, with the supplied About-page screenshot as its preview and React, JavaScript, HTML5, CSS3, and Vite listed as its core technologies.
- **Education:** current software-development qualification, institution, location, expected graduation date, and areas covered by the program.
- **Certificates:** certificate cards with local images, credential details where available, and links to verification pages.
- **Contact:** email and location details, plus professional availability information.
- **Sidebar navigation:** section navigation, social links, and a circular profile photo. On smaller screens the sidebar becomes a menu.
- **Responsive styling:** a charcoal interface with blue accents, adapted for desktop and mobile layouts.

This is a client-side portfolio; it does not currently use a backend, database, or contact form. The email link opens the visitor's email application.

## Technologies and tools

- **React 18** and **JavaScript/JSX** for the interface and reusable components.
- **Vite 6** and `@vitejs/plugin-react` for local development and production builds.
- **CSS** for the theme, layouts, responsive breakpoints, and visual details.
- **lucide-react** and **react-icons** for interface and technology icons.
- **Inter** from Google Fonts for typography.
- **Node.js and npm** for installing dependencies and running the project.
- **Visual Studio Code** for editing, and **Git/GitHub** for version control and publishing the source.

## Project structure

```text
machubene-portfolio/
├── public/
│   ├── certificates/       # Certificate images displayed on the Certificates page
│   ├── projects/
│   │   └── portfolio-screenshot.png
│   └── profile-photo.jpeg  # Sidebar profile image
├── src/
│   ├── components/
│   │   └── Sidebar.jsx     # Profile, navigation, and social links
│   ├── App.jsx             # Page content, data, and section navigation
│   ├── main.jsx            # React application entry point
│   └── styles.css          # Global and responsive styles
├── index.html
├── package.json
└── package-lock.json
```

## Run locally

Install [Node.js LTS](https://nodejs.org/) first. Open a terminal in the `machubene-portfolio` folder, then install dependencies and start Vite:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`.

### Windows PowerShell

If PowerShell reports that `npm.ps1` cannot run because script execution is disabled, use the Windows command shim instead:

```powershell
npm.cmd install
npm.cmd run dev
```

This avoids changing PowerShell's execution policy. Run these commands from the project folder, not its parent directory.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Vite development server. |
| `npm run build` | Create the optimized production site in `dist/`. |
| `npm run preview` | Preview the production build locally after building. |

In PowerShell, prefix each command with `npm.cmd` if `npm` is blocked by the execution policy.

## Before publishing

1. Add a live demo or repository URL to the portfolio project in `src/App.jsx` if you want visitors to open it from the project card.
2. The LinkedIn and GitHub links in `src/components/Sidebar.jsx` point to Machubene's profiles; update them if those profiles change.
3. Keep the profile image at `public/profile-photo.jpeg`, or update the image path in `Sidebar.jsx` when changing the filename.
4. Confirm education, certificate, contact, and availability details in `src/App.jsx` are current and accurate.
5. Run a production build:

   ```bash
   npm run build
   ```

The generated site is in `dist/` and can be deployed to any static hosting provider that supports single-page Vite applications.
