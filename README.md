# MUIS Website — Frontend

Official frontend for **Metropolitan University Islamic Society (MUIS)** — a community platform for Muslim students covering events, activities, blog, membership, and outreach.

**Live demo:** [https://muis-website-frontend.vercel.app](https://muis-website-frontend.vercel.app)

---

## Overview

Single-page marketing site and content hub built to spec for MUIS. Includes a full homepage (hero, activities, mission/vision, events, blog, leadership, sponsors, CTA), dedicated routes for events/blog/get-involved/contact/partners, and UI previews for auth and dashboard. Content is currently mock data in `src/data/`; forms and auth are frontend-only until backend integration.

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Fonts | Outfit (EN), Hind Siliguri (BN-ready) |
| Deploy | Vercel |

## Features

- Responsive navbar with dropdowns and mobile menu
- Homepage sections with scroll animations and auto-sliders
- Events (upcoming / past / detail + countdown)
- Blog with like, comment, and share UI
- Member, volunteer, and sponsor application forms
- Leadership modals and sponsor marquee (reduced-motion fallback)
- MUIS design system — navy `#23204f`, gold `#daa964`, WCAG-friendly contrast

## Local Development

```bash
git clone https://github.com/YOUR_USERNAME/muis-website.git
cd muis-website
npm install
npm run dev
```

App runs at [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev      # development server
npm run build    # production build
npm run start    # serve production build
npm run lint     # ESLint
```

## Project Structure

```
src/
├── app/              # routes (App Router)
├── components/       # layout, home sections, forms, UI
├── data/             # mock content (events, blog, leadership, sponsors)
└── lib/              # shared utilities
```

## Roadmap

- [ ] Authentication (NextAuth / Clerk)
- [ ] CMS or admin panel for exec content updates
- [ ] Form backend + reCAPTCHA + email notifications
- [ ] Real assets (hero, events, leadership photos, sponsor logos)
- [ ] Bangla language toggle

## License

Private — Metropolitan University Islamic Society.
