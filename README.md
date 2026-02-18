# Sunflower Letter — A Warm Letter Website

A small, warm, interactive website designed like a personal letter with a sunflower theme. Click to open the letter and read a message full of warmth.

## What’s included

- **Sunflower theme** — Cream, gold, and warm brown palette with subtle sunflower-style accents
- **Letter metaphor** — “Open this letter” button with a wax seal; content appears as a letter on paper
- **Interactivity** — Open/replay letter, paragraph fade-in, gentle animations
- **Responsive** — Works on phones and desktops
- **Static files** — No build step; ready to deploy anywhere that serves HTML/CSS/JS

## Requirements for deployment

- **No server or backend** — The site is static (HTML, CSS, JavaScript only).
- **No build tools** — No Node.js, npm, or bundler required to run or deploy.
- **Hosting** — Any static host works: Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.
- **Optional** — A Git repository (GitHub/GitLab) makes deployment with Vercel/Netlify very easy.

## How to run locally

1. Open the project folder in your editor.
2. Serve the folder with any simple HTTP server, or open `index.html` in a browser.
   - **Option A:** Double-click `index.html` (some features may behave differently without a real server).
   - **Option B (recommended):** From the project folder run:
     - **Node:** `npx serve .` then open the URL shown (e.g. http://localhost:3000).
     - **Python 3:** `python -m http.server 8000` then open http://localhost:8000.

## How to deploy

### Option 1: Vercel (recommended)

1. Create a free account at [vercel.com](https://vercel.com).
2. Install the Vercel CLI: `npm i -g vercel` (optional; you can also use the website).
3. In the project folder, run `vercel` and follow the prompts, or connect your Git repo on the Vercel dashboard and deploy from there.
4. Vercel will serve the root; your `index.html` will be the main page. No extra config needed for this project.

### Option 2: Netlify

1. Create a free account at [netlify.com](https://netlify.com).
2. Drag and drop the project folder onto Netlify’s “Deploy” area, or connect your Git repo and set:
   - **Build command:** leave empty  
   - **Publish directory:** `.` (root)
3. Deploy. Your site will get a URL like `random-name.netlify.app`. You can add a custom domain later.

### Option 3: GitHub Pages

1. Push this project to a GitHub repository.
2. In the repo: **Settings → Pages**.
3. Under “Source” choose **Deploy from a branch**.
4. Branch: `main` (or your default), folder: **/ (root)**.
5. Save. The site will be at `https://<username>.github.io/<repo-name>/`.

### Option 4: Cloudflare Pages

1. Sign up at [pages.cloudflare.com](https://pages.cloudflare.com).
2. Create a project → “Direct Upload” and upload the project folder (or connect Git).
3. Build settings: leave build command and output directory empty (static site).
4. Deploy and use the given `*.pages.dev` URL or add a custom domain.

## Customizing the letter

Edit `index.html` to change:

- **Title** — `<title>` and the `<h1 class="letter-title">` text.
- **Letter body** — The `<p>` tags inside `.letter-body` (greeting, paragraphs, closing, signature).
- **Button text** — “Open this letter” and “Watch the letter again” in the HTML.

Colors and fonts are in `styles.css` (CSS variables at the top). You can tweak those to adjust the sunflower/warm look without changing the structure.

## File structure

```
ForJOJO/
├── index.html    # Main page and letter content
├── styles.css    # Sunflower theme and layout
├── script.js     # Open letter, replay, date, paragraph animation
└── README.md     # This file
```

No dependencies, no `package.json`, no build step — just these files and any host that serves static files.
