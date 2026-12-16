# Portfolio site — Mohamed Samir

One static page, no build step, no dependencies, no external fonts or scripts. Open `index.html`
in a browser and it works, offline too.

## Files

- `index.html` — the whole site: markup, styles and an inline SVG favicon in one file
- `Mohamed-Samir-CV.pdf` — the CV the "CV" and "Download CV" buttons link to
- `cv.html` — the print source of that PDF. Not linked from the site; keep it for editing.

All links inside `index.html` are relative (`Mohamed-Samir-CV.pdf`), so the site works from a
subfolder such as a GitHub Pages project page.

## How it is published

GitHub Pages, straight from this repository: **Settings → Pages**, source **Deploy from a branch**,
branch **main**, folder **/ (root)**. A push to `main` republishes within about a minute.

- Site: https://mohamedsamir504.github.io/portfolio/
- CV: https://mohamedsamir504.github.io/portfolio/Mohamed-Samir-CV.pdf

A custom domain can be added later under Settings → Pages → Custom domain; nothing in the files
needs to change.

## Editing the content

Everything lives in `index.html`, section by section: hero, experience (`id="experience"`),
how I work (`id="method"`), skills (`id="skills"`), practice (`id="practice"`),
background (`id="background"`), contact (`id="contact"`).

## Re-exporting the CV

```
google-chrome --headless=new --no-pdf-header-footer \
  --print-to-pdf=Mohamed-Samir-CV.pdf cv.html
```

The CV is two A4 pages: page one carries the security work and practice, page two the skills,
training and education. Check with `pdfinfo Mohamed-Samir-CV.pdf`.
