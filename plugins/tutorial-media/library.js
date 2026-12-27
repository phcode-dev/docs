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

function relatedVideos(current, items) {
  const sameGuide = item => item.guide === current.guide;
  const weight = item => Number(sameGuide(item)) * 4 +
    Number(item.edition === current.edition) * 2 + Number(item.device === current.device);
  const matches = items.filter(item =>
    item.watchPath !== current.watchPath &&
    (sameGuide(item) || (current.topic && item.topic === current.topic)) &&
    (!item.device || !current.device || item.device === current.device)
  ).sort((a, b) => weight(b) - weight(a));
  // Don't spend all the space on operating-system variants of one guide.
  const selected = new Map();
  for (const item of matches) {
    if (!selected.has(item.guide)) selected.set(item.guide, item);
    if (selected.size === 3) break;
  }
  return [...selected.values()];
}

module.exports = {buildLibrary, relatedVideos};
