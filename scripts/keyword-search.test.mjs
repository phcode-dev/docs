import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createCatalog, groupModalResponse, groupResults, modalItem, searchResults} from '../src/components/KeywordSearch/results.mjs';

const origin = 'https://example.org';
const hit = (url, title, ...parents) => ({url, title, breadcrumbs: ['Guide', ...parents]});
const mark = text => `<mark>${text}</mark>`;
const page = '/docs/example';
const task = mark('Make') + ' a ' + mark('shape');
const variants = ['studio', 'basic'].map(edition => ({
  watchPath: '/videos/' + edition, guidePath: page + '?edition=' + edition + '#steps',
}));
const catalog = createCatalog(variants, origin);
const results = (items, query = 'make shape', size) => groupResults(items, query, catalog, size);

test('uses only highlighted query terms, keeps repeated tokens and gives equal results their server order', () => {
  const long = hit('/docs/a', task + ' spin around');
  const short = hit('/docs/b', task);
  const tied = hit('/docs/c', task);
  assert.deepEqual(results([long, short, tied], 'how do I make a shape').map(r => r.item), [short, tied, long]);
  const older = hit('/blog/old', mark('6') + '.2');
  const latest = hit('/blog/new', 'Release ' + mark('6') + '.' + mark('6'));
  assert.equal(results([older, latest], '6.6')[0].item, latest);
  assert.deepEqual(results([], ''), []);
  assert.equal(results([long, short], '')[0].item, long);
});

test('a complete phrase in a heading beats shorter reversed or separated matches in both views', () => {
  const open = mark('Open');
  const file = mark('file');
  const titles = [`${file} ${open}`, `${open} a ${file}`, `Use ${open} ${file} from the menu`];
  const items = titles.map((title, i) => hit('/docs/' + i, title, 'Tools'));
  const query = 'open file';
  assert.equal(results(items, query)[0].item, items[2]);
  assert.equal(results(items, 'file open')[0].item, items[0]);
  assert.equal(results(items, query, 2)[0].item, items[0]);

  const hits = items.map(({url, title}, i) => ({
    url: origin + url, objectID: String(i), hierarchy: {lvl1: 'Tools'},
    _highlightResult: {hierarchy: {lvl0: {value: 'Guide'}, lvl1: {value: 'Tools'}, lvl2: {value: title}}},
  }));
  const {results: [popup]} = groupModalResponse({results: [{query, hits}]}, catalog);
  assert.equal(popup.hits[0], hits[2]);
  assert.equal(hits[0].objectID, '0');
});

test('a phrase needs the entire query as consecutive whole words in one heading', () => {
  const first = hit('/first', mark('file') + ' ' + mark('open'), 'Tools');
  const prefix = hit('/prefix', mark('open') + ' ' + mark('file') + 's or file', 'Tools');
  const split = hit('/split', mark('file') + ' examples', 'How to ' + mark('open'));
  const exact = hit('/exact', 'How to ' + mark('Open file'), 'Tools');
  assert.equal(results([first, prefix, split], 'open file')[0].item, first);
  assert.equal(results([first, exact], 'open file now')[0].item, first);
  assert.equal(results([first, exact], 'open file file')[0].item, first);
  assert.equal(results([first, exact], ' OPEN-file ')[0].item, exact);
});

test('a matching section beats an inherited title, with the original hit preserved on both surfaces', () => {
  const raw = {objectID: 'record', url: origin + page + '#shape',
    _highlightResult: {hierarchy: {lvl0: {value: 'Guide'}, lvl1: {value: 'Basics'}, lvl2: {value: task}}}};
  const inherited = hit('/docs/a#about', 'FAQ', task);
  const winner = results([inherited, modalItem(raw)])[0].item;
  assert.equal(winner.hit, raw);
  assert.equal(winner.title, task);
});

