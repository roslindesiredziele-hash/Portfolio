# Personal Portfolio

The source for [desiredziele.dev](https://desiredziele.dev), a lightweight portfolio presenting my software engineering projects, technical focus, and internship availability.

The site uses plain HTML, CSS, and JavaScript. It has no framework, build step, analytics, or third-party tracking scripts. Project descriptions distinguish finished work from work in progress and include evidence and known limitations.

## Project structure

```text
Portfolio/
├── assets/
│   ├── Desire_Dziele_CV.pdf
│   ├── favicon.svg
│   └── og-image.svg
├── CNAME
├── index.html
├── script.js
├── styles.css
└── README.md
```

## Run locally

No package installation is required.

```bash
python -m http.server 8000
```

Open <http://localhost:8000> and stop the server with `Ctrl+C`.

## Deployment

GitHub Pages publishes the repository root from the `master` branch. The `CNAME` file configures the custom domain `desiredziele.dev`.

1. Commit and push verified changes to `master`, or merge a reviewed pull request.
2. Check the Pages deployment in the repository's **Actions** tab.
3. Verify the published site at <https://desiredziele.dev>.

## Accessibility

- A skip link lets keyboard users bypass navigation.
- The mobile menu exposes `aria-expanded` and uses `aria-controls`.
- Navigation remains visible if JavaScript is unavailable; the collapsible menu is enabled only after its handlers initialize.
- Pressing `Escape` closes an open mobile menu and returns focus to the Menu button.
- Visible keyboard focus styles and reduced-motion preferences are respected.
