# Spezifikation: Startseite ahultsch.com (v1.2)

> **Status:** Umgesetzt. v1.0 war das ursprüngliche Konzept vor der
> Implementierung; v1.1 fügt den ökosystemweiten Standard für die
> anderen (dynamischen) Projekt-Repos hinzu (Abschnitt 13); v1.2 fügt
> das Status-Badge pro Projekt hinzu (Abschnitt 6.2/6.5).
> **Kontext:** Ersetzt den Platzhalter in `sites/main/index.html` des
> Infrastruktur-Repos `PiMultiServiceServer`. Diese Datei ist die
> maßgebliche Quelle der Wahrheit für dieses Repo — siehe auch
> `CLAUDE.md`.

---

## 1. Zweck

Die Startseite ist der zentrale Einstiegspunkt zu allen Projekten von
Alex (Websites, Programming, CAD & Print). Sie ist selbst kein
"Projekt", sondern ein kuratiertes Schaufenster + Werkzeug
(Bug-Reporting-Verteiler) für alle anderen Projekte.

**Leitprinzipien** (aus dem Interview, bindend für alle Entscheidungen):
- So simpel, modular und agil wie möglich
- Ansprechend, aber zeitlos — auch im technischen Sinn (Jahre ohne
  Rewrite lauffähig)
- Sicherheit vor Komfort: kein Backend, kein Datenspeicher, keine
  offenen Ports, keine unnötigen Drittanbieter-Skripte
- Visuelle Parameter (Farben, Fonts, Spacing) müssen von einem
  Menschen ohne Code-Kenntnisse leicht änderbar sein

---

## 2. Technischer Unterbau (Entscheidung)

**Reines HTML/CSS/Vanilla-JS, kein Build-Schritt.**

Begründung: passt zur bestehenden Repo-Konvention (`sites/<name>/` +
Caddy `file_server`, kein Container), erfüllt "zeitlos" ohne
Dependency-Pflege, und macht "leicht änderbare visuelle Parameter" über
eine zentrale Design-Tokens-Datei (CSS Custom Properties) trivial —
ganz ohne Build-Tool.

Projekte werden **nicht** hartkodiert in HTML, sondern aus einer
einzigen strukturierten Datenquelle (`js/projects-data.js`) gerendert.
Ein neues Projekt hinzuzufügen = ein Eintrag in dieser Datei, kein
HTML-Duplizieren.

Das Projekt soll so gebaut werden, dass es zum möglichst großen Teil
von Claude Code debuggt werden kann.

**Wichtig:** Dieser gesamte Abschnitt gilt nur für *diese Startseite*
(ProjectIndex). Er ist der Grund, warum ProjectIndex vom Standard in
Abschnitt 13 ausgenommen ist — siehe dort.

---

## 3. Repository

- **Eigenes, öffentliches GitHub-Repo**:
  https://github.com/AlexanderHultsch/ProjectIndex
- Wird auf dem Pi nach `sites/main/` geklont; der Pfad ist in der
  `.gitignore` des Infrastruktur-Repos (`PiMultiServiceServer`)
  eingetragen — `sites/main/` MUSS ein eigener, separater Git-Klon
  dieses Repos sein, kein Ordner innerhalb des Infra-Repos (siehe
  `PiMultiServiceServer`-README, Abschnitt "Jede Seite als eigenes
  Git-Repo" — genau dieser Fehler ist einmal live passiert und wurde
  dort dokumentiert/automatisiert).
- Deploy-Workflow: im Homepage-Repo pushen → auf dem Pi `git pull`.
  Kein `docker compose`-Schritt nötig (kein Container, reine
  statische Dateien).

---

## 4. Sprache

**Englisch**, einsprachig (v1). Kein i18n-Overhead. (Entwickler-Doku
wie README/CLAUDE.md/diese Spezifikation darf davon abweichen — das
betrifft nur den Seiteninhalt selbst.)

---

## 5. Informationsarchitektur

**Primäre Navigation** (bewusst schlank gehalten):
- **Projects** = Projects-Grid
- **About**
- **Contact**
- Dark Mode switch (simple circle, half black, half White)

**Footer-Links** (sekundär, aus dem Blickfeld der Hauptnavigation, aber
überall erreichbar):
- **Report a Bug**
- **Impressum** *(gesetzlich in Deutschland erforderlich — siehe
  Abschnitt 9)*
- **Privacy Policy**
- (Platzhalter-Slot: "Support / Buy me a coffee" — siehe Abschnitt 11,
  aktuell nicht gebaut)

Seiten-Inventar: `index.html`, `about.html`, `contact.html`,
`bug-report.html`, `impressum.html`, `privacy.html`

