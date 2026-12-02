const fs = require('node:fs/promises');
const path = require('node:path');
const {normalizeUrl} = require('@docusaurus/utils');
const {PUBLICATIONS_PATH, validatePublications, addPublicationDates} = require('./publications');
const {readWatchVideos} = require('./watch-videos');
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
      return {publications, videos};
    },
    async contentLoaded({content, actions}) {
      actions.setGlobalData({uploadDates: content.publications.videos});
      await Promise.all(content.videos.map(async video => {
        const data = await actions.createData(`${path.basename(video.watchPath)}.json`, JSON.stringify(video));
        actions.addRoute({
          path: normalizeUrl([baseUrl, video.watchPath]),
          exact: true,
          component: '@site/src/components/Video/VideoWatchPage.js',
          modules: {video: data},
        });
      }));
    },
    async postBuild({content, outDir}) {
      const target = path.join(outDir, PUBLICATIONS_PATH);
      await fs.mkdir(path.dirname(target), {recursive: true});
      await fs.writeFile(target, `${JSON.stringify(content.publications, null, 2)}\n`, 'utf8');
    },
  };
};
