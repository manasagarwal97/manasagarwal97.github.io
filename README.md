# [Manas Agarwal](https://manasagarwal.me/)

I’m a student in Frisco, Texas. My [project write-ups](https://manasagarwal.me/write-ups/) cover everything from designing a model rocket with Heritage Hydrazines to modeling blood cell counts in R. [Math Notes](https://manasagarwal.me/math-notes/) links to my contributions to recreational math puzzles.

## Building the site

Run `node build.mjs` followed by `node check.mjs` from the repository root. Both use Node.js without package dependencies. The checks cover local links, anchors, media, metadata, article listings and the sitemap.

Edit the templates and portfolio entries in `build.mjs`, the articles and slow-coloring papers in `writeup-content.mjs`, and the independently credited math archive in `math-notes.mjs`. Edit the timed dialogue in `demo-transcripts.mjs` to update the video captions and text transcripts together. The build generates the HTML, canonical URLs, [sitemap](https://manasagarwal.me/sitemap.xml) and custom 404 page.

Open `docs/index.html` for a quick preview. To test the launch animation, captions and root-relative 404 links, serve `docs/` over HTTP, for example with `python -m http.server 8000 --bind 127.0.0.1 --directory docs`. Commit the generated pages and captions alongside the source changes. GitHub Pages serves `docs/` from `main`.
