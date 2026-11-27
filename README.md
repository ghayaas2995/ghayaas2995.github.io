# ghayaas2995.github.io

Portfolio site for Mohamed Ghayaas Anjum: https://ghayaas2995.github.io

Plain HTML, CSS and JavaScript. No build step. GitHub Pages serves the `main` branch as is.

## Editing

All text lives in `assets/js/data.js`:

| What | Where in data.js |
|---|---|
| Name, contact, LinkedIn, resume PDF, headshot, intro video | `PROFILE` |
| Domain sections and menu labels (name, short label, colour, description) | `DOMAINS` |
| Work history, education, certifications, skills | `EXPERIENCE`, `EDUCATION`, `CERTIFICATIONS`, `SKILLS` |
| Projects | `PROJECTS` (one object per project; `id` becomes `project.html?id=<id>`; the first entry in `domains` decides which section shows the card; older projects use `"other"` plus an `area` label) |

Each project has a `flow` field written in [Mermaid](https://mermaid.js.org/syntax/flowchart.html). That is the diagram on the project page. Add screenshots by putting files in `assets/img/projects/` and listing them under `images: [{ src, caption }]`.

## Placeholders

Open any page with `?edit=1` (for example `https://ghayaas2995.github.io/?edit=1`) to see every placeholder: intro video, headshot, LinkedIn, resume PDF and suggested project screenshots. Visitors never see them. `?edit=0` turns edit mode off.

## Intro video

Upload the avatar video to YouTube as unlisted, then set `PROFILE.introVideo` to `https://www.youtube-nocookie.com/embed/VIDEO_ID`. Do not commit the video file itself; GitHub Pages sites are capped at 1 GB.

## Local preview

From the repo folder run any static server, for example `npx serve .`, and open the printed address.
