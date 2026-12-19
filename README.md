# Video portfolio

Static site for GitHub Pages. No build step.

## Edit first
- `js/main.js`: your name and email (top of file)
- `index.html`, `about.html`: replace the [bracketed] text
- `data/projects.json`: one entry per project. `video.type` can be `local`, `vimeo`, or `youtube` (use `"id"` for the last two)

## Add a project
1. Put your original in `_source/` (git ignores this folder).
2. Run `scripts/compress.sh _source/my-edit.mp4 my-slug` (needs ffmpeg).
3. Add an entry to `data/projects.json` with the same slug.

## Preview locally
`python3 -m http.server`, then open http://localhost:8000 (opening files directly won't load the JSON).

## Publish
Settings > Pages > deploy from branch `main`, folder `/ (root)`.
All pages are `noindex` and `robots.txt` blocks crawlers. This keeps the site out of search results but is not security.

## Fonts
Headings use Armag (Blaze Type, paid) and everything else uses Metropolis. Put web font files in `assets/fonts/` with these names (WOFF2 preferred, WOFF also works):
`Armag-Fury`, `Armag-FuryItalic`, `Metropolis-Regular`, `Metropolis-SemiBold`, `Metropolis-Bold`.
Until they exist the site falls back to Georgia and system sans. Check that your Armag license covers web use and self-hosting before committing the files, because a public repo lets anyone download them.

## Thumbnails and watermark note
- `slug.jpg` is the video poster (original shape). `slug-wide.jpg` is the 16:9 card image shown on Home and Work. `compress.sh` makes both; add a number as a third argument to pick the second to grab, e.g. `scripts/compress.sh _source/x.mp4 my-slug 7`.
- For vertical edits the auto-cropped card image is only a center strip, so consider making your own landscape image with the same `-wide.jpg` name.
- Add `"handle": "text"`, `"handle": "watermark"`, or `"handle": true` to a project to show the note about your handle under its video (true = "text or a watermark"). Your handle and the wording are in `js/main.js`.

## Thumbnail sizes
- Name each card image `slug-wide.jpg` in `assets/images/thumbnails/`: 16:9, 1280x720, JPG, about 200 KB or less. It is used for the Home and Work cards and, for landscape videos, as the poster on the project page.
- Only a portrait video needs a second image, `slug.jpg`, in the video's own shape (for 3:4, 720x960), and a `"thumbnail"` entry in its JSON.

## Process carousel
Add a `"steps"` list to a project in `data/projects.json` and a "Process" carousel appears below its video. Each step has an image and text:
`{"image": "assets/images/process/slug-1.jpg", "title": "Rhythm map", "text": "What this step shows."}`
Add or remove steps freely. Process images: 16:9, 1600x900, JPG, about 300 KB or less (other shapes still work and are never cropped). Left and right arrow keys and swiping also move through the steps.

## Portrait process carousels
If a project is portrait (not 16:9), its carousel puts the image on the left in a 2:3 frame with the text beside it. Images of any shape are shown whole, never cropped. Force a layout with `"carousel": "portrait"` or `"carousel": "landscape"` on the project.

## Several carousels and step titles
- For two or more carousels on one project, use `"processGroups": [{"label": "Griffith", "steps": [...]}, {"label": "Guts", "steps": [...]}]` instead of `"steps"`. Each label shows above its carousel.
- A step's `"title"` is optional. Without one, only the text and the step counter show.
- Process images live in a folder per project: `assets/images/process/<slug>/01.jpg`, `02.jpg`, and so on (Guts & Griffith uses `griffith-01.jpg` and `guts-01.jpg`).
- Work and Home list projects newest first, using each project's `"date"` (YYYY-MM-DD).

## Spacing and colors
All spacing uses the scale at the top of `css/styles.css` (`--s1` to `--s5`, plus `--pad` for box padding). Colors are the variables in the same block: `--navy` is the header, `--paper` the page background, `--accent` the purple.

## About page images
Save your headshot as `assets/images/headshot.jpg` and the Spec AMV profile photo as `assets/images/spec-amv.jpg`. Square crops work best, around 600x600 and under 150 KB each. They are shown as circles. Until the files exist, labeled placeholder circles show instead.
