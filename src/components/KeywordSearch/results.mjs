// Both DocSearch surfaces receive the same highlights. Use the matches Algolia
// actually made instead of maintaining a second dictionary of search terms.
const words = text => text.normalize('NFKC').toLowerCase().match(/[\p{L}\p{M}\p{N}_]+/gu) ?? [];

function highlighted(text) {
  return Array.from((text || '').matchAll(/<mark>(.*?)<\/mark>/gs), match => words(match[1])).flat();
}

function matchedTerms(items, queryWords) {
  const matched = new Set();
  for (const item of items) {
    for (const field of [...item.breadcrumbs, item.title, item.summary]) {
      for (const word of highlighted(field)) matched.add(word);
    }
  }
  // Preserve multiplicity, including repeated digits in version numbers.
  const categories = items.flatMap(item => highlighted(item.breadcrumbs[0]));
  return queryWords.filter(word => matched.has(word) || categories.some(name => name.startsWith(word)));
}

function pageTitle(item) {
  return (item.breadcrumbs[1] ?? item.title).split(' | ')[0];
}

function fieldWords(text) {
  return words(text.replace(/<\/?mark>/g, '').replace(/&\w+;/g, ' '));
}

function containsPhrase(title, terms) {
  const tokens = fieldWords(title);
  return tokens.some((word, i) => word === terms[0] && terms.every((term, j) => tokens[i + j] === term));
}

function coverage(text, terms) {
  if (!terms.length) return 0;
  const remaining = fieldWords(text);
  const length = remaining.length;
  for (const word of terms) {
    const index = remaining.indexOf(word);
    if (index < 0) return 0;
    remaining.splice(index, 1);
  }
  return terms.length / length;
}

function headingScore(item, terms) {
  const section = item.breadcrumbs.length > 1 ? item.title : '';
  // Don't reward a short, unrelated subheading for inheriting a page title.
  if (section && !highlighted(section).length) return 0;
  return Math.max(coverage(section, terms), coverage(pageTitle(item) + ' ' + section, terms));
}

// A nested step can stand in for its section in a distinct search result.
// Require a whole, highlighted word in the step itself before borrowing
// context from the nearest section or an exact phrase in the snippet.
function matchesContext({breadcrumbs, title, summary}, terms) {
  const own = fieldWords(title);
  if (!highlighted(title).some(word => terms.includes(word) && own.includes(word))) return false;
  const parent = breadcrumbs.length > 2 ? breadcrumbs[breadcrumbs.length - 1] : '';
  if (coverage(parent, terms) && coverage(highlighted(parent).join(' '), terms)) return true;
  return Boolean(summary && containsPhrase(summary, terms) && coverage(highlighted(summary).join(' '), terms));
}

// The two adapters expose the hierarchy differently. Keep the original hit
// (and objectID) intact for keyboard navigation, highlights and Insights.
export function modalItem(hit) {
  const fields = Object.values(hit._highlightResult?.hierarchy ?? {}).filter(Boolean).map(field => field.value);
  return {hit, url: hit.url, title: fields.pop() ?? '', breadcrumbs: fields,
    summary: hit._snippetResult?.content?.value};
}

// Work only with published catalog links. The order of the recordings in a
// guide's metadata is the order of its edition tabs.
export function createCatalog(videos, origin, editions = {}, sidebar = [], releases = []) {
  const watch = new Map();
  const guides = new Map();
  for (const video of videos) {
    const guide = new URL(video.guidePath, origin);
    const edition = guide.searchParams.get('edition');
    const entry = {...video, guide, edition};
    watch.set(video.watchPath, entry);
    if (!guides.has(guide.pathname)) guides.set(guide.pathname, []);
    guides.get(guide.pathname).push(entry);
  }
  const releaseLabels = new Map(releases.map(entry => [entry.path, entry.label]));
  const navigation = [
    ...sidebar.map(entry => ({...entry, index: 'docs-sidebar', category: 'Docs sidebar'})),
    ...releases.map(entry => ({...entry, index: 'blog-releases', category: 'Release notes'})),
  ];
  return {watch, guides, origin, editions, navigation, releaseLabels};
}

const phrase = text => text.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');

