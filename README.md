# ProjectIndex — ahultsch.com

Static homepage for ahultsch.com: a curated index of Alex's projects
(websites, code, 3D CAD & printing). Plain HTML/CSS/vanilla JS, no
build step, no backend, no third-party scripts.

See `SPECIFICATION.md` for the full concept/spec this repo implements,
and `CLAUDE.md` for repo-specific working rules.

## Standards

This repo (the static homepage itself) has no Dockerfile, no server,
no database — that's a deliberate choice, not an oversight.

The *other* projects linked from this homepage (GinPerium, Wine
Cashing, SmartTank's web component, future apps) run as their own
Docker containers on the Pi and follow a separate, binding contract
(Dockerfile, `PORT`/`DB_PATH` env vars, `.env.example`, admin-seed
convention, etc.) so the Pi's install tooling can treat every site the
same way. Full text and the reasoning for ProjectIndex's exemption
live in `SPECIFICATION.md` (§13) and `CLAUDE.md`.

## Structure

```
index.html          Home — projects grid/list, category filters
about.html
contact.html        mailto: + GitHub link only, no form
bug-report.html      Distributor page → links to each repo's "New Issue" page
impressum.html       German legal notice (TMG/DDG)
privacy.html
css/tokens.css        Design tokens (colors, fonts, spacing, radii) — edit this to restyle the site
css/style.css         Layout & components, reads tokens.css only
js/projects-data.js   Single source of truth for all projects
js/theme-init.js      Applies saved/system theme before first paint (flash prevention)
js/main.js            Theme toggle, grid/list rendering, filters, bug-report list
images/               Project images, one file per project (see "Updating a project's picture")
```

## Adding a project

Edit `js/projects-data.js` and add one object to the `PROJECTS` array.
Most projects only have one `parts` entry:

```js
{
  title: "My New Project",
  status: "In Progress", // "Stable" | "In Progress" | "On Hold"
  short_description: "One sentence describing the project as a whole.",
  image: "images/my-project.png",
  parts: [
    {
      category: "Website", // "Website" | "Code" | "CAD"
      short_description: "One sentence for this part.",
      link: "https://example.com",
      repo_url: "https://github.com/AlexanderHultsch/my-new-project", // "" if none
    },
  ],
}
```

**Ordering:** the order of entries in `PROJECTS` is the order shown on
the site — grid tiles, list rows, and the running numbers. To reorder,
move whole entries around in that file.

**Status badge:** `status` shows a small badge on the tile (and next to
the name in the list view):

| Value | Meaning |
|---|---|
| `Stable` | Finished — it runs, no active work planned |
| `In Progress` | Currently being worked on |
| `On Hold` | Unfinished, deliberately paused |

Leave the field out entirely for no badge. The three badge colours are
tokens (`--color-status-*`) in `css/tokens.css`.

A project with multiple sides to it (e.g. firmware **and** a 3D-printed
enclosure) just gets more than one entry in `parts` — one per category.
It then automatically shows up as sub-numbered rows in the list view
(e.g. "2.1", "2.2") and as multiple link chips on its grid tile. Leave
`link` (and/or `repo_url`) as `""` for a part that isn't published
yet — the chip renders as plain text instead of a dead link. Use
`status` to communicate that a project isn't finished.

No HTML needs to change — the grid, the index/list view, and the bug
report page all render from this array.

## Updating a project's picture

Every project has its own image file in `images/`, named after its
title in lowercase-with-hyphens ("PiMultiServiceServer" ->
`pi-multi-service-server.svg`). Each project has its own file on
purpose — nothing is shared between projects, so replacing one
picture can never accidentally change another project's tile.

To swap in a real screenshot or render: replace that file with your
new image, keeping the same filename. If your new file has a
different extension (e.g. swapping `wine-cashing.svg` for
`wine-cashing.jpg`), update the one matching `image:` line in
`js/projects-data.js` to match — that's the only place the filename
is referenced.

## Changing the look

Edit `css/tokens.css` only. It's the single file with every color,
font, spacing, and radius value used across the site.

## Deploy

This repo is served from `sites/main/` on the Pi behind Caddy's
`file_server` (see the `PiMultiServiceServer` infra repo).

**Important:** `sites/main/` must be its own, separate git clone of
*this* repo — not a folder living inside the `PiMultiServiceServer`
checkout. If it's the latter, `git pull` there silently pulls the
infra repo instead and the site never updates. One-time setup on the
Pi:

```bash
cd ~/pi-server            # PiMultiServiceServer checkout
echo "sites/main/" >> .gitignore   # if not already ignored
git clone https://github.com/AlexanderHultsch/ProjectIndex.git sites/main
```

After that, deploying an update is just:

```bash
cd ~/pi-server/sites/main && git pull origin main
```

No container, no build step, no Caddy restart needed. (This setup
step should really live in the `PiMultiServiceServer` repo's own docs —
see its README for the canonical "adding a site" instructions.)
