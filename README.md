# Eerla Durga Prasad — Portfolio Website

A single-page developer portfolio built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, GSAP + ScrollTrigger, Lenis, and React Three Fiber.

## Setup & Local Development

1. Place your resume PDF at `public/resume.pdf` so the **Download Resume** button serves your file directly.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm run start
```

## Editing Portfolio Content

All text, skills, projects, achievements, education timeline, and contact details live in a single data module:
- [`src/data/portfolio.ts`](src/data/portfolio.ts)

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default **Next.js** framework preset (`npm run build`).
4. Click **Deploy**.
