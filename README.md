# Roshan — Modern Minimal Portfolio (Next.js App Router + Tailwind + MongoDB)

A sleek, minimal, and responsive portfolio built with **Next.js (App Router)**, **TailwindCSS**, and **MongoDB** for storing contact form submissions.

## Features
- Sections: About, Skills, Projects (with GitHub/Live Link), Research, Contact
- Modern minimal theme with subtle animation
- Responsive, dark UI with accent color
- Contact form (name, email, phone, message) stored in MongoDB
- App Router + API route `/api/contact` using Mongoose

## Quick Start
1. Install deps
```bash
npm install
```
2. Create `.env.local` from `.env.example` and set `MONGODB_URI`.
3. Run dev
```bash
npm run dev
```
4. Open http://localhost:3000

## Deploy
- Vercel: add `MONGODB_URI` as an env variable.

## Customize
- Edit content in `app/(sections)` files and `components/*`.
- Update `projectsData` in `app/projects/page.jsx` with your real repo/live links.