test('a nested result can use its immediate section when no heading covers the full query', () => {
  const brush = mark('brush');
  const presets = mark('presets');
  const parent = `${brush} sizes and ${presets}`;
  const other = hit('/other', 'Save a ' + brush);
  const nested = hit('/paint#choose', 'Choose a ' + brush, 'Painting', parent);
  const direct = hit('/direct', `Manage ${brush} tips and custom ${presets}`);
  const order = (items, query = 'brush presets', size) => results(items, query, size).map(row => row.item);
  assert.deepEqual(order([other, nested]), [nested, other]);
  assert.deepEqual(order([other, nested, direct]), [direct, other, nested]);
  assert.deepEqual(order([other, nested], 'brush presets online'), [other, nested]);
  assert.deepEqual(order([other, nested], 'brush presets', 1), [other, nested]);

  for (const item of [
    hit('/a', 'Overview', 'Painting', parent),
    hit('/b', brush + 'es', 'Painting', parent),
    hit('/c', brush, 'Painting', parent, 'Tools'),
    hit('/d', brush, 'Painting', `${brush} ${presets}2`),
  ]) {
    assert.deepEqual(order([other, item]), [other, item]);
  }
});

test('context needs whole highlighted words and preserves original popup records', () => {
  const pen = mark('pen');
  const width = mark('width');
  const query = 'pen width';
  const other = hit('/other', 'Adjust the ' + width);
  const step = hit('/draw#size', 'Choose a ' + pen, 'Drawing', 'Tools');
  const phrase = {...step, summary: `Set the ${pen} ${width} in pixels.`};
  assert.equal(results([other, phrase], query)[0].item, phrase);
  for (const summary of [`${pen} tip ${width}`, `${pen} ${width}s`, `${pen} width`, `${width} ${pen}`]) {
    assert.equal(results([other, {...step, summary}], query)[0].item, other);
  }
  const raw = (id, parent, summary) => ({
    url: origin + '/draw#' + id, objectID: id, hierarchy: {lvl1: 'Drawing'},
    _highlightResult: {hierarchy: {lvl0: {value: 'Guide'}, lvl1: {value: 'Drawing'},
      lvl2: {value: parent}, lvl3: {value: step.title}}},
    _snippetResult: {content: {value: summary}},
  });
  const first = raw('first', 'Settings', '');
  for (const match of [raw('nested', `${pen} options and ${width}`, ''), raw('phrase', 'Tools', phrase.summary)]) {
    const hits = [first, match];
    const response = groupModalResponse({results: [{query, hits}]}, catalog);
    assert.equal(response.results[0].hits[0], match);
    assert.equal(hits[0], first);
  }
});

test('opposite actions in one guide follow matched word order, including a linked recording', () => {
  const forward = hit('/convert#forward', 'Export the file', 'Conversion');
  const reverse = hit('/convert#reverse', mark('B') + ' to ' + mark('A'), 'Conversion');
  const other = hit('/other#section', mark('A') + ' or ' + mark('B'), 'Examples');
  const video = hit('/videos/export', 'Convert from ' + mark('A') + ' to ' + mark('B'));
  const videos = createCatalog([{guidePath: forward.url, watchPath: video.url}], origin);
  const items = [reverse, other, video, forward];
  const rows = groupResults(items, 'A to B', videos);
  assert.deepEqual(rows.map(r => r.item), [forward, other, reverse]);
  assert.equal(rows[0].links[0].item, video);
  assert.equal(groupResults(items, 'B to A', videos)[0].item, reverse);
  assert.equal(groupResults(items, 'A to B', videos, 2)[0].item, reverse);
});

test('compare complete snippet matches only within one guide and tab', () => {
  const a = {...hit('/transfer#one', 'From ' + mark('phone')), summary: mark('phone') + ' to ' + mark('laptop')};
  const b = {...hit('/transfer#two', 'From ' + mark('laptop')), summary: mark('laptop') + ' to ' + mark('phone')};
  const query = 'laptop to phone';
  assert.equal(results([a, b], query)[0].item, b);
  assert.equal(results([b, a], 'phone to laptop')[0].item, a);
  const longer = {...a, summary: a.summary + '. Unlock the ' + mark('phone') + ' first.'};
  assert.equal(results([longer, b], query)[0].item, b);
  assert.equal(results([b, longer], 'phone to laptop')[0].item, longer);
  for (const different of [
    {...b, url: '/another#two'},
    {...b, url: '/transfer?device=tablet#two'},
    {...b, title: 'Overview'},
    {...b, title: mark('laptop') + 's'},
    {...b, summary: b.summary + 'book'},
    {...b, summary: mark('laptop')},
    {...b, summary: a.summary},
  ]) {
    assert.equal(results([a, different], query)[0].item, a);
  }
  assert.equal(results([a, b], 'laptop laptop phone')[0].item, a);
});

