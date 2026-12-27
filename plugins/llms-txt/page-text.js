const {load} = require('cheerio');
const {decodeHTMLStrict} = require('entities');
const {fromHtml} = require('hast-util-from-html');
const {toMdast} = require('hast-util-to-mdast');
const {toMarkdown} = require('mdast-util-to-markdown');
const {gfmTableToMarkdown} = require('mdast-util-gfm-table');
const {gfmStrikethroughToMarkdown} = require('mdast-util-gfm-strikethrough');

function expandPanels($, body) {
  // Docusaurus renders inactive tabs hidden. Keep each panel next to its
  // label, including when platform tabs are nested inside an edition.
  body.find('[role="tablist"]').each((_, list) => {
    const panels = $(list).next().children('[role="tabpanel"]');
    $(list).children('[role="tab"]').each((index, tab) => {
      const label = $('<strong>').text($(tab).text().trim());
      panels.eq(index).removeAttr('hidden').prepend($('<p>').append(label));
    });
    $(list).remove();
  });
  body.find('details').attr('open', '');
  body.find('summary').each((_, node) => {
    $(node).replaceWith($('<p>').append($('<strong>').text($(node).text())));
  });
}

function restoreCode($, body) {
  // Prism wraps each line in a div. Reading the code as one text node
  // otherwise joins lines and can change the meaning of a program.
  body.find('pre').each((_, node) => {
    const pre = $(node);
    const lines = pre.find('.token-line');
    if (!lines.length) return;
    const code = $('<code>').text(lines.map((i, line) => $(line).text()).get().join('\n'));
    const language = pre.attr('class')?.match(/\blanguage-[\w+-]+/)?.[0];
    if (language) code.addClass(language);
    pre.empty().append(code);
  });
}

function makeLinksAbsolute($, body, url) {
  // Docusaurus can escape Markdown image descriptions twice. Decode only
  // these labels so literal entities inside code samples remain intact.
  body.find('img').each((_, node) => {
    for (const name of ['alt', 'title']) {
      const value = $(node).attr(name);
      if (value) $(node).attr(name, decodeHTMLStrict(value));
    }
  });
  body.find('video').each((_, node) => {
    const video = $(node);
    const src = video.attr('src') || video.find('source').first().attr('src');
    if (src) {
      const link = $('<a>').attr('href', src).text(video.attr('aria-label') || 'Watch video');
      video.replaceWith($('<p>').append(link));
    }
  });
  for (const [selector, attribute] of [['a', 'href'], ['img, iframe, audio, source', 'src']]) {
    body.find(selector).each((_, node) => {
      const raw = $(node).attr(attribute);
      if (!raw) return;
      const link = URL.canParse(raw, url) ? new URL(raw, url) : null;
      if (link && ['https:', 'http:', 'mailto:', 'tel:'].includes(link.protocol)) {
        $(node).attr(attribute, link.href);
      } else {
        $(node).removeAttr(attribute);
      }
    });
  }
  // Small inlined images have no standalone URL. Preserve the accessible
  // description and any surrounding link without embedding the image data.
  body.find('img:not([src])').each((_, node) => {
    $(node).replaceWith($('<span>').text($(node).attr('alt') || ''));
  });
  body.find('a:not([href])').each((_, node) => $(node).replaceWith($(node).contents()));
}

function pageText(html, url) {
  const $ = load(html);
  const title = $('h1').first().text().trim();
  const body = $('main').first();
  if (!title || !body.length) throw new Error('Missing page content for ' + url);
  // The landing page and blog archive place their heading outside main.
  if (!body.find('h1').length) body.prepend($('h1').first().closest('header'));
  body.find('nav, aside, footer, .theme-doc-toc-mobile, .hash-link, script, style, svg, button, [role="search"], [data-no-markdown]').remove();
  body.find('h1').first().after($('<p>').append($('<a>').attr('href', url).text('Open the original page')));
  expandPanels($, body);
  restoreCode($, body);
  makeLinksAbsolute($, body, url);
  const document = toMdast(fromHtml(body.html().replaceAll('<!-- -->', ''), {fragment: true}));
  return toMarkdown(document, {
    bullet: '-',
    extensions: [gfmTableToMarkdown({tableCellPadding: true, tablePipeAlign: false}), gfmStrikethroughToMarkdown()],
  });
}

module.exports = {pageText};
