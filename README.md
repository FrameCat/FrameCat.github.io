# FrameCat — portfolio site

A single-page, static portfolio for FrameCat. No build step, no dependencies —
just HTML, CSS and a little vanilla JavaScript.

## Structure

```
docs/
├── index.html          # all page content
├── styles.css          # design system + layout + responsive rules
├── script.js           # nav, reveal animations, gallery, lightbox, copy-email
├── assets/
│   ├── brand/          # logo, avatar, favicons, PWA icons
│   ├── screenshots/    # Shift Code key art + thumbnails (WebP)
│   └── og.jpg          # social share image
├── site.webmanifest    # PWA metadata
├── robots.txt
├── sitemap.xml
├── .nojekyll           # tells GitHub Pages to skip Jekyll
└── README.md
```

## Local preview

Any static file server works. From the repository root:

```sh
python -m http.server 8765 --directory docs
```

Then open <http://localhost:8765/>.

## Publishing with GitHub Pages

1. Commit the `docs/` folder to the repository.
2. On GitHub go to **Settings → Pages**.
3. Set **Source** to *Deploy from a branch*, branch `main`, folder `/docs`.
4. Save. The site goes live at `https://<user>.github.io/<repo>/`.

The site is written with relative asset paths, so it works from any subpath.

## Before you go live

The social/SEO URLs currently assume `https://framecat.github.io/Shift-Code/`.
If the site lives somewhere else, update:

- `index.html` — `og:image`, `og:url`, `twitter:image`, JSON-LD `url` + `logo`
- `robots.txt` — `Sitemap:` line
- `sitemap.xml` — `<loc>`

## Editing content

- **Copy and links:** `docs/index.html`. Social URLs and the email address
  (`framecatgames@gmail.com`) appear in the contact section and footer.
- **Colors and type:** CSS custom properties at the top of `docs/styles.css`
  (`--yellow`, `--pink`, `--mint`, `--lilac`, fonts, spacing).
- **Screenshots:** replace files in `docs/assets/screenshots/` and update the
  `data-full`, `data-caption`, `data-alt` and `<img>` attributes on the matching
  `data-thumb` buttons in `index.html`.
