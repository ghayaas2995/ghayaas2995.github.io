# ghayaas2995.github.io

Portfolio site for Mohamed Ghayaas Anjum: https://ghayaas2995.github.io

Plain HTML, CSS and JavaScript. No build step. GitHub Pages serves the `main` branch as is.

## Editing

All text lives in `assets/js/data.js`:

| What | Where in data.js |
|---|---|
| Name, contact, LinkedIn, resume PDF, headshot, intro video | `PROFILE` |
| Project category pages and tab labels (name, short label, colour, description) | `DOMAINS` (each opens as `category.html?c=<key>`) |
| Featured work on the home page, which turns to the next project every 5 seconds (`id` points to a project; set the order, short text and skills) | `FEATURED` |
| Work history (one short overview per role), education (`wes: true` adds the WES badge), certifications (`url` makes the card clickable), skills | `EXPERIENCE`, `EDUCATION`, `CERTIFICATIONS`, `SKILLS` |
| Projects | `PROJECTS` (one object per project; `id` becomes `project.html?id=<id>`; `domains` holds the one category the project belongs to; `arch` is the optional production system diagram; `hidden: true` takes a project off the site, counts and direct link included, until you remove it) |

Each project has a `flow` field written in [Mermaid](https://mermaid.js.org/syntax/flowchart.html). That is the diagram on the project page. Add screenshots by putting files in `assets/img/projects/` and listing them under `images: [{ src, caption }]`.

## Placeholders

Open any page with `?edit=1` (for example `https://ghayaas2995.github.io/?edit=1`) to see every placeholder: intro video, headshot, LinkedIn, resume PDF and suggested project screenshots. Visitors never see them. `?edit=0` turns edit mode off.

## Intro video

Upload the avatar video to YouTube as unlisted, then set `PROFILE.introVideo` to `https://www.youtube-nocookie.com/embed/VIDEO_ID`. Do not commit the video file itself; GitHub Pages sites are capped at 1 GB.

## Local preview

From the repo folder run any static server, for example `npx serve .`, and open the printed address.

## Cover photos

Project covers are Creative Commons photos from Flickr (via Openverse), stored in `assets/img/covers/` and credited in `assets/js/covers.js`. Each project page shows the credit under its cover. To use your own image, replace the file with one of the same name, or change `src` in `covers.js` and remove the credit fields.
