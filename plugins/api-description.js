// Generated API pages start with the same "Import" heading. Use their real
// module paths and JSDoc member headings for the search excerpt.
function apiDescription(content) {
  const modulePath = content.match(/brackets\.getModule\(["']([^"']+)["']\)/)?.[1];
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
