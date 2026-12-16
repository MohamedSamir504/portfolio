# Portfolio

Static single page portfolio for Mohamed Samir, web application security.
No build step, no framework, no trackers. Open `index.html` and it runs.

## Files

- `index.html` the page.
- `style.css` all styling. Design tokens live at the top in `:root`.
- `app.js` scroll reveals, sticky header, mobile menu, certificate viewer.
- `og.jpg` 1200x630 link preview for WhatsApp, LinkedIn, Slack.
- `img/portrait.jpg` hero portrait.
- `img/portswigger.webp` the academy dashboard shown in Practice.
- `img/certs/*.webp` the certificates, grouped by issuer on the page.
- `fonts/` Instrument Sans and JetBrains Mono, self hosted, latin subset.
- `Mohamed-Samir-CV.pdf` the CV the buttons download.
- `cv.html` plain HTML CV, kept for printing.

## Editing

Copy is in `index.html`; colours and spacing are the custom properties at the
top of `style.css`. To add a certificate, copy a `.tile` button, change the
`data-src`, `data-title`, `data-issuer` and `data-date` attributes, and add an
image under `img/certs/`. Add `data-ar` as well if the Arabic version should
open from the same tile.

## Publishing

GitHub Pages, deploy from `main`, folder `/ (root)`.
Live at https://mohamedsamir504.github.io/portfolio/
