// Resolve the same choices as the guide link. Never infer an edition or
// device from a title, a file name or the user's browser.
const editions = {pro: 'Phoenix Pro', both: 'Both editions', community: 'Community (free)'};
const devices = {windows: 'Windows', macos: 'macOS', linux: 'Linux', iphone: 'iPhone', android: 'Android', computer: 'Computer'};

function choice(labels, ...values) {
  const selected = [...new Set(values.filter(value => value != null))];
  if (selected.length > 1 || (selected.length && !Object.hasOwn(labels, selected[0]))) {
    throw new Error('Unknown or conflicting video labels: ' + selected.join(', '));
  }
  return selected[0];
}

function libraryEntry(video) {
  const {watchPath, guidePath, title, poster, metadata} = video;
  const guide = new URL(guidePath, 'https://docs.phcode.dev');
  const params = guide.searchParams;
  const edition = choice(editions, params.get('edition'), video.edition);
  const device = choice(devices, params.get('os'), params.get('device'), video.platform);
  return {
    watchPath, title, poster, guide: guide.pathname, topic: video.topic?.trim() || '',
    thumbnail: '/tutorials/thumbnails/' + watchPath.split('/').pop() + '.webp',
    edition, editionLabel: editions[edition], device: devices[device],
    seconds: Math.round(Number(metadata.duration.slice(2, -1))),
  };
}

function buildLibrary(videos) {
  const rank = {pro: 0, both: 1, community: 2};
  const topics = new Map();
  for (const video of videos) {
    const item = libraryEntry(video);
    if (!topics.has(item.topic)) topics.set(item.topic, []);
    topics.get(item.topic).push(item);
  }
  const proCount = group => group.filter(item => item.edition === 'pro').length;
  // Within each topic put the visual workflow first, followed by shared
  // steps and the Community workflow. The source files need no sort keys.
  return [...topics.values()].sort((a, b) =>
    proCount(b) - proCount(a) || b.length - a.length
  ).flatMap(group => group.sort((a, b) =>
    (rank[a.edition] ?? 3) - (rank[b.edition] ?? 3) || a.title.localeCompare(b.title, 'en')
  ));
}

function compatible(a, b) {
  return (!a.device || !b.device || a.device === b.device) &&
    (!a.edition || !b.edition || a.edition === 'both' || b.edition === 'both' || a.edition === b.edition);
}

function words(text) {
  return text.normalize('NFKC').toLowerCase().match(/\p{L}[\p{L}\p{N}]*[+#]*/gu) ?? [];
}

// Build once for all watch pages. Edition and device labels describe the
// audience. Words in both the title and summary carry more weight.
function taskVectors(videos) {
  const labels = new Set(words([...Object.values(editions), ...Object.values(devices)].join(' ')));
  const counts = new Map();
  const vectors = new Map();
  for (const {watchPath, title, metadata} of videos) {
    const terms = new Map();
    for (const word of words(metadata.description)) terms.set(word, 1);
    for (const word of new Set(words(title))) terms.set(word, (terms.get(word) ?? 0) + 1);
    for (const word of labels) terms.delete(word);
    for (const word of terms.keys()) counts.set(word, (counts.get(word) ?? 0) + 1);
    vectors.set(watchPath, terms);
  }

  // Normalized TF-IDF keeps common words and longer summaries from dominating.
  for (const terms of vectors.values()) {
    for (const [word, weight] of terms) terms.set(word, weight * Math.log(videos.length / counts.get(word)));
    const length = Math.hypot(...terms.values()) || 1;
    for (const [word, weight] of terms) terms.set(word, weight / length);
  }
  return vectors;
}

function similarity(left, right) {
  let score = 0;
  for (const [word, weight] of left) score += weight * (right.get(word) ?? 0);
  return score;
}

// Cosine similarity runs from 0 to 1. Broad topics need more than a few
// common words in the two summaries to justify a recommendation.
const MIN_TASK_SIMILARITY = 0.15;

function buildRelatedVideos(library, videos) {
  const vectors = taskVectors(videos);
  const byPath = new Map(videos.map(video => [video.watchPath, video]));
  const guideSizes = new Map();
  for (const {guide} of library) guideSizes.set(guide, (guideSizes.get(guide) ?? 0) + 1);
  const related = new Map();
  for (const current of library) {
    const {nextWatchPath, registry} = byPath.get(current.watchPath);
    const matches = [];
    for (const item of library) {
      if (item.watchPath === current.watchPath || item.watchPath === nextWatchPath) continue;
      if (!compatible(current, item)) continue;
      const sameGuide = current.guide === item.guide;
      // Two clips in one article are companions. On longer pages use the
      // contributor's existing recording groups to distinguish separate tasks.
      const companion = sameGuide && (guideSizes.get(current.guide) === 2 ||
        (registry !== undefined && registry === byPath.get(item.watchPath).registry));
      if (!companion && (!current.topic || current.topic !== item.topic)) continue;
      const score = similarity(vectors.get(current.watchPath), vectors.get(item.watchPath));
      if (companion || score >= MIN_TASK_SIMILARITY) matches.push({item, sameGuide, companion, score});
    }
    matches.sort((a, b) => b.companion - a.companion || b.sameGuide - a.sameGuide || b.score - a.score);
    const selected = [];
    for (const {item, sameGuide} of matches) {
      // Distinct steps from this guide can appear together. Don't fill the
      // cards with competing variants or several links to another guide.
      if (selected.some(other => other.guide === item.guide && (!sameGuide || !compatible(other, item)))) continue;
      selected.push(item);
      if (selected.length === 3) break;
    }
    related.set(current.watchPath, selected);
  }
  return related;
}

module.exports = {buildLibrary, buildRelatedVideos};
