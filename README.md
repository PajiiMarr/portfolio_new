# Marlo B. Manon-og: Portfolio

Static portfolio site built with HTML5, CSS3 and vanilla JavaScript. A small Python script discovers images and certificates and writes the registry `js/assets.js`. No frameworks, backend or database.

## Structure
```text
portfolio/
├── index.html
├── css/style.css
├── js/script.js        # rendering logic (no data here)
├── js/assets.js        # generated + editable asset registry
├── assets/
│   ├── images/{profile,projects,projects/samples}/
│   └── documents/{cv.pdf, certificates/}
├── scripts/generate_assets.py
└── README.md
```

## Run locally
Use a local HTTP server (opening `index.html` directly can break asset loading):
```bash
cd portfolio
python scripts/generate_assets.py
python -m http.server 8000
```
Open http://localhost:8000.

## Add project images
1. Put the image in `assets/images/projects/` (completed projects) or `assets/images/projects/samples/` (sample projects, shown in their own section).
2. Run `python scripts/generate_assets.py`.
3. Open `js/assets.js` and fill in the new entry: `title`, `category`, `description`, `problem`, `technologies`, `features`, `github`, `demo`.

Supported: JPG, JPEG, PNG, WebP, SVG. To add a project with no image, add an entry to `projects` in `js/assets.js` by hand; the generator never removes it.

## Add certificates
1. Put the file (PDF, PNG, JPG, JPEG or WebP) in `assets/documents/certificates/`. Subfolders are scanned.
2. Run `python scripts/generate_assets.py`.
3. Edit its entry in `js/assets.js`: `title`, `issuer`, `date`, `kind` (`Course`, `Job Simulation` or `Certification`), `description`.

PDFs open in a new tab in the browser's PDF viewer. Images open in a preview modal. Both have a Download button.

## How regeneration works
- Entries are matched by file path, so your edited metadata stays attached.
- New files are added with the filename as the title.
- Removed files are flagged `"missing": true` and hidden, but their metadata is kept. Restoring the file clears the flag.
- `js/assets.js` must stay valid JSON inside `window.PORTFOLIO_ASSETS = {...};` (double quotes, no trailing commas).

## Update the CV
Replace `assets/documents/cv.pdf` (keep the filename). Also update the text in `index.html` (hero, about, skills, education) when your CV changes.

## Deploy
Upload the folder to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages). No build step. Run the generator before deploying.

## Notes
- GitHub and LinkedIn links are not shown because none were provided. Add them to the hero and contact sections in `index.html`.
- Project buttons for source code and demos appear only when `github` or `demo` is set to an `https://` URL.
