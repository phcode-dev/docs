# Phoenix Code DocSearch source dependency

This is a narrowly maintained source fork of `@docsearch/react` **5.3.0**, released
locally as **5.3.0-phcode.2**. The application consumes the package in `releases/`;
it does not rewrite installed dependencies or modify DocSearch's DOM at runtime.

## Upstream provenance

- Repository: <https://github.com/algolia/docsearch>
- Revision: `03e7aad3892479a260aad5794255d5945b9f9fb9`
- Original package: <https://www.npmjs.com/package/@docsearch/react/v/5.3.0>
- Original package integrity:
  `sha512-4BWFddcGUM1oD59WxfsId+xoxROOfAQUSDS5hQQAH0yqT4fF0JhxeYBFpO2LHxPxxUfL3mdDzyu0g5EOilT0vw==`
- License: [MIT](LICENSE), preserved from upstream.

`src/` and `style/` contain the package's production source. Unrelated upstream
tests, screenshots, examples, and monorepo packages are omitted. The original
SHA-256 for each imported file is recorded in [upstream-files.json](upstream-files.json).

## Changes

The reviewed source differences are recorded in [upstream.patch](upstream.patch):

1. **Preserve encoded URLs.** `src/utils/sanitize.ts` retains upstream's scheme
   validation, including decoding used to detect unsafe schemes, but returns the
   original validated URL. Previously, an absolute URL containing `Pro%20Features`
   became `ProFeatures`; encoded query values and fragments could also change.
   The existing HTML escaping and unsafe-scheme rejection remain in place.
2. **Name the Sidepanel dialog.** `src/Sidepanel/Sidepanel.tsx` creates a unique
   heading ID with `React.useId()`, connects it with `aria-labelledby`, and passes
   the already supported header translations through to `SidepanelHeader.tsx`.
   The heading stays visible and gives the dialog its accessible name.
3. **Render linked screenshots.** `src/utils/markdown.ts` renders a link's child
   tokens through the existing safe Markdown renderers. Previously, a screenshot
   wrapped in a link appeared as literal Markdown. Image and link URLs still pass
   through the sanitizer; embedded HTML and attribute values remain escaped.
4. **Offer a completed-answer slot.** The modal and sidepanel pass the finished
   answer’s existing citations and question to an optional React component.
   The site provides it through `@docsearch/react/answerContent`. Both views
   use the same React context. Video selection and playback live in the site.
5. **Keep Sources consistent with the answer.** `src/utils/ai.ts` reads Marked
   tokens for each text part. A linked screenshot contributes its description
   and the outer link once. Its thumbnail cannot add a second citation or
   select a video. Repeated links share a single entry, code examples stay
   out of Sources, and URLs still pass through the sanitizer.
6. **Identify the maintained build.** `src/version.ts` reports `5.3.0-phcode.2`.

The build configuration only relocates upstream's shared configuration into this
directory. It preserves the public exports, ESM and UMD outputs, CSS entry points,
and ES2017 browser target, and adds the answer-content entry point. Development dependencies are locked locally; no new
build tool is required by the application's normal installation.

## Rebuild and verify

Use Node.js 26 and npm 11, matching the tested build environment. Run from this
directory:

```sh
npm ci --ignore-scripts
npm run build
npm test
npm pack --pack-destination releases --ignore-scripts
```

The test command checks types and runs the JavaScript tests. These execute the
sanitizer source through the TypeScript compiler,
retain upstream's unsafe-scheme fixtures, test URL preservation, render the built
Sidepanel to verify its accessible name, and check that every other production
source file still matches its upstream hash. Shared JavaScript cases cover linked
and standalone images, formatted labels, encoded URLs, unsafe nested URLs, HTML
and attribute injection, and partially streamed Markdown against both source and
the installed compiled package. Shared citation tests also cover linked images,
reference links, duplicate URLs and links inside code. No test sends an AI request.

Commit source changes and the rebuilt tarball together. Update the application
lockfile so its integrity covers the new package. Do not run `npm publish` for this
private package. Do not edit `dist/`, the tarball, or installed `node_modules`.

Update the root CSS and Docusaurus adapter dependencies together with the fork.
Run `npm ls @docsearch/react @docsearch/core @docsearch/css` at the site root.
All integrations must resolve one copy of React's DocSearch package and one copy
of DocSearch Core. Each Core instance has its own context. Mixing versions can
break static rendering even when the React package is shared.

## Retiring this fork

Before upgrading, check upstream for fixes to the URL sanitizer, the Sidepanel
accessible name, linked-image rendering and source extraction. Run the same
regression cases against the candidate release and
verify full-page Ask AI submission, encoded citation/source links, mobile layout,
and keyboard close/focus behavior. Also check whether both reply views offer an
equivalent React slot and migrate the site’s video component to it. Once an official release passes, replace the
file dependency with that release, remove the override, and remove this directory.

Checked on **15 December 2026**. The live registry and the
[DocSearch changelog](https://github.com/algolia/docsearch/blob/03e7aad3892479a260aad5794255d5945b9f9fb9/packages/docsearch-react/CHANGELOG.md)
show **5.3.0** as the stable release. The site now uses **5.3.0-phcode.2**,
upgraded from **5.3.0-phcode.1**. [Docusaurus 3.10.2](https://github.com/meta/docusaurus/releases/tag/v3.10.2)
remains current. The official DocSearch build still changes encoded URLs,
loses linked images, fails the translated dialog heading check and misreads
linked screenshots in Sources. Neither chat view offers a completed-answer
component. Keep the five fixes above. React and React DOM were updated together
to 19.3.1. The AI SDK, Marked, autocomplete and TypeScript versions follow
the upstream package so the fork retains its supported APIs.

Relevant upstream implementation and documentation:

- [URL sanitizer](https://github.com/algolia/docsearch/blob/03e7aad3892479a260aad5794255d5945b9f9fb9/packages/docsearch-react/src/utils/sanitize.ts)
- [Security change that introduced scheme checking](https://github.com/algolia/docsearch/pull/2929)
- [Sidepanel source](https://github.com/algolia/docsearch/blob/03e7aad3892479a260aad5794255d5945b9f9fb9/packages/docsearch-react/src/Sidepanel/Sidepanel.tsx)
- [Supported Sidepanel API](https://docsearch.algolia.com/docs/packages/sidepanel/api/)
- [Upstream Markdown renderer](https://github.com/algolia/docsearch/blob/03e7aad3892479a260aad5794255d5945b9f9fb9/packages/docsearch-react/src/utils/markdown.ts)
- [Marked renderer API](https://marked.js.org/using_pro#renderer)
