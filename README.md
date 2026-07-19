# ProjectIndex — ahultsch.com

Static homepage for ahultsch.com: a curated index of Alex's projects
(websites, code, 3D CAD & printing). Plain HTML/CSS/vanilla JS, no
build step, no backend, no third-party scripts.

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
images/               Project images (SVG placeholders until real screenshots/renders exist)
```

## Adding a project

Edit `js/projects-data.js` and add one object to the `PROJECTS` array.
Most projects only have one `parts` entry:

```js
{
  title: "My New Project",
  short_description: "One sentence describing the project as a whole.",
  image: "images/my-project.png",
  parts: [
    {
      category: "Websites", // "Websites" | "Code" | "3D CAD & Printing"
      short_description: "One sentence for this part.",
      link: "https://example.com",
      repo_url: "https://github.com/AlexanderHultsch/my-new-project", // "" if none
    },
  ],
}
```

A project with multiple sides to it (e.g. firmware **and** a 3D-printed
enclosure) just gets more than one entry in `parts` — one per category.
It then automatically shows up as sub-numbered rows in the list view
(e.g. "2.1", "2.2") and as multiple link chips on its grid tile. Leave
`link` (and/or `repo_url`) as `""` for a part that isn't published
yet — it renders as "coming soon" instead of a broken link.

No HTML needs to change — the grid, the index/list view, and the bug
report page all render from this array.

## Changing the look

Edit `css/tokens.css` only. It's the single file with every color,
font, spacing, and radius value used across the site.

## Deploy

This repo is cloned to `sites/main/` on the Pi behind Caddy's
`file_server` (see the `PiMultiServiceServer` infra repo). Deploying an
update is `git pull` on the Pi — no container, no build step.
