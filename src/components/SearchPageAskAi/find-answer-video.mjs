// A watch page can be a written source. The recording's published media URL offers playback.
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
    citations.push(citation);
  }

  const citedPaths = new Set(citations.map(citation => citation.pathname.replace(/\/$/, '')));
  const matches = videos.filter(video => citedPaths.has(video.source) || citedPaths.has(video.watchPath));
  if (matches.length !== 1) return;
  const [video] = matches;
  if (!citations.some(citation => citation.pathname === video.source && !citation.hash)) return;
  const guide = new URL(video.guidePath, siteOrigin);
  // Only a section assigned to a different recording establishes a conflict.
  const otherSections = videos.map(entry => new URL(entry.guidePath, siteOrigin))
    .filter(other => other.pathname === guide.pathname && other.hash && other.hash !== guide.hash)
    .map(other => other.hash);
  const relatedPaths = new Set([video.source, video.watchPath, guide.pathname]);
  for (const citation of citations) {
    const path = citation.pathname.replace(/\/$/, '');
    if (!relatedPaths.has(path)) continue;
    for (const [key, value] of citation.searchParams) {
      if (guide.searchParams.has(key) && !guide.searchParams.getAll(key).includes(value)) return;
    }
    if (path === guide.pathname && otherSections.includes(citation.hash)) return;
  }
  return video;
}
