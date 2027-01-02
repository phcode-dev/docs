const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {parseArgs} = require('node:util');
const {load} = require('cheerio');
const {unzipSync} = require('fflate');
const robotsParser = require('robots-parser');
const {PROJECTS, projectFiles} = require('./package-tutorials.cjs');
const {PUBLICATIONS_PATH, validatePublications} = require('../plugins/tutorial-media/publications');
const anchorVideos = require('../src/data/anchor-tutorial-videos.json');
const {readWatchVideos} = require('../plugins/tutorial-media/watch-videos');
const {buildLibrary, buildRelatedVideos} = require('../plugins/tutorial-media/library');
const {readCaptionCues} = require('../plugins/tutorial-media/captions');

const SITE = path.join(__dirname, '..');
const ORIGIN = 'https://docs.phcode.dev';
const WATCH_VIDEOS = readWatchVideos(SITE);
const GUIDES = ['intro', 'run-code', 'startup-crash', 'tutorials', 'tutorials/add-images', 'tutorials/link-pages',
  'tutorials/share-website', 'tutorials/bootstrap', 'tutorials/run-python',
  'tutorials/find-and-replace', 'tutorials/replace-in-files', 'Features/find-in-files',
  'tutorials/image-text-layout', 'tutorials/edit-text-fonts', 'tutorials/upload-website-sftp',
  'tutorials/add-html-table', 'tutorials/link-to-section', 'tutorials/center-text-and-buttons',
  'tutorials/link-css-to-html', 'tutorials/link-javascript-to-html', 'tutorials/javascript-functions', 'tutorials/add-video-and-audio',
  'tutorials/install-node-js', 'tutorials/compile-scss-to-css', 'tutorials/javascript-arrow-keys',
  'tutorials/html-special-characters', 'tutorials/wrap-in-div', 'tutorials/image-link', 'tutorials/email-link',
  'tutorials/restore-file'];
const BLOGS = ['how-to-convert-png-to-pdf-free-online', 'how-to-convert-png-to-pdf-without-losing-quality',
  'html-preview-missing-css-images-javascript', 'how-to-add-a-favicon-in-html', 'compare-two-json-files',
  'convert-markdown-to-pdf-with-page-breaks', 'open-an-html-file-in-chrome',
  'test-website-on-different-screen-sizes', 'get-hex-color-from-image', 'convert-webp-to-jpg-background',
  'decode-base64-text-and-images', 'change-all-caps-website-text', 'change-svg-fill-and-stroke',
  'make-a-markdown-table', 'responsive-css-grid-sidebar', 'fix-trailing-comma-json',
  'unix-timestamp-seconds-or-milliseconds', 'convert-word-to-markdown', 'clickable-pdf-preview-html',
  'css-anchor-positioning-tooltip', 'how-to-bold-text-in-html'];
const ARTICLE_ROUTES = [...new Set([...GUIDES.map(guide => '/docs/' + guide), ...BLOGS.map(slug => '/blog/' + slug),
  ...WATCH_VIDEOS.map(video => new URL(video.guidePath, ORIGIN).pathname)])];

