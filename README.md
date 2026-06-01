# 🎮 Dodoverse

A neon-arcade game discovery hub built with **React + Vite + Tailwind CSS**. Dodoverse curates
external links to **free PC games**, sending players straight to official, legal download sources.

> Two pages: a marketing **Home** page and a searchable **Games** library.

## ✨ Features

- ⚡ **Vite + React 19** with React Router (2 routes: `/` and `/games`)
- 🎨 Custom neon-arcade Tailwind theme (acid-green / magenta / cyan on deep space ink)
- 🧩 Fully componentised (`Navbar`, `Hero`, `GameCard`, `Features`, `Footer`, …)
- 🔍 Live search + genre filtering on the Games page
- 🖼️ Game art from Steam's CDN with a graceful fallback if an image fails
- 📱 Responsive, with a mobile nav menu and scroll-reveal animations

## 🚀 Getting started

```bash
# 1. install dependencies
npm install

# 2. run the dev server
npm run dev

# 3. build for production
npm run build && npm run preview
```

Then open the URL Vite prints (usually http://localhost:5173).

## 🗂️ Project structure

```
dodoverse/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx              # entry point
    ├── App.jsx               # routes + layout
    ├── index.css             # Tailwind + custom atmosphere utilities
    ├── config.js             # brand / contact details (edit here)
    ├── data/
    │   └── games.js          # game catalogue + helpers
    ├── hooks/
    │   └── useReveal.jsx      # scroll-into-view hook
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── Logo.jsx
    │   ├── Hero.jsx
    │   ├── Marquee.jsx
    │   ├── FeaturedGames.jsx
    │   ├── GameCard.jsx
    │   ├── Features.jsx
    │   ├── Categories.jsx
    │   ├── CTA.jsx
    │   └── Reveal.jsx
    └── pages/
        ├── Home.jsx
        └── Games.jsx
```

## ✏️ Customising

- **Contact details** → `src/config.js` (email + Instagram)
- **Games list** → `src/data/games.js` (add objects; art auto-loads from the Steam app id)
- **Colours / fonts / animations** → `tailwind.config.js`

## 📦 Deploying

This is a standard Vite SPA. For static hosts (Netlify, Vercel, GitHub Pages) make sure unknown
routes fall back to `index.html`. On GitHub Pages, swap `BrowserRouter` for `HashRouter` in
`src/main.jsx` to avoid 404s on refresh.

## ⚖️ Disclaimer

Dodoverse hosts **no** game files. It only links to official, legal free-to-play sources. All game
titles, logos and artwork belong to their respective owners.
