/*
  Projects data source — ahultsch.com
  ===================================
  This is the single source of truth for everything shown on the
  Projects grid/list and on the Bug Report page. To add, remove, or
  change a project, edit this array only — no HTML needs to change.

  The order of entries in this array is the order shown on the site
  (grid tiles top-left to bottom-right, list rows top to bottom, and
  the running numbers in the list view). To reorder projects, move
  whole entries around in this file — nothing else needs to change.

  A project can be a single thing (a website) or have several parts in
  different categories (e.g. a device with firmware AND a 3D-printed
  enclosure). Every project therefore has one or more entries in
  `parts` — most projects will just have one.

  Project fields:
    title             Project name, shown once per project (tile / list rows).
    status            One of: "Stable", "In Progress", "On Hold".
                       Must match one of the STATUSES below exactly.
                       Shown as a small badge on the grid tile and next
                       to the project name in the list view:
                         Stable      — finished; it runs, no active work planned
                         In Progress — currently being worked on
                         On Hold     — unfinished, deliberately paused
                       Leave the field out entirely to show no badge.
    short_description One sentence describing the project as a whole,
                       shown on the grid tile.
    image             Path to a screenshot/photo (relative to site root).
                       Naming convention: images/<slug>.<ext>, where
                       <slug> is the project title, lowercased and
                       hyphenated, without punctuation (e.g.
                       "PiMultiServiceServer" -> "pi-multi-service-server",
                       "Bring2Bring!" -> "bring2bring"). To swap in a real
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
                       link to yet — the chip is then rendered as plain
                       text instead of a dead link. Use `status` to say
                       that a project isn't finished.
    repo_url          GitHub repo URL for this part, used to build the
                       "New Issue" link on bug-report.html. Leave ""
                       if this part has no repo (e.g. a physical print
                       with no code, or nothing published yet). If two
                       parts share the same repo_url, they only show up
                       once on the bug report page.
*/

const CATEGORIES = ["Website", "Code", "CAD"];

const STATUSES = ["Stable", "In Progress", "On Hold"];

const PROJECTS = [
  {
    title: "Tipsy Trails",
    status: "In Progress",
    short_description: "A location-based exploration game for Karlsruhe. The whole city starts hidden under fog—you clear it by walking through it. Bars stay invisible until you come within 100 m, then they're yours forever: check in, stay 20 minutes, and you've mastered one. Track how much of each district and the city as a whole you've uncovered.",
    image: "images/tipsy-trails.svg",
    parts: [
      {
        category: "Website",
        short_description: "A location-based exploration game for Karlsruhe. The whole city starts hidden under fog—you clear it by walking through it. Bars stay invisible until you come within 100 m, then they're yours forever: check in, stay 20 minutes, and you've mastered one. Track how much of each district and the city as a whole you've uncovered.",
        link: "https://tipsytrails.ahultsch.com/",
        repo_url: "https://github.com/AlexanderHultsch/Tipsy-Trails",
      },
    ],
  },
  {
    title: "Wine Cashing",
    status: "In Progress",
    short_description: "A real-world treasure hunt where the reward is a bottle of wine. Create your own wine routes, invite friends with a share code, and use the bottle-shaped compass, distance indicator, and hints to track down hidden bottles together.",
    image: "images/wine-cashing.svg",
    parts: [
      {
        category: "Website",
        short_description: "A real-world treasure hunt where the reward is a bottle of wine. Create your own wine routes, invite friends with a share code, and use the bottle-shaped compass, distance indicator, and hints to track down hidden bottles together.",
        link: "https://winecashing.ahultsch.com/",
        repo_url: "https://github.com/AlexanderHultsch/WineCashing",
      },
    ],
  },
  {
    title: "Bring2Bring!",
    status: "In Progress",
    short_description: "A private digital cookbook that turns recipes into shopping lists. Choose your servings, send the correctly scaled ingredients to Bring! with one tap, and keep all your favorite dishes in one place.",
    image: "images/bring2bring.svg",
    parts: [
      {
        category: "Website",
        short_description: "A private digital cookbook that turns recipes into shopping lists. Choose your servings, send the correctly scaled ingredients to Bring! with one tap, and keep all your favorite dishes in one place.",
        link: "https://bring2bring.ahultsch.com/",
        repo_url: "https://github.com/AlexanderHultsch/Bring2Bring",
      },
    ],
  },
  {
    title: "GinPerium",
    status: "Stable",
    short_description: "A personal gin collection manager for discovering, rating, and organizing every bottle on the shelf. Keep tasting notes, get flavor-based recommendations, and find the perfect serve with suggested tonics and garnishes. Built for my own collection, but available for anyone who wants to start theirs.",
    image: "images/gin-perium.svg",
    parts: [
      {
        category: "Website",
        short_description: "A personal gin collection manager for discovering, rating, and organizing every bottle on the shelf. Keep tasting notes, get flavor-based recommendations, and find the perfect serve with suggested tonics and garnishes. Built for my own collection, but available for anyone who wants to start theirs.",
        link: "https://ginperium.ahultsch.com/",
        repo_url: "https://github.com/AlexanderHultsch/GinPerium",
      },
    ],
  },
  {
    title: "SmartTank",
    status: "On Hold",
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
    title: "AirQuality",
    status: "On Hold",
    short_description: "A smart Raspberry Pi-powered air quality monitor built with industrial-grade sensors and a custom 3D-printed enclosure. It measures everything from CO₂ and particulate matter to VOCs, temperature, and humidity, while continuously analyzing trends, displaying live ratings, and warning when air quality drops.",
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
    status: "Stable",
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
    title: "ProjectIndex",
    status: "Stable",
    short_description: "The website you're looking at right now. It brings all of my projects together in one place, making them easy to browse, explore, and discover—whether it's a web app, a script, or something that came off a 3D printer.",
    image: "images/project-index.svg",
    parts: [
      {
        category: "Website",
        short_description: "The website you're looking at right now. It brings all of my projects together in one place, making them easy to browse, explore, and discover—whether it's a web app, a script, or something that came off a 3D printer.",
        link: "https://ahultsch.com/",
        repo_url: "https://github.com/AlexanderHultsch/ProjectIndex",
      },
    ],
  },
  {
    title: "Spotipy",
    status: "On Hold",
    short_description: "A festival companion that automatically keeps your Spotify playlists up to date. It extracts artists from festival websites, matches them on Spotify, adds their top tracks to an existing playlist, and avoids duplicates—so your festival soundtrack is always ready.",
    image: "images/spotipy.svg",
    parts: [
      {
        category: "Code",
        short_description: "A festival companion that automatically keeps your Spotify playlists up to date. It extracts artists from festival websites, matches them on Spotify, adds their top tracks to an existing playlist, and avoids duplicates—so your festival soundtrack is always ready.",
        link: "",
        repo_url: "",
      },
    ],
  },
];
