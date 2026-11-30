// Hilfsfunktion: macht aus "/kontakt/" den richtigen Link, egal ob die
// Seite auf GitHub Pages (unter /website/) oder auf einer eigenen Domain liegt.
export function link(pfad = "/") {
  const basis = import.meta.env.BASE_URL.replace(/\/$/, "");
  return basis + pfad;
}
