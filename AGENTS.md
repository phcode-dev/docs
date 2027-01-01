# Guidance for AI contributors

Before creating or revising documentation, read the
[documentation authoring guide](CONTRIBUTING.md#writing-and-updating-documentation).
It applies to tutorials, feature guides, troubleshooting, and blog articles.
Verify the real workflow, write complete steps for a beginner, and keep the
article, examples, screenshots, and recordings consistent. Correct an existing
guide when it already covers the task; create a new page for a distinct outcome.
When the methods differ, show Phoenix Pro first and by default, then Community
(free), using the [edition tabs](CONTRIBUTING.md#show-editions-platforms-and-practice-files-clearly).
When the steps are the same, name both editions and give the procedure once.

Cover Windows, macOS and Linux whenever desktop steps differ. Put each
platform’s native controls and visuals in its OS tab. Keep common steps
together and label small differences, such as shortcuts, where they occur.

Before adding or changing tutorial recordings, video players, video metadata,
or watch pages, read the
[video contributor notes](CONTRIBUTING.md#adding-or-updating-tutorial-videos).
Include both a useful image and a short video for each new or substantially
revised tutorial, how-to procedure (including additions to existing guides),
and blog post. For product steps, capture a real screenshot of the key control
or result. Show each distinct edition workflow in its own tab. For shared
steps, use one set of visuals. Verify image legibility and video playback
before publication.
Add the media, describe it once in `src/data/<topic>-video.json` or an existing
`<topic>-videos.json`, and embed it in the guide. The build generates the watch
page, transcript, and video sitemap entry. Deployment preserves original publication dates.

Keep verification code in JavaScript. For video or implementation changes, follow
the [tutorial release checks](README.md#tutorial-release-checks) and the visual
checks in the contributor notes. For notes-only edits, review links and the diff;
a website rebuild is unnecessary.

Prefer an isolated VM or the GitHub Actions pipeline for automated builds and
browser checks. Keep test browsers off the contributor's desktop. Review the
[browser check artifacts](README.md#browser-checks-for-recordings) before release.

For every release, open a pull request into `main` and merge it after the checks
and required reviews pass. Rebase the release branch onto the updated `origin/main`,
then fast-forward `prod` as described in the [deployment steps](README.md#deployment).

## Package upgrades and DocSearch maintenance

Before preparing a release, maintaining dependencies, or changing search/Ask AI,
check the live npm registry and official release notes for newer stable DocSearch
and Docusaurus versions. Compare them with `package.json`, `package-lock.json`,
and the upstream version recorded in any vendored package. Do not assume the
installed version or a cached search result is the latest release. For DocSearch:

```sh
npm view @docsearch/react dist-tags --json
```

While `@docsearch/react` uses a local `file:` dependency, ordinary `npm update`
will not bring Algolia's changes into that package. Follow the
[DocSearch maintenance notes](vendor/docsearch-react/README.md) when upgrading:

- Check whether the official release fixes encoded URLs, the Sidepanel's
  accessible name (including its header translations), and linked-image Markdown
  rendering. Verify the behavior with the regression cases; keep unsafe URL
  scheme rejection and HTML escaping intact.
- Check for a supported completed-answer component in both the modal and
  sidepanel so the site can preserve its optional tutorial video.
- If all three fixes and the answer component are supported, return to the
  official package and retire the custom build and override. Update packaging-specific tests while retaining
  the behavior checks.
- If a fix or the slot still needs local support, update the custom build to the
  newer compatible upstream release and retain the changes still needed. Refresh its source,
  provenance, reviewed diff, version, packaged artifact, and lockfile together.

Keep related DocSearch packages compatible and run the
[search checks](README.md#search-and-ask-ai-checks), production build, and the
visual checks in the maintenance notes before releasing an upgrade. Record the
check date, current and latest upstream versions, and the upgrade outcome or
reason for deferral in the maintenance notes or release handoff. These checks
require a contributor to run them; this note does not install an automatic
release monitor.