test('a matching introduction beats an inherited title only within the same page', () => {
  const section = {...hit('/guide#limits', 'Limits', task), summary: mark('Basic')};
  const other = hit('/other', 'Example');
  const intro = {...hit('/guide', task), summary: 'Available in ' + mark('Basic')};
  const items = [section, other, intro];
  assert.deepEqual(results(items, 'make shape basic').map(r => r.item), [intro, other, section]);
  assert.equal(results(items, 'make shape basic', 2)[0].item, section);
  assert.equal(results([section, other, hit('/guide', task)], 'make shape basic')[0].item, section);
});

test('keep a section with its own match and preserve tab and device links', () => {
  const intro = {...hit('/guide', task), summary: mark('Basic')};
  for (const section of [
    hit('/guide#steps', 'Steps', task, mark('Basic')),
    {...hit('/guide#steps', 'Steps', task), summary: task + ' in ' + mark('Basic')},
    hit('/guide?edition=basic#steps', 'Steps', task),
    hit('/guide?device=tablet#steps', 'Steps', task),
    hit('/another#steps', 'Steps', task),
  ]) {
    assert.equal(results([section, intro], 'make shape basic')[0].item, section);
  }
});

test('popup ranking can use a match beyond the snippet without changing the displayed text', () => {
  const raw = {url: origin + '/guide', objectID: 'opening', hierarchy: {lvl1: 'Make a shape'},
    _highlightResult: {hierarchy: {lvl0: {value: 'Guide'}, lvl1: {value: task}},
      content: {value: 'Start here. Available in ' + mark('Basic')}},
    _snippetResult: {content: {value: 'Start here…'}}};
  const section = {...hit('/guide#limits', 'Limits', task), summary: mark('Basic')};
  const [row] = results([section, modalItem(raw)], 'make shape basic');
  assert.equal(row.item.hit, raw);
  assert.equal(row.item.summary, 'Start here…');
});

test('edition defaults follow catalog order within the same task and keep both videos reachable', () => {
  const root = hit(page, task);
  const alternative = hit(variants[1].guidePath, task);
  const recording = hit(variants[1].watchPath, task);
  const other = hit('/docs/other', task);
  const list = results([other, recording, alternative, root]);
  assert.deepEqual(list.map(r => r.item), [other, root]);
  assert.deepEqual(list[1].links.map(link => link.url), variants.map(v => v.watchPath));
  assert.equal(list[1].links[0].item, undefined);
  assert.equal(list[1].links[1].item, recording);
  const reversed = createCatalog([...variants].reverse(), origin);
  assert.equal(groupResults([root], 'make shape', reversed)[0].links[0].url, variants[1].watchPath);
});

test('the same task with different method lengths follows tab order in its own slots', () => {
  const title = 'Projects on ' + mark('paper');
  const visual = hit(variants[0].guidePath, task + ' in the drawing window', title);
  const code = hit(variants[1].guidePath, task + ' in code', title);
  const other = hit('/other', task + ' in another editor', title);
  const query = 'make shape on paper';
  const items = [code, other, visual];
  const rows = results(items, query);
  assert.deepEqual(rows.map(row => row.item), [visual, other, code]);
  assert.equal(rows[0].links[0].url, variants[0].watchPath);
  assert.equal(rows[2].links[0].url, variants[1].watchPath);
  const reversed = createCatalog([...variants].reverse(), origin);
  assert.equal(groupResults(items, query, reversed)[0].item, code);
  assert.equal(results(items, query, 2)[0].item, code);
  assert.equal(results(items, query + ' basic')[0].item, code);
  assert.equal(results(items, query + ' code')[0].item, code);
});

