// The answer's cited links determine relevance. Tool results can include discarded matches.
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
    const direct = videos.find(video => video.watchPath === citation.pathname);
    if (direct) return direct;
    citations.push(citation);
  }

  const catalog = videos.map(video => ({video, guide: new URL(video.guidePath, origin)}));
  let editionMatch;
  let pageMatch;
  for (const citation of citations) {
    const edition = citation.searchParams.get('edition');
    const page = catalog.filter(({guide}) => guide.pathname === citation.pathname);
    // A single recording for both editions can be cited from either tab.
    const shared = page.length === 1 && !page[0].guide.searchParams.has('edition');
    const candidates = !edition || shared ? page :
      page.filter(({guide}) => guide.searchParams.get('edition') === edition);
    if (citation.hash) {
      const section = candidates.filter(({guide}) => guide.hash === citation.hash);
      if (section.length === 1) return section[0].video;
    }
    if (candidates.length !== 1) continue;
    const {video, guide} = candidates[0];
    // A different named step can describe a different task on the same page.
    if (guide.hash && citation.hash) continue;
    if (edition) editionMatch ??= video;
    else if (!guide.searchParams.has('edition')) pageMatch ??= video;
  }
  return editionMatch ?? pageMatch;
}

export function prefersTextOnly(question) {
  return /\b(?:no|without|skip) (?:(?:a|the|any) )?(?:videos?|visuals?)\b|\b(?:text[- ]only|only text)\b(?:\s*(?:[,.!?]|$)|\s+(?:answer|instructions|steps|please)\b)/i.test(question);
}
