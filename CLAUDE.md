# CLAUDE.md — Arbeitsanweisung für Claude Code

## Kontext
Dieses Repo ist `ahultsch.com` / ProjectIndex: die statische Startseite,
die alle Projekte von Alex verlinkt. `SPECIFICATION.md` ist die
maßgebliche Quelle der Wahrheit für Konzept und Struktur — vor größeren
Änderungen lesen.

## Architektur (verbindlich, siehe SPECIFICATION.md Abschnitt 2)
- Reines HTML/CSS/Vanilla-JS. Kein Build-Schritt, kein Backend, keine
  Datenbank, kein Docker-Container für diese Seite selbst.
- Projekte werden nie in HTML hartkodiert. Einzige Datenquelle ist
  `js/projects-data.js` — neues Projekt = ein Eintrag dort, kein
  HTML-Duplizieren.
- Design-Tokens (Farben, Fonts, Spacing, Radius) leben ausschließlich in
  `css/tokens.css`. Andere Dateien lesen nur diese Variablen.
- Deploy: Push auf `main` → auf dem Pi `git pull` in `sites/main/`
  (muss dort ein eigener, separater Git-Klon sein, siehe README
  "Deploy"-Abschnitt und die dort verlinkte PiMultiServiceServer-Doku).

## Vor dem Pushen (verbindlich)
- Änderungen lokal mit einem simplen HTTP-Server + Playwright/Chromium
  visuell prüfen (Grid- und List-View, Dark/Light, mind. eine Mobile-
  Breite) — kein Blind-Commit bei sichtbaren UI-Änderungen.
- Auf Konsolenfehler prüfen (`page.on('console'/'pageerror')`).
- Nach dem Push den Nutzer daran erinnern, dass Cloudflare `.css`/`.js`
  cachen kann — bei "sehe die Änderung nicht" ist das die erste
  Verdachtsquelle, nicht ein fehlgeschlagener Deploy.

## Ökosystemweiter Standard für dynamische Projekt-Sites (wichtig, auch wenn er diesem Repo kaum begegnet)

Die anderen Projekte, auf die diese Seite verlinkt (GinPerium, Wine
Cashing, der Web-Teil von SmartTank, künftige Apps), laufen als eigene
Docker-Container auf demselben Pi hinter Caddy und MÜSSEN diesem
Vertrag entsprechen (voller Text + Begründung in `SPECIFICATION.md`
Abschnitt 13):

1. `Dockerfile` im Repo-Root — auch reine Frontends laufen als Container.
2. Lauscht auf `process.env.PORT` (Default 3000).
3. Start ohne Argumente: `node server.js`.
4. Falls Datenbank: SQLite-Datei unter `process.env.DB_PATH` (Default
   `./data/<name>.db`); Host mountet `/data` als Volume.
5. Secrets nur aus Env-Variablen, nie hartkodiert/committed:
   `SESSION_SECRET`; bei Admin-Funktion zusätzlich `ADMIN_USER` +
   `ADMIN_PASSWORD`.
6. Admin-Seed via `npm run seed:admin`, liest `ADMIN_USER`/
   `ADMIN_PASSWORD` aus der Env. Ein zentraler Admin-Account, identisch
   über alle Seiten.
7. `.env.example` mit Platzhaltern; echte `.env` in `.gitignore`
   (Repo ist öffentlich).

**Gilt NICHT für ProjectIndex selbst** — dieses Repo ist absichtlich
ein Static Site ohne Backend (siehe Architektur-Abschnitt oben). Diese
Notiz existiert, damit der Standard bekannt ist, wenn diese Session
einen der verlinkten Sibling-Repos anlegt, auditiert oder repariert
(z. B. beim Onboarding eines neuen Projekts auf der Startseite). Sollte
ProjectIndex selbst je eine dynamische Komponente bekommen, gilt der
Vertrag auch hier.

## Nicht im Scope
- Kein i18n — Seiteninhalt bleibt einsprachig Englisch (siehe
  SPECIFICATION.md Abschnitt 4). Entwickler-Doku (README, dieses
  Memory, SPECIFICATION.md) darf davon abweichen.
- Kein Build-Tool/Bundler/Framework einführen, egal wie klein — das
  widerspricht dem "zeitlos ohne Rewrite"-Ziel aus der Spezifikation.
