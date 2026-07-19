/*
  Projects data source — ahultsch.com
  ===================================
  This is the single source of truth for everything shown on the
  Projects grid/list and on the Bug Report page. To add, remove, or
  change a project, edit this array only — no HTML needs to change.

  A project can be a single thing (a website) or have several parts in
  different categories (e.g. a device with firmware AND a 3D-printed
  enclosure). Every project therefore has one or more entries in
  `parts` — most projects will just have one.

  Project fields:
    title             Project name, shown once per project (tile / list rows).
    short_description One sentence describing the project as a whole,
                       shown on the grid tile.
    image             Path to a screenshot/photo (relative to site root).
                       Naming convention: images/<slug>.<ext>, where
                       <slug> is the project title, lowercased and
                       hyphenated (e.g. "PiMultiServiceServer" ->
                       "pi-multi-service-server"). To swap in a real
                       photo, just replace that file — same name, keep
                       or update the extension here to match.
    parts             Array of at least one part (see below). A project
                       with one part is shown as a single row/link. A
                       project with multiple parts gets sub-numbered in
                       the list view (e.g. "2.1", "2.2") and shows one
                       link per part on the grid tile.

  Part fields (inside `parts`):
    category          One of: "Website", "Code", "CAD".
                       Must match one of the CATEGORIES below exactly.
    short_description One sentence for this specific part, shown in the
                       list view's Description column.
    link              Where this part's link goes: a subdomain, GitHub
                       repo, or a platform listing (Printables,
                       Thingiverse, etc.). Leave "" if there's nothing to
                       link to yet — it will show as "coming soon"
                       instead of a broken link.
    repo_url          GitHub repo URL for this part, used to build the
                       "New Issue" link on bug-report.html. Leave ""
                       if this part has no repo (e.g. a physical print
                       with no code, or nothing published yet). If two
                       parts share the same repo_url, they only show up
                       once on the bug report page.
*/

const CATEGORIES = ["Website", "Code", "CAD"];

const PROJECTS = [
  {
    title: "Wine Cashing",
    short_description: "A small web app for tracking and organizing a wine collection.",
    image: "images/wine-cashing.svg",
    parts: [
      {
        category: "Website",
        short_description: "A small web app for tracking and organizing a wine collection.",
        link: "https://winecashing.ahultsch.com/",
        repo_url: "https://github.com/AlexanderHultsch/WineCashing",
      },
    ],
  },
  {
    title: "AirQuality",
    short_description: "Air quality monitoring — sensor firmware plus a 3D-printed enclosure.",
    image: "images/air-quality.svg",
    parts: [
      {
        category: "Code",
        short_description: "Sensor firmware and monitoring software.",
        link: "https://github.com/AlexanderHultsch/AirQuality",
        repo_url: "https://github.com/AlexanderHultsch/AirQuality",
      },
      {
        category: "CAD",
        short_description: "3D-printable enclosure for the sensor unit.",
        // No separate repo/listing for the enclosure yet — points at the
        // same repo as the Code part. Change this if the CAD files move
        // to their own repo or a Printables/Thingiverse listing.
        link: "https://github.com/AlexanderHultsch/AirQuality",
        repo_url: "https://github.com/AlexanderHultsch/AirQuality",
      },
    ],
  },
  {
    title: "PiMultiServiceServer",
    short_description: "The infrastructure running the Raspberry Pi that hosts these projects.",
    image: "images/pi-multi-service-server.svg",
    parts: [
      {
        category: "Code",
        short_description: "Caddy + Docker Compose setup for the home server.",
        link: "https://github.com/AlexanderHultsch/PiMultiServiceServer",
        repo_url: "https://github.com/AlexanderHultsch/PiMultiServiceServer",
      },
    ],
  },
  {
    title: "SmartTank",
    short_description: "A small RC tank — Bluetooth Xbox-controller control, a live camera on a movable tower, and every mechanical part 3D-printable at home.",
    image: "images/smart-tank.svg",
    parts: [
      {
        category: "Code",
        short_description: "Bluetooth control via an Xbox controller, plus a live camera stream from the movable tower.",
        link: "https://github.com/AlexanderHultsch/SmartTank",
        repo_url: "https://github.com/AlexanderHultsch/SmartTank",
      },
      {
        category: "CAD",
        short_description: "All mechanical parts — tracks, chassis, tower, suspension — designed to be 3D-printed at home.",
        // Same assumption as AirQuality's CAD part: reuses the code
        // repo until/unless the CAD files get their own home.
        link: "https://github.com/AlexanderHultsch/SmartTank",
        repo_url: "https://github.com/AlexanderHultsch/SmartTank",
      },
    ],
  },
  {
    title: "ProjectIndex",
    short_description: "This very site — a curated index of everything Alex builds.",
    image: "images/project-index.svg",
    parts: [
      {
        category: "Website",
        short_description: "This very site — a curated index of everything Alex builds.",
        link: "https://ahultsch.com/",
        repo_url: "https://github.com/AlexanderHultsch/ProjectIndex",
      },
    ],
  },
  {
    title: "GinPerium",
    short_description: "A curated catalog and tasting companion for gin enthusiasts.",
    image: "images/gin-perium.svg",
    parts: [
      {
        category: "Website",
        short_description: "A curated catalog and tasting companion for gin enthusiasts.",
        link: "https://ginperium.ahultsch.com/",
        repo_url: "https://github.com/AlexanderHultsch/GinPerium",
      },
    ],
  },
  {
    title: "Spotipy",
    short_description: "A small tool built on top of the Spotify API.",
    image: "images/spotipy.svg",
    parts: [
      {
        category: "Code",
        short_description: "A small tool built on top of the Spotify API.",
        link: "",
        repo_url: "",
      },
    ],
  },
];