test('resolve the linked steps before comparing headings, retaining original popup hits', () => {
  const record = (url, name, id) => ({
    url: origin + url, objectID: id, hierarchy: {lvl1: 'Projects'},
    _highlightResult: {hierarchy: {lvl0: {value: 'Guide'}, lvl1: {value: 'Projects'}, lvl2: {value: name}}},
  });
  const visual = record(variants[0].guidePath, task + ' with drawing tools', 'visual');
  const code = record(variants[1].guidePath, task + ' with code', 'code');
  const watch = record(variants[1].watchPath, task, 'film');
  const hits = [watch, code, visual];
  const {results: [popup]} = groupModalResponse({results: [{query: 'make shape', hits}]}, catalog);
  assert.deepEqual(popup.hits.map(r => [r.objectID, r.format]), [
    ['visual', 'With video'], ['code', 'With video'],
  ]);
  assert.equal(popup.hits[0].url, visual.url);
  assert.equal(popup.hits[1].url, code.url);
  assert.equal(hits[0].objectID, 'film');
});

test('keep an exact heading, distinct tasks and unmatched sections in their own order', () => {
  const visual = hit(variants[0].guidePath, task + ' in the drawing window', 'Examples');
  for (const specific of [
    hit(variants[1].guidePath, task, 'Examples'),
    hit(variants[1].guidePath, mark('Make') + ' each ' + mark('shape') + ' smaller', 'Examples'),
    hit(variants[1].guidePath, task + ' in code', 'Other examples'),
    hit(page + '?edition=basic#different', task + ' in code', 'Examples'),
    hit(variants[1].guidePath, task + ' in ' + mark('code'), 'Examples'),
  ]) {
    const query = specific.title.includes(mark('code')) ? 'make shape code' : 'make shape';
    assert.equal(results([specific, visual], query)[0].item, specific);
  }
});

test('explicit edition and method matches override the default without a phrase list', () => {
  const root = hit(page, task);
  const basic = hit(variants[1].guidePath, task + ' with ' + mark('polygons') + ' (' + mark('Basic') + ')', task);
  for (const query of ['make shape basic', 'make shape polygons']) {
    const [first] = results([root, basic], query);
    assert.equal(first.item, basic);
    assert.deepEqual(first.links.map(link => link.url), [variants[1].watchPath]);
  }
});

test('shared headings open the requested tab without requiring a video, highlight or a new search', () => {
  const tabs = createCatalog([], origin, {[page]: ['studio', 'basic']});
  const shared = hit(page + '?os=one&ref=a%20b#setup', task);
  const [first] = groupResults([shared], 'BASIC, make shape', tabs);
  assert.equal(first.item.url, page + '?os=one&ref=a%20b&edition=basic#setup');
  assert.equal(shared.url, page + '?os=one&ref=a%20b#setup');
  const [second] = groupResults([shared], 'make shape studio', tabs);
  assert.equal(second.item.url, page + '?os=one&ref=a%20b&edition=studio#setup');
  for (const query of ['basics', 'studio basic', 'make shape', 'other']) {
    assert.equal(groupResults([shared], query, tabs)[0].item, shared);
  }
});

test('combine a shared guide title with just one declared edition when ranking scattered matches', () => {
  const tabs = createCatalog([], origin, {[page]: ['Studio', 'Basic']});
  const other = {...hit('/other', mark('Make')), summary: mark('Basic') + ' ' + mark('options')};
  const shared = hit(page + '#intro', 'Introduction', task);
  const items = [other, shared];
  const first = (query, source = tabs) => groupResults(items, query, source)[0].item.url;
  assert.equal(first('make shape BASIC'), page + '?edition=Basic#intro');
  assert.equal(first('make shape basic', catalog), other.url);
  assert.equal(first('make shape basic studio'), other.url);
  assert.equal(first('make shape basic options'), other.url);
  assert.equal(first('basic'), other.url);
  assert.equal(shared.url, page + '#intro');
});

const entry = {label: 'First steps', path: page, title: 'Make a shape'};
const navigation = createCatalog(variants, origin, {[page]: ['studio', 'basic']}, [entry]);

const release = {path: '/blog/news-7.10', label: 'Release 7.10', title: 'Studio 7.10 adds brush presets',
  names: ['Studio 7.10', 'Release 7.10']};
const publications = createCatalog([], origin, {}, [], [release]);

