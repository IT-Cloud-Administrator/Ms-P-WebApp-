# Riverside Academy – Demo School Website (HTML/CSS/JS)

This is a **fully static** demo school website — ready to deploy on any static hosting.

## Folder structure

- `index.html`
- `style.css`
- `script.js`
- `images/` (all local images)
- `favicon.png`

## Run locally

### Option A: Just open `index.html`
Double click `index.html` (works in most browsers).

### Option B: Use a simple local server (recommended)

**Python:**
```bash
python -m http.server 5500
```
Then open: `http://localhost:5500/`

## Deploy (static hosting)

### GitHub Pages
1. Create a GitHub repo and upload the folder contents.
2. In **Settings → Pages**, set source to `main` branch and `/root`.

### Netlify / Vercel
- Drag-and-drop the folder, or connect the repository.
- No build command needed.

## Customize
- Replace the demo text in `index.html`
- Replace images in `images/`
- Update contact details in the Contact section

> Note: Forms are demo-only (no backend). Connect to Formspree, Netlify forms, or your API.