// A published guide or release can have more than one complete name.
// Do not guess between ambiguous destinations.
function navigationTarget(query, catalog) {
  if (!query) return;
  const input = phrase(query);
  let match;
  for (const entry of catalog.navigation) {
    const names = [entry.label, entry.title, ...(entry.names ?? [])].map(phrase);
    const values = catalog.editions[entry.path] ?? [];
    const choices = values.filter(value => names.some(name =>
      input === name + ' ' + phrase(value) || input === phrase(value) + ' ' + name));
    if (choices.length > 1) return;
    const [edition] = choices;
    if (!edition && !names.includes(input)) continue;
    if (match) return;
    if (!entry.path.startsWith('/') || entry.path.startsWith('//')) return;
    const url = new URL(entry.path, catalog.origin);
    if (url.origin !== catalog.origin || url.search || url.hash) return;
    if (edition) url.searchParams.set('edition', edition);
    match = {...entry, url: url.pathname + url.search};
  }
  return match;
}

function describe(item, catalog) {
  let url;
  try {
    url = new URL(item.url, catalog.origin);
  } catch {
    return {item, key: item.url};
  }
  if (url.origin !== catalog.origin || url.username || url.password) return {item, key: url.href};
  const page = url.pathname + url.search;
  const video = catalog.watch.get(page);
  const guide = video?.guide ?? url;
  const recordings = catalog.guides.get(guide.pathname) ?? [];
  const edition = guide.searchParams.get('edition');
  const variants = recordings.filter(v => v.edition && v.guide.searchParams.size === 1);
  const choices = variants.length > 1 && new Set(variants.map(v => v.edition)).size === variants.length
    ? variants : [];
  // Never infer a device, tab, or section when several recordings share a page.
  const exact = recordings.filter(v => v.guide.href === guide.href);
  let related = exact.length === 1 ? exact : [];
  if (!video && !url.search && !url.hash && !exact.length) {
    if (choices.length) related = choices;
    else if (recordings.length === 1 && !recordings[0].guide.search) related = recordings;
  }
  if (!video && edition && !exact.length) {
    related = choices.filter(v => !v.guide.hash && v.guide.search === url.search);
  }
  return {
    item, video, guide, edition, choices, related,
    key: video || url.pathname.startsWith('/blog/') ? page : page + url.hash,
  };
}

// An unrelated section can rank first by inheriting a matching page title.
// Break that tie only if the introduction itself accounts for all matched
// words. Swap two positions on the same page, leaving other pages in place.
function preferMatchingIntro(batch, terms) {
  const inherited = new Map();
  for (const [index, row] of batch.entries()) {
    const {item, guide, video, score} = row;
    if (!guide || video || score || guide.search) continue;
    const key = guide.pathname;
    // The popup's short snippet can omit a match in the same paragraph.
    const content = item.hit?._highlightResult?.content?.value ?? item.summary ?? '';
    if (guide.hash) {
      const headings = [...item.breadcrumbs.slice(2), item.title];
      if (headings.some(heading => highlighted(heading).length) || coverage(content, terms)) continue;
      if (!inherited.has(key)) inherited.set(key, index);
      continue;
    }
    const earlier = inherited.get(key);
    if (earlier === undefined || !highlighted(item.title).length) continue;
    if (!coverage(item.title + ' ' + highlighted(content).join(' '), terms)) continue;
    [batch[earlier], batch[index]] = [row, batch[earlier]];
    inherited.delete(key);
  }
}

// Only reorder siblings in their own slots. A preference must never move
// another page or change the order of equally good matches.
function preferSiblings(batch, classify) {
  const groups = new Map();
  for (const [index, row] of batch.entries()) {
    const match = classify(row);
    if (!match) continue;
    const {key, preferred} = match;
    if (!groups.has(key)) groups.set(key, {slots: [], first: [], rest: []});
    const group = groups.get(key);
    group.slots.push(index);
    (preferred ? group.first : group.rest).push(row);
  }
  for (const {slots, first, rest} of groups.values()) {
    const rows = first.concat(rest);
    slots.forEach((slot, i) => { batch[slot] = rows[i]; });
  }
}

