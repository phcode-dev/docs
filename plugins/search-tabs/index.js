const {readFile} = require('node:fs/promises');
const path = require('node:path');
const {aliasedSitePathToRelativePath, escapeMarkdownHeadingIds} = require('@docusaurus/utils');
const {editionValues} = require('./rehype');

module.exports = function searchTabs({siteDir, siteConfig}) {
  return {
    name: 'phoenix-search-tabs',
    async allContentLoaded({allContent, actions}) {
      const versions = allContent['docusaurus-plugin-content-docs']?.default?.loadedVersions ?? [];
      const posts = allContent['docusaurus-plugin-content-blog']?.default?.blogPosts ?? [];
      const pages = [
        ...versions.filter(v => !v.noIndex).flatMap(v => v.docs),
        ...posts.map(post => post.metadata),
      ].filter(page => !page.draft && !page.unlisted);

      // Match the site's MDX syntax, including blog truncation comments and
      // custom heading IDs. Parse declarations without executing page code.
      const {createProcessor} = await import('@mdx-js/mdx');
      const {default: frontmatter} = await import('remark-frontmatter');
      const {default: comments} = await import('@slorber/remark-comment');
      const parser = createProcessor({remarkPlugins: [frontmatter, comments]});
      const entries = await Promise.all(pages.map(async page => {
        const file = path.join(siteDir, aliasedSitePathToRelativePath(page.source));
        const source = await readFile(file, 'utf8');
        if (!source.includes('@theme/TabItem')) return;
        const values = editionValues(parser.parse({path: file, value: escapeMarkdownHeadingIds(source)}));
        if (values.length) return [new URL(page.permalink, siteConfig.url).pathname, values];
      }));
      await actions.createData('editions.json', JSON.stringify(Object.fromEntries(entries.filter(Boolean))));
    },
  };
};