test('a guide can lead a short announcement for the same task without moving unrelated results', () => {
  const action = mark('Brush') + ' ' + mark('presets');
  const note = hit(release.path + '#brushes', action, release.title);
  const guide = hit('/docs/paint#tools', 'Save ' + action + ' for later', 'Drawing');
  const api = hit('/api/paint', action + ' API');
  const input = [note, api, guide];
  const order = (items, query = 'brush presets', size) =>
    groupResults(items, query, publications, size).map(row => row.item);
  assert.deepEqual(order(input), [guide, api, note]);
  assert.deepEqual(order(input, 'brush presets', 2), input);
  assert.equal(order(input, 'brush presets 7.10')[0], note);
  assert.equal(order(input, 'release brush presets')[0], note);
  const other = {...note, url: '/blog/how-to#brushes'};
  assert.equal(order([other, guide])[0], other);
  assert.equal(order([note, hit('/docs/tools#one', mark('presets'), mark('Brush'))])[0].url, '/docs/tools#one');
  const intro = {...hit('/docs/tools', mark('Presets')), summary: 'Use the ' + mark('brush')};
  assert.equal(order([note, intro])[0], intro);
  for (const weak of [
    hit('/docs/tools#setup', 'Setup', action),
    hit('/docs/tools#reverse', mark('Presets') + ' for a ' + mark('brush')),
    hit('/docs/tools#reverse', mark('Presets') + ' for a ' + mark('brush'), mark('Brush') + ' setup'),
    hit('/docs/tools#prefix', action + 'LikeThis'),
    {...hit('/docs/tools#different', mark('Presets'), 'Examples'), summary: action},
    {...hit('/docs/tools', mark('Brush')), summary: 'Other ' + mark('presets')},
    hit('https://external.example/docs/tools', action),
  ]) assert.equal(order([note, weak])[0], note);
});

test('a question can lead to the matching guide when only the task was highlighted', () => {
  const hide = mark('Hide');
  const panel = mark('panels');
  const heading = `${hide} detail ${panel}`;
  const note = hit(release.path + '#panel', heading, release.title);
  const other = hit('/api/tools', `${hide} floating ${panel} API`);
  const related = hit('/docs/windows#detail', `Show or ${heading}`, 'Tools');
  const steps = hit('/docs/windows#hide', `${hide} ${panel} with a keyboard shortcut`, 'Tools');
  const order = (items, query, size) => groupResults(items, query, publications, size).map(r => r.item);
  const question = 'How can I hide panels?';
  const items = [note, other, related, steps];
  assert.deepEqual(order(items, question), [steps, other, related, note]);
  assert.deepEqual(order([note, other, related], question), [related, other, note]);
  assert.deepEqual(order([note, other, steps], question, 2), [note, other, steps]);
  for (const query of ['release hide panels', '7.10 hide panels', 'hide panels 7.10',
    'hide panels twice', 'hide extra panels', 'hide panels panels', 'how to hide']) {
    assert.equal(order([note, steps], query)[0], note, query);
  }
  const markedQualifier = hit('/docs/elsewhere', mark('Basic'));
  assert.equal(order([note, markedQualifier, steps], 'basic hide panels')[0], note);
  for (const weak of [
    hit('/docs/tools#setup', panel, `${hide} floating windows`),
    hit('/docs/tools#reverse', `${panel} to ${hide}`, 'Tools'),
    hit('/docs/tools#prefix', `${hide} ${panel}List`, 'Tools'),
    hit('/docs/tools#partial', `Hide ${panel} on startup`, 'Tools'),
    hit('https://external.example/docs/tools', `${hide} ${panel} on startup`),
  ]) assert.equal(order([note, weak], question)[0], note);
});

test('the popup keeps the original guide and announcement records and their attribution', () => {
  const record = (url, id, text) => ({
    objectID: id, url: origin + url, hierarchy: {lvl1: id, lvl2: text},
    _highlightResult: {hierarchy: {lvl0: {value: 'Site'}, lvl1: {value: id}, lvl2: {value: text}}},
  });
  const action = mark('Group layers');
  const note = record(release.path + '#new', 'news', action);
  const guide = record('/docs/paint#tips', 'guide', 'Use ' + action);
  for (const query of ['group layers', 'how do I group layers']) {
    const response = {results: [{query, hits: [note, guide], queryID: 'real'}]};
    const [ranked] = groupModalResponse(response, publications).results;
    assert.equal(ranked.hits[0], guide);
    assert.equal(ranked.hits[1], note);
    assert.equal(ranked.queryID, 'real');
    assert.equal(response.results[0].hits[0], note);
  }
});

