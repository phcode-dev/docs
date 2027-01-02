const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');
const {normalizeUrl} = require('@docusaurus/utils');
const {PUBLICATIONS_PATH, validatePublications, addPublicationDates} = require('./publications');
const {readWatchVideos} = require('./watch-videos');
const {buildLibrary, buildRelatedVideos} = require('./library');
const {readCaptionCues} = require('./captions');

module.exports = function tutorialMediaPlugin({siteDir, baseUrl}, options) {
  const previousFile = options.publicationsFile && path.resolve(siteDir, options.publicationsFile);
  return {
    name: 'phoenix-tutorial-media',
    getPathsToWatch() {
      return [path.join(siteDir, 'src/data/*-video{,s}.json'), path.join(siteDir, 'static/tutorials/media/*.vtt'),
        ...(previousFile ? [previousFile] : [])];
    },
    async loadContent() {
      if (options.publish && !previousFile) {
        throw new Error('Production video metadata requires PHCODE_VIDEO_PUBLICATIONS_FILE. Run scripts/prepare-tutorial-publications.cjs first.');
      }
      const previous = previousFile
        ? validatePublications(JSON.parse(await fs.readFile(previousFile, 'utf8')))
        : {version: 1, videos: {}};
      const videos = await Promise.all(readWatchVideos(siteDir).map(async video => {
        await fs.access(path.join(siteDir, 'static', video.source));
        const captions = await fs.readFile(path.join(siteDir, 'static', video.captions), 'utf8');
        const instructions = readCaptionCues(captions, video.captions).map(cue => cue.text);
        return {...video, instructions};
      }));
      // Deployment saves first-publication dates with the site. Later builds restore them from gh-pages.
      const publications = options.publish
        ? addPublicationDates(previous, videos.map(video => video.source), new Date().toISOString())
        : previous;
      return {publications, videos, library: buildLibrary(videos)};
    },
    async contentLoaded({content, actions}) {
      actions.setGlobalData({uploadDates: content.publications.videos});
      // Only the Ask AI answer component imports this catalog. Media loads on demand.
      const answerVideos = content.videos.map(({watchPath, guidePath, title, poster,
        source, captions, instructions, width, height, metadata}) => ({
        watchPath, guidePath, title, poster, source, captions, instructions, width, height,
        seconds: Math.round(Number(metadata.duration.slice(2, -1))),
      }));
      await actions.createData('ask-ai-videos.json', JSON.stringify(answerVideos));
      // Search loads only the links. Keep transcripts and players out of the navbar.
      await actions.createData('search-videos.json', JSON.stringify(
        answerVideos.map(({watchPath, guidePath, title, seconds}) => ({watchPath, guidePath, title, seconds})),
      ));
      const {library} = content;
      const entries = new Map(library.map(item => [item.watchPath, item]));
      const relatedByPath = buildRelatedVideos(library, content.videos);
      // Include searchable steps once on /videos, never on each related card.
      const details = new Map(content.videos.map(({watchPath, metadata, instructions, label}) =>
        [watchPath, {description: metadata.description, instructions, label}]));
      const searchable = library.map(item => ({...item, ...details.get(item.watchPath)}));
      actions.addRoute({
        path: normalizeUrl([baseUrl, 'videos']),
        exact: true,
        component: '@site/src/components/Video/VideoLibrary.js',
        modules: {library: await actions.createData('library/index.json', JSON.stringify(searchable))},
      });
      await Promise.all(content.videos.map(async ({registry, ...video}) => {
        const related = relatedByPath.get(video.watchPath);
        const next = entries.get(video.nextWatchPath);
        if (video.nextWatchPath && (!next || next.watchPath === video.watchPath)) {
          throw new Error(`Invalid next video for ${video.watchPath}: ${video.nextWatchPath}`);
        }
        const data = await actions.createData(`${path.basename(video.watchPath)}.json`,
          JSON.stringify({...video, related, nextTitle: next?.title}));
        actions.addRoute({
          path: normalizeUrl([baseUrl, video.watchPath]),
          exact: true,
          component: '@site/src/components/Video/VideoWatchPage.js',
          modules: {video: data},
        });
      }));
    },
    async postBuild({content, outDir}) {
      // Keep the original poster URLs on watch pages and in video metadata.
      // Limit decoding to one image at a time on smaller build machines.
      await fs.mkdir(path.join(outDir, 'tutorials/thumbnails'), {recursive: true});
      for (const item of content.library) {
        await sharp(path.join(siteDir, 'static', item.poster))
          .resize({width: 640, height: 400, fit: 'inside', withoutEnlargement: true})
          .webp({quality: 82})
          .toFile(path.join(outDir, item.thumbnail));
      }
      const target = path.join(outDir, PUBLICATIONS_PATH);
      await fs.mkdir(path.dirname(target), {recursive: true});
      await fs.writeFile(target, `${JSON.stringify(content.publications, null, 2)}\n`, 'utf8');
    },
  };
};
