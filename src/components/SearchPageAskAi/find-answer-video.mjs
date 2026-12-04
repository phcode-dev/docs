// A guide can cover several tasks. Only a citation to the recording selects a player.
export function findAnswerVideo(videos, links, origin) {
  const siteOrigin = new URL(origin).origin;
  const citations = [];
  for (const {url} of links) {
    if (typeof url !== 'string' || !/^(?:\/(?!\/)|https:\/\/)/i.test(url)) continue;
    let citation;
    try {
      citation = new URL(url, origin);
    } catch {
      continue;
    }
    if (citation.origin !== siteOrigin || citation.username || citation.password) continue;
    citation.pathname = citation.pathname.replace(/\/$/, '');
    citations.push(citation);
  }

  const matches = videos.filter(video => citations.some(citation => citation.pathname === video.watchPath));
  if (matches.length !== 1) return;
  const [video] = matches;
  const guide = new URL(video.guidePath, siteOrigin);
  const edition = guide.searchParams.get('edition');
  // Other named sections may simply be drawing on steps in the same walkthrough.
  // Only a section assigned to a different recording establishes a conflict.
  const otherSections = videos.map(entry => new URL(entry.guidePath, siteOrigin))
    .filter(other => other.pathname === guide.pathname && other.hash && other.hash !== guide.hash)
    .map(other => other.hash);
  for (const citation of citations) {
    if (citation.pathname !== video.watchPath && citation.pathname !== guide.pathname) continue;
    if (edition && citation.searchParams.getAll('edition').some(value => value !== edition)) return;
    if (citation.pathname === guide.pathname && otherSections.includes(citation.hash)) return;
  }
  return video;
}

export function prefersTextOnly(question) {
  return /\b(?:no|without|skip) (?:(?:a|the|any) )?(?:videos?|visuals?)\b|\b(?:text[- ]only|only text)\b(?:\s*(?:[,.!?]|$)|\s+(?:answer|instructions|steps|please)\b)/i.test(question);
}
