/*
  Projects data source — ahultsch.com
  ===================================
  This is the single source of truth for everything shown on the
  Projects grid/list and on the Bug Report page. To add, remove, or
  change a project, edit this array only — no HTML needs to change.

  Fields:
    title             Project name, shown on the tile / list row.
    category          One of: "Websites", "Code", "3D CAD & Printing".
                       Must match one of the CATEGORIES below exactly.
    short_description One sentence, shown in list view and as alt text.
    image             Path to a screenshot/photo (relative to site root).
                       Replace the placeholder SVGs in /images once real
                       screenshots or renders are ready.
    primary_link      Where clicking the tile goes: a subdomain, the
                       project's own site, GitHub repo, or a platform
                       listing (Printables, Thingiverse, etc.).
    repo_url          GitHub repo URL, used to build the "New Issue" link
                       on bug-report.html. Leave empty ("") for projects
                       that have no repo (e.g. a physical print with no
                       code) — they will simply not show up there.
*/

const CATEGORIES = ["Websites", "Code", "3D CAD & Printing"];

const PROJECTS = [
  {
    title: "Wine Cashing",
    category: "Websites",
    short_description: "A small web app for tracking and organizing a wine collection.",
    image: "images/placeholder-websites.svg",
    primary_link: "https://winecashing.ahultsch.com",
    repo_url: "https://github.com/AlexanderHultsch/WineCashing",
  },
  {
    title: "GinPerium",
    category: "Websites",
    short_description: "A curated catalog and tasting companion for gin enthusiasts.",
    image: "images/placeholder-websites.svg",
    primary_link: "https://ginperium.ahultsch.com",
    repo_url: "https://github.com/AlexanderHultsch/GinPerium",
  },
  {
    title: "ProjectIndex",
    category: "Websites",
    short_description: "This very site — a curated index of everything Alex builds.",
    image: "images/placeholder-websites.svg",
    primary_link: "https://github.com/AlexanderHultsch/ProjectIndex",
    repo_url: "https://github.com/AlexanderHultsch/ProjectIndex",
  },
  {
    title: "Python Toolbox",
    category: "Code",
    short_description: "A collection of small Python scripts and utilities.",
    image: "images/placeholder-code.svg",
    primary_link: "https://github.com/AlexanderHultsch/python-toolbox",
    repo_url: "https://github.com/AlexanderHultsch/python-toolbox",
  },
  {
    title: "Desk Organizer",
    category: "3D CAD & Printing",
    short_description: "A parametric, 3D-printable organizer for cables and small tools.",
    image: "images/placeholder-cad.svg",
    primary_link: "https://www.printables.com/@AlexanderHultsch",
    repo_url: "",
  },
];
