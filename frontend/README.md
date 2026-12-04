# Portfolio Atlas Frontend

React + TypeScript + Vite frontend for the interactive portfolio map.

## Setup

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173` and proxies `/api` requests to FastAPI at `http://127.0.0.1:8000`.

Run `npm run build` to type-check and create a production build.

## How the portfolio is organized

- `src/App.tsx` contains the map home, milestone interactions, detail-page layout and profile lakes.
- `src/data/portfolio.json` is the single content source for the eight milestone stories and social links.
- Clicking a map pin or milestone card opens a dedicated `#/location/<id>` field-journal page.
- GitHub and LinkedIn open their profile pages. The LeetCode pool remains visibly unlinked until the correct personal profile URL is supplied.

The water-drop sound is synthesized in the browser only after a user clicks a working profile link. It does not autoplay.

## Landmark detail locations

The homepage keeps the continuous atlas map. Opening a landmark switches to a separate treasure-map / secret-lair background drawn as its own SVG layer; it does not render the homepage map. The detail background deepens through eight parchment tones according to the landmark number. The number is also shown as a stamped marker beside the project title. The article panels adapt their text contrast as the background darkens.

## Typography

The frontend bundles the OpenMono web font under `public/fonts/openmono/` so visitors do not need to install it locally. Regular, Semibold and Bold WOFF2 styles are included with the SIL Open Font License 1.1 in `public/fonts/openmono/OFL.txt`. Detail-page text sizes and ink colours adapt to each landmark's parchment depth. The first education milestone labels its information panel "Where I'm Learning". The homepage profile lakes link to GitHub, LinkedIn and LeetCode.
