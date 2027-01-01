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
      const published = page => !page.draft && !page.unlisted;
      const docs = versions.filter(v => !v.noIndex).flatMap(v => v.docs).filter(published);
      const articles = posts.map(post => post.metadata).filter(published);
      const pages = [...docs, ...articles];
      const pathname = page => new URL(page.permalink, siteConfig.url).pathname;
      // The sidebar label is often shorter than the H1 and isn't part of the
      // indexed article. Use only labels explicitly supplied by the author.
      const sidebar = docs.flatMap(doc => {
        const label = doc.frontMatter?.sidebar_label;
        if (typeof label !== 'string' || !label.trim() || !doc.title) return [];
        return [{label: label.trim(), title: doc.title, path: pathname(doc)}];
      });
      await actions.createData('sidebar.json', JSON.stringify(sidebar));

      // A release URL can name a series while the title names a patch.
      // Use published metadata for both, never numbers from the article body.
      const product = siteConfig.themeConfig?.navbar?.title;
      const releases = articles.flatMap(post => {
        const tag = post.tags?.find(tag => tag.label.toLowerCase() === 'release');
        if (!tag) return [];
        const path = pathname(post);
        const series = path.match(/[-/](\d+(?:\.\d+)+)\/?$/)?.[1];
        if (!series) return [];
        const version = post.title.match(/\b\d+(?:\.\d+)+\b/g)?.find(value =>
          value === series || value.startsWith(series + '.'));
        if (!version) return [];
        const names = [...new Set([series, version])].flatMap(number =>
          [tag.label, product].filter(Boolean).map(name => name + ' ' + number));
        return [{path, title: post.title, label: tag.label + ' ' + version, names}];
      });
      await actions.createData('releases.json', JSON.stringify(releases));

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
        if (values.length) return [pathname(page), values];
      }));
      await actions.createData('editions.json', JSON.stringify(Object.fromEntries(entries.filter(Boolean))));
    },
  };
};
