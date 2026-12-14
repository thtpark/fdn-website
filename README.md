# Foundation Website (`thtpark/fdn-website`)

Public static website for **Foundation**, hosted on GitHub Pages at `https://thtpark.github.io/fdn-website/`.

## Source alignment

Site content, versions, quick-start onboarding command, documentation links, and locally optimized UI previews track the latest `main` branches of:

- [`thtpark/fdn`](https://github.com/thtpark/fdn) (`v0.3.84` — self-hosted Go coordination server, worker daemon, and CLI, Apache License 2.0)
- [`thtpark/fdn-ui-macos`](https://github.com/thtpark/fdn-ui-macos) (`0.4.32` — native SwiftUI macOS desktop app with Tasks Focus/Board/List and pinned Founder AI assistant, Apache License 2.0)
- [`thtpark/fdn-ui-ios`](https://github.com/thtpark/fdn-ui-ios) (`0.3.28` — native SwiftUI iOS and iPadOS Founder app with simplified 4-tab navigation and Focus/Board/List tasks, Apache License 2.0)

The front page focuses on concise positioning, The Foundation Philosophy (`MANIFESTO.md`), and app visuals while linking directly to `AGENTS.md`, `COMMANDS.md`, `SCHEMA.md`, `DEPLOYMENT.md`, `DEVELOPMENT.md`, `IMPROVEMENT.md`, `MANIFESTO.md`, and `LICENSE` in `thtpark/fdn` for full protocol, storage, and security documentation. All screenshots under `site/assets/screenshots/` are optimized local copies from `fdn-ui-macos/Assets/Screenshots/` and `fdn-ui-ios/Screenshots/` and are labelled on the site as deterministic mock-data previews.

## Repository layout

```text
.
├── .github/workflows/pages.yml   # GitHub Actions Pages validation & deployment workflow
├── scripts/
│   ├── check.py                  # Static integrity validator (assets, links, alt/meta tags, no CNAME)
│   └── serve.py                  # Local preview server mounted at /fdn-website/
└── site/                         # Published GitHub Pages artifact root (no runtime build step)
    ├── .nojekyll
    ├── index.html
    ├── 404.html
    ├── favicon.svg
    ├── css/styles.css
    ├── js/app.js
    └── assets/
        ├── brand/
        ├── og-card.png
        └── screenshots/{macos,ios}/
```

The site uses plain semantic HTML, modular CSS, and progressive-enhancement vanilla JavaScript with zero third-party runtime CDN or npm dependencies.

## Local preview & validation

Requirements: Python 3 (`python3`, standard library only).

1. Validate all relative asset paths, anchors, `alt` text, Open Graph meta tags, and absence of any `CNAME` file:

```sh
python3 scripts/check.py
```

2. Serve the site locally under the `/fdn-website/` subpath (matching `https://thtpark.github.io/fdn-website/`):

```sh
python3 scripts/serve.py --port 4173
```

Open `http://127.0.0.1:4173/fdn-website/` (requests to `/` redirect to `/fdn-website/`). To preview at root domain (`/`), run `python3 scripts/serve.py --base-path '' --port 4173`.

## GitHub Pages deployment

Deployment runs automatically through `.github/workflows/pages.yml` on every push to `main` (and via manual `workflow_dispatch`):

1. Runs `python3 scripts/check.py`.
2. Configures Pages via `actions/configure-pages@v6`.
3. Uploads `./site` via `actions/upload-pages-artifact@v5`.
4. Deploys via `actions/deploy-pages@v5`.

### One-time repository admin setup

If GitHub Pages is not yet enabled on `thtpark/fdn-website`, a repository administrator must enable it once in **Settings → Pages → Build and deployment → Source: GitHub Actions**.

### Moving to a custom domain later

Every stylesheet, script, favicon, image, and internal link uses relative `./` paths, so the site deploys without code changes at either `/fdn-website/` or a root custom domain (`fdn1.tech` / `fdn.works`). No `CNAME` file is committed while hosting on `github.io`. When migrating later, update the canonical/Open Graph URLs (`og:url`, `og:image`, `twitter:image`, `<link rel="canonical">`) in `site/index.html` and configure the custom domain in GitHub Pages settings.
