function normalize(text) {
  const words = text.normalize('NFKC').toLowerCase().match(/[\p{L}\p{M}\p{N}+#]+/gu);
  // Retain a leading word boundary for prefix searches. "npm" won't match "pnpm".
  return words ? ' ' + words.join(' ') : '';
}

// Opposite tasks can use the same words. Prefer the requested order,
// allowing intervening words in the title.
function inOrder(title, terms) {
  let start = 0;
  for (const term of terms) {
    const pos = title.indexOf(term, start);
    if (pos < 0) return false;
    start = pos + term.length;
  }
  return true;
}

function matchDetails(item, remaining) {
  const sentences = item.description?.split(/(?<=[.!?])\s+/u) ?? [];
  const lines = [...sentences, ...(item.instructions ?? []), item.label].filter(Boolean);
  const unmatched = new Set(remaining);
  let excerpt;
  let best = 0;
  // Prefer a single sentence or command over words scattered across steps.
  for (const line of lines) {
    const text = normalize(line);
    const hits = remaining.filter(term => text.includes(term));
    if (hits.length === remaining.length) {
      return {item: {...item, excerpt: line}, rank: sentences.includes(line) ? 3 : 4};
    }
    for (const term of hits) unmatched.delete(term);
    if (hits.length > best) {
      excerpt = line;
      best = hits.length;
    }
  }
  if (!unmatched.size) return {item: {...item, excerpt}, rank: 5};

  // A broad topic match is less specific than the actual recording.
  const topic = item.topic || 'Other videos';
  const text = normalize(topic);
  if (![...unmatched].every(term => text.includes(term))) return null;
  return {item: {...item, excerpt: excerpt || topic}, rank: 6};
}

function matchVideo(item, terms) {
  const title = normalize(item.title);
  if (inOrder(title, terms)) return {item, rank: 0, titleMisses: 0};
  const missing = terms.filter(term => !title.includes(term));
  if (!missing.length) return {item, rank: 1, titleMisses: 0};

  const labels = normalize([item.device, item.editionLabel].join(' '));
  const remaining = missing.filter(term => !labels.includes(term));
  const match = remaining.length ? matchDetails(item, remaining) : {item, rank: 2};
  return match && {...match, titleMisses: missing.length};
}

export function searchVideos(library, search) {
  if (!search.trim()) return library;
  // Keep the parts of a file name or command flag together in the same step.
  const terms = [...new Set(search.split(/\s+/u).map(normalize).filter(Boolean))];
  if (!terms.length) return [];
  // Sort across topics. Keep the library's existing order for ties.
  return library.map(item => matchVideo(item, terms)).filter(Boolean)
    .sort((a, b) => a.rank - b.rank || a.titleMisses - b.titleMisses)
    .map(match => match.item);
}
