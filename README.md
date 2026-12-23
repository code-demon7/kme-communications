# KME Communications — concept experience

An independent concept website for KME Communications LTD: a healthcare-first communications group
(founded Cairo 2009, offices in Cairo, Riyadh, Dubai, Istanbul and London).

This is a **concept proposal**, not an official website, and it carries that line in the footer.

## Stack

- Vite 5 + React 18 (JavaScript, ES modules)
- Three.js with React Three Fiber (real WebGL scenes, no CSS 3D fakes)
- GSAP for the hero timeline and scroll-driven sequences
- Lenis for smooth scrolling
- Plain CSS design system (no UI framework)

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # production build to dist/
npm run preview   # serve the production build
```

Deployed with GitHub Pages from the `gh-pages` branch.
Live: https://code-demon7.github.io/kme-communications/

`base` in `vite.config.js` is `/kme-communications/`; change it if the site moves to another path or a domain.

## Structure

```
src/
  data/site.js        all content: services, projects, offices, group, industries, insights
  three/              HeroScene, ExhibitionScene, GlobeScene (R3F components)
  components/         Scene (lazy mount + WebGL + reduced-motion gate), Cursor, Reveal
  pages/              Home, About, Services, ServiceDetail, Work, ProjectDetail, Group,
                      Industries, Insights, Contact, NotFound
  styles.css          design system and layout
docs/                 research, sources, asset inventory, testing notes
```

## What is real and what is placeholder

- **Real:** the 3D scenes, the globe markers (real office coordinates), all navigation and routes,
  the project filters, the contact form validation.
- **Placeholder:** project imagery is generated artwork, labelled as such on the page. Replace with
  photography supplied by the company.
- **Not connected:** the contact form has no server. It validates, then opens the visitor's email
  client with the message ready. The page says so; it never claims a submission succeeded.