// Opposite operations can share all their words. Compare only complete
// permutations of the highlighted terms in the same field and guide tab.
function preferQueryOrder(batch, terms) {
  if (terms.length < 2) return;
  const signature = [...terms].sort().join(' ');
  preferSiblings(batch, ({guide, item}) => {
    // Keep the existing order for inherited or prefix-only title matches.
    if (!guide?.hash || !coverage(item.title, highlighted(item.title))) return;
    for (const field of ['title', 'summary']) {
      // Longer snippets can repeat words after the first complete match.
      const matches = highlighted(item[field]).slice(0, terms.length);
      if (matches.length !== terms.length || [...matches].sort().join(' ') !== signature) continue;
      // A highlighted prefix alone is not a complete word match.
      if (!coverage(item[field], terms)) continue;
      return {
        key: guide.pathname + guide.search + '#' + field,
        preferred: matches.every((word, i) => word === terms[i]),
      };
    }
  });
}

// Parallel edition headings can describe the same task, but a shorter method
// name earns a higher heading score. Compare only the paired guide sections
// whose headings match through the last highlighted word.
function preferDefaultTab(batch, terms, input) {
  preferSiblings(batch, ({item, guide, video, choices, related}) => {
    if (video || !choices?.length || !guide.hash || related[0]?.guide.href !== guide.href) return;
    if (choices.some(choice => input.has(phrase(choice.edition)))) return;

    const last = item.title.lastIndexOf('</mark>');
    if (last < 0) return;
    const end = last + '</mark>'.length;
    const suffix = item.title.slice(end);
    const method = words(suffix);
    if (!method.length || /^[\p{L}\p{M}\p{N}_]/u.test(suffix) || method.some(word => input.has(word))) return;
    const task = [...item.breadcrumbs.slice(1), item.title.slice(0, end)];
    if (!coverage(task.join(' '), terms)) return;
    return {key: JSON.stringify([guide.pathname, ...task]), preferred: related[0] === choices[0]};
  });
}

// Algolia can leave a question's opening words unmarked. Only compare the
// remaining task if it ends the query and both headings highlight it in full.
function findQuestionGuide(batch, queryWords, terms, label) {
  const start = queryWords.length - terms.length;
  if (!start || terms.length < 2 || terms.some((term, i) => queryWords[start + i] !== term)) return -1;
  const release = words(label);
  if (queryWords.slice(0, start).some(word => /\p{N}/u.test(word) || release.includes(word))) return -1;

  const matches = title => coverage(title, terms) && containsPhrase(highlighted(title).join(' '), terms);
  if (!matches(batch[0].item.title)) return -1;
  let firstMatch = -1;
  for (const [index, {guide, video, item}] of batch.entries()) {
    if (video || !guide?.pathname.startsWith('/docs/') || !matches(item.title)) continue;
    if (containsPhrase(item.title, terms)) return index;
    if (firstMatch < 0) firstMatch = index;
  }
  return firstMatch;
}

// Require the whole task in order, ending in the guide's own heading.
// A matching page title alone cannot qualify a subsection.
function findGuideForQuery(batch, queryWords) {
  const last = queryWords.at(-1);
  return batch.findIndex(({guide, video, item}) => {
    if (video || !guide?.pathname.startsWith('/docs/')) return false;
    const title = fieldWords(item.title);
    if (!highlighted(item.title).includes(last) || !title.includes(last)) return false;
    const context = guide.hash ? fieldWords(item.breadcrumbs[1] ?? '') : highlighted(item.summary);
    // If the heading itself names both actions, don't borrow an earlier
    // occurrence from the context to make a reversed phrase look right.
    const scope = coverage(item.title, queryWords) ? title : [...context, ...title];
    let matched = 0;
    for (const word of scope) {
      if (word === queryWords[matched]) matched++;
    }
    return matched === queryWords.length;
  });
}

// A short announcement heading can outrank the instructions. Only swap
// those two hits, leaving every other result in its original position.
function preferCurrentGuide(batch, queryWords, terms, releaseLabels) {
  const first = batch[0];
  if (!first?.guide?.hash || first.video) return;
  const label = releaseLabels.get(first.guide.pathname);
  if (!label) return;
  const index = coverage(first.item.title, queryWords)
    ? findGuideForQuery(batch, queryWords)
    : findQuestionGuide(batch, queryWords, terms, label);
  if (index > 0) [batch[0], batch[index]] = [batch[index], first];
}

