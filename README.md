# Yingtie Lei — Academic Homepage

This Jekyll site adapts [Hadi Sinaee’s Avicenna](https://github.com/hadisinaee/avicenna) layout. The original site used [Home-Page-Template](https://github.com/zhengchen1999/Home-Page-Template), based on [Jon Barron’s website](https://jonbarron.info/).

## Local development

```powershell
bundle install
npm ci
npm run dev
```

Open <http://127.0.0.1:4000/>. Before pushing, run `npm run lint:prettier` and `bundle exec jekyll build`. The build writes `_site/`. GitHub Pages deploys pushes to `main` through `.github/workflows/deploy.yml`.

## Editing the homepage

- Update the portrait and biography in `_pages/about.md`.
- Edit the email and social profiles in `_data/socials.yml`.
- Add papers to `_bibliography/papers.bib`. Use `abbr` for the venue and `url` for the paper. Optional links use `pdf`, `code` and `website`.
- Set `preprint = {true}` for preprints. They are sorted by year and arXiv identifier (`eprint`). Append an asterisk to each equal contributor’s surname in `Last*, First` format. Copied citations omit these markers and display fields.
- Store paper images in `assets/img/papers/`. Set `figure` to the filename and `figurealt` to a short image description.
- Edit the layouts in `_layouts/`, styles in `assets/css/home.css` and BibTeX disclosure and copying in `assets/js/citations.js`.

The site hosts [Inter](assets/fonts/inter/OFL.txt) and [Ubuntu Mono](assets/fonts/ubuntu-mono/UFL.txt) locally. The favicon uses the Block O from `TheOhioStateUniversity-Horiz-RGBHEX.svg`. See [LICENSE](LICENSE) for the MIT notices.