function videoDuration(file) {
  const data = fs.readFileSync(file);
  function atoms(start, end) {
    const entries = [];
    while (start < end) {
      assert(start + 8 <= end, `Truncated MP4 atom: ${file}`);
      let size = data.readUInt32BE(start);
      const kind = data.toString('ascii', start + 4, start + 8);
      let headerSize = 8;
      if (size === 1) {
        assert(start + 16 <= end, `Truncated extended MP4 atom: ${file}`);
        size = Number(data.readBigUInt64BE(start + 8));
        headerSize = 16;
      } else if (size === 0) {
        size = end - start;
      }
      assert(Number.isSafeInteger(size) && size >= headerSize && start + size <= end, `Invalid MP4 atom: ${file}`);
      entries.push({kind, start, payload: start + headerSize, end: start + size});
      start += size;
    }
    return entries;
  }

  const top = atoms(0, data.length);
  const movie = top.find(atom => atom.kind === 'moov');
  const media = top.find(atom => atom.kind === 'mdat');
  assert(movie && media && movie.start < media.start, `MP4 is missing fast-start metadata: ${file}`);
  const header = atoms(movie.payload, movie.end).find(atom => atom.kind === 'mvhd');
  assert(header && header.payload < header.end, `Missing MP4 duration: ${file}`);
  const value = data.subarray(header.payload, header.end);
  assert(value[0] === 0 || value[0] === 1, `Unsupported MP4 timing version: ${file}`);
  const extended = value[0] === 1;
  assert(value.length >= (extended ? 32 : 20), `Truncated MP4 timing: ${file}`);
  const timescale = value.readUInt32BE(extended ? 20 : 12);
  const duration = extended ? Number(value.readBigUInt64BE(24)) : value.readUInt32BE(16);
  assert(timescale > 0 && duration > 0 && Number.isSafeInteger(duration), `Invalid MP4 duration: ${file}`);
  return duration / timescale;
}

