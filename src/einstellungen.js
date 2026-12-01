// ============================================================
//  EINSTELLUNGEN – hier stehen alle Angaben, die auf mehreren
//  Seiten vorkommen. Einfach den Text zwischen den "…" ändern.
//  Leere Angaben ("") werden auf der Seite einfach weggelassen.
// ============================================================

export const person = {
  name: "Dein Name",                       // ✏️ erscheint oben links und im Seitentitel
  beruf: "Veranstaltungstechniker",        // ✏️ kurze Berufsbezeichnung
  ort: "Deine Stadt",                      // ✏️ z. B. "Köln und Umgebung"
  email: "kontakt@example.de",             // ✏️ deine E-Mail-Adresse
  telefon: "",                             // ✏️ z. B. "+49 170 1234567" (leer = wird nicht angezeigt)
};

// Links zu deinen Profilen (leer lassen, wenn du eins nicht hast)
export const profile = {
  instagram: "",
  linkedin: "",
  youtube: "",
};

// ------------------------------------------------------------
//  ANFRAGEFORMULAR (Seite "Buchung")
//  Damit Anfragen bei dir ankommen, brauchst du einen kostenlosen
//  Formular-Dienst, z. B. Formspree (formspree.io). Dort bekommst
//  du eine Adresse wie "https://formspree.io/f/abcdwxyz" – die
//  kommt hier hinein. Solange das leer ist, öffnet das Formular
//  beim Absenden einfach das E-Mail-Programm des Besuchers.
// ------------------------------------------------------------
export const formular = {
  adresse: "",
};

// ------------------------------------------------------------
//  PROJEKTE & REFERENZEN
//  Für jedes Projekt einen Block { … } kopieren.
//  Bilder legst du in den Ordner "public/bilder" und schreibst
//  hier nur den Dateinamen, z. B. bild: "festival-2026.jpg".
// ------------------------------------------------------------
export const projekte = [
  {
    titel: "✏️ Projektname",
    datum: "✏️ Monat Jahr",
    art: "✏️ z. B. Festival, Firmenevent, Theater",
    text: "✏️ PLATZHALTER: Zwei, drei Sätze zu deiner Aufgabe bei diesem Projekt.",
    bild: "",
  },
  {
    titel: "✏️ Projektname",
    datum: "✏️ Monat Jahr",
    art: "✏️ Art der Veranstaltung",
    text: "✏️ PLATZHALTER: Kurzbeschreibung.",
    bild: "",
  },
  {
    titel: "✏️ Projektname",
    datum: "✏️ Monat Jahr",
    art: "✏️ Art der Veranstaltung",
    text: "✏️ PLATZHALTER: Kurzbeschreibung.",
    bild: "",
  },
];

// ------------------------------------------------------------
//  MUSIKPROJEKT
// ------------------------------------------------------------
export const musik = {
  projektname: "✏️ Name deines Musikprojekts",
  // Bandcamp: Auf Bandcamp bei deinem Album "Share / Embed" klicken.
  // Im Code steht "album=123456789" – nur diese Zahl hier eintragen.
  bandcampAlbumId: "",
  spotify: "",      // kompletter Link zu deinem Spotify-Profil
  soundcloud: "",   // kompletter Link zu deinem SoundCloud-Profil
  bandcamp: "",     // kompletter Link zu deiner Bandcamp-Seite
};

// ------------------------------------------------------------
//  VST3-PLUGINS (Shop)
//  "kaufLink" ist der Checkout-Link aus Lemon Squeezy
//  (Produkt → "Share" → Checkout-Link kopieren).
//  Leerer kaufLink = Knopf zeigt "Bald erhältlich".
// ------------------------------------------------------------
export const plugins = [
  {
    name: "✏️ Plugin-Name",
    kurztext: "✏️ PLATZHALTER: Was macht das Plugin? Ein bis zwei Sätze.",
    preis: "✏️ 0,00 €",
    formate: "VST3 · Windows / macOS",
    bild: "",
    kaufLink: "",
  },
  {
    name: "✏️ Plugin-Name",
    kurztext: "✏️ PLATZHALTER: Kurzbeschreibung.",
    preis: "✏️ 0,00 €",
    formate: "VST3 · Windows / macOS",
    bild: "",
    kaufLink: "",
  },
];
