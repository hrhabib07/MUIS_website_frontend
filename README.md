# Metropolitan University Islamic Society (MUIS) Website

A modern, accessible website for the Metropolitan University Islamic Society — built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Homepage** with hero, activities, mission/vision, events slider, blog preview, leadership sliders, sponsor marquee, and join CTA
- **Dedicated pages**: Activities, Events (upcoming/past/detail), Blog, Get Involved, Contact, Partners, Auth preview, Dashboard
- **Design system**: MUIS brand colors (#23204f navy, #daa964 gold), Outfit + Hind Siliguri fonts, WCAG-compliant contrast
- **UX**: Scroll animations, auto-sliders, modals, form validation, reduced-motion support

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/              # Next.js App Router pages
├── components/       # UI, layout, home sections, forms
├── data/             # Mock content (events, blog, leadership, etc.)
└── lib/              # Utilities
```

## Next Steps

- Connect authentication (NextAuth, Clerk, etc.)
- Add CMS/admin dashboard for content management
- Replace placeholder images with real assets
- Integrate reCAPTCHA and email backend for forms
- Add Bangla language toggle

## License

Private — Metropolitan University Islamic Society.