function verify(build, release = false) {
  build = path.resolve(build);
  const pages = new Map();
  const robots = robotsParser(`${ORIGIN}/robots.txt`, fs.readFileSync(path.join(build, 'robots.txt'), 'utf8'));

  function page(file) {
    if (!pages.has(file)) pages.set(file, load(fs.readFileSync(file, 'utf8')));
    return pages.get(file);
  }

  function target(url, route = '/') {
    const absolute = new URL(url, ORIGIN + route);
    if (absolute.host !== 'docs.phcode.dev' || !['http:', 'https:'].includes(absolute.protocol)) return null;
    const relative = decodeURIComponent(absolute.pathname).replace(/^\/+/, '');
    const candidates = [`${relative.replace(/\/+$/, '')}.html`, relative, path.join(relative, 'index.html')]
      .map(name => path.resolve(build, name));
    const file = candidates.find(candidate => {
      const within = path.relative(build, candidate);
      return within !== '..' && !within.startsWith(`..${path.sep}`) && !path.isAbsolute(within) &&
        fs.existsSync(candidate) && fs.statSync(candidate).isFile();
    });
    assert(file, `Missing local target: ${absolute.href}`);
    assert(robots.isAllowed(absolute.href, 'Googlebot') === true, `Crawler blocked: ${absolute.href}`);
    if (absolute.hash && path.extname(file) === '.html') {
      const document = page(file);
      const ids = document('[id]').map((_, element) => document(element).attr('id')).get();
      assert(ids.includes(decodeURIComponent(absolute.hash.slice(1))), `Missing anchor: ${absolute.href}`);
    }
    return file;
  }

  // Each site publishes its own sitemap. Check the actual files in this build.
  const declaredSitemaps = robots.getSitemaps();
  assert(declaredSitemaps.includes(`${ORIGIN}/sitemap.xml`), 'robots.txt must list the generated sitemap');
  for (const url of declaredSitemaps) {
    assert.equal(new URL(url).origin, ORIGIN, `Sitemap belongs to another site: ${url}`);
    target(url);
  }
  const sitemap = load(fs.readFileSync(path.join(build, 'sitemap.xml'), 'utf8'), {xmlMode: true});
  assert.equal(sitemap('urlset').attr('xmlns:video'), 'http://www.google.com/schemas/sitemap-video/1.1');
  const indexed = new Map(sitemap('urlset > url').toArray().map(node => [sitemap(node).children('loc').text(), node]));
  const videoTag = 'video\\:video';
  const listedVideos = sitemap(videoTag).toArray().map(node => sitemap(node).siblings('loc').text());
  const watchUrls = [...indexed.keys()].filter(url =>
    url.startsWith(ORIGIN + '/videos/') && page(target(url))('main h1#video-title').length);
  assert.deepEqual(listedVideos.sort(), watchUrls.sort(), 'Each built watch page must have exactly one video sitemap entry');
  assert.deepEqual(WATCH_VIDEOS.map(video => ORIGIN + video.watchPath).sort(), watchUrls,
    'The recording definitions must match the built watch pages');
  const library = buildLibrary(WATCH_VIDEOS);
  const relatedByPath = buildRelatedVideos(library, WATCH_VIDEOS);
  const directory = page(target('/videos'));
  assert(indexed.has(ORIGIN + '/videos'), 'Video library missing from sitemap');
  assert.equal(directory('link[rel="canonical"]').attr('href'), ORIGIN + '/videos');
  assert.equal(directory('main h1').length, 1);
  assert.equal(directory('video').length, 0, 'The library should only load posters');
  assert.deepEqual(directory('main a[href]').map((_, link) => directory(link).attr('href')).get(),
    library.map(item => item.watchPath), 'The initial HTML must link to every video once in library order');
  for (const item of library) {
    const link = directory(`main a[href="${item.watchPath}"]`);
    assert(link.text().includes(item.title), `Missing video title: ${item.watchPath}`);
    assert.equal(link.find('img[loading="lazy"]').attr('src'), item.thumbnail, item.watchPath);
    target(item.thumbnail);
    assert(link.text().includes(item.seconds + ' seconds'), `Wrong duration: ${item.watchPath}`);
  }
  for (const route of ARTICLE_ROUTES) {
    const document = page(target(route));
    assert(indexed.has(ORIGIN + route), `Tutorial missing from sitemap: ${route}`);
    assert.equal(document('article h1').length, 1, `Expected one tutorial title: ${route}`);
    const canonicals = document('link[rel="canonical"]')
      .map((_, element) => new URL(document(element).attr('href')).href).get();
    assert.deepEqual(canonicals, [ORIGIN + route], `Incorrect canonical URL: ${route}`);
    document('meta[name="robots"]').each((_, element) => {
      assert(!/noindex/i.test(document(element).attr('content') || ''), `Tutorial marked noindex: ${route}`);
    });
    document('article a, article img, article source, article track').each((_, element) => {
      const url = document(element).attr(element.tagName === 'a' ? 'href' : 'src');
      if (url) target(url, route);
    });
    // Blog author avatars sit outside the Markdown article body.
    const articleImages = route.startsWith('/blog/') ? 'article .markdown img' : 'article img';
    document(articleImages).each((_, element) => {
      const image = document(element);
      assert(image.attr('alt') && image.attr('width') && image.attr('height'), `Incomplete image attributes: ${route}`);
    });
  }

  const imagePage = page(target('/docs/tutorials/add-images'));
  const imageSource = load(fs.readFileSync(path.join(SITE, 'docs/10-Tutorials/01-add-images.md'), 'utf8'));
  const imageFaqs = imagePage('article details');
  const faqIds = entries => entries.map((_, element) => element.attribs.id).get();
  assert(imageFaqs.length > 0, 'Missing image FAQs');
  assert.deepEqual(faqIds(imageFaqs), faqIds(imageSource('details')), 'Image FAQ links differ from the guide');
  imageFaqs.each((_, element) => {
    const faq = imagePage(element);
    assert(faq.attr('id') && faq.children('summary').text().trim(), 'Missing image FAQ link or question');
    assert(faq.children().not('summary').text().trim(), `Missing answer for #${faq.attr('id')}`);
  });

  const trailFiles = projectFiles('first-website');
  const pageLinks = page(target('/docs/tutorials/link-pages'));
  const linkBlocks = pageLinks('article pre code');
  const sameTab = load(linkBlocks.eq(0).text())('a');
  const newTab = load(linkBlocks.eq(1).text())('a');
  const contact = sameTab.attr('href');
  assert.equal(contact, 'contact.html');
  assert.equal(sameTab.attr('target'), undefined);
  assert.equal(newTab.attr('href'), contact);
  assert.equal(newTab.attr('target'), '_blank');
  assert.equal(newTab.text().trim(), 'Contact me (new tab)');
  assert(Object.hasOwn(trailFiles, contact), 'The practice site needs the Contact page');
  assert.equal(load(trailFiles[contact].toString())('h1').text(), 'Keep in touch.');
  const demo = pageLinks(`article a[href="/tutorials/first-website/${contact}"]`);
  assert.equal(demo.attr('target'), '_blank', 'The working example should open a new tab');
  assert.equal(demo.text().trim(), newTab.text().trim());

  const emailGuide = page(target('/docs/tutorials/email-link'));
  const emailLink = load(emailGuide('article pre code').first().text())('a');
  assert.equal(emailLink.length, 1, 'Expected one email link in the HTML example');
  assert.equal(emailLink.text().trim(), 'hello@example.com');
  assert.equal(emailLink.attr('href'), `mailto:${emailLink.text().trim()}`, 'Use the visible address as the recipient');

  const imageLinkGuide = page(target('/docs/tutorials/image-link'));
  const imageExample = load(imageLinkGuide('article pre code').first().text());
  const originalImage = load(trailFiles['index.html'].toString())('main img');
  const pictureLink = imageExample('a[href]');
  assert.equal(pictureLink.length, 1, 'Expected one link in the image example');
  assert.equal(pictureLink.attr('href'), 'about.html');
  assert.equal(load(trailFiles[pictureLink.attr('href')].toString())('h1').text(), 'Small walks. Good stories.');
  assert.equal(imageExample('img').length, 1);
  const picture = pictureLink.children('img');
  assert.equal(picture.attr('alt'), 'About Trail Notes');
  for (const attribute of ['src', 'width', 'height']) {
    assert.equal(picture.attr(attribute), originalImage.attr(attribute), `Preserve the practice image's ${attribute}`);
  }
  assert(Object.hasOwn(trailFiles, picture.attr('src')), 'Missing linked image in the practice site');

  const linkGuide = page(target('/docs/tutorials/link-css-to-html'));
  const linkExample = load(linkGuide('article pre code').first().text());
  const stylesheet = linkExample('head link[rel="stylesheet"]').attr('href');
  const practiceHtml = '/tutorials/link-css/index.html';
  const practice = page(target(practiceHtml));
  assert.equal(practice('link[rel="stylesheet"]').length, 0, 'The learner should add the stylesheet link');
  assert.equal(stylesheet, 'styles.css', 'The guide must link the practice stylesheet');
  assert.equal(practice('h1').text(), 'Plant swap');
  assert.match(fs.readFileSync(target(stylesheet, practiceHtml), 'utf8'), /h1\s*\{\s*color:\s*teal;/);

  const scriptGuide = page(target('/docs/tutorials/link-javascript-to-html'));
  const scriptTag = scriptGuide('article pre code').first().text().trim();
  const scriptDemo = scriptGuide('article iframe[title]').attr('src');
  const scriptFiles = projectFiles('link-js');
  const scriptPage = scriptFiles['index.html'].toString();
  assert.equal(load(scriptPage)('script').length, 0, 'The starter must leave the script disconnected');
  const source = load(scriptTag)('script[src][defer]').attr('src');
  assert(Object.hasOwn(scriptFiles, source), 'The script tag must load a file in the practice ZIP');
  assert.equal(scriptPage.replace('\n\n</head>', `\n  ${scriptTag}\n</head>`),
    fs.readFileSync(target(scriptDemo), 'utf8'), 'Pasting the script tag must reproduce the lighthouse demo');

  const editingGuide = page(target('/docs/editing-text'));
  assert.equal(editingGuide('article a[href="/tutorials/python-tabs.zip"]').length, 1,
    'Keep the practice filename stable so readers can find python-tabs.zip in Downloads');
  // The TabError exercise depends on preserving a single, otherwise invisible tab.
  const pythonExample = projectFiles('python-tabs')['hello.py'].toString();
  const pythonLines = pythonExample.split('\n');
  assert.match(pythonLines[2], /^ {4}print\(/, 'Line 3 should start with four spaces');
  assert.match(pythonLines[3], /^\tprint\(/, 'Line 4 should start with one tab');
  assert.equal(pythonExample.split('\t').length - 1, 1, 'Find should match exactly one tab');

  const sassGuide = page(target('/docs/tutorials/compile-scss-to-css'));
  const marketFiles = projectFiles('night-market');
  assert.deepEqual(Object.keys(marketFiles).sort(), ['index.html', 'package.json', 'styles.css', 'styles.scss']);
  const market = page(target('/tutorials/night-market/index.html'));
  const output = market('link[rel="stylesheet"]').attr('href');
  assert.equal(output, 'styles.css');
  assert.equal(market('summary').text(), 'See the stalls');
  const examples = sassGuide('article pre code').map((_, el) => {
    const code = sassGuide(el).clone();
    code.find('br').replaceWith('\n');
    return code.text().trim();
  }).get();
  assert(examples.includes('npm install --save-dev sass'), 'Missing project-local Sass install');
  assert(examples.includes(`npx sass styles.scss ${output}`), 'Missing first Sass build');
  assert(examples.includes(`npx sass --watch styles.scss ${output}`), 'Missing watch command');
  const scss = marketFiles['styles.scss'].toString().trim();
  assert(scss.includes('$accent: coral;') && examples.includes(scss.replace('coral', 'gold')),
    'The SCSS exercise should require just one color change');

  const mediaGuide = page(target('/docs/tutorials/add-video-and-audio'));
  const lakePath = '/tutorials/lake-session/index.html';
  const lake = page(target(lakePath));
  const lakeFiles = projectFiles('lake-session');
  assert.equal(lake('video, audio').length, 0, 'Start Lake session without players');
  const players = load(mediaGuide('article pre code').map((_, el) => mediaGuide(el).text()).get().join('\n'));
  for (const kind of ['video', 'audio']) {
    const player = players(`${kind}[controls][src]`);
    assert.equal(player.length, 1, `Expected a working ${kind} example with controls`);
    const source = player.attr('src');
    assert(Object.hasOwn(lakeFiles, source), `Practice ZIP missing ${source}`);
    const file = target(source, lakePath);
    if (kind === 'video') assert.equal(videoDuration(file), 6, 'Expected the six-second sunset');
  }

  const functionGuide = page(target('/docs/tutorials/javascript-functions'));
  const functionExample = functionGuide('article pre code').first().clone();
  functionExample.find('br').replaceWith('\n');
  const scoreboard = page(target('/tutorials/scoreboard/index.html'));
  assert.equal(scoreboard('output#score').length, 1, 'The scoreboard needs an output for the total');
  assert.equal(scoreboard('script').text().replace(/^    /gm, '').trim(),
    functionExample.text().trim(), 'The example must match the practice script');

  const arrowGuide = page(target('/docs/tutorials/javascript-arrow-keys'));
  const arrowDemo = arrowGuide('article iframe[src="/tutorials/arrow-button/finished.html"][title]');
  assert.equal(arrowDemo.length, 1, 'Missing interactive arrow button');
  const arrowCode = arrowGuide('article pre code').first().clone();
  arrowCode.find('br').replaceWith('\n');
  const buttonFiles = projectFiles('arrow-button');
  const edited = buttonFiles['index.html'].toString().replace('// Add keyboard controls here', arrowCode.text().trim());
  assert.equal(edited, fs.readFileSync(target(arrowDemo.attr('src')), 'utf8'),
    'Pasting the documented keyboard controls must reproduce the finished button');

  const anchorGuide = page(target('/docs/tutorials/link-to-section'));
  const desktopAIPlayer = anchorGuide(`article video source[src="${anchorVideos.desktopAI.source}"]`);
  assert(desktopAIPlayer.length === 1 && !desktopAIPlayer.closest('[role="tabpanel"]').length,
    'The desktop Ask AI recording must be available from either edition');
  const starter = page(target('/tutorials/cafe-hours/index.html'));
  const anchorExample = load(anchorGuide('article pre code').map((_, el) => anchorGuide(el).text()).get().join('\n'));
  const destination = anchorExample('h2').attr('id');
  assert(destination && anchorExample('a').attr('href') === '#' + destination, 'The example link must target its heading');
  assert.equal(starter('header a[href="#"]').text(), anchorExample('a').text(), 'Starter link differs from the guide');
  assert.equal(starter('.hours h2:not([id])').text(), anchorExample('h2').text(), 'Starter heading differs from the guide');
  assert.equal(starter('[id]').toArray().filter(el => starter(el).attr('id') === destination).length, 0,
    'The starter must leave the destination ID available for the reader');
  const tableGuide = page(target('/docs/tutorials/add-html-table'));
  const preview = tableGuide('article iframe[src="/tutorials/trail-table.html"][title]');
  assert.equal(preview.length, 1, 'Missing live trail table example');
  const example = page(target(preview.attr('src')));
  const snippets = tableGuide('article pre.language-html code').map((_, node) => tableGuide(node).text()).get();
  assert.equal(snippets.length, 2, 'Expected the starting table and the row to add');
  const walked = load(snippets[0]);
  walked('tbody td').last().text('3 km');
  walked('tbody').append(snippets[1]);
  assert(walked('table.trail-table').length === 1 && example('table.trail-table').length === 1,
    'The walkthrough and preview must use the practice table style');
  for (const selector of ['caption', 'thead th[scope="col"]', 'tbody td']) {
    assert.deepEqual(example(selector).map((_, node) => example(node).text()).get(),
      walked(selector).map((_, node) => walked(node).text()).get(), `Trail table example differs at ${selector}`);
  }
  const publications = validatePublications(JSON.parse(fs.readFileSync(path.join(build, PUBLICATIONS_PATH), 'utf8'))).videos;
  const videos = ARTICLE_ROUTES.flatMap(route => {
    const document = page(target(route));
    const schemas = document('script[type="application/ld+json"]').toArray()
      .map(element => JSON.parse(document(element).text())).filter(schema => schema['@type'] === 'VideoObject');
    // Native autoplay can start offscreen before the player checks reduced motion.
    const players = document('article video');
    assert.equal(players.filter('[autoplay], [loop]').length, 0, `Unconditional video playback: ${route}`);
    assert.equal(players.not('[controls][muted][playsinline]').length, 0, `Missing video controls or inline playback: ${route}`);
    // Legacy clips live in several folders on the external media host.
    // Keep checking every local recording, even if it has no metadata yet.
    const recordings = players.not(':has(source[src^="https://docs-images.phcode.dev/"])');
    assert.equal(schemas.length, recordings.length, `Video metadata missing: ${route}`);
    return schemas.map(schema => ({schema, document, route}));
  });
  assert.equal(videos.length, WATCH_VIDEOS.length, 'Every recorded video must have a player and metadata');
  assert.equal(new Set(videos.map(({schema}) => schema.contentUrl)).size, videos.length, 'Video sources must be distinct');
  assert.equal(new Set(videos.map(({schema}) => schema.name)).size, videos.length, 'Video names must be distinct');
  const captionTextBySource = new Map();
  for (const {schema, document} of videos) {
    const source = new URL(schema.contentUrl).pathname;
    const player = document('article video').toArray().find(element => document(element).find('source').attr('src') === source);
    assert(player && schema.description && schema.name, `Incomplete video metadata: ${source}`);
    assert.equal(document(player).attr('poster'), new URL(schema.thumbnailUrl[0]).pathname, `Video poster mismatch: ${source}`);
    assert.equal(document(player).find('track[kind="captions"]').attr('src'), new URL(schema.caption.contentUrl).pathname, `Video captions mismatch: ${source}`);
    for (const url of [schema.contentUrl, schema.thumbnailUrl[0], schema.caption.contentUrl]) target(url);
    const duration = videoDuration(target(source));
    const durationMatch = /^PT(\d+(?:\.\d+)?)S$/.exec(schema.duration);
    assert(durationMatch && Math.abs(Number(durationMatch[1]) - duration) < 0.02, `Incorrect duration: ${source}`);
    const definition = WATCH_VIDEOS.find(video => video.source === source);
    assert(definition, `Missing recording definition: ${source}`);
    if (new URL(definition.guidePath, ORIGIN).searchParams.has('os') && document(player).closest('[role="tabpanel"]').length) {
      assert.equal(document(player).attr('preload'), 'none', `Use preload="none" for a recording in an OS tab: ${source}`);
    }
    if (definition.durationLimitSeconds !== undefined) {
      assert(Number.isFinite(definition.durationLimitSeconds) && definition.durationLimitSeconds > 0, `Invalid duration limit: ${source}`);
      assert(duration < definition.durationLimitSeconds, `Video exceeds its duration limit: ${source}`);
    }
    assert.equal(schema.uploadDate, publications[source], `Publication date mismatch: ${source}`);
    if (release) assert(schema.uploadDate, `Release video has no first-publication date: ${source}`);
    const captions = fs.readFileSync(target(schema.caption.contentUrl), 'utf8');
    const cues = readCaptionCues(captions, schema.caption.contentUrl);
    captionTextBySource.set(source, cues.map(cue => cue.text));
    let previousEnd = 0;
    for (const {start, end} of cues) {
      assert(previousEnd <= start && start < end && end <= duration + 0.02,
        `Invalid caption timing: ${source} (${start} --> ${end})`);
      previousEnd = end;
    }
  }

  for (const video of WATCH_VIDEOS) {
    const route = video.watchPath;
    const document = page(target(route));
    assert(indexed.has(ORIGIN + route), `Watch page missing from sitemap: ${route}`);
    assert.equal(document('main h1').length, 1, `Expected one watch-page title: ${route}`);
    assert.equal(document('main a[href="/videos"]').length, 1, `Missing library link: ${route}`);
    assert.deepEqual(document('main aside a[href^="/videos/"]').map((_, el) => document(el).attr('href')).get(),
      relatedByPath.get(route).map(item => item.watchPath), `Wrong related videos: ${route}`);
    assert.deepEqual(document('link[rel="canonical"]').map((_, el) => document(el).attr('href')).get(),
      [ORIGIN + route], `Watch page must have its own canonical URL: ${route}`);
    document('meta[name="robots"], meta[name="googlebot"]').each((_, el) => {
      assert(!/noindex/i.test(document(el).attr('content') || ''), `Watch page marked noindex: ${route}`);
    });
    // A watch page must serve one player in the initial HTML, outside tabs or
    // expandable sections. Google still decides whether to index the video.
    assert.equal(document('video').length, 1, `Expected one video per watch page: ${route}`);
    const player = document('main video');
    assert.equal(player.length, 1, `Watch-page player missing from main content: ${route}`);
    assert.equal(player.closest('[hidden], [role="tabpanel"], details').length, 0,
      `Watch-page player requires an interaction to appear: ${route}`);
    assert.equal(player.find('source').attr('src'), video.source, `Wrong watch-page recording: ${route}`);
    const schemas = document('script[type="application/ld+json"]').toArray()
      .map(el => JSON.parse(document(el).text())).filter(schema => schema['@type'] === 'VideoObject');
    assert.equal(schemas.length, 1, `Expected one watch-page VideoObject: ${route}`);
    const sitemapVideo = sitemap(indexed.get(ORIGIN + route)).children(videoTag);
    for (const [field, value] of Object.entries({
      title: schemas[0].name, description: schemas[0].description,
      thumbnail_loc: schemas[0].thumbnailUrl[0], content_loc: schemas[0].contentUrl,
    })) {
      const tag = sitemapVideo.children('video\\:' + field);
      assert.equal(tag.length, 1, `Expected one video:${field} in the sitemap for ${route}`);
      assert.equal(tag.text(), value, `Sitemap video:${field} differs from the watch page at ${route}`);
    }
    const guideUrl = new URL(video.guidePath, ORIGIN);
    const original = videos.find(({schema, route: guide}) =>
      new URL(schema.contentUrl).pathname === video.source && guide === guideUrl.pathname);
    assert(original, `Watch page has no corresponding tutorial recording: ${route}`);
    assert.deepEqual(schemas[0], original.schema, `Watch-page metadata differs from its tutorial: ${route}`);
    assert.equal(player.attr('poster'), new URL(schemas[0].thumbnailUrl[0]).pathname, `Watch-page poster mismatch: ${route}`);
    assert.equal(player.find('track[kind="captions"]').attr('src'), video.captions, `Watch-page captions missing: ${route}`);
    assert(original.document('article a').toArray().some(el => original.document(el).attr('href') === route),
      `Tutorial does not link to watch page: ${route}`);
    assert(document('main a[href]').toArray().some(el => new URL(document(el).attr('href'), ORIGIN + route).href === guideUrl.href),
      `Watch page does not link to its edition's tutorial: ${route}`);
    target(video.guidePath);
    assert.equal(document('main article a[rel="next"]').attr('href'), video.nextWatchPath,
      `Incorrect next recording on ${route}`);
    assert.deepEqual(document('main details li').map((_, el) => document(el).text()).get(),
      captionTextBySource.get(video.source), `Watch-page instructions differ from the video captions: ${route}`);
  }

  let indexLinks = 0;
  const textLinks = new Set();
  for (const filename of ['llms.txt', 'api/llms.txt', 'blog/llms.txt', 'videos/llms.txt']) {
    const index = fs.readFileSync(path.join(build, filename), 'utf8');
    const links = [...index.matchAll(/^- \[(?:\\.|[^\\\]])*\]\(([^)]+)\)/gm)].map(match => match[1]);
    assert(index.startsWith('# Phoenix Code') && links.length && links.length === new Set(links).size,
      `Invalid or duplicate AI-index entries: ${filename}`);
    for (const link of links) {
      assert(target(link), `AI-index entry must stay on this site: ${link}`);
      textLinks.add(decodeURIComponent(new URL(link).pathname));
    }
    indexLinks += links.length;
  }
  for (const url of indexed.keys()) {
    const route = decodeURIComponent(new URL(url).pathname);
    const textUrl = route.replace(/\/$/, '') + '/llm.txt';
    const text = fs.readFileSync(target(encodeURI(textUrl)), 'utf8');
    assert(text.startsWith('# ') && text.includes(`[Open the original page](${new URL(url).href})`),
      `Missing page text or incorrect source link: ${route}`);
    const html = load(fs.readFileSync(target(url), 'utf8'));
    if (html('html').is('.docs-doc-page, .blog-post-page') || watchUrls.includes(url)) {
      assert(textLinks.has(textUrl), `Missing from the AI indexes: ${textUrl}`);
    }
  }
  for (const project of PROJECTS) {
    const files = projectFiles(project);
    const archive = unzipSync(fs.readFileSync(path.join(build, `tutorials/${project}.zip`)));
    assert.deepEqual(Object.keys(archive).sort(), Object.keys(files).map(name => `${project}/${name}`).sort(),
      `Stale practice ZIP: ${project}`);
    for (const [name, content] of Object.entries(files)) {
      assert(Buffer.from(archive[`${project}/${name}`]).equals(content), `Stale practice file: ${project}/${name}`);
    }
  }
  return `PASS: ${GUIDES.length} guides, ${BLOGS.length} blog posts, local links and anchors, screenshots, ${imageFaqs.length} image FAQs, ${videos.length} videos with captions, ${WATCH_VIDEOS.length} video watch pages, ${indexLinks} AI-index links, and ${PROJECTS.length} practice ZIPs.` +
    (release ? ' Release publication dates are complete.' : ' Preview metadata verified.');
}

if (require.main === module) {
  try {
    const {values} = parseArgs({options: {
      'build-dir': {type: 'string', default: path.join(SITE, 'build')},
      release: {type: 'boolean', default: false},
      help: {type: 'boolean', short: 'h'},
    }});
    console.log(values.help ? 'Usage: npm run verify:tutorials -- [--build-dir PATH] [--release]' :
      verify(values['build-dir'], values.release));
  } catch (error) {
    console.error(`FAIL: ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = {verify};
