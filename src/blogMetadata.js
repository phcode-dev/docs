export function collectionTitle(title, page) {
  return page > 1 ? `${title} – Page ${page}` : title;
}

export function collectionDescription(title, items) {
  const headlines = items.slice(0, 2).map(({content}) => {
    const {frontMatter, metadata} = content;
    return `“${frontMatter.title_meta || metadata.title}”`;
  });
  const [first, second] = headlines;
  if (!first) return title;
  const summary = `${title}. Read ${first}`;
  return second && summary.length + second.length < 155
    ? `${summary} and ${second}.`
    : `${summary}.`;
}
