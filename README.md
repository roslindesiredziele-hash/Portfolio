# Personal Portfolio

Live site: [roslindesiredziele-hash.github.io/Portfolio](https://roslindesiredziele-hash.github.io/Portfolio/).

This repository contains the source for my software engineering portfolio: technical direction, selected projects, implementation evidence, scope limitations, skills, education and contact details. It is designed to stay consistent with the project cards on my GitHub profile and the technical information on LinkedIn.

## Project presentation

The Projects section uses five responsive cards. Each card includes a custom SVG illustration, repository link, technology stack, concise implementation summary, evidence and known limitations:

1. Custom Linear Containers
2. Tree Museum
3. Sorting Benchmark Suite
4. Credit Card Record Matching
5. Person Management System

The Person Management System links to the repository's master branch. Its README documents the API, authentication, database design, migration, tests, configuration and security limitations.

Cards use a two-column image/content layout on larger screens and a stacked layout on phones. Illustrations use object-fit: contain so the full artwork remains visible; card height follows its content instead of clipping the text. Cards also have hover and keyboard-focus feedback, with reduced-motion preferences respected.

## Technology

- Semantic HTML
- CSS Grid and responsive media queries
- Plain JavaScript for the mobile navigation
- SVG project illustrations
- No frontend framework, package installation, build step, analytics or third-party tracking scripts

## Project structure

~~~text
Portfolio/
├── assets/
│   ├── Desire_Dziele_CV.pdf
│   ├── favicon.svg
│   ├── og-image.png
│   ├── og-image.svg
│   ├── fonts/
│   └── projects/
│       ├── custom-linear-containers.svg
│       ├── tree-museum.svg
│       ├── sorting-benchmark-suite.svg
│       ├── credit-card-record-matching.svg
│       └── person-management-system.svg
├── index.html
├── script.js
├── styles.css
└── README.md
~~~

## Run locally

No dependencies are required. From the repository root:

~~~bash
python -m http.server 8000
~~~

Open http://localhost:8000. Stop the server with Ctrl+C.

## Deployment

GitHub Pages publishes the repository root from the master branch:

[Portfolio website](https://roslindesiredziele-hash.github.io/Portfolio/)

After pushing a change, check the repository's Actions tab for the Pages deployment, then verify the live page and its assets. A clean Git working tree confirms that local changes have been committed; it does not by itself confirm that GitHub Pages has finished deploying.

## Accessibility and responsive behaviour

- A skip link lets keyboard users bypass navigation.
- The mobile menu exposes aria-expanded and aria-controls.
- Navigation remains available if JavaScript is unavailable.
- Pressing Escape closes an open mobile menu and returns focus to the Menu button.
- Project illustrations have descriptive alternative text.
- Project cards respond to hover and keyboard focus.
- Visible focus styles and reduced-motion preferences are respected.
- On narrow screens, project cards stack vertically so the full text remains readable.

## Content policy

Project descriptions distinguish completed work from work in progress. Test counts, technologies and implementation claims should be updated only after checking the relevant repository and test/build evidence. Known limitations are shown rather than hidden.
