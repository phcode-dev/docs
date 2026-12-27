// Keep the full title. Only add optional labels when they fit in the
// space we allow for search results.
export function pageTitle(title, extended) {
  return title && extended.length >= 70 ? title.trim() : extended;
}
