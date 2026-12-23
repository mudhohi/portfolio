# mudhohi.dev

Personal portfolio built with React (Vite), Tailwind CSS v4 and Framer Motion.

## Run locally

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # output in dist/
npm run preview   # serve the build
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New > Project**, import the repository.
3. Keep the detected Vite settings and click **Deploy**.

Or from this folder: `npx vercel`

## Edit content

Everything is in `src/data/portfolio.js`. Colors and fonts are in the `@theme`
block of `src/index.css`.

## Look and interactions

- Glass panels, buttons, arrows and dots are defined once in `src/index.css`.
- `src/hooks/usePointerLight.js` lights the panel under the pointer and tilts `.tilt` panels.
- A skill shows a number when a project tag matches it; `skillAliases` in
  `portfolio.js` handles different spellings.
- Certificates are split into two tabs, courses and committee & organization
  (`mbecCertificates`), each with its own 3D ring (`CertificateRing.jsx`): drag,
  arrows or dots.
- The contact section has a second cube; its words are `contactStage` in `portfolio.js`.

- Awards are the `awards` list in `portfolio.js`; poster images are in `public/media/awards/`.

## Mini game

"Beat the Model" (`src/components/Game.jsx`): the visitor guesses the class of a new point
on a scatter plot and competes with a k-nearest-neighbors model over 10 rounds. The last five have less data, which the model handles worse. After
each answer the board is shaded with the model's decision areas, and a slider changes K
to show how the border moves (the score still uses the default `K`). Data
shapes, round count and `K` are in `src/game.js`.

## 3D hero

The glass cube hero is in `src/components/Hero.jsx` (markup), `Hero.css`
(layout) and `src/three/` (WebGL). Its text is the `hero` object in
`src/data/portfolio.js`. The cube model loads from the CloudFront URL in
`src/three/glassScene.js`; if that fails, a built-in rounded box is used.
Your photo is `public/media/profile.webp`, a cut-out with a transparent background.

## Photos and certificates

Images are in `public/media/`. To add one:

1. Save a full-size image (about 1600 px wide) and a small `-thumb` copy
   (about 640 px wide) in `photos/` or `certificates/`, both as `.webp`.
2. In `src/data/portfolio.js`, add it with `photo(...)` to a role's `photos` or an
   organization's `gallery`, or with `certificate(...)` to `mbecCertificates`.

Remove location metadata and hide personal details before adding a picture:
everything in `public/` is visible to anyone.

## Structure

```
.
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── vercel.json
├── public/
│   ├── favicon.svg
│   ├── media/profile.webp
│   └── media/{photos,certificates,awards}/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/portfolio.js
    ├── game.js
    ├── three/{glassScene,shaders}.js
    ├── hooks/{useGlassScene,usePointerLight}.js
    └── components/
        ├── Navbar.jsx, Rail.jsx
        ├── Hero.jsx, Hero.css, CubeArrows.jsx
        ├── Profile.jsx, About.jsx, Skills.jsx, Projects.jsx
        ├── Experience.jsx, Awards.jsx
        ├── Certifications.jsx, CertificateRing.jsx
        ├── Contact.jsx, Game.jsx
        ├── Section.jsx, Media.jsx, SocialLinks.jsx
        └── Icon.jsx
```
