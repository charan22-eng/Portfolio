# Sri Charan Resmai · Portfolio

Run `npm run build` before opening index.html directly in a modern browser, or use the local development server. The site includes its scripts, typeface, imagery and résumé. External demos and repository links need internet access.

## Local development

With Node.js installed, run `npm run dev` and open http://127.0.0.1:4173. No dependency installation is required to run or build the site.

- Edit the featured work, case studies, engineering notes, repository index and skills in data.js.
- Update the introduction, contact information, résumé link and navigation in index.html.
- The portrait is in assets/portrait.png. Use a square headshot on black with the chin near the vertical midpoint.
- Run `npm run build` after changes to regenerate the local portrait fallback and the self-contained Sri-Charan-Portfolio.html. For hosting, the single HTML file can be renamed to index.html in a separate publish directory.
- For the optional regression tests, install Playwright and its Chromium browser in your development environment. Run `npm test` for the source or `npm test -- --bundle` for the exported page. Tests use isolated HTTP fixtures and generate local qa-*.jpg files.

## Deployment

Vercel builds [the live portfolio](https://sri-charan-resmai.vercel.app/) from the GitHub repository charan22-eng/Portfolio via the sri-charan-resmai project.

`npm run build:site` copies the production website into `dist/`. Import this repository into Vercel; `vercel.json` configures the build and output directory without installing dependencies. The production branch is `main`. The generated standalone HTML and local screenshots stay out of version control.

## Credits and content

The independent implementation was informed by the public Code and Chill portfolio demo at https://demo.codeandchill.store/portfolio/. It uses a custom canvas mosaic, an original Ship Code paddle game, and a repository shelf in place of the demo's store. The hero uses an AI-assisted cutout of Sri Charan’s supplied photograph. The project imagery, résumé and project details are from Sri Charan's projects at https://github.com/charan22-eng. Repository information is a snapshot of 21 public repositories on 19 December 2026.

Geist is distributed under the SIL Open Font License in assets/OFL.txt. The vendor directory includes GSAP and ScrollTrigger with their original license notices. See https://gsap.com/standard-license/.
