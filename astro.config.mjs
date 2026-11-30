// Grundeinstellungen der Website.
// "site" und "base" passen zur Adresse auf GitHub Pages:
//   https://giuseppepuzik1999-code.github.io/website/
// Sobald du eine eigene Domain hast (z. B. www.dein-name.de):
//   site: "https://www.dein-name.de", und die Zeile mit "base" löschen.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://giuseppepuzik1999-code.github.io",
  base: "/website",
});