test('complete release names prefer the actual post, preserving section hits when the intro is absent', () => {
  const wrong = hit('/blog/earlier', 'Studio 7.1');
  const section = hit(release.path + '#tips', 'Save a brush', release.title);
  const first = hit(origin + release.path, release.title);
  for (const query of ['release 7.10', ' STUDIO   7.10 ', release.title]) {
    const result = searchResults([wrong, section, first], query, publications);
    assert.equal(result.shortcut, undefined);
    assert.deepEqual(result.groups.map(g => g.item), [first, wrong]);
    const fallback = searchResults([wrong, section], query, publications);
    assert.equal(fallback.shortcut.url, release.path);
    assert.equal(fallback.shortcut.category, 'Release notes');
    assert.ok(fallback.groups.some(g => g.item === section));
  }
  const query = 'release 7.10';
  for (const other of ['release 7.1', '7.10', 'Studio 7.10.1', 'Studio 7.10 tips']) {
    assert.equal(searchResults([], other, publications).shortcut, undefined);
  }
  const duplicate = createCatalog([], origin, {}, [], [release, {...release, path: '/blog/other'}]);
  assert.equal(searchResults([], query, duplicate).shortcut, undefined);
  assert.equal(searchResults([], query, publications, {filtered: true}).shortcut, undefined);
  const response = {results: [{query, hits: [], nbHits: 0, queryID: 'real'}]};
  const [local, original] = groupModalResponse(response, publications).results;
  assert.equal(local.index, 'blog-releases');
  assert.equal(local.queryID, undefined);
  assert.equal(local.hits[0].hierarchy.lvl0, 'Release notes');
  assert.equal(local.hits[0].url, origin + release.path);
  assert.deepEqual(original, response.results[0]);
});

test('exact author labels work without a hit and accept a declared edition on either side', () => {
  const target = query => searchResults([], query, navigation).shortcut?.url;
  assert.equal(target('  Ｆirst    STEPS '), page);
  assert.equal(target('first steps studio'), page + '?edition=studio');
  assert.equal(target('Basic first steps'), page + '?edition=basic');
  for (const q of ['', 'first', 'first steps quickly', 'first steps basic studio', 'basics first steps']) {
    assert.equal(target(q), undefined);
  }
});

test('accept a full page title as well as its short name, without guessing between pages', () => {
  const target = (q, entries) => searchResults([], q, createCatalog([], origin, {[page]: ['basic']}, entries)).shortcut;
  assert.equal(target('Make a shape', [entry]).url, page);
  assert.equal(target('make a SHAPE basic', [entry]).url, page + '?edition=basic');
  assert.equal(target('basic make a shape', [entry]).url, page + '?edition=basic');
  assert.equal(target('make a', [entry]), undefined);
  assert.equal(target(entry.label, [{...entry, title: entry.label}]).url, page);
  const other = {...entry, path: '/other', title: 'More options', label: entry.title};
  assert.equal(target(entry.title, [entry, other]), undefined);
  assert.equal(target(entry.title, [entry, {...other, title: entry.title, label: 'Other'}]), undefined);
});

test('skip duplicate, external and filtered navigation targets', () => {
  for (const labels of [[entry, {...entry, path: '/other'}], ...['//elsewhere.org', 'https://elsewhere.org',
    '/docs?filter=one', '/docs#steps'].map(path => [{...entry, path}])]) {
    const data = createCatalog([], origin, {}, labels);
    assert.equal(searchResults([], entry.label, data).shortcut, undefined);
  }
  assert.equal(searchResults([], entry.label, navigation, {filtered: true}).shortcut, undefined);
});

