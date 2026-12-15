const assert = require('node:assert/strict');
const {test} = require('node:test');

// The source and installed builds run in separate VM contexts.
module.exports = function sourceLinks(extract, prefix) {
  function links(...parts) {
    const message = {role: 'assistant', parts: parts.map(part =>
      typeof part === 'string' ? {type: 'text', text: part} : part)};
    return Array.from(extract(message), ({url, title}) => [url, title]);
  }

  test(`${prefix}: a linked screenshot contributes one source with its description`, () => {
    const full = 'https://example.com/Pro%20Features/panel_(large).png?x=1&y=2#top';
    assert.deepEqual(links(`[![Image Gallery](${full})](${full})`), [[full, 'Image Gallery']]);
    assert.deepEqual(links(`[![**Image** Gallery](thumb.png)](${full} "Full size")`),
      [[full, 'Image Gallery']]);
    assert.deepEqual(links('![Standalone image](/image.jpg)'), [['/image.jpg', 'Standalone image']]);
  });

  test(`${prefix}: formatted citations keep the outer link and plain label in lists and tables`, () => {
    const body = [
      '- [**Read** the `src` field](/guide#src)',
      '',
      '| Preview |',
      '| --- |',
      '| [![Example](/thumb.png)][guide] |',
      '',
      '[guide]: /docs/layout?edition=community#preview',
    ].join('\n');
    assert.deepEqual(links(body), [
      ['/guide#src', 'Read the src field'], ['/docs/layout?edition=community#preview', 'Example'],
    ]);
  });

  test(`${prefix}: text parts deduplicate links and prefer descriptive labels over bare URLs`, () => {
    assert.deepEqual(links('See https://example.com/help, https://example.com/help!',
      {type: 'reasoning', text: '[Hidden](/internal)'},
      '[Help](https://example.com/help)https://example.com/more.',
      '[Other label](https://example.com/help)'), [
      ['https://example.com/help', 'Help'], ['https://example.com/more', undefined],
    ]);
    assert.deepEqual(links('No links or email@example.com here.'), []);
    assert.equal(extract(null).length, 0);
  });

  test(`${prefix}: code, unsafe destinations and nested media cannot create extra sources`, () => {
    assert.deepEqual(links(
      '`https://example.com/inline`\n\n~~~html\n[Example](/example)\n~~~',
      '[![Nested](https://example.com/ignored)](javascript:alert(1))',
      '[Bad](%256Aavascript:alert(1)) [Other](//example.com/x)',
      '[![Watch](/media/example.mp4)](/guide)',
      '[Watch video](/media/real.mp4)',
    ), [['/guide', 'Watch'], ['/media/real.mp4', 'Watch video']]);
  });
};
