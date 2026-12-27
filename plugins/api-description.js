// Only enrich generated pages. A hand-written page may include the same call
// in an example or already have an introduction.
function importedModule(content) {
  const header = /^### Import *: *\r?\n```js\r?\nconst \w+ = brackets\.getModule\(["']([^"']+)["']\)/;
  return content.match(header)?.[1];
}

function readOverviews(markdown) {
  const overviews = new Map();
  const [title, ...entries] = markdown.trim().split(/^## /m);
  if (!entries.length || (title && !/^# .+$/.test(title.trim()))) {
    throw new Error('Expected a ## module path in the API overviews');
  }
  for (const entry of entries) {
    const [path, ...lines] = entry.trim().split(/\r?\n/);
    const name = path.trim();
    const paragraph = lines.join('\n').trim();
    if (!name || !paragraph || /\n\s*\n/.test(paragraph)) {
      throw new Error('Expected one overview paragraph for ' + name);
    }
    if (overviews.has(name)) throw new Error('Duplicate API overview for ' + name);
    overviews.set(name, paragraph.replace(/\s+/g, ' '));
  }
  return overviews;
}

function addOverview(content, overviews) {
  const name = importedModule(content);
  const overview = overviews.get(name);
  if (!overview) return content;

  // The reference comes from a separate repository. Flag stale identifiers
  // before publishing an overview that recommends a removed method.
  const reference = content.replaceAll('\\_', '_');
  for (const [, identifier] of overview.matchAll(/`([^`]+)`/g)) {
    if (!reference.includes(identifier.replace(/\(\)$/, ''))) {
      throw new Error(`Check the ${name} overview. ${identifier} is missing from the API reference.`);
    }
  }
  return overview + '\n\n' + content;
}

// Docusaurus uses the opening paragraph by default. For new modules without
// an overview, keep the import and member names as a fallback.
function apiDescription(content) {
  const modulePath = importedModule(content);
  if (!modulePath) return undefined;

  const headings = content.replaceAll('\\_', '_');
  const methods = /^#{2,3} (?:[\w$/]+\.)?([a-zA-Z$][\w$]*)\(/gm;
  const constants = /^#{2,3} (?:[\w$/]+\.)?([A-Z][A-Z0-9_]+)\b/gm;
  const examples = new Set();
  for (const pattern of [methods, constants]) {
    for (const [, name] of headings.matchAll(pattern)) {
      examples.add(pattern === methods ? name + '()' : name);
      if (examples.size === 2) break;
    }
    if (examples.size) break;
  }

  if (!examples.size) {
    return 'Find the JavaScript import for ' + modulePath + ' and load it in a Phoenix Code extension with brackets.getModule().';
  }
  const summary = 'Import ' + modulePath + ' in a Phoenix Code extension with brackets.getModule().';
  return summary + ' Look up ' + [...examples].join(' and ') + '.';
}

module.exports = async function parseFrontMatter(params) {
  const result = await params.defaultParseFrontMatter(params);
  if (!result.frontMatter.description && /(?:^|[\\/])api[\\/]API-Reference[\\/]/.test(params.filePath)) {
    const description = apiDescription(result.content);
    if (description) result.frontMatter.description = description;
  }
  return result;
};

module.exports.readOverviews = readOverviews;
module.exports.addOverview = addOverview;
