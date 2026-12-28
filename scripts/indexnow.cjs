const fs = require('node:fs');
const path = require('node:path');
const {setTimeout: delay} = require('node:timers/promises');
const {origin, publicPage, releaseChanges} = require('./release-pages.cjs');

const endpoint = 'https://api.indexnow.org/indexnow';

async function isLive(url, expected, request) {
  try {
    const response = await request(url, {redirect: 'error', signal: AbortSignal.timeout(8000)});
    return response.status === 200 && (await response.text()).trim() === expected;
  } catch {
    return false;
  }
}

async function notify({urls, key, revision}, request = fetch, pause = delay) {
  if (!urls.length) return [];
  const unique = [...new Set(urls.map(value => publicPage(value).url))];
  // Publishing the branch starts a separate Pages deployment. Wait until
  // this exact revision and its verification file are served on the domain.
  let live = false;
  for (let i = 0; i < 24; i++) {
    if (i) await pause(10000);
    if (await isLive(origin + '/release.txt?check=' + revision + '-' + i, revision, request) &&
        await isLive(origin + '/' + key + '.txt', key, request)) {
      live = true;
      break;
    }
  }
  if (!live) throw new Error('Production revision or IndexNow verification file was not confirmed');

  const statuses = [];
  for (let i = 0; i < unique.length; i += 10000) {
    const urlList = unique.slice(i, i + 10000);
    const response = await request(endpoint, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(20000),
      headers: {'Content-Type': 'application/json; charset=utf-8'},
      body: JSON.stringify({host: new URL(origin).host, key, urlList}),
    });
    if (![200, 202].includes(response.status)) throw new Error('IndexNow returned HTTP ' + response.status);
    statuses.push(response.status);
  }
  return statuses;
}

async function run(mode) {
  if (mode === 'preview') {
    console.log(releaseChanges().join('\n'));
    return;
  }
  const {INDEXNOW_KEY: key, GITHUB_SHA: revision, GITHUB_REF: ref, RUNNER_TEMP: temp} = process.env;
  if (ref !== 'refs/heads/prod') {
    console.log('IndexNow disabled outside configured production deployments.');
    return;
  }
  const changes = mode === 'prepare' ? releaseChanges({prepare: true}) : null;
  if (!key) {
    console.log('IndexNow disabled without a key.');
    return;
  }
  if (!/^[a-z0-9-]{8,128}$/i.test(key) || !/^[a-f0-9]{40}$/.test(revision)) {
    throw new Error('Invalid IndexNow key or release revision');
  }
  const plan = path.join(temp, 'indexnow-urls.json');
  if (mode === 'prepare') {
    fs.writeFileSync(plan, JSON.stringify(changes));
    fs.writeFileSync(path.join('build', key + '.txt'), key);
    fs.writeFileSync('build/release.txt', revision);
    console.log('IndexNow changed pages:', changes.length);
    return;
  }
  if (mode !== 'submit') throw new Error('Expected prepare, preview or submit');
  const urls = JSON.parse(fs.readFileSync(plan, 'utf8'));
  const statuses = await notify({urls, key, revision});
  console.log(statuses.length ? 'IndexNow accepted ' + urls.length + ' URLs. HTTP ' + statuses.join(', ') :
    'No public page changes. Skipped IndexNow.');
}

if (require.main === module) {
  run(process.argv[2]).catch(error => {
    console.error('::warning::IndexNow failed. ' + error.message);
    process.exitCode = 1;
  });
}

module.exports = {notify};
