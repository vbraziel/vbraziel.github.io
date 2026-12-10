// Pure formatting helpers for the printable resume. Kept free of DOM/Solid so they're unit-testable.

/** "Jul 2021" + "Feb 2022" → "Jul 2021 – Feb 2022". Collapses to one value when they match or one is blank. */
export function formatDateRange(start: string, end: string): string {
  const s = start.trim();
  const e = end.trim();
  if (!s || !e || s === e) return s || e;
  return `${s} – ${e}`;
}

/** Printed links can't be clicked, so show a short readable URL: "https://www.x.com/a/" → "x.com/a". */
export function displayUrl(url: string): string {
  return url
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/+$/, "");
}

/** Browsers use document.title as the default "Save as PDF" file name. "Vance E. Braziel" → "Vance-E-Braziel-Resume". */
export function pdfDocumentTitle(name: string): string {
  const slug = name
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .split(/\s+/)
    .join("-");
  return `${slug}-Resume`;
}
