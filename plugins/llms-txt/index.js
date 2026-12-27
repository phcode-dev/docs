const fs = require('node:fs/promises');
const path = require('node:path');
const {flattenRoutes} = require('@docusaurus/utils');
const {pageText} = require('./page-text');

// Use Docusaurus's loaded content. Cached metadata can outlive deleted docs.
function singleLine(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

function escapeMarkdown(value) {
  return singleLine(value).replace(/[\\`*_[\]<>]/g, '\\$&');
}

function docLink(doc, siteUrl) {
  const url = new URL(doc.permalink.replace(/\/$/, '') + '/llm.txt', siteUrl).href
    .replace(/\(/g, '%28').replace(/\)/g, '%29');
  let description = singleLine(doc.description);
  if (description.length > 240) {
    description = `${description.slice(0, 237).replace(/\s+\S*$/, '')}…`;
  }
  return `- [${escapeMarkdown(doc.title)}](${url})${description ? `: ${escapeMarkdown(description)}` : ''}`;
}

function sections(docs, siteUrl, introduction) {
  const groups = new Map();
  for (const doc of docs) {
    const directory = doc.sourceDirName.split('/')[0];
    if (!groups.has(directory)) groups.set(directory, []);
    groups.get(directory).push(doc);
  }
  // The short practice guides are the most useful entry point for beginners.
  const groupNames = [...groups.keys()].sort((a, b) => {
    const aTutorials = /^\d+-Tutorials$/.test(a);
    const bTutorials = /^\d+-Tutorials$/.test(b);
    if (aTutorials !== bTutorials) return aTutorials ? -1 : 1;
    return a.localeCompare(b, 'en', {numeric: true});
  });
  const output = [introduction];
  for (const group of groupNames) {
    const heading = group === '.' ? 'Getting started' : group.replace(/^\d+-/, '').replace(/-/g, ' ');
    const ordered = groups.get(group).sort((a, b) => {
      const aIndex = /\/index\.mdx?$/.test(a.source);
      const bIndex = /\/index\.mdx?$/.test(b.source);
      if (aIndex !== bIndex) return aIndex ? -1 : 1;
      return a.source.localeCompare(b.source, 'en', {numeric: true});
    });
    output.push(`## ${escapeMarkdown(heading)}\n\n${ordered.map(doc => docLink(doc, siteUrl)).join('\n')}`);
  }
  return `${output.join('\n\n')}\n`;
}

module.exports = function llmsTxtPlugin({siteConfig}) {
  let docsContent = {};
  let posts = [];
  let videos = [];
  return {
    name: 'phoenix-docs-llms-txt',
    allContentLoaded({allContent}) {
      docsContent = allContent['docusaurus-plugin-content-docs'] || {};
      posts = allContent['docusaurus-plugin-content-blog']?.default?.blogPosts || [];
      videos = allContent['phoenix-tutorial-media']?.default?.videos || [];
    },
    injectHtmlTags() {
      return siteConfig.noIndex ? {} : {
        headTags: [{tagName: 'link', attributes: {
          rel: 'describedby',
          href: `${siteConfig.baseUrl}llms.txt`,
          type: 'text/plain',
        }}],
      };
    },
    async postBuild({outDir, routes = [], routesBuildMetadata}) {
      if (siteConfig.noIndex) return;
      const visible = route => {
        const metadata = routesBuildMetadata[route] ?? routesBuildMetadata[route.replace(/\/$/, '')];
        return metadata && !metadata.noIndex;
      };
      const paths = new Set(flattenRoutes(routes).map(route => route.path).filter(visible));
      for (const route of paths) {
        const relative = decodeURIComponent(route.slice(siteConfig.baseUrl.length));
        const url = new URL(route, siteConfig.url);
        const file = path.join(outDir, relative || 'index') + '.html';
        const text = pageText(await fs.readFile(file, 'utf8'), url.href);
        await fs.mkdir(path.join(outDir, relative), {recursive: true});
        await fs.writeFile(path.join(outDir, relative, 'llm.txt'), text);
      }
      const publicDocs = (id) => {
        const version = docsContent[id]?.loadedVersions.find(item => item.isLast && !item.noIndex);
        const seen = new Set();
        return (version?.docs || []).filter(doc => {
          if (doc.draft || doc.unlisted || !visible(doc.permalink) || seen.has(doc.permalink)) return false;
          seen.add(doc.permalink);
          return true;
        });
      };
      const docs = publicDocs('default');
      if (!docs.length) throw new Error('Cannot generate llms.txt: no public documentation pages were found.');

      let index = sections(docs, siteConfig.url, [
        '# Phoenix Code documentation',
        '> Official user guides and tutorials for Phoenix Code, a code editor for building websites, with Live Preview and visual editing features.',
        'Check the edition and platform requirements in each guide. Phoenix Pro includes visual editing. Community guides explain how to locate and edit the HTML.',
        'Each link opens a Markdown copy with a link to the original page. Append /llm.txt to a page URL to read its text.',
      ].join('\n\n'));

      const directories = [];
      const apiDocs = publicDocs('api');
      if (apiDocs.length) {
        const apiIndexUrl = new URL(`${siteConfig.baseUrl}api/llms.txt`, siteConfig.url).href;
        directories.push(`- [Extension developer documentation](${apiIndexUrl}): Themes, extensions and the JavaScript API reference.`);
        const apiIndex = sections(apiDocs, siteConfig.url, [
          '# Phoenix Code extension developer documentation',
          '> Official guides and API reference for developing Phoenix Code extensions and themes.',
          'These pages cover extending the editor. For using Phoenix Code to build a website, start with the user documentation index.',
        ].join('\n\n'));
        await fs.mkdir(path.join(outDir, 'api'), {recursive: true});
        await fs.writeFile(path.join(outDir, 'api', 'llms.txt'), apiIndex, 'utf8');
      }
      const collections = [
        ['blog', 'Blog articles', posts.map(post => post.metadata)],
        ['videos', 'Videos and transcripts', videos.map(video => ({
          permalink: siteConfig.baseUrl + video.watchPath.slice(1),
          title: video.title,
          description: video.metadata.description,
        }))],
      ];
      for (const [folder, title, items] of collections) {
        const links = items.filter(item => !item.draft && !item.unlisted && visible(item.permalink))
          .map(item => docLink(item, siteConfig.url));
        if (!links.length) continue;
        const name = `${folder}/llms.txt`;
        directories.push(`- [${title}](${new URL(siteConfig.baseUrl + name, siteConfig.url).href})`);
        await fs.mkdir(path.join(outDir, folder), {recursive: true});
        await fs.writeFile(path.join(outDir, name), `# Phoenix Code ${title}\n\n## ${title}\n\n${links.join('\n')}\n`);
      }
      if (directories.length) index += `\n## Optional\n\n${directories.join('\n')}\n`;
      await fs.writeFile(path.join(outDir, 'llms.txt'), index, 'utf8');
      console.log(`[llms.txt] Generated ${paths.size} page files and ${directories.length + 1} indexes.`);
    },
  };
};