function rankBatch(batch, queryWords, input, releaseLabels) {
  const terms = matchedTerms(batch.map(row => row.item), queryWords);
  // A shorter heading can contain the same words backwards. Give priority
  // only to the complete query in one heading, never a reduced set of terms.
  const fullQuery = terms.length > 1 && terms.length === queryWords.length;
  const pages = new Map();
  const written = new Map();
  for (const row of batch) {
    if (!row.guide || row.video) continue;
    pages.set(row.guide.pathname, pageTitle(row.item));
    written.set(row.guide.href, row);
  }
  for (const row of batch) {
    const {item, video, guide, choices, edition} = row;
    const title = pages.get(guide?.pathname);
    row.score = headingScore(item, terms);
    row.phraseMatch = fullQuery && row.score > 0 && containsPhrase(item.title, terms);
    if (!title) continue;
    // A recording can use different wording than the guide. Combine the
    // guide title and requested format only across verified relationships.
    const format = video ? highlighted(item.breadcrumbs[0]) : [];
    if (video && !format.length) row.written = written.get(guide.href);
    const qualifiers = terms.filter(word => edition === word || format.some(name => name.startsWith(word)));
    if (qualifiers.length) {
      row.score = Math.max(row.score, coverage(title + ' ' + qualifiers.join(' '), terms));
    }
    // A page can teach the whole task in a tab that isn't named in its
    // heading. Keep this evidence separate from the score for each section.
    if (row.requested && terms.length > 1 && terms.includes(phrase(row.requested))) {
      row.pageScore = coverage(title + ' ' + row.requested, terms);
    }
    if (!choices?.length) continue;
    const requested = choices.filter(v => terms.includes(v.edition));
    if (requested.length === 1) {
      row.preferred = edition === requested[0].edition;
    } else if (!requested.length && coverage(title, terms.filter(word => !format.some(f => f.startsWith(word))))) {
      // The shared guide opens at the default tab. A matched format can
      // instead make a recording the best destination.
      row.preferred = format.length ? video === choices[0] : !video && !guide.hash && !guide.search;
    }
  }
  const relevance = row => Math.max(row.score, row.pageScore ?? 0);
  // Context can break ties only when no result covers the query directly.
  if (fullQuery && !batch.some(relevance)) {
    for (const row of batch) row.score = Number(matchesContext(row.item, terms));
  }
  batch.sort((a, b) => Number(b.phraseMatch) - Number(a.phraseMatch) || relevance(b) - relevance(a));
  preferMatchingIntro(batch, terms);
  preferQueryOrder(batch, terms);
  preferSiblings(batch, row => row.choices?.length && {key: row.guide.pathname, preferred: row.preferred});
  // A watch hit and its written steps can now be the very same row.
  const ranked = [...new Set(batch.map(row => row.written ?? row))];
  preferDefaultTab(ranked, terms, input);
  preferCurrentGuide(ranked, queryWords, terms, releaseLabels);
  return ranked;
}

function requestedEdition({guide, video}, terms, catalog) {
  const values = guide && !video && catalog.editions[guide.pathname];
  if (!values || guide.searchParams.has('edition')) return;
  const matches = values.filter(value => terms.has(value.normalize('NFKC').toLowerCase()));
  return matches.length === 1 ? matches[0] : undefined;
}

// A shared heading can be the only hit for a guide. Respect the edition the
// reader typed, even when the matching word was outside Algolia's snippet.
// Rank and pair the original hits first. A URL inferred from the query must
// never affect which results or recordings are considered duplicates.
function selectEdition({guide, item, requested: edition, key}, links) {
  if (!edition) return {key, item, links};
  const destination = new URL(guide);
  destination.search += (guide.search ? '&' : '') + new URLSearchParams({edition});
  const path = destination.pathname + destination.search + destination.hash;
  const url = item.url.startsWith('/') && !item.url.startsWith('//') ? path : destination.href;
  return {
    key: path,
    item: {...item, url},
    links: links.filter(link => !link.video.edition || link.video.edition === edition),
  };
}

