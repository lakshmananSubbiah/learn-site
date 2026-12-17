# learn/engineering

Read-only static site (Astro + MDX). No accounts, no tracking.

    npm install
    npm run dev       # http://localhost:4321
    npm run build     # outputs ./dist
    npm run preview

Add a lesson: create `src/content/lessons/NN-title.mdx` with frontmatter
(title, claim, order, minutes, phase). Components: Callout, Figure, Flow, Layers, SideBySide.

Deploy on Cloudflare Pages: build command `npm run build`, output directory `dist`.
