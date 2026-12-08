# FrameCat — portfolio

This is the repo behind <https://framecat.github.io/>. One page, no build step,
no frameworks — just HTML, CSS and a bit of vanilla JavaScript. I kept it as
simple as I could so I can change something without breaking the rest.

## What's in here

```
.
├── index.html            all the text, links and images
├── styles.css            the design: colors, layout, breakpoints
├── script.js             menu, scroll animations, gallery, copy email
├── assets/
│   ├── brand/            logo, avatar, favicons, PWA icons
│   ├── screenshots/      Shift screenshots (WebP)
│   └── og.jpg            image shown when the link is shared
├── site.webmanifest      PWA info
├── robots.txt
├── sitemap.xml
├── .nojekyll             tells GitHub Pages to skip Jekyll
└── README.md
```

## Run it locally

Any static server works. From the repo root:

```sh
python -m http.server 8765
```

Then open <http://localhost:8765/>. Opening `index.html` directly mostly works
too, but the gallery and some animations need a real server to behave.

## How it's published

The repo is called `FrameCat.github.io`, so GitHub Pages serves the root of
`main` at <https://framecat.github.io/>. There's no build step: whatever I
commit is what goes live. Same reason the asset paths are relative, so the site
works from any subpath.

If I ever rename the repo or move the site, these absolute URLs have to change:

- `index.html` — `og:image`, `og:url`, `twitter:image`, the JSON-LD `url` and `logo`
- `robots.txt` — the `Sitemap:` line
- `sitemap.xml` — `<loc>`
- `site.webmanifest` — icons and `start_url`

## Editing it

- **Text and links:** `index.html`. The email `framecatgames@gmail.com` shows up
  in the nav, the contact section and the footer.
- **Colors, fonts, spacing:** the CSS variables at the top of `styles.css`.
- **Screenshots:** replace the files in `assets/screenshots/` and update the
  `data-full`, `data-caption`, `data-alt` and `<img>` attributes on the matching
  `data-thumb` button.
- **Social links:** the contact section, same file as everything else.

## About the copy

The text is first person and mostly honest: Shift is my first game, it's small
and a bit rough, and that's the point. If something on the page stops being
true — status, platforms, versions, the week it took — I'd rather fix it than
leave it sounding better than it is.

## License

It's my code and my art, but take whatever is useful. No restrictions.
