const fs = require('node:fs');
const path = require('node:path');

function readWatchVideos(siteDir) {
  const directory = path.join(siteDir, 'src/data');
  const files = fs.readdirSync(directory).filter(name => /-videos?\.json$/.test(name)).sort();
  const routes = new Set();
  const sources = new Set();
  return files.flatMap(file => {
    const topic = JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8'));
    const videos = topic.watchPath ? [topic] : Object.values(topic);
    for (const video of videos) {
      if (!/^\/videos\/[a-z0-9-]+$/.test(video.watchPath) || routes.has(video.watchPath)) {
        throw new Error(`Invalid or duplicate watch page in ${file}: ${video.watchPath}`);
      }
      if (!/^\/tutorials\/media\/[a-z0-9-]+\.mp4$/.test(video.source) || sources.has(video.source)) {
        throw new Error(`Invalid or duplicate recording in ${file}: ${video.source}`);
      }
      routes.add(video.watchPath);
      sources.add(video.source);
    }
    // Keep the author's grouping for the build, independent of the file name.
    return videos.map(video => ({...video, registry: file}));
  });
}

module.exports = {readWatchVideos};
