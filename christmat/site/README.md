# Festive Utility — Site

This is a small static site demonstrating the "Cutting Through the Holiday Noise" strategy.

Files:

- `index.html` — single-page site with hero, features, deliverables, and resource links
- `styles.css` — theme-aware CSS (cozy & modern)
- `tokens.json` — simple token file with colors for each theme

How to view locally:

1. Open `christmat/site/index.html` in your browser.

Or run a simple local server (PowerShell) from the `portfolio` folder:

```powershell
Set-Location -Path 'c:\Users\HomePC\Documents\my project\portfolio'
# Python 3: start a server on port 8000
python -m http.server 8000
# Then open http://localhost:8000/christmat/site/index.html
```

Deploy options:

- Push to GitHub and enable GitHub Pages on the `main` branch (or the `docs/` folder). The site is ready for basic hosting.
- Host on Netlify / Vercel by pointing to the repo.

Quick Git commands to initialize and push (run from project root):

```powershell
Set-Location -Path 'c:\Users\HomePC\Documents\my project\portfolio'
git init
git add .
git commit -m "Add christmat site and strategy docs"
git branch -M main
git remote add origin <your-remote-url>
git push -u origin main
```

If you prefer the GitHub CLI (creates repo and pushes):

```powershell
gh repo create username/christmat-portfolio --public --source=. --remote=origin --push
```

To produce a downloadable package for a client, run the `create_zip.ps1` script from the project root:

```powershell
Set-Location -Path 'c:\Users\HomePC\Documents\my project\portfolio'
.\christmat\create_zip.ps1
```
