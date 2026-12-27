// Enrich the disposable reference copy after fetching the Phoenix API docs.
// Docusaurus uses the opening line for the page and social descriptions.
const path = require('node:path');
const fs = require('node:fs');
const {readOverviews, addOverview} = require('./plugins/api-description');

const directory = path.join('api', 'API-Reference');
if (fs.existsSync(directory)) {
  const overviews = readOverviews(fs.readFileSync('api/_module-overviews.md', 'utf8'));
  for (const file of fs.readdirSync(directory, {recursive: true})) {
    if (!file.endsWith('.md')) continue;
    const target = path.join(directory, file);
    const content = fs.readFileSync(target, 'utf8');
    const updated = addOverview(content, overviews);
    if (updated !== content) fs.writeFileSync(target, updated);
  }

  const category = {collapsible: true, collapsed: false};
  fs.writeFileSync(path.join(directory, '_category_.json'), JSON.stringify(category, null, 4));
}
