#!/usr/bin/env node
// Opt-in live check after a crawl. Never print the question, answer or credentials.
const {readFileSync} = require('node:fs');

function pagePath(value, origin) {
  if (!value) return;
  try {
    const page = new URL(value, origin);
    if (page.origin === origin) return decodeURI(page.pathname).replace(/\/$/, '');
  } catch {
    // A malformed URL in another hit cannot establish a match.
  }
}

async function checkEvidence(config, question, path, request = fetch) {
  const origin = new URL(config.url).origin;
  const expected = pagePath(path, origin);
  const text = question.trim();
  if (!text || /[\r\n]/.test(text) || !path?.startsWith('/') || !expected) {
    throw new Error('Provide a docs site path and one nonempty line of test input on stdin.');
  }
  const {appId, apiKey, askAi} = config.themeConfig.docsearch;
  const endpoint = new URL(`https://${appId}.algolia.net/agent-studio/1/agents/${askAi.agentId}/completions`);
  endpoint.searchParams.set('stream', 'false');
  endpoint.searchParams.set('compatibilityMode', 'ai-sdk-5');

  async function ask() {
    const response = await request(endpoint.href, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-algolia-application-id': appId,
        'x-algolia-api-key': apiKey,
      },
      body: JSON.stringify({
        messages: [{role: 'user', parts: [{type: 'text', text}]}],
        algolia: {indices: askAi.indices, searchParameters: askAi.searchParameters},
      }),
      signal: AbortSignal.timeout(60000),
    });
    if (!response.ok) throw new Error(`Agent Studio returned HTTP ${response.status}.`);
    const {parts} = await response.json().catch(() => ({}));
    if (!Array.isArray(parts)) throw new Error('Unexpected Agent Studio response.');
    const retrieved = parts.some(part => Array.isArray(part?.output?.hits) &&
      part.output.hits.some(hit => pagePath(hit?.url, origin) === expected));
    return {cache: response.headers.get('x-cache') || 'unknown', retrieved};
  }

  const normal = await ask();
  if (normal.retrieved || normal.cache !== 'HIT') return {normal};
  // A bypass neither reads nor replaces the cached response.
  endpoint.searchParams.set('cache', 'false');
  return {normal, fresh: await ask()};
}

async function main() {
  const [path, extra] = process.argv.slice(2);
  if (!path || extra || process.stdin.isTTY) {
    throw new Error('Usage: node scripts/check-ask-ai.cjs /path/to/page < test-question.txt');
  }
  const {default: config} = await import('../docusaurus.config.js');
  const {normal, fresh} = await checkEvidence(config, readFileSync(0, 'utf8'), path);
  const outcome = result => result.retrieved ? 'retrieved the page' : 'missed the page';
  console.log(`Ordinary request (cache ${normal.cache}) ${outcome(normal)}.`);
  if (fresh) console.log(`Uncached request ${outcome(fresh)}.`);
  if (!normal.retrieved) process.exitCode = 1;
}

if (require.main === module) main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});

module.exports = {checkEvidence};