---

## 6. Home / Projects-Ansicht

### 6.1 Struktur-Vorbild
Grid-Ansicht ↔ nummerierte Index/List-Ansicht, umschaltbar per Toggle.
Nur minimale Effekte (schlank, aber schön).

### 6.2 Grid-Ansicht
- Kacheln mit Bild pro Projekt (Platzhalter-SVGs bis echte Screenshots
  existieren)
- Pro Kachel: Projektname, Kategorie-Chip(s), Bild, Status-Badge
- **Status-Badge** (v1.2): kleines Label oben rechts auf dem Kachelbild,
  farbiger Punkt + Text. Drei Zustände: `Stable` (fertig, läuft, keine
  aktive Arbeit geplant), `In Progress` (wird gerade bearbeitet),
  `On Hold` (unfertig, bewusst pausiert). Erscheint auch in der
  List-Ansicht in einer eigenen Spalte (siehe 6.3) — bei mehrteiligen
  Projekten nur in der ersten Zeile, nicht pro Unternummer. Farben sind
  Tokens (`--color-status-*`)
- Klick auf Kachel-Chip → externer Link (Subdomain, GitHub-Repo, oder
  anderer Hosting-Ort, je nach Projekt)
- Ein Projekt kann mehrere Teile in unterschiedlichen Kategorien haben
  (z. B. Firmware + 3D-Gehäuse). Jeder Teil bekommt einen eigenen Chip.
  Hat ein Teil sowohl eine eigene Website/Listing **als auch** ein
  separates Repo, werden beide Chips gezeigt (Kategorie-Chip + "Code"-
  Chip), identisch gestaltet.

### 6.3 Index/List-Ansicht
- Tabellarisch: **No. — Category — Project — Status — Description**
  (Status hat seit v1.2 eine eigene Spalte, damit die Badges fluchten;
  die Tabelle scrollt auf schmalen Displays in einem eigenen Container,
  statt die Seite seitwärts zu schieben.)
- Fortlaufende Nummerierung über alle Projekte hinweg. Projekte mit
  mehreren Teilen bekommen Dezimal-Unternummern (z. B. `02.1`, `02.2`).

### 6.4 Kategorie-Filter
Tabs/Filter oberhalb des Grids: **All / Website / Code / CAD**

(Ursprünglich "Websites" / "3D CAD & Printing" — in v1.1 auf
`Website` (Singular) bzw. `CAD` (Kurzform, passt besser in die
Filterleiste) vereinheitlicht.)

### 6.5 Projekt-Datenschema (konzeptionell)
Siehe `js/projects-data.js` (Kommentar-Header dort ist die
maßgebliche, aktuelle Feld-Referenz). Kurzfassung:
- Projekt: `title`, `status` (`Stable` | `In Progress` | `On Hold`, optional),
  `short_description`, `image`, `parts[]`
- Die Array-Reihenfolge in `PROJECTS` bestimmt die Anzeige-Reihenfolge
  (Kacheln, Listenzeilen, laufende Nummern). Umsortieren = Einträge in
  der Datei verschieben, sonst nichts.
- Teil (`parts[]`): `category` (`Website` | `Code` | `CAD`),
  `short_description`, `link`, `repo_url`
- Ein Teil ohne `link`/`repo_url` (`""`) wird als reiner Text statt als
  toter Link gerendert — optisch aber wie die anderen Chips. Ob ein
  Projekt unfertig ist, sagt allein das Status-Badge (früher gab es
  zusätzlich eine ausgegraute "coming soon"-Darstellung; die war nach
  Einführung des Status-Badges redundant und wurde entfernt).
- Teilen sich mehrere Teile denselben `repo_url`, erscheinen sie auf
  der Bug-Report-Seite nur einmal.

---

## 7. About & Contact

**About:** Kurzvorstellung von Alex, Zweck dieses Hubs.

**Contact:** Kein Formular, kein Backend. Nur E-Mail-Link (`mailto:`)
+ GitHub-Link. Sicherste Option, keine Angriffsfläche.

---

## 8. Bug/Defect Reporting

**Kein eigenes Backend.** `bug-report.html` ist eine reine
Verteilerseite: verlinkt direkt auf die "New Issue"-URL des jeweiligen
GitHub-Repos (nutzt `repo_url` aus dem Datenschema). Null Speicher,
null Backend, null Angriffsfläche.

---

## 9. Rechtliches

- **Impressum**: gesetzlich vorgeschrieben (TMG/DDG). Eigene Seite, im
  Footer verlinkt.
- **Privacy Policy**: eigene Seite, im Footer verlinkt. Schlanker
  Inhalt, da keine Formulare/Backend/Tracker.

