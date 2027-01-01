## Welcome to Phoenix Documentation

This repository hosts the code for https://docs.phcode.dev/ . Please contribute
to this repo for helping the Phoenix/Brackets community.

For contributors and AI agents, start with the
[documentation authoring guide](CONTRIBUTING.md#writing-and-updating-documentation).
It covers planning, product verification, writing, media, and release review.

## License

CC BY License Copyright (c) 2022-present, core.ai

# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern
static website generator.

### Installation

Use Node.js 26 to match CI. The site supports Node.js 20.19 or later in the
20.x series and Node.js 22.12 or later. Older runtimes cannot load all of the
updated CSS parser dependencies. For a clean checkout, install the locked tree.

```sh
npm ci
```

When updating dependencies, run `npm audit` at the site root and in
`vendor/docsearch-react`. The npm overrides keep patched versions of build
and preview tools while their parent packages still request older versions.
Remove each override once its parent supports a patched version, then verify
the clean install, local preview and production build. Upgrade the
[DocSearch packages together](vendor/docsearch-react/README.md).

### Local Development

```
$ npm run start
```

This command starts a local development server and opens up a browser window.
Most changes are reflected live without having to restart the server.

### Build

```
$ npm run build
```

This command generates static content into the `build` directory and can be
served using any static contents hosting service.

Both `npm run build` and `npm run buildLocal` finish with `npm run verify:links`.
This JavaScript check scans the generated HTML for links to missing pages,
downloads, images, scripts, video files, captions, canonical pages, and redirect
destinations. It includes full `https://docs.phcode.dev/...` URLs and prints the
source HTML file and broken link before failing the build. Both CI workflows
run it through the build command, so a failure stops deployment.

The check uses the build files without contacting the live site. For links to
sections, it looks for a matching HTML ID or named anchor on the destination
page. Link directly to the page that contains the section. The [API anchor
plugin](plugins/api-anchors.js) keeps generated anchor names and registers
them with Docusaurus so existing links scroll below the navbar.

A missing section fails the build, even within one generated page. To fix
an imported link, update the JSDoc or generator in
[Phoenix](https://github.com/phcode-dev/phoenix), regenerate the reference there
and merge the fix before rebuilding this site.

External site availability and temporary server errors still need live monitoring.
Run `npm run test:links` to test the checker. After a direct
`npm run docusaurus -- build`, run `npm run verify:links` separately.

### Search and Ask AI checks

Run `npm run test:search` before releasing search changes. The JavaScript tests
cover edition-specific links, crawler extraction, and the maintained DocSearch
package. Normal builds also run `npm run verify:search` to check the search page's
robots tag and tab metadata in the generated HTML. Each page in the sitemap
must have one main heading, a unique title and a unique description. Run
`npm run verify:search` separately after a direct `npm run docusaurus -- build`.

See [search configuration](config/search/README.md) for the supported Algolia
settings, agent instructions, deployment and recrawl order, and query checks.
The reviewed DocSearch source dependency has its own
[provenance, rebuild instructions, and removal criteria](vendor/docsearch-react/README.md).

### API module introductions

Edit [the module overviews](api/_module-overviews.md) to explain what an extension
can do with a module. Use the exact path from `brackets.getModule()` as a
level-two heading. Write one paragraph below it and check the method names
against the Phoenix API. Wrap identifiers in backticks so the build can flag
names that no longer appear in the reference.

The build replaces `api/API-Reference` with a fresh copy from Phoenix and runs
`expand-docs.js` to put each introduction above its import. Docusaurus uses
that paragraph for the page description. A new module without an introduction
keeps a description based on its import and available members.

### Text copies for AI assistants

Append `/llm.txt` to a public page's path to get its Markdown text. For example,
[the image tutorial](https://docs.phcode.dev/docs/tutorials/add-images) has a
[text copy](https://docs.phcode.dev/docs/tutorials/add-images/llm.txt). Leave off
query strings and fragments. The copy includes all edition and platform tabs.
Video pages include the on-screen instructions.

Docusaurus writes these files from the rendered pages. The directory at
[`/llms.txt`](https://docs.phcode.dev/llms.txt) links to user guides and the
API, blog and video directories. Edit the original content to update its copy.
Run `npm run verify:tutorials` after a build to check the public files and links.

### Sitemap dates and IndexNow

Production adds `lastmod` to the Docusaurus sitemap after comparing the rendered
pages with the last deployment. New pages and changes to the main text, links,
title, description or social image get a new timestamp. Unchanged pages keep
their previous timestamp, including generated API reference and video pages.
Local builds without that comparison leave out the dates.

The first deployment after a missing or date-only entry uses the published
HTML history to find the most recent change. This can take longer than a normal
release. The bot reads the history and writes the new sitemap in the build
directory. No manual date list is needed.

IndexNow uses the `INDEXNOW_KEY` Actions secret. Configure it
once with a dedicated [IndexNow verification key](https://www.indexnow.org/documentation).
The deployment publishes the required verification file at the site root.
Never reuse a password or a key from another service.

IndexNow uses the same comparison. Only added, edited or removed page URLs are submitted.
The notification waits until the public site serves the expected release and key.
Check the IndexNow step in the production workflow for the response. HTTP 202
means key verification is pending. Acceptance does not guarantee indexing.
Comparison or notification failures are reported without blocking publication.

For a local preview, run `npm run build`, then
`git fetch --no-tags origin refs/heads/gh-pages` and
`node scripts/indexnow.cjs preview`. The preview reads `FETCH_HEAD` and prints
the changed URLs without submitting them.

### Tutorial release checks

Before adding or changing a video, read the
[video contributor notes](CONTRIBUTING.md#adding-or-updating-tutorial-videos)
for the recording, article, watch-page, and metadata workflow.

Run these checks before releasing tutorial or blog-media changes. They use JavaScript and
require Node.js, Git, and the dependencies installed by `npm ci`.

```sh
npm run test:tutorials
npm run package:tutorials
npm run build
npm run verify:tutorials
```

The checks cover tutorial links and anchors, image descriptions, video metadata
and captions, the watch pages and their video sitemap entries, AI documentation
indexes, and the contents of the practice ZIPs.

`npm run build` refreshes the API documentation from its source repository. If
the API files are already generated locally, `npm run docusaurus -- build` builds
the current checkout without refreshing them.

To preview the built site, run:

```sh
npm run serve -- --port 8208
```

### Browser checks for recordings

The **Test docs build** pull request workflow checks recordings in changed
video registries and any changed MP4, poster or caption files. It uses Chrome
on the GitHub runner at 320 and 1440 pixels. Open the run's
`tutorial-screenshots` artifact to inspect caption placement and control
visibility. Review the recording at normal speed as well.

To check one recording in an isolated VM, use a built checkout with the locked
dependencies and Chrome installed. Pass its watch path, for example
`npm run verify:browser -- /videos/python-indentation`. Set `CHROME_BIN` if
Chrome is in a custom location. The check starts and stops its own preview.
For a live check after deployment, run **Test docs build** manually on
`prod`. Enter the watch paths separated by spaces, or leave the field empty
to check recordings changed in the last commit.

### Deployment

1. Push your changes to a topic branch and open a pull request into `main`.
2. Once the required checks and reviews pass, use **Rebase and merge** on the pull request.
3. Run `git fetch origin main prod`. If production has commits missing from
   `main`, bring them through a pull request first. From a local release branch
   based on `origin/prod`, run `git rebase origin/main` and confirm that
   `git rev-parse HEAD origin/main` prints the same commit twice.
4. Run `git push origin HEAD:prod` to fast-forward production and check the
   deployment in GitHub Actions.

The production workflow in `.github/workflows/gh-pages-deploy.yml` deploys reviewed
changes pushed to `prod`. It runs the tutorial checks before publishing to
`gh-pages`. Deployments run one at a time.

Video first-publication dates are assigned automatically during a deployment
build. The workflow restores `tutorials/video-publications.json` from the
previous deployment, assigns dates to new videos, and includes the resulting
manifest in the published site. Later releases preserve those original dates.
Local preview builds leave unpublished dates unset; no manual edit to the guide
is needed before release.

Keep `tutorials/video-publications.json` when restoring or moving the published
site. If an already published video has lost its recorded date, deployment stops
until the original date is restored. An unavailable deployment history also
stops the release. The final `verify:tutorials -- --release` check requires each
video's page metadata to match its saved publication date.