export function groupResults(items, query, catalog, pageSize = items.length) {
  if (!items.length) return [];
  const queryWords = words(query);
  const terms = new Set(queryWords);
  const ordered = [];
  const hits = new Map();
  // A new page of results must never reorder the reader's previous page.
  for (let start = 0; start < items.length; start += pageSize) {
    const batch = items.slice(start, start + pageSize).map(item => describe(item, catalog));
    for (const row of batch) {
      row.requested = requestedEdition(row, terms, catalog);
      if (row.guide) {
        const destination = row.video?.watchPath ?? row.guide.pathname + row.guide.search + row.guide.hash;
        if (!hits.has(destination)) hits.set(destination, row.item);
      }
    }
    ordered.push(...rankBatch(batch, queryWords, terms, catalog.releaseLabels));
  }
  const results = new Map();
  const seen = new Set();
  const paired = new Set();
  for (const row of ordered) {
    const {key, video, related = []} = row;
    if (seen.has(key) || (video && paired.has(video.watchPath))) continue;
    seen.add(key);
    const links = [];
    if (video) {
      links.push({url: video.guidePath, item: hits.get(video.guidePath), video, guide: true});
      paired.add(video.watchPath);
    } else {
      for (const partner of related) {
        if (!paired.has(partner.watchPath)) {
          links.push({url: partner.watchPath, item: hits.get(partner.watchPath), video: partner});
        }
        paired.add(partner.watchPath);
      }
      if (related.length && !links.length && related.some(v => v.guidePath === key)) continue;
    }
    // A shared link may now coincide with an explicit tab link. Keep the
    // first result's position and any companion found on the later hit.
    const result = selectEdition(row, links);
    const previous = results.get(result.key);
    if (previous) previous.links.push(...result.links);
    else results.set(result.key, {item: result.item, links: result.links});
  }
  return [...results.values()];
}

// Prefer the real hit and its companion links. A navigation-only destination
// stays separate from the ranked hits so it cannot inherit an Insights ID.
export function searchResults(items, query, catalog, {pageSize, filtered} = {}) {
  const groups = groupResults(items, query, catalog, pageSize);
  const target = !filtered && navigationTarget(query, catalog);
  if (!target) return {groups};
  const absolute = new URL(target.url, catalog.origin).href;
  const isIntro = item => item.url === target.url || item.url === absolute;
  // Blog results group the whole post. Recover its real introduction when
  // the winning hit was a section. Keep guide section links separate.
  const releaseIntro = catalog.releaseLabels.has(target.path) && items.find(isIntro);
  const index = groups.findIndex(({item}) => isIntro(item) || (releaseIntro &&
    (item.url.startsWith(target.url + '#') || item.url.startsWith(absolute + '#'))));
  if (index === -1) return {groups, shortcut: target};
  if (index > 0) groups.unshift(...groups.splice(index, 1));
  if (releaseIntro) groups[0].item = releaseIntro;
  return {groups};
}

// Keep any other response types, query IDs and counts returned by the client.
export function groupModalResponse(response, catalog, requests = []) {
  const results = response.results.flatMap((result, index) => {
    if (!result.query || !Array.isArray(result.hits) || !result.hits.every(hit => hit.hierarchy && hit.url)) return result;
    const request = requests[index];
    const filtered = response.results.length !== 1 || result.page > 0 || request?.filters ||
      request?.facetFilters?.length || request?.numericFilters?.length || request?.tagFilters?.length;
    const {groups, shortcut} = searchResults(result.hits.map(modalItem), result.query, catalog, {filtered});
    const hits = groups.map(({item, links}) => {
      const hit = item.url === item.hit.url ? item.hit : {...item.hit, url: item.url};
      if (!links.length) return hit;
      const format = links[0].guide ? 'With guide' : 'With video';
      return {...hit, format};
    });
    const ranked = {...result, hits};
    if (!shortcut) return ranked;
    // DocSearch excludes local entries without a query ID from Insights.
    const url = new URL(shortcut.url, catalog.origin).href;
    const navigation = {
      index: shortcut.index,
      nbHits: 1,
      hits: [{
        objectID: shortcut.url, type: 'lvl2', url, url_without_anchor: url,
        hierarchy: {lvl0: shortcut.category, lvl1: shortcut.label, lvl2: shortcut.title},
      }],
    };
    return [navigation, ranked];
  });
  return {...response, results};
}
