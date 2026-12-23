# Testing notes

What was actually checked, on 23 December 2026, against the production build.

**Environment:** headless Chrome (Puppeteer) at 1440x900 and 390x844, plus the live URL in a real
browser at desktop and iPhone viewport.

Checked and passing:

- Homepage renders, hero GSAP timeline completes (headline transform resolves to identity).
- No console errors and no page errors on the homepage or the services and contact routes.
- One WebGL canvas mounts on the homepage; the exhibition and globe scenes mount only when scrolled
  near the viewport.
- No horizontal overflow at 390px (`documentElement.scrollWidth` equals the viewport width).
- Navigation renders and route changes reset scroll to the top.
- Services list and service detail pages render; work grid renders with filters.
- Contact form validates name, email and project details, and states plainly that nothing is submitted.

Known limitations:

- Reduced-motion mode was implemented (scenes skipped, animation disabled) but has not been tested on
  a real device with that OS setting.
- No Lighthouse or Core Web Vitals run has been done. The 3D bundle is code-split; the main JS chunk is
  ~353 kB and the Three.js chunk ~815 kB (219 kB gzipped) and loads only when a scene mounts.
- Deep links work through a 404.html copy of index.html (GitHub Pages SPA fallback); this has been
  verified for the deployed build's root, not for every route.