test('use the genuine hit and its video when available, keeping the first destination stable across batches', () => {
  const other = hit('/elsewhere', 'Unrelated');
  const intro = {...hit(origin + page, 'Make a shape'), objectID: 'real'};
  const go = items => searchResults(items, 'first steps basic', navigation, {pageSize: 1});
  assert.equal(go([other]).shortcut.url, page + '?edition=basic');
  const {groups, shortcut} = go([other, intro]);
  assert.equal(shortcut, undefined);
  assert.equal(groups[0].item.objectID, 'real');
  assert.equal(groups[0].item.url, origin + page + '?edition=basic');
  assert.deepEqual(groups[0].links.map(link => link.url), [variants[1].watchPath]);
  assert.equal(groups[1].item, other);
  assert.equal(intro.url, origin + page);
  const section = hit(page + '?edition=basic#start', 'Begin');
  const first = go([section]);
  assert.equal(first.shortcut.url, page + '?edition=basic');
  const more = go([section, intro]);
  assert.equal(more.shortcut, undefined);
  assert.deepEqual(more.groups[0], groups[0]);
  assert.deepEqual(more.groups.slice(1), first.groups);
  assert.equal(go([hit(page + '?edition=studio#start', 'Begin')]).shortcut.url, page + '?edition=basic');
});

test('an exact guide name opens the introduction, while specific and filtered searches keep their sections', () => {
  const help = hit(page + '#help', 'Troubleshooting', entry.title);
  const intro = hit(page, entry.title);
  for (const name of [entry.label, entry.title]) {
    const {groups, shortcut} = searchResults([help, intro], name, navigation);
    assert.equal(shortcut, undefined);
    assert.deepEqual(groups.map(group => group.item), [intro, help]);
    assert.equal(searchResults([help], name, navigation).shortcut.url, page);
    for (const result of [
      searchResults([help, intro], name + ' troubleshooting', navigation),
      searchResults([help, intro], name, navigation, {filtered: true}),
    ]) {
      assert.equal(result.shortcut, undefined);
      assert.equal(result.groups[0].item, help);
    }
  }
});

test('local navigation stays separate from Algolia attribution and respects request scope', () => {
  const result = {query: 'first steps basic', hits: [], nbHits: 0, queryID: 'remote'};
  const response = {results: [result]};
  const [local, ranked] = groupModalResponse(response, navigation).results;
  assert.equal(local.index, 'docs-sidebar');
  assert.equal(local.hits[0].hierarchy.lvl0, 'Docs sidebar');
  assert.equal(local.hits[0].url, origin + page + '?edition=basic');
  assert.equal(local.queryID, undefined);
  assert.deepEqual(ranked, result);
  for (const request of [{filters: 'tag:blog'}, {facetFilters: ['tag:blog']}, {numericFilters: ['year > 2020']},
    {tagFilters: ['tag']}]) {
    assert.deepEqual(groupModalResponse(response, navigation, [request]), response);
  }
  const multiple = {results: [result, result]};
  assert.deepEqual(groupModalResponse(multiple, navigation), multiple);
  assert.deepEqual(response.results, [result]);
});

test('keep explicit destinations, unrelated pages and external results intact', () => {
  const tabs = createCatalog(variants, origin, {[page]: ['studio', 'basic']});
  for (const url of [page + '?edition=studio#steps', page + '?edition=basic#steps', '/other',
    'https://elsewhere.example' + page, 'https://user@example.org' + page, variants[0].watchPath]) {
    const original = hit(url, task);
    assert.equal(groupResults([original], 'basic', tabs)[0].item, original);
  }
});

test('match companion videos and deduplicate the destination across batches', () => {
  const tabs = createCatalog(variants, origin, {[page]: ['studio', 'basic']});
  const [root] = groupResults([hit(page, task)], 'make shape basic', tabs);
  assert.equal(root.item.url, page + '?edition=basic');
  assert.deepEqual(root.links.map(link => link.url), [variants[1].watchPath]);
  const rows = groupResults([hit(page + '#steps', task), hit(variants[1].guidePath, task)], 'basic', tabs, 1);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].item.url, variants[1].guidePath);
  assert.deepEqual(rows[0].links.map(link => link.url), [variants[1].watchPath]);
});

test('choosing an edition for a shared result never changes the original guide and video grouping', () => {
  const tabs = createCatalog(variants, origin, {[page]: ['studio', 'basic']});
  const root = hit(page, task);
  const specific = hit(variants[0].guidePath, 'Steps', task);
  const rows = groupResults([root, specific], 'make shape basic', tabs);
  assert.deepEqual(rows.map(row => row.item.url), [page + '?edition=basic']);
  assert.deepEqual(rows[0].links.map(link => link.url), [variants[1].watchPath]);

  const guide = createCatalog(variants.map(v => ({...v, guidePath: v.guidePath.split('#')[0]})), origin,
    {[page]: ['studio', 'basic']});
  const section = hit(page + '?edition=basic#watch', 'Watch', task);
  assert.deepEqual(groupResults([section, root], 'basic', guide).map(row => row.item.url),
    [section.url, page + '?edition=basic']);
});

