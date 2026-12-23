# Personal Portfolio

The source for the live portfolio at [roslindesiredziele-hash.github.io/Portfolio](https://roslindesiredziele-hash.github.io/Portfolio/). It presents my C++-focused software engineering profile, completed projects, technical interests, education, and Summer 2027 internship objective.

The site uses plain HTML, CSS, and JavaScript. It has no framework, build step, analytics, or third-party tracking scripts. Project descriptions distinguish completed work from work in progress and explain evidence and known limitations.

The public presentation is aligned with my [LinkedIn profile](https://www.linkedin.com/in/roslindesziele/) and [GitHub profile](https://github.com/roslindesiredziele-hash): C++17, algorithms and data structures, testing, benchmarking, and reliable software. Systems programming, Linux, embedded development, and performance engineering are presented as areas of interest rather than established specialisations.

## Project structure

```text
Portfolio/
├── assets/
│   ├── Desire_Dziele_CV.pdf
│   ├── favicon.svg
│   └── og-image.svg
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

Open <http://localhost:8000/> when serving the repository root. Stop the server with `Ctrl+C`.

## Deployment

GitHub Pages publishes the repository root from the `master` branch:

<https://roslindesiredziele-hash.github.io/Portfolio/>

1. Commit and push verified changes to `master`, or merge a reviewed pull request.
2. Check the Pages deployment in the repository's **Actions** tab.
3. Verify the published site and its assets at the URL above.

## Accessibility

- A skip link lets keyboard users bypass navigation.
- The mobile menu exposes `aria-expanded` and uses `aria-controls`.
- Navigation remains visible if JavaScript is unavailable; the collapsible menu is enabled only after its handlers initialize.
- Pressing `Escape` closes an open mobile menu and returns focus to the Menu button.
- Visible keyboard focus styles and reduced-motion preferences are respected.
