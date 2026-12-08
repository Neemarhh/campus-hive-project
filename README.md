# Campus Hive — Frontend prototype

This is the first frontend-only milestone for Campus Hive, built with React and Vite.

## Included
- Responsive homepage and desktop/mobile navigation
- Hero section and property search panel
- Accommodation categories and sample property cards
- Search/filter controls, saved properties, and property details
- Student and Property Manager sign-up selection
- Login modal
- Illustrative map view (not connected to real coordinates yet)

## Not connected yet
There is no backend, database, real authentication, email verification, owner authorisation, payment processing, or real booking submission. Forms and listings use demo data in the browser.

## Important logo note
The header currently uses a temporary house mark and wordmark. Replace it with the exact original Campus Hive logo from the user's first reference image:
1. Save the original logo as `src/assets/campus-hive-logo.png`.
2. In `src/App.jsx`, update the `Logo` component to render that image, for example:
   `<img src="/src/assets/campus-hive-logo.png" alt="Campus Hive" />`
The original logo artwork was not available as a separate image file when this project was generated, so it has intentionally not been redrawn.

## Run locally
Install Node.js (LTS), then in this folder run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

To test a production build:

```bash
npm run build
npm run preview
```

## Next frontend tasks
1. Insert the exact logo asset and chosen hero building photo.
2. Confirm real property categories, labels, and sample content.
3. Improve listing filters and property details.
4. Add real map tiles and verified property coordinates.
5. Build dedicated student and PM dashboard screens.
6. Test mobile and desktop layouts.

Only after the frontend screens are agreed and tested should backend development begin.