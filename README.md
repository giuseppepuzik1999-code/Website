# Meine Website

Persönliche Website als freiberuflicher Veranstaltungstechniker, mit Musikprojekt und VST3-Plugin-Shop.
Gebaut mit [Astro](https://astro.build): aus einfachen Textdateien wird eine schnelle, statische Website.

## Wo trage ich was ein?

| Was | Wo |
| --- | --- |
| **Fließtexte** jeder Seite | `src/texte/` – eine Datei pro Seite (z. B. `ueber-mich.md`) |
| Name, E-Mail, Telefon, Social-Media-Links | `src/einstellungen.js` (oben) |
| Projekte & Referenzen | `src/einstellungen.js` → `projekte` |
| Musik-Links und Bandcamp-Player | `src/einstellungen.js` → `musik` |
| Plugins, Preise, Lemon-Squeezy-Kauflinks | `src/einstellungen.js` → `plugins` |
| Wohin das Anfrageformular schickt | `src/einstellungen.js` → `formular` |
| Farben (auch die Akzentfarbe pro Bereich) und Schriften | `src/styles/design.css` (erster Block) |
| Bilder | Ordner `public/bilder/` |
| Menüpunkte | `src/layouts/Seite.astro` → `menue` |

Alles mit **✏️ PLATZHALTER** ist Beispieltext. Gelb gestrichelte Kästen auf der Website zeigen, wo noch etwas fehlt.

## Bearbeiten direkt auf GitHub

Datei auf github.com öffnen → Stift-Symbol (✏️) → ändern → unten **Commit changes**.
Nach ca. 1–2 Minuten ist die Änderung online.

## Online stellen (einmalig)

1. Auf GitHub im Repository: **Settings → Pages**.
2. Bei **Source** „GitHub Actions“ auswählen.
3. Fertig. Die Website ist dann unter `https://giuseppepuzik1999-code.github.io/website/` erreichbar.

Eigene Domain später: in `astro.config.mjs` die Adresse eintragen (Anleitung steht dort).

## Auf dem eigenen Computer ansehen (optional)

Voraussetzung: [Node.js](https://nodejs.org) ist installiert.

```
npm install
npm run dev
```

Dann im Browser `http://localhost:4321/website/` öffnen. Änderungen erscheinen sofort.

## Später auf Online-Kalender umstellen

Statt Anfrageformular ein Buchungskalender (z. B. Cal.com)? Die Anleitung steht oben in `src/pages/buchung.astro`.
