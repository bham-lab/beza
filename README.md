# Bezakulu — Scholarship Portfolio

A Vite + React + Tailwind CSS portfolio built for a university/scholarship
application, using [react-icons](https://react-icons.github.io/react-icons/)
for all iconography.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for deployment

```bash
npm run build
```

This outputs a static `dist/` folder you can upload anywhere (Netlify,
Vercel, GitHub Pages, or directly to the scholarship portal if it accepts a
zipped static site).

## Structure

```
src/
  components/
    Starfield.jsx      background star animation
    Nav.jsx             sticky nav
    Hero.jsx            headline + stat pills + trajectory line
    About.jsx           motivation + stats
    Timeline.jsx        academic/training timeline
    Project.jsx         featured web-dev project (mockup, not a real screenshot)
    Certificates.jsx    certificate image gallery
    Recommendation.jsx  teacher recommendation pull-quote
    Footer.jsx          contact details
  App.jsx
  main.jsx
  index.css
public/assets/          certificate photos
```

## Notes

- The certificate images live in `public/assets/` — replace or add more
  there and reference them in `Certificates.jsx`.
- The project mockup in `Project.jsx` is a styled placeholder, not a real
  screenshot of the school website. Swap in a real screenshot if you have
  one.
- Colors, fonts, and spacing are defined in `tailwind.config.js`.