test('popup uses the same tab on each response without mutating the cached hit or losing Insights IDs', () => {
  const tabs = createCatalog([], origin, {[page]: ['studio', 'basic']});
  const original = {url: origin + page + '#start', objectID: 'match', hierarchy: {lvl1: 'Example'}};
  const queries = ['basic', 'studio', 'basic studio'].map(query => ({query, queryID: query, hits: [original]}));
  const {results} = groupModalResponse({results: queries}, tabs);
  assert.equal(results[0].hits[0].url, origin + page + '?edition=basic#start');
  assert.equal(results[1].hits[0].url, origin + page + '?edition=studio#start');
  assert.equal(results[0].hits[0].objectID, original.objectID);
  assert.equal(results[0].queryID, queries[0].queryID);
  assert.equal(results[2].hits[0], original);
  assert.equal(original.url, origin + page + '#start');
});

test('a requested recording stays first with a direct guide link, otherwise expose the exact written steps', () => {
  const guide = hit(variants[0].guidePath, 'Steps', task);
  const watch = hit(variants[0].watchPath + '#title', task);
  const [row] = results([watch, guide]);
  assert.equal(row.item, guide);
  assert.equal(row.links[0].item, watch);
  const video = {...watch, breadcrumbs: [mark('Recordings')]};
  const [first] = results([guide, video], 'recording make shape');
  assert.equal(first.item, video);
  assert.equal(first.links[0].url, variants[0].guidePath);
  assert.equal(first.links[0].item, guide);
});

test('group blog fragments and video chapters without losing independent sections, API symbols or tabs', () => {
  const urls = ['/blog/p#intro', '/blog/p#steps', '/blog/p?device=phone#steps',
    '/api/a#one', '/api/a#two', page + '#one', page + '#two',
    '/videos/studio', '/videos/studio#chapter', '/videos/basic'];
  const rows = results(urls.map(url => hit(url, 'Example')));
  assert.deepEqual(rows.map(r => r.item.url), urls.filter(u => u !== '/blog/p#steps' && u !== '/videos/studio#chapter'));
});

test('never pair unrelated sections, ambiguous devices or lookalike external links', () => {
  const devices = createCatalog(['tablet', 'phone'].map(device => ({
    guidePath: page + '?device=' + device + '#demo', watchPath: '/videos/' + device,
  })), origin);
  const items = [page, page + '#other', page + '?device=tablet#other',
    'https://elsewhere.example/videos/phone'].map(url => hit(url, task));
  assert.ok(groupResults(items, 'make shape', devices).every(row => !row.links.length));
  const [device] = groupResults([hit(page + '?device=phone#demo', task)], 'make shape', devices);
  assert.equal(device.links[0].url, '/videos/phone');
});

test('loading more preserves the first page and suppresses duplicates across page boundaries', () => {
  const items = [hit('/blog/example#intro', task + ' online'), hit('/api/a', 'Other')];
  const more = [hit('/blog/example#steps', task), hit('/docs/a', task)];
  assert.deepEqual(results([...items, ...more], 'make shape', 2).map(r => r.item), [...items, more[1]]);
});

test('popup grouping retains Insights metadata, other searches and the original cached response', () => {
  const hit = {url: origin + page, objectID: 'page', hierarchy: {lvl1: 'Example'}};
  const other = {query: 'other', facetHits: []};
  const query = {query: 'example', hits: [hit, hit], nbHits: 2, queryID: 'example-query'};
  const response = {results: [query, other]};
  const grouped = groupModalResponse(response, catalog);
  assert.deepEqual(grouped.results[0], {...query, hits: [{...hit, format: 'With video'}]});
  assert.equal(grouped.results[1], other);
  assert.equal(response.results[0].hits.length, 2);
  assert.equal(hit.format, undefined);
});
