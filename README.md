# Utsav Vaghela · Portfolio

A Next.js App Router portfolio for AI/ML and full-stack projects. The home page includes interactive case studies for FraudGuard-AI and ResearchMind, eight earlier projects, education, technical skills and contact options. The résumé at [/resume/](http://localhost:3000/resume/) has a print layout for saving to PDF.

## Run locally

Use Node.js 22 or 24 and npm. Run these commands in the folder containing `package.json`.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No account, database or environment file is required. Stop the server with Ctrl+C before building.

## Check and preview the production build

```sh
npm run check
npm start
```

The check runs TypeScript, creates a static Next.js export in `out/`, then tests the generated pages, navigation, projects, local assets and contact fields. Use the URL printed by the preview server. Opening HTML files directly from disk will break absolute asset paths.

## Personalize the content

| File | What to edit |
| --- | --- |
| `lib/portfolio.ts` | Projects, technologies, education, email and profile links |
| `app/page.tsx` | Introduction and about section |
| `app/resume/page.tsx` | Printable résumé and training details |
| `app/layout.tsx` | Site title and social description |
| `app/globals.css` | Theme colors, typography, responsive layout and print rules |
| `components/contact.tsx` | Contact form and email draft |
| `lib/knot.ts` | Particle positions and Canvas fallback |
| `components/webgl-knot.tsx` | 3D motion, point size and color shaders |

The contact form validates the inputs and opens a draft using the visitor’s email app. The visitor sends the message there. The copy button and LinkedIn link work without a mail handler. The portfolio includes a visible email address. Review it, the spelling of your name and the project links before making the site public.

## GitHub

The downloadable repository starts on `main` with no remote. To create a new private repository with the GitHub CLI, run the following from its root. Skip login if already authenticated. Use a new repository name if this one is taken.

```sh
gh auth login
gh repo create utsav-portfolio --private --source=. --remote=origin --push
```

Alternatively, create an empty private repository on GitHub without a README or license. Then run these commands with your repository URL.

```sh
git remote add origin https://github.com/utsav1103/utsav-portfolio.git
git push -u origin main
```

Use one of these methods. Both keep the previous Portfolio3d repository separate.

## Deploy

Import the repository in Vercel, select Next.js, keep the repository root as the project root and use `npm run build`. The app uses `output: "export"`. For a generic static host, publish the contents of `out/` at the domain root and enable directory index pages. Verify that `/resume/` works after a direct refresh.

## Design and implementation

- Tailwind CSS and customized shadcn/ui components for buttons, dialogs and form inputs.
- Framer Motion for project reveals and Lenis for scrolling. Reduced motion preferences are respected.
- React Three Fiber and Three.js for a lazy-loaded trefoil point cloud. A Canvas renderer handles browsers without WebGL 2. The animation can be paused and stops offscreen.
- next-themes remembers the selected light or dark palette on the device.
- Geist is hosted locally. See the font and shadcn license files in `public/`.

Design references include [Brittany Chiang](https://brittanychiang.com/), [Dennis Snellenberg](https://dennissnellenberg.com/), [Aceternity UI](https://ui.aceternity.com/) and [Portfolio3d](https://github.com/utsav1103/Portfolio3d).
