# Piushi Sharma — Personal Portfolio ♡

A cozy, dreamy, Pinterest-inspired personal portfolio for **Piushi Sharma**, a first-year B.Tech Computer Science and Engineering student at Newton School of Technology.

> *"Still learning, always building, and curious about what's next."*

## ✨ Highlights

- **Soft pastel editorial journal aesthetic** (lavender, blush pink, cream, lilac, and soft sage green) with subtle washi tape, polaroid framing, and spiral notebook details.
- **Easy-to-expand Project Gallery** driven by [`data/projects.js`](./data/projects.js) with category filters, bespoke SVG artwork previews, and a project details modal showcasing **What I Learned**.
- **Verified projects & open-source PR log** pulled honestly from [`github.com/piushisharma`](https://github.com/piushisharma) — no invented proficiency scores, stats, or unmerged PR claims.
- **Interactive "Currently Learning ☁️" notebook checklist** saved locally via `localStorage`.
- **Responsive, fast, and accessible** pure HTML, CSS, and ES6 JavaScript (zero build step needed!).

## 🗂️ Structure

```text
Piushi_portfolio/
├── index.html            # Main page & SEO metadata
├── favicon.svg           # Matching pastel sparkle favicon
├── vercel.json           # Clean URLs & security headers for Vercel
├── assets/
│   └── piushi-hero.jpg   # Custom pastel hero illustration
├── data/
│   └── projects.js       # Add future projects & PRs here
├── js/
│   ├── illustrations.js  # Custom pastel SVG previews for project cards
│   └── app.js            # Filtering, modal, notebook, sparkles, scroll spy
└── styles/
    ├── tokens.css        # Color palette, typography & spacing tokens
    └── main.css          # Layout, scrapbook styling & responsiveness
```

## ➕ Adding a New Project

Open `data/projects.js` and add a new object to the `PROJECTS` array — the gallery card, filter behavior, and detail modal will update automatically!

## 🚀 Run Locally

Because it uses ES modules, serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## 🌐 Deployment

Ready for zero-config static deployment on [Vercel](https://vercel.com/).
