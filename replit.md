# Ahmed Rabea Portfolio

## Overview

Standalone React + Vite portfolio website. No monorepo, no backend. Runs with plain `npm`.

## Stack

- **Framework**: React 18 + Vite 5
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animation**: Framer Motion
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: lucide-react, react-icons
- **Package manager**: npm
- **Node.js version**: 24

## Project Structure

```
/
├── src/
│   ├── components/         # Page sections (Navbar, Hero, About, Skills, Projects, Timeline, Contact, Footer)
│   ├── components/ui/      # shadcn/ui primitives
│   ├── pages/              # Home.tsx, not-found.tsx
│   ├── hooks/              # use-mobile, use-toast
│   ├── lib/                # utils (cn helper)
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css           # Tailwind v4 CSS-first config + custom theme
├── public/
│   ├── AhmedRabea_CV.pdf   # CV download
│   ├── food-app-preview.png
│   ├── ecommerce-app-preview.png
│   ├── profile.png         # Profile photo
│   └── favicon.svg
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Key Commands

- `npm run dev` — start dev server (port 8081)
- `npm run build` — production build → `dist/`
- `npm run preview` — preview production build

## Deployment (Vercel)

- No special config needed — Vite builds to `dist/`
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## Portfolio Content

- **Owner**: Ahmed Rabea Mohamed — Flutter Developer & CS student
- **Sections**: Navbar, Hero, About, Skills, Projects, Timeline (Experience), Contact, Footer
- **Projects**: Food Delivery App (Flutter + Riverpod), E-commerce App (Flutter + Firebase + Bloc)
- **Contact**: aarr882004@gmail.com | GitHub: AhmedRabea4458 | LinkedIn: ahmedrabea886
- **CV**: `/AhmedRabea_CV.pdf` (Download CV button in Navbar + Hero)