---

## 10. Design-System

- **Farbschema:** Dark Mode als Standard (`prefers-color-scheme` als
  Startwert), manuelle Umschaltung per `localStorage`.
- **Design-Tokens:** `css/tokens.css` — zentrale CSS Custom
  Properties für Farben, Fonts, Type-Scale, Spacing, Radius.
- **Typografie/Stimmung:** Minimalistisch, dunkel, Developer-Ästhetik.
- **Responsive:** Mobile-first.
- **App-Icon:** Platzhalter "AH"-Monogramm, Akzentblau auf weißem
  Grund. `images/favicon.svg` (+ PNG-Fallbacks) für den Browser-Tab,
  `/apple-touch-icon.png` (im Repo-Root, absolut verlinkt — iOS sucht
  dort zuverlässig) fürs iOS-Homescreen-Icon. Bewusst kein
  `site.webmanifest`/PWA-Standalone-Modus — die Seite soll normal in
  Safari/Chrome öffnen, kein App-artiges Verhalten.

---

## 11. Bewusst nicht Teil von v1 (Backlog)

- **"Buy me a coffee"-Spende:** Footer-Slot konzeptionell vorgesehen,
  nicht gebaut.

---

## 12. Sicherheits-Zusammenfassung

- Keine offenen Ports, keine Backend-Prozesse für diese Seite
  (ausschließlich Caddy `file_server` hinter dem Cloudflare Tunnel)
- Kein Kontaktformular, kein Bug-Report-Formular
- Keine Drittanbieter-Skripte/Tracker
- Keine Secrets nötig (rein statischer Inhalt)

---

## 13. Ökosystemweiter Standard für dynamische Projekt-Sites (v1.1, neu)

Alex' andere Projekte (GinPerium, Wine Cashing, der Web-Teil von
SmartTank, künftige Apps) laufen — anders als ProjectIndex selbst —
als eigene Docker-Container auf demselben Pi hinter Caddy. Für diese
Repos gilt seit v1.1 ein verbindlicher Vertrag, damit die zentrale
Installations-Automatisierung auf dem Pi sie alle einheitlich
behandeln kann:

> **VERBINDLICHER STANDARD für Website-Repos (Docker/Node-Apps)**
>
> Diese Website läuft als eigener Docker-Container auf einem Raspberry
> Pi hinter einem Caddy-Reverse-Proxy. Damit die zentrale
> Installations-Automatisierung alle Seiten einheitlich behandeln
> kann, MUSS dieses Repo diesem Vertrag entsprechen:
>
> 1. `Dockerfile` im Repo-Root — die App läuft als Container (auch
>    reine Frontends).
> 2. Lauscht auf `process.env.PORT` (Default 3000).
> 3. Start ohne Argumente: `node server.js`.
> 4. Falls Datenbank: SQLite-Datei unter `process.env.DB_PATH`
>    (Default `./data/<name>.db`); der Host mountet `/data` als
>    Volume.
> 5. Secrets NUR aus Env-Variablen (nie hartkodiert, nie committen):
>    `SESSION_SECRET`; bei Admin-Funktion zusätzlich `ADMIN_USER` +
>    `ADMIN_PASSWORD`.
> 6. Admin-Seed (falls Admin): `npm run seed:admin`, liest
>    `ADMIN_USER`/`ADMIN_PASSWORD` aus der Env. Der Admin-Account wird
>    zentral einmal gesetzt und ist über alle Seiten identisch.
> 7. `.env.example` mit allen Variablen als Platzhalter; echte `.env`
>    in `.gitignore` (das Repo ist öffentlich!).

**Warum das hier steht, obwohl es ProjectIndex selbst kaum betrifft:**
ProjectIndex ist die zentrale Übersicht, die auf all diese Repos
verlinkt und sie gelegentlich mit-auditiert (siehe Abschnitt 6.5,
Bug-Report-Seite). Der Standard gehört hier rein, damit er bei jeder
Session in diesem Repo bekannt ist und nicht wieder verloren geht.

**ProjectIndex selbst ist von diesem Standard ausgenommen:** Diese
Seite ist laut Abschnitt 2 bewusst ein reiner Static-Site ohne
Backend — kein `Dockerfile`, kein `server.js`, kein `PORT`/`DB_PATH`,
kein Admin-Seed. Das ist keine Abweichung vom Standard, sondern eine
explizite, dokumentierte Ausnahme, solange ProjectIndex ein Static
Site bleibt. Bekommt ProjectIndex jemals eine dynamische Komponente,
MUSS auch sie diesem Vertrag folgen.
