# Badhan Das — portfolio

React + Vite. Dark theme, film-reel details.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
```

## Edit content

Everything you'd want to change is in **`src/data.js`**:

- `profile` — name, intro, email, links, `cvUrl`, `currentlyWatching`
- `projects` — add screenshots to `public/projects/` and set `image: '/projects/x.png'`; set `github` / `live` links per project
- `films` — your favourite films (`title`, `director`, `year`, optional `poster` in `public/films/`)
- `journey`, `stack`, `about`

CV: put the PDF at `public/cv.pdf` and set `cvUrl: '/cv.pdf'`.

Portrait: `src/assets/portrait.webp`.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On vercel.com → Add New Project → import the repo.
3. Framework preset: Vite. Build command `npm run build`, output `dist`. Deploy.

## Where things live

- `src/App.jsx` — sections and the small helpers (edge code, scroll timecode, project frame reveal)
- `src/index.css` — colours, type, layout, animations (respects reduced motion)
