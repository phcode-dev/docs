const assert = require('node:assert/strict');
const {test} = require('node:test');
const {checkEvidence} = require('./check-ask-ai.cjs');

const config = {
  url: 'https://docs.example.org',
  themeConfig: {docsearch: {appId: 'test', apiKey: 'search-only', askAi: {agentId: 'example'}}},
};
const path = '/docs/a%20guide';

function answer(cache, ...urls) {
  return Response.json({parts: [
    {type: 'text', text: `[Link in generated text](${path})`},
    {type: 'tool-algolia_search_index', output: {hits: urls.map(url => ({url}))}},
  ]}, {headers: cache ? {'x-cache': cache} : {}});
}

test('compares a cached miss with the same uncached question and preserves the ordinary result', async () => {
  const calls = [];
  const result = await checkEvidence(config, 'Question?', path, async (url, options) => {
    calls.push([new URL(url), options]);
    return calls.length === 1
      ? answer('HIT', 'https://elsewhere.example' + path, path + '-other', '%ZZ')
      : answer(null, '/unrelated', config.url + '/docs/a guide/?tab=one#start');
  });
  assert.equal(calls.length, 2);
  assert.equal(calls[0][0].searchParams.has('cache'), false);
  assert.equal(calls[1][0].searchParams.get('cache'), 'false');
  assert.equal(calls[0][1].body, calls[1][1].body);
  assert.equal(JSON.parse(calls[0][1].body).messages[0].parts[0].text, 'Question?');
  assert.equal(result.normal.retrieved, false);
  assert.equal(result.fresh.retrieved, true);
});

test('successful evidence and uncached misses never trigger a second generation', async () => {
  for (const [cache, found] of [['HIT', true], ['MISS', false], [null, false]]) {
    let count = 0;
    const result = await checkEvidence(config, 'Question?', path, async () => {
      count++;
      return answer(cache, found ? path : '/other');
    });
    assert.equal(count, 1);
    assert.equal(result.normal.retrieved, found);
    assert.equal(result.fresh, undefined);
  }
});

test('invalid input and service errors fail without retrying or exposing the response', async () => {
  let count = 0;
  const request = async () => {
    count++;
    return new Response('private response', {status: 429});
  };
  await assert.rejects(checkEvidence(config, '  ', path, request), /nonempty/);
  await assert.rejects(checkEvidence(config, 'First\nSecond', path, request), /one nonempty line/);
  await assert.rejects(checkEvidence(config, 'Question?', '//other.example/page', request), /site path/);
  assert.equal(count, 0);
  await assert.rejects(checkEvidence(config, 'Question?', path, request), {
    message: 'Agent Studio returned HTTP 429.',
  });
  assert.equal(count, 1);
});

test('invalid responses cannot print the answer through a JSON parser error', async () => {
  await assert.rejects(checkEvidence(config, 'Question?', path, async () =>
    new Response('private response')), {message: 'Unexpected Agent Studio response.'});
});
