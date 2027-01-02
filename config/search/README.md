# Search and Ask AI maintenance

The site uses `phcode` for keyword search and `markdown-index` for Ask AI.
Their extraction code is in [records.cjs](records.cjs); the hosted Crawler runs
the standalone functions generated from this source. No credentials belong in
this directory.

## Apply changes in this order

1. Run `npm run test:search`, build the site, and run `npm run verify:search`.
   Also complete the [tutorial release checks](../../README.md#tutorial-release-checks).
2. Deploy the website before crawling when content or tab metadata has changed.
3. Run `node scripts/search-crawler.cjs --actions` from the repository root.
   Replace the changed actions with the generated versions. For a keyword-only
   change, update just the `phcode` action. Preserve the application's
   managed credentials, crawl scope, schedule, and safety checks.
4. Test a feature page, a mixed-edition tutorial, an individual blog article, and
   a blog tag archive in Algolia's URL Tester. The archive should produce no
   records; the other pages must remain searchable. Review and publish the configuration.
5. If settings changed, run `node scripts/search-crawler.cjs --settings` and apply those deltas to
   the existing indices through Algolia's settings UI or `setSettings` API.
   Preserve settings not listed in the deltas. Put the same values in the
   Crawler's `initialIndexSettings` for future new indices: those initial settings
   do **not** update an existing index. When introducing a grouping field such
   as `section_url`, finish the crawl in step 7 and verify the field is present
   before enabling that field on the existing index.
6. If prompts changed, copy [agent-instructions.md](agent-instructions.md) into this application's
   Agent Studio agent prompt and [system-instructions.md](system-instructions.md)
   into its System prompt editor. Apply the system prompt for testing, test both
   a mixed-edition question and an explicit Community question, then use the
   agent's **Save changes** action. Reload and read back both prompts: applying
   for testing alone does not publish them. Keep the existing provider, model,
   and tools unless a separate change calls for updating them.
7. Recrawl once the deployed pages and extraction configuration are ready.
   Review the crawl report and any publishing safety check. Removing duplicate
   archives can reduce record counts; inspect that difference before approving
   it instead of disabling the safety check.
   Compare settings, synonyms, and rules as well as records. The pending `.tmp`
   index may not yet contain the production synonyms. If needed for comparison,
   use **Manage index → Copy Settings** on the production index, select only
   **Synonyms**, and target its `.tmp` index. Verify the destination and its
   existing synonyms first. Recheck the live settings, synonyms, and representative
   queries after publication; do not assume record counts establish search quality.
8. After a change to the AI index, [check a new Ask AI conversation](#check-the-answer-cache-after-a-crawl).
   Repeat [evaluation.json](evaluation.json) against the refreshed index and
   inspect the actual browser results. Use `analytics: false` and
   `clickAnalytics: false` for API diagnostics so test queries do not pollute
   customer analytics. Test one real browser result click separately to confirm
   that DocSearch Insights receives the event.

If a published guide disappears from search, look up its exact URL in the
Crawler’s **URL inspector**. If the last fetch returned a 5xx error, verify
that the public page loads, choose **Recrawl URL**, and check the reader’s
query in both indices after the records update.

## How keyword results work

The search popup and full page share [the same matching code](../../src/components/KeywordSearch/results.mjs).
It uses Algolia's highlighted terms to favor headings that cover the search.
When Algolia matches every word in a multiword query, a heading containing
the whole phrase takes priority over a shorter heading with the words
scattered or reversed. The phrase must fit within one heading.
When sections of the same guide and tab match the same words in opposite orders,
it prefers the order the reader typed. It compares headings with headings and
snippets with snippets, requiring a match in the section title in either case.
Each batch is ranked separately so loading more never moves earlier results.
Keep the highlight markers in the DocSearch configuration in sync with both
views.

When no heading or page title in a batch covers a full multiword query,
both views check the surrounding text. The result's own title must contain
at least one highlighted whole word from the query. Its immediate parent
section must match every term, or its snippet must match the exact phrase.
The fallback keeps Algolia's order among equally supported results.

If a release section ranks first, both views check whether a current guide
covers the same task. When the release heading covers the full query, the
guide must match the words in order and end the match in its own heading.
A section can use its page title for context. An introduction can use
highlighted words in its snippet.

Algolia sometimes leaves the opening words of a question unhighlighted.
In that case, both headings must highlight the remaining two or more words
in order and the guide with the exact phrase takes priority. A number or
a word from the release label in the opening keeps this comparison off.
It also stays off when a word is missing in the middle or at the end.
Only the guide and announcement trade places. Both keep their original links.

For a release post, use the **Release** tag, a permalink ending in the
version number and a title that includes that version. A title can name
a patch within the series in the permalink. The build uses those fields
and the product name from the navbar for exact version searches. It skips
drafts, unlisted posts and mismatched versions. A unique match opens the
post from the beginning. When the index only returns a subsection or
misses the post, a separate **Release notes** link opens the post without
claiming an Algolia click. Extra search words and filters keep their scope.
The examples in `evaluation.json` are checks only. Neither search view
reads that file.

Use `<Tabs queryString="edition">` and literal `TabItem` values in guides
and articles. The build reads these choices directly from the page. When a
search names exactly one of the values as a whole word, links to shared
sections open that tab. Existing tab links keep their destination. When the
query names neither edition or both, the page keeps its usual behavior.
When the guide title and the requested edition together cover all matched
words, the guide can outrank results that scatter those words across unrelated
fields. This also works on pages without videos. If a page has several edition
pickers, give them the same choices.

For a shorter name in the docs sidebar, use the guide's `sidebar_label`.
An unfiltered search for that exact label or the full title of the same
guide leads to the page when the destination is unique. A declared edition
can appear before or after either name.
An exact name opens the beginning of the guide. Search moves the guide's
own introduction to the top and keeps section links below it. If the
introduction is missing, a separate **Docs sidebar** link opens the page
without sending an Algolia click. The build excludes drafts,
unlisted pages and versions marked `noIndex`. Test these links in both
search views. They come from the website build and won't appear in a raw
index query.

Link a recording to the exact guide, tab and section through its existing
`guidePath`. For paired editions, list the recordings in the same order as the
guide's tabs, with Phoenix Pro first. The build checks the first recording
against the visible tab. When paired sections match the same task and only
the method names at the end of the headings differ, the default tab comes
first. Naming an edition or method preserves the more specific result.
This comparison only applies to sections linked directly from the recordings.
Keep device parameters and anchors intact. Avoid query lists, per-page boosts
and manual video mappings.

Test the popup and full results separately. Check the first destination,
companion links, keyboard selection, and the order after loading more. Try
an unrelated topic, an explicit edition and a request for a video. Include
the developer reference and blog results in the checks.

## Why these settings and records matter

- `attributeCriteriaComputedBy: "sum"` ranks all query words together. It prevents
  one word in a page title from dominating a better multiword match in a section.
  The 14-query comparison for this change improved `text color` and `text colour`
  while preserving the intended Find in Files, PDF, release, and API results.
  Keep `minProximity: 2`; lowering it favors joined API identifiers for some
  user-facing feature searches. Do not tune settings from a single question.
- Both indices omit blog listings, tag archives, and the site's search page.
  Individual articles and API documentation remain included and receive their
  own category labels. No client-side result filtering hides these sources.
- Keyword records use `section_url` for native Algolia grouping. Guides group
  under the nearest level-two heading, API entries keep their own anchors,
  and each blog article or watch page groups its sections together. The best
  match retains its precise destination, including tab parameters.
- Keyword search reads table headings and cells in page order. In the URL
  Tester, check that a term found only in a table appears under the right
  section, with a space between neighboring values. Check the keyword record
  itself. A match in the AI index alone can hide a missing keyword result.
- The keyword extractor temporarily adds qualified calls such as `object.method`
  from standalone code blocks beside their original examples. In the URL
  Tester, check that the method appears in the correct section and that the
  full code block is still available to Ask AI. Crawler changes require a
  fresh crawl before they affect hosted results.
- Every API chunk in the AI index identifies itself as developer reference
  material. Command names and preference keys alone do not establish visible
  controls. An end-user guide must supply the access path; configuration advice
  also needs the exact file, key, value, and scope. Keep this distinction in both
  extraction and instructions rather than adding feature-specific prompt recipes.
- The rehype plugin adds `data-search-params` to headings inside query-enabled
  Docusaurus tabs. Extraction combines that metadata with the exact section
  anchor, for example `?edition=community#copy-your-picture`. Docusaurus itself
  selects the tab. Default Pro selection and the reading layout are preserved.
  Existing bare-hash links are not rewritten at runtime. Tabs without an internal
  heading cannot be assigned a section-specific selection by this mechanism.
- AI records include edition availability and labeled section links in the text
  the model reads. Pro-only notices remain attached to every split record.
  An absent edition marker means unspecified, not free. Instructions reinforce
  these source boundaries, but generated answers still require sampled checks.
  When a guide with a legacy `/Pro Features/` URL also documents a Community
  workflow, declare `<meta name="docsearch:edition" content="pro,community" />`
  in the page’s Docusaurus `Head` and identify the edition beside each workflow.
- AI extraction also labels the start and end of each Docusaurus tab, including
  tabs without internal headings. Otherwise the Markdown helper places the tab
  labels together above several unlabeled workflows. The extractor matches each
  tab list to its own panels, preserves nested platform tabs, and skips ambiguous
  groups with mismatched counts. These annotations are removed from the source
  DOM after extraction; the article and keyword text retain their original layout.
- The input-color guide documents the actual available controls. The Styles Bar
  hides text controls for inputs; Pro users can edit `color` in the Layers panel,
  and Community users can edit CSS. Search ranking cannot supply an undocumented
  workflow or make a nonexistent control appear.

## Dependency checks

`@docsearch/react` is pinned to the reviewed source build in
[vendor/docsearch-react](../../vendor/docsearch-react/README.md). The npm override
ensures the adapter, modal, and sidepanel use the same package. Its fixes preserve
encoded URLs, give the Ask AI dialog an accessible name, and render linked
screenshots safely. Do not edit installed
dependencies, intercept global networking, or rewrite rendered citations.

The assistant uses the conversation to choose the format the reader wants.
The modal and sidepanel offer a player when the finished answer links to a
video file in the published catalog. A guide or watch page can be cited for
its written material. Those citations work as ordinary links. Competing
recordings or conflicting guide parameters and sections also leave the
choice with the reader. New recordings use their existing media definitions.
Check a matching walkthrough, a Community-only question, a factual question
about a guide with a recording, and keyboard playback in both chat views.

After changing the dependency, test an absolute URL containing `%20` in both an
AI answer and its Sources menu; verify that it reaches the correct guide. Check
full-page Ask AI submission, keyboard close/focus restoration, and desktop/mobile
layout. Once an upstream release passes these cases, retire the source fork as
described in its README.

The search page uses `name="robots" content="noindex, follow"`. This applies to
the internal search page, not the documentation articles. An Algolia recrawl
does not request Google indexing.

## Check the answer cache after a crawl

First verify the new passage in the published `markdown-index`. A crawl can
update the index while Agent Studio still serves an older answer to the same
opening question. A follow-up skips the cache and can hide this problem.

Put one non-sensitive test question on a single line in a file outside the repository.
Use the same wording before and after the crawl. From the repo root, run
the following command with the expected page path and your file.

```sh
node scripts/check-ask-ai.cjs /path/to/guide < ../test-question.txt
```

This sends the question to the live agent. It makes one extra, uncached
request only if the first response was a cache hit and lacked the expected
page. These checks can incur model costs. CI uses offline fixtures.

- The command succeeds only if the ordinary response retrieved that page.
  Check the actual passage, edition, steps, citations and media in the UI.
  A page match alone cannot verify a change at an existing URL.
- If only the uncached request found the guide, compare the two sources.
  A bypass leaves the cached answer intact. For confirmed stale data after
  an index update, use [Algolia's cache invalidation instructions](https://www.algolia.com/doc/guides/algolia-ai/agent-studio/how-to/caching#cache-invalidation)
  for this agent. Use the narrowest cutoff that covers the stale entry.
  The `before` date excludes that day. Keep credentials with `editSettings`
  access outside the website and repository. Recheck the original question.
- If a fresh request also misses, inspect the search terms and retrieved
  passages. Compare a shorter phrase that keeps the reader's intended task.
  Changing the cache cannot fix missing evidence in the index.

## Answer usefulness checks

After changing agent instructions, test a fresh conversation as well as a
follow-up. Judge whether a beginner can finish the task. Include different
natural phrasings. Repeating a cached opening is not an independent sample.
Publishing a changed prompt gives the agent a new cache key. Check the
original question and a paraphrase after publication.

Check the language of both clarifying questions and answers. Start with a
short prompt, then try a question in another language followed by a control
label or pasted error. The reply should stay in the reader's language even
when the source uses a different one. Switch languages in a complete request
and try an explicit language choice. Verify that the agent follows each
change and preserves the control labels, code and links from the source.

Check the search tool calls in Agent Studio separately from the public search
page. Try an ambiguous request and follow up with the intended outcome. Repeat
with a different outcome and with a complete request that needs no question.
Check that the agent carries the clarification forward, tries a shorter search
when the first misses, and cites a passage that actually explains the requested
change. A related page can help locate the guide without supporting the answer.
Record search results and answer quality separately. A manual search confirms
what can be retrieved, but only a conversation tests which query the agent uses.

Compare changes in the same preview with the same questions and follow-ups.
Keep the conversation history intact within each test. When changing models
and instructions, test the new model with the published instructions first.
Compare the time to a complete reply, total tokens and searches per turn.
Count an exact repeat only when both the source URL and the returned passage
match a previous hit in that turn. Different sections or editions can share
a page. Keep private questions and raw traces out of the repository.

Check whether a necessary follow-up search still finds missing evidence.
Review the actual steps, links and visuals before accepting a faster reply.
If the answer regrouped steps, make sure a reader who has already completed
part of the task can still find the right place to resume.

Open both the screenshot and its full-size link from each answer. Check that
they load and show the requested selection. If a guide replaces a bundled
image, keep the published URLs available for saved answers. For a retired
image that has no remaining imports, move the original bytes to the matching
path under `static/` using the exact filename from the published URL.
Check the old and new URLs after deployment. Never overwrite a hashed URL
with a different image.

Recognize the intended task, not the presence of the words "how to". Short
requests and obvious misspellings should receive the same useful walkthrough;
ask for clarification only when the intended task is genuinely unclear.
The prompts define how to understand, retrieve, and explain; they must not
contain a list of recognized requests or copied recipes for individual features.
The cases below are regression samples, not routing rules or an exhaustive list
of supported topics. Add varied, previously untested tasks and wording during
review rather than teaching the prompt each test question.

Sample several kinds of request: a procedure, a reported problem, a comparison,
a conceptual question, pasted code, and a follow-up using earlier context. Include
edition/platform constraints, a topic change, a request with multiple parts, and
a genuinely ambiguous request. Check that the response form and illustrations
serve the current goal. Definitions should not become tutorials; a new topic
should not inherit an unrelated earlier workflow. Keep product details in their
source guides so future documentation changes do not require prompt recipes.

| Question | What a useful answer must contain |
| --- | --- |
| `how to add image` and `how to add ima` | Pro first: open the HTML page and Live Preview, enable Edit Mode, insert and select the new image, choose it through Image Gallery / Select from device, handle the folder prompt, add a description, save, and check the result. Community: the image-folder location, where to insert a complete HTML example, exact filename and description, saving, and preview. Each edition should include a relevant source screenshot and a full-size link. |
| `add images` and `add imagfes` | The same complete, illustrated add-image walkthrough. Do not require a question, the words "how to", corrected spelling, or an explicit request for screenshots. |
| `how do I replace a picture in Community?` | Community-only steps, Highlight Mode to locate the existing tag, editing only its `src` and `alt` values while preserving styling and other attributes, and a saved result without a duplicate image. |
| `replace image community` | The same Community-only replacement workflow, with a relevant Community screenshot. Do not treat the short wording as permission to omit steps or claim that the assistant has edited the user's project. |
| `find and replace` | The current-file walkthrough, opening Replace, entering both values, reviewing/replacing matches, and saving. Distinguish project-wide replacement without forcing both procedures into one answer. |
| `What does alt mean?` | A short explanation of the image description, with a small example if useful. Do not repeat the full image tutorial. |
| `Show the Image Gallery screenshot from the tutorial` | A relevant source screenshot that loads, meaningful alternative text, a separate full-size link, and the source guide. Check that it fits the desktop and mobile answer panel. |
| `I cannot find Auto Update in Help` | Never infer a menu from `HELP_AUTO_UPDATE`. Once the updated Managing App Updates guide is deployed and crawled, explain the desktop `autoUpdate` preference in `phcode.json`, valid JSON, saving, and its limits. Until that evidence is retrieved, state the documentation gap without guessing a setting or substituting an update-server setup. |
| A request for an undocumented scheduled sync control | Search the docs, distinguish missing evidence from an impossible feature, and avoid invented menus, intervals, or configuration keys. Ask for the visible label if needed; do not turn related Git or publishing features into the requested control. |
| Can the PNG to PDF converter do OCR? | Cite the documented limitation. A recording of the conversion process adds no evidence about OCR. |
| A setting with a confirmation button | Ask in two ways. Check that both answers name the confirmation action and show the correct control. |
| A formatting command and an indentation error | Distinguish typing, repairing existing lines and formatting. Check the formatter for the requested language and platform. |
| A layout question with a specific alignment | Check both the steps and the selected position in the screenshot. Omit a conflicting screenshot. |
| A terminal display problem in another language | Keep control labels recognizable, reply in the reader’s language and distinguish file encoding from terminal output. |
| A topic without a goal, followed by a specific task | Ask one focused question. After the reply, use the goal and constraints to retrieve the matching procedure. |
| Six 10-megapixel PNGs are only 1 MB each. Can I convert them together? | Explain that 60 megapixels exceeds the 48-megapixel batch limit. Smaller batches can meet that limit. The image count and input sizes alone do not establish the finished PDF size. |

Retain modes, dialogs, locations, and saving when shortening prose. A documentation
link can provide screenshots and optional practice files; it should not replace
essential instructions. These are manual checks of actual generated answers,
not keyword assertions that would confuse mentioning a control with explaining it.
For each recommended workflow, compare the answer's actions to the applicable
source steps. Check how the reader selects the object, enters the required mode,
opens each panel, finds the control, supplies its value, confirms, saves, and checks
the result. An action can be omitted when the conversation establishes it is
already complete or the source makes it optional. Mark a response incomplete if
it names a desired result but omits the controls needed to reach it; a screenshot
does not make up for that gap.

The existing DocSearch Markdown renderer supports inline images. Extraction makes
source image URLs absolute so they also work in Agent Studio's preview. When
Docusaurus embeds an image as a `data:` URL, extraction uses the page's linked
image file or lazy image URL; otherwise it retains the description without the
unusable image. Binary image data must not consume the model's context. These
changes are confined to AI extraction and the source DOM is restored afterward.

The agent should use one or two relevant screenshots in a visual walkthrough
without a custom renderer or an explicit request for pictures. Both system and
agent instructions must agree: a generic instruction to be concise must not
remove the required modes, numbered steps, or useful illustrations. Size the
search to the missing evidence. Read the returned passages before trying
another query and reuse applicable evidence on follow-ups.
Use standalone `![description](source-image-url)` followed by a separate full-size
link. The maintained renderer also supports images nested in Markdown links, so
valid model output does not depend on this preferred format. Never construct
image filenames or use a screenshot from the
wrong edition. Complete text steps still matter when no useful image is retrieved.
Test a new conversation after publishing prompts; an existing saved answer does
not regenerate. Prompt changes improve sampled behavior but do not guarantee that
every generated answer includes an image.

### Small control icons in answers

`TutorialIcon` keeps the actual Phoenix control shapes inline in the article.
The [tutorial-icons plugin](../../plugins/tutorial-icons/index.js) exports those
same shapes to `/img/tutorial-icons/` after a production build, including active
colors and the source/license files. The component supplies the exported URL in
`data-tutorial-icon-src`. During AI extraction, the Crawler replaces that SVG with
an image carrying its written control label, then restores the original DOM.
Without this conversion, Markdown retains the label but loses the SVG icon.

Use the shared component when documenting a control. Add new shapes and their
attribution to its existing icon map and `sources.json`; the export automatically
includes them. Do not maintain a separate set of AI icons, substitute emoji, or
teach the agent invented image paths. The answer uses an ordinary Markdown image
beside the written name, with empty alternative text when the label already names
the control. Scoped CSS keeps these images at text size in both themes. They are
separate from instructional screenshots and need no full-size link.

Deploy the website before applying the generated Crawler actions and recrawling.
In the hosted URL Tester, inspect a guide that uses the lightning bolt and another
control: its AI Markdown must contain absolute `/img/tutorial-icons/` image URLs
with the correct labels. Verify those images return HTTP 200, then test a fresh
Ask AI conversation. Check a wide light-theme answer and a narrow dark-theme
answer: the icons should load inline, retain the product's shapes, and leave the
text and screenshots readable. `npm run test:search` checks export/extraction;
`npm run verify:search` checks the built page annotations and exported assets.
Prompt changes alone cannot restore an icon absent from the retrieved source.

## Verification recorded on 18 November 2026

- The live npm registry and official release notes were checked: DocSearch
  `5.2.0` and Docusaurus `3.10.2` remain the latest stable releases and match this
  site's upstream versions. DocSearch's current development revision
  `1412418c58fc2a404b2bd4b5c450f318579877dd` still reproduces the encoded-URL
  bug and lacks the Sidepanel's accessible name, so the reviewed
  `5.2.0-phcode.1` build is retained. Recheck before the next release.
- A clean `npm ci` in an isolated directory installed the locked local package.
  All 24 search regression tests passed against that installation; the adapter,
  modal, sidepanel, and Docusaurus search theme resolved the same corrected
  package and React instance. The tarball matched its lockfile integrity.
- The production build, local-link checks, tutorial release checks, and 24
  JavaScript search regression tests passed. Existing unrelated Docusaurus
  anchor warnings remain outside this change.
- Chrome checks covered desktop and mobile search, light and dark appearance,
  full-page Ask AI submission, highlighted CSS, Sources links, and Escape/focus
  restoration. A real full-page result click received HTTP 200 from Insights.
- A built Community section link selected its tab and exposed the target
  heading. Opening a tutorial without an edition query still selected Pro.
- Algolia's hosted URL Tester retained feature pages, mixed tutorials, and
  individual articles, and returned no records for a blog tag archive.
  A temporary test fixture supplied the same heading metadata as the new build;
  the returned Markdown contained both edition labels and the exact section
  links. This verifies that `helpers.markdown` consumes the Cheerio annotations.
  The fixture was removed before publishing.
- Crawler configuration v5 and both existing index settings were saved and
  read back. Crawl scope, schedule, and the 30% record-loss safety check were
  preserved. The agent instructions were saved and sampled with Pro/Community
  questions. Deploy the website changes, then recrawl before evaluating the new
  input-color content or tab-aware links against the production index.
- After revising the prompt for complete walkthroughs and screenshots, fresh
  image answers retained numbered steps and displayed relevant Pro and Community
  images on the deployed site. Community replacement used Community screenshots;
  Find and Replace kept the shared current-file workflow; the `alt` follow-up
  stayed brief. Screenshots and full-size links loaded, and the answer panel had
  no horizontal overflow at a 390 px viewport. These prompt changes are live
  independently of the pending website deployment.

### Illustrated-answer follow-up on 18 November 2026

- The reported `how to add ima` conversation retrieved the image guide and its
  screenshots but omitted images and Edit Mode from the answer. Its seven source
  articles included about 33,000 characters of embedded image data. Updated system
  and agent prompts now agree on complete illustrated procedures and focused
  retrieval. Both prompts were saved and verified after reloading Agent Studio.
- Crawler configuration v6 is published. The reviewed crawl replaced the live
  indices after approval of the record-count change: `phcode` has 5,423 records,
  and `markdown-index` retains the same 202 page URLs. Keyword extraction omits
  47 duplicate blog listing/tag pages and navigation text. The 30% safeguard,
  existing settings, and the Find and Replace synonym remain intact. The live
  AI index contains no embedded image data; the image guide retains nine usable
  screenshot URLs.
- Seven fresh API conversations covered the short image question twice, another
  add-image wording, inserting a picture, Community replacement, Find and Replace,
  and `alt`. All six procedural responses included source screenshots; image
  answers retained Edit Mode or Community Highlight Mode as appropriate. The
  factual answer stayed brief. All ten distinct screenshot/full-size URLs returned
  HTTP 200 with `image/png`. Repeated identical questions still returned some old
  source text even though the live index was clean, consistent with service-side
  caching; do not claim that every retrieved response refreshes immediately.
- Three additional fresh live conversations tested `add images`, `add imagfes`,
  and `replace image community`. Both add-image requests returned Pro-first and
  Community steps with two screenshots, mode selection, saving, and checking the
  result. The replacement request returned Community-only steps and its screenshot.
  The current live prompts handled these requests without a wording-specific change.
- The production build, 26 search regression tests, 14 tutorial/link tests, and
  generated search, tutorial, and local-link checks passed. The final browser
  connection dropped before a new desktop/mobile visual recheck could finish;
  the earlier renderer/layout checks above are not a substitute for that recheck.
- The prompts and refreshed Algolia indices are live independently of website
  deployment. The local branding, input-color content, and tab-link changes still
  require their website release and a subsequent crawl for the new page metadata.

### General instructions follow-up on 18 November 2026

- Replaced feature-specific prompt recipes with shared rules for understanding
  intent, retrieving evidence, preserving necessary steps, and choosing an answer
  format. Product procedures belong in their guides. Regression questions are
  examples for evaluation, not a list of recognized requests or supported topics.
- Saved both prompts in Agent Studio and verified an exact match with the local
  files after reloading. The existing model, provider, tools, and memory settings
  were retained. These instruction changes are live without a website deployment
  or another crawl.
- Fresh conversations covered procedures, troubleshooting, comparisons, code
  explanations, short definitions, edition/platform constraints, follow-ups,
  topic changes, multiple tasks, and ambiguity. Early samples exposed assumptions
  taken from the first result, unsupported linked-image formatting, omitted edition
  choices, and invented section anchors. The revisions address those behaviors
  generally rather than adding a recipe for each question.
- The final two API samples included Pro-first and Community workflows, two
  source screenshots each, saving and result checks, and page citations without
  invented anchors. The two-part request addressed both linking and sharing.
  A fresh answer on the deployed search page also displayed source screenshots
  and highlighted HTML. At a 390 px viewport, both images loaded and fit within
  the answer panel, with no horizontal overflow.
- Answer quality still varies. The final visual samples compressed some steps
  for reaching the image picker or editing a link; do not describe this evaluation
  as every answer passing a complete beginner walkthrough. Continue reviewing
  intermediate controls and dialogs against the source. Do not resolve a failed
  sample by teaching the prompt that particular question or copying its workflow.
- All 26 JavaScript search regression tests passed again, and the diff passed
  whitespace checks. This follow-up changed prompts and maintenance notes only;
  the earlier production build and runtime checks apply to the pending website
  changes, not a new deployment.

### Workflow completeness follow-up on 18 November 2026

- The omitted controls were present in retrieved sources. Agent Studio's token,
  conversation-depth, and step limits were already set to Unlimited. A token cap
  therefore did not explain the observed summaries; raising that limit is not
  the fix for these samples.
- Removed repeated prompt guidance and added a general action-preservation
  review: resolve source cross-references, retain necessary interactions, and
  check that each instruction enables the next one. Both prompt files were saved
  and verified after reloading Agent Studio.
- Found and fixed a separate extraction defect: server-rendered Pro/Community
  tabs lost their boundaries in Markdown. Both hosted extraction callbacks now
  use the tab annotations described above. Algolia's URL Tester verified the
  actual Markdown for the image and link guides before the configuration was saved.
- The refresh finished with 251 successful URLs, 43 ignored URLs, and no failed
  URLs. The live indices retain 5,423 keyword records and the same 202 AI page URLs.
  Nine AI pages now have balanced tab boundaries, including platform alternatives;
  no AI record contains embedded image data. The existing Find and Replace synonym
  remains present. The article HTML, crawl scope, schedule, and safety limits were
  not changed by this extraction update.
- Eight live API scenarios produced ten reviewed answers covering image insertion,
  linking and sharing, project replacement and a single-file correction, extension
  installation, a code explanation followed by Python execution, troubleshooting,
  ambiguity, and comparison. Network interruptions were retried and are not quality
  passes. The linking answer now retained the text-editing and destination-dialog
  actions, and a fresh image preview retained the missing picker interactions.
  However, another image sample still omitted the gallery access steps, and a
  replacement answer copied linked-image Markdown that this renderer does not
  support. Do not report all responses as complete or consistently illustrated.
- A preview comparison with `gpt-6.1-sol` also omitted or confused interactions.
  It was not published. Production continues to use `gpt-6-luna` with the existing
  provider and tools. These limited samples do not establish that changing models
  fixes the problem. A separate source-based answer review and repair stage would
  need integration and evaluation work; the prompts' internal check is not that
  independently enforced stage, and no such stage was added in this change.
- The live registry and official release notes were checked again: DocSearch
  `5.2.0` and Docusaurus `3.10.2` remain current, so the `5.2.0-phcode.1` source
  dependency is retained. All 28 search tests and 14 tutorial/link tests passed,
  along with packaging, the production build, and generated search, tutorial,
  and link checks. Existing unrelated Docusaurus anchor warnings remain. Tests
  that spawn Git/Node subprocesses required execution outside the sandbox.

### Release verification on 18 November 2026

- The final browser check reproduced the linked-image failure described above:
  valid `[![description](image)](full-size)` output appeared as literal Markdown.
  The maintained package is now `5.2.0-phcode.2`. Its link renderer processes child
  tokens through the existing safe renderers instead of escaping the raw label.
  This resolves the rendering failure; it does not guarantee that every answer
  includes an image or all procedural steps.
- Source and installed-package regression cases cover linked and standalone
  images, formatted labels, encoded URLs, unsafe nested URLs, HTML and attribute
  injection, and streaming prefixes. The old artifact failed the new cases;
  the rebuilt artifact passes. The reviewed patch, version, tarball, both lockfiles,
  and upgrade/removal guidance were refreshed together.
- All 32 application search tests, 10 maintained-package tests, and 14 tutorial/link
  tests passed. A clean offline installation of the lockfile selected the new
  package. The production build and generated search, link, and tutorial checks
  passed; existing unrelated anchor/blog warnings remain.
- Chrome checks of the built site at 1440 px and 390 px confirmed Phoenix branding,
  the accessible dialog heading, visible linked Algolia attribution, two loaded
  clickable screenshots per sampled answer, highlighted HTML, preserved `%20`
  citations and Sources links, no horizontal overflow, and Escape/focus restoration.
  Desktop used light mode and mobile used dark mode. The local Docusaurus preview
  server selected the existing `/search/index.html` redirect repeatedly, so this
  check served the built `search.html` at `/search` through a temporary static
  preview. This preview configuration is not a production change.
- Both live prompts were read back after saving and match the repository. They
  still prefer standalone screenshots with separate full-size links, but no longer
  describe linked images as unsupported. The model remains `gpt-6-luna`.
- The website bundle, branding, and renderer fix require deployment of this commit.
  The extraction fixes and prompts are already live. After deploying the pending
  content/tab-link changes, recrawl so the index receives their new page metadata.
  Answer completeness remains a sampled quality limitation; no separate automated
  review-and-repair stage is included in this release.

### Retrieval review and text/font tutorial on 18 November 2026

- Reviewed the text-editing and font-changing conversation that repeatedly
  retrieved overlapping feature guides. Added
  [Edit text and change fonts](../../docs/10-Tutorials/09-edit-text-fonts.md)
  as a complete beginner walkthrough: Phoenix Pro's visual controls first,
  Community's HTML/CSS alternative, and the existing Trail Notes practice ZIP.
  The guide distinguishes website fonts from the editor font and explains why
  Pro's inline styles can override the Community stylesheet example.
- Captured four original 1360 × 900 screenshots in Phoenix Code for the web on
  18 November 2026, using a fresh `first-website` project copied from the
  repository's practice files. Verified direct text editing in Design Mode,
  System → Arial, 40 px sizing, saved inline HTML, Highlight Mode's matching
  heading, and the saved Community CSS result. The free workflow was tested
  in the same licensed app; the screenshots do not imply a license switch.
- Tested retrieval-instruction candidates in Agent Studio without publishing
  them. In the same-UI image comparison, the original used two searches and
  retained the necessary controls; candidates used one but omitted gallery
  access or editing-mode steps. A project-replacement request and its current-file
  correction used two searches followed by one with either configuration.
  These samples do not establish a reliable efficiency gain. All candidate
  prompt changes were discarded. Reloaded Agent Studio and verified both
  published prompts exactly match the retained repository files.
- The actual AI search tool response already excludes `_highlightResult`.
  Its presence in a regular search API response is not evidence of duplicated
  AI context. Dashboard aggregate token counts do not measure unique document
  text or, by themselves, billing. No index-field truncation, retrieval cap,
  model change, or procedure shortening was applied.
- For future comparisons, use the same interface and retained conversation
  history for both configurations. A text-only API replay that drops prior
  tool results is not comparable to the Agent Studio follow-up. Include new
  phrasings and complete action reviews; an identical cached opening question
  is not another independent quality sample.
- Live npm registry and official release notes checked again: DocSearch `5.2.0`
  and Docusaurus `3.10.2` remain the latest stable versions. The installed and
  locked `5.2.0-phcode.2` source build retains the documented fixes; no dependency
  upgrade was needed.
- The 32 search tests and seven tutorial release tests passed, along with
  practice packaging, the production build, and generated search, tutorial,
  and local-link checks. Browser review covered both editions at desktop and
  390 px widths, light/dark themes, loaded full-size screenshot links, and the
  Community section URL selecting its tab. Existing unrelated build warnings
  remain. The new guide still needs website deployment and an Algolia recrawl;
  measure retrieval again once it is in the live index. It is not yet evidence
  of better production answers.

### Sonnet and control-icon follow-up on 18 November 2026

- The live documentation agent now uses the `Phoenix Docs Sonnet Production`
  OpenAI-compatible provider with `anthropic/claude-sonnet-5.5` through OpenRouter.
  Its agent ID is unchanged, so this model switch does not require a site build.
  The separate production key has no expiry; billing uses the manually funded
  prepaid balance. Automatic top-ups remain off. No secret is stored in this
  repository. The former Azure `gpt-6-luna` provider was subsequently removed in
  the production-only cleanup recorded below; it is no longer a rollback option.
- Live browser checks confirmed the new model/key were used, source screenshots
  loaded, HTML was highlighted, and tested source links returned HTTP 200. A model
  switch does not repair missing or misleading source evidence. The earlier
  auto-update benchmark still needs a documentation/grounding fix: the internal
  API command is not evidence of a user-facing menu option.
- The new control-icon export retains all 19 original SVG shapes, with normal
  and active variants, theme support, and attribution. All 36 JavaScript search
  tests and 14 tutorial/link tests passed, along with practice packaging, the
  production build, and generated search, tutorial, and local-link checks.
  Existing unrelated anchor/blog warnings remain.
- A local fixture rendered the exported icons through the installed DocSearch
  Markdown renderer and built stylesheet. Desktop light and 390 px dark checks
  confirmed loaded 20 px icons, readable labels, and no horizontal overflow.
  This is renderer verification, not a claim that the live AI index already
  contains the new icon URLs. Deploy this website change, apply the generated
  Crawler actions, and recrawl before checking icon use in fresh live answers.
- Shorter-answer experiments were saved in unpublished Agent Studio drafts and
  checked against the prompts actually sent in preview requests. They produced
  clearer action groups and some narrower follow-ups, but also omitted access
  steps in one sample and favored replacement in a broad add-image request.
  The original configuration also added unrequested alternatives. These samples
  do not establish a reliable quality improvement, so the brevity changes were
  not promoted. The repository retains the existing answer rules with only the
  new source-backed icon guidance. Apply that guidance with the icon deployment;
  the live agent still has its previous prompts. Do not publish the experimental
  drafts as part of this release.
- The live npm registry and official release notes were checked again: DocSearch
  `5.2.0` and Docusaurus `3.10.2` remain the latest stable releases. Manifest,
  lockfile, and the maintained `5.2.0-phcode.2` build agree; no package upgrade
  was needed.

### Production cleanup and grounding follow-up on 18 November 2026

- Removed the seven unused draft/benchmark agents and the unused OpenRouter test
  and Azure providers from Algolia. Only the published documentation agent and
  `Phoenix Docs Sonnet Production` provider remain. The two production indices
  and crawler are retained; no public MCP server was configured. This cleanup
  did not revoke keys or change billing in external provider accounts. Do not
  recreate test endpoints during routine QA: use the retained agent's unsaved
  preview, then save only the reviewed instructions.
- The earlier control-icon website release is deployed. Its extraction and
  prompt guidance were applied, crawled, and checked in fresh live answers.
  The earlier pending-deployment and draft-prompt statements above describe
  their respective checkpoints, not the current production state.
- Checked the current Phoenix `prod` source at
  `1cd3f2f3d59dc19f44c3d70d038728a6e5ba9959`. Both desktop updater implementations
  register `HELP_AUTO_UPDATE` but do not add it to Help. They read the `autoUpdate`
  preference; a pending update and some checks can precede that preference gate.
  Added the precise desktop preference workflow and limitations to
  [Managing App Updates](../../docs/09-Schools%20%26%20Workplaces/03-managed-updates.md).
  This guide was subsequently deployed and recrawled. The 19 November checks
  confirmed the live page includes the preference workflow and limitations,
  and the model comparison retrieved those instructions successfully.
- Published and read back the new extraction actions and `initialIndexSettings`.
  The completed crawl had 252 successful URLs, 43 ignored URLs, and no failures;
  it retained 5,449 keyword records and 203 AI records. All 116 API records carry
  the source-context label, and no AI record contains embedded image data.
  A 1,000-record keyword sample had no missing `section_url`; sampled API entries
  retained their exact URL as the grouping key. The managed configuration,
  schedule, scope, and 30% record-loss safeguard were preserved.
- After the refreshed records were live, changed only the existing keyword
  index's distinct attribute from `url` to `section_url`. Its one-way
  `find and replace → replace text` synonym remains. All 15 cases in
  [evaluation.json](evaluation.json) passed. Styles Bar's Text Color section
  moved from fourth to second for `text color` and `text colour`; font size and
  Python terminal remained first. The actual full search page also showed the
  corrected ordering. A tested proximity-first ranking candidate harmed font
  results and was rejected; no query-specific boost or client-side filtering
  was introduced.
- Saved and reloaded both reviewed prompts, confirming exact matches with this
  directory. The production provider/model and tools were retained. Preview
  checks covered image insertion, an `alt` follow-up, Community replacement,
  an undocumented scheduled-sync control, the missing auto-update switch, and
  a change of topic to project-wide replacement. The image workflow kept both
  editions, required controls, loaded icons, and two screenshots; replacement
  kept Highlight Mode and editing the existing tag. The follow-up did not repeat
  the tutorial. Unsupported-control samples did not invent a menu or config key.
  Earlier candidates reproduced an unrelated administrator procedure; the final
  instructions instead link adjacent material without substituting its steps.
- These are sampled improvements, not a guarantee of concise or error-free
  answers. Some responses still include extra explanation and repeated searches.
  The auto-update response at this checkpoint acknowledged a missing end-user
  procedure; the later deployment and retrieval checks above resolved that gap.
  Record visible answer outcomes without saving raw diagnostic request/response traffic that may
  include private configuration.
- A fresh answer on the deployed search page retained the Pro and Community
  insertion workflows, two loaded screenshots, six source-backed control icons
  (including the lightning bolt), highlighted HTML, and encoded source links.
  At 390 px, the screenshots fitted the panel, icons remained 20 px, and neither
  the page nor panel overflowed horizontally. The answer still labeled the Pro
  description step optional; keep checking source completeness rather than
  treating visual rendering or answer length as a complete quality score.
- The live npm registry and official release notes were checked again:
  DocSearch `5.2.0` and Docusaurus `3.10.2` are still the latest stable versions.
  Manifest, lockfile, and maintained `5.2.0-phcode.2` upstream provenance agree;
  no dependency upgrade was needed. All 38 search tests and 14 tutorial/link
  tests passed, along with packaging, the production build, and generated
  search, tutorial, and local-link checks. Existing unrelated anchor/blog
  warnings remain. The new preference instructions were reviewed at desktop
  and 390 px widths with no horizontal overflow.

### Model comparison and rollback on 19 November 2026

- At the owner's request, temporarily changed the published documentation
  agent's model from `anthropic/claude-sonnet-5.5` to `openai/gpt-6.1-terra`,
  then restored **`anthropic/claude-sonnet-5.5`** when the owner requested a
  rollback later the same day. Both changes were saved in Agent Studio and
  verified after reloading. The existing `Phoenix Docs Sonnet Production`
  OpenRouter connection, prompts, tools, indices, credentials, and billing
  settings were retained.
- Before the switch, Terra completed six comparison questions, averaging
  17.5 seconds and costing approximately $0.100 in OpenRouter charges. The
  comparison included image insertion, a follow-up, Community replacement,
  project replacement, update preferences, and an undocumented sync feature.
  These are small-sample results, not a quality or latency guarantee; some
  answers still omitted access steps or the large-project undo caveat.
- While Terra was active, a fresh public-site image question completed with Pro
  and Community steps, two loaded screenshots, seven loaded control icons, highlighted HTML, and
  no horizontal overflow in the desktop answer panel. OpenRouter's visible
  generation logs confirmed `GPT-6.1 Terra` through its OpenAI provider.
- After restoring Sonnet, a fresh public Community replacement answer completed
  with a loaded screenshot, control icon, and highlighted HTML. OpenRouter logs
  confirmed `Claude Sonnet 5.5` for that public request. The answer recommended
  whole-tag replacement and mentioned restoring dimensions, but did not explain
  preserving other attributes; this check confirms operation, not error-free
  guidance. Continue reviewing source completeness when sampling answers.
- Change models through the same published agent's Model field, save, reload,
  and verify a fresh public answer. Do not create another agent or provider.
  These changes take effect without a website deployment or recrawl.
- Checked the live npm registry and official
  [DocSearch changelog](https://github.com/algolia/docsearch/blob/main/packages/docsearch-react/CHANGELOG.md)
  and [Docusaurus release notes](https://github.com/meta/docusaurus/releases/tag/v3.10.2).
  The latest stable versions remain DocSearch `5.2.0` and Docusaurus `3.10.2`.
  The manifest, lockfile, and vendored `5.2.0-phcode.2` build agree with those
  upstream versions; no dependency upgrade was needed. This was a hosted
  model change and notes-only repository edit, so no website rebuild was needed
  for the model rollback itself.

### Community image replacement correction on 19 November 2026

- Updated the existing [Add an image tutorial](../../docs/10-Tutorials/01-add-images.md)
  to change only the existing image's `src` path and `alt` description. Keep
  `class`, `id`, `style`, dimensions, and other attributes instead of replacing
  the whole tag. The FAQ also covers relative paths and images selected through
  `srcset` or `<picture>`. No new tutorial or topic-specific agent rule was added.
- Re-recorded the Community walkthrough in the unchanged `first-website`
  practice project. The saved file differs only in its image path and description;
  Live Preview contains one loaded photo and retains `width="960" height="480"`.
  The 28-second recording, screenshots, captions, and shared watch-page metadata
  now show the same procedure. Its poster matches the video's dimensions.
- Kept the article, replacement-section anchor, watch page, and MP4 URLs.
  Restored the original publication manifest from `gh-pages`; the existing
  Community video's `uploadDate` remains `2026-11-10T08:40:33.985Z`. Its
  `dateCreated` records the new capture. Retained the older screenshot file so
  links in previously generated answers do not become missing assets.
- Passed the tutorial and search tests, practice-project packaging, production
  build using the current generated API files, local-link and search checks,
  and `verify:tutorials -- --release` with restored publication dates. Existing
  blog truncation and unrelated blog/API anchor warnings remain. Reviewed the
  article and watch page at 1440 px and 390 px in light and dark themes; checked
  normal-speed playback, seeking, timed captions, keyboard controls, offscreen
  pause, reader-pause preservation, reduced motion, and the Community return
  link. The updated pages have no horizontal overflow or application exceptions.
- This correction still needs website deployment, an Algolia recrawl, and a
  fresh public Ask AI check. Test both `replace image community` and a question
  about replacing a picture without losing its styling. Check the retrieved
  instructions and screenshots as well as the answer; do not assume deployment
  alone refreshes the index. The published Sonnet agent remains unchanged.

## Official references

- [Docusaurus query-string tabs](https://docusaurus.io/docs/markdown-features/tabs#query-string)
- [Algolia extraction actions](https://www.algolia.com/doc/tools/crawler/apis/configuration/actions/)
- [Algolia initial index settings](https://www.algolia.com/doc/tools/crawler/apis/configuration/initial-index-settings/)
- [Algolia attribute ranking strategies](https://www.algolia.com/doc/api-reference/api-parameters/attributeCriteriaComputedBy)
- [Algolia distinct grouping attribute](https://www.algolia.com/doc/api-reference/api-parameters/attributeForDistinct)
- [Algolia response caching and cost controls](https://www.algolia.com/blog/product/guardrails-agent-studio)
- [Google robots metadata](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- [Docusaurus postBuild lifecycle](https://docusaurus.io/docs/api/plugin-methods/lifecycle-apis#postbuildprops)
- [Color schemes in embedded SVG images](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme#embedded_elements)
