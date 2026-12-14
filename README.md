# Daniel Echeveste — Portfolio

Personal portfolio of **Daniel Echeveste González**, Full Stack & Frontend Developer.

🔗 **Live:** https://daniel-echeveste.github.io/

## Features

- Bilingual (English / Spanish), auto-detected from the browser and remembered between visits
- Dark / light mode
- Animated sections with Framer Motion
- Project carousel (Swiper) with video previews
- Contact form powered by EmailJS
- Experimental 3D view built with React Three Fiber (loaded on demand)

## Tech stack

React 18 · Vite · Tailwind CSS 4 · Framer Motion · Swiper · Three.js / React Three Fiber · EmailJS

## Getting started

```bash
npm install
npm run dev      # dev server (HTTPS, open on the local network)
npm run build    # production build into ./build
npm run deploy   # build and publish ./build to the gh-pages branch
```

## Project structure

```
public/          static files (CV, icons, project media, 3D model)
src/
  App.jsx        layout, dark mode and 3D toggle
  hooks/         language context and helpers
  traditionalPortfolio/
    sections/    About, Experience, Education, Skills, Projects, Certifications, Contact, Footer
    components/  navbar, gallery, images, translations
  3D assets/     React Three Fiber scene
```

Texts for both languages live in `src/traditionalPortfolio/components/translations.jsx`.

## Credits

"Low poly man working at a table with a laptop" (https://skfb.ly/o7XDs) by Agor_2012, licensed under [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/).
