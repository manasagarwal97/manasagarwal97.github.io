# [Manas Agarwal](https://manasagarwal.me/)

I’m a student in Frisco, Texas. My [project write-ups](https://manasagarwal.me/write-ups/) cover everything from designing a model rocket with Heritage Hydrazines to modeling blood cell counts in R. [Math Notes](https://manasagarwal.me/math-notes/) links to my contributions to recreational math puzzles.

## Building the site

Run `node build.mjs` from the repository root. The build uses Node.js without any package dependencies.

Edit the templates and portfolio entries in `build.mjs`, the articles in `writeup-content.mjs` and the math archive in `math-notes.mjs`. The build uses the page routes to generate the HTML, canonical URLs and [sitemap](https://manasagarwal.me/sitemap.xml) together.

Open `docs/index.html` to preview the site. Commit the generated pages alongside the source changes. GitHub Pages serves `docs/` from `main`.
