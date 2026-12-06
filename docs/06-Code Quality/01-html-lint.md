---
slug: "/Features/Problems Panel/html-lint"
description: Turn on HTML linting in Phoenix Code, see errors in the Problems panel, and fix a duplicate ID.
image: /tutorials/media/html-lint-duplicate-id.png
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import video from '@site/src/data/html-lint-video.json';

# HTML Validator

Phoenix Code can check your HTML for mistakes when you save. These steps work in Phoenix Pro and Community (free).

## Turn on HTML linting

1. Open the `.html` file you want to check.
2. Open **View** in the top menu and look for **Lint Files on Save**. A checkmark means it’s on. If the checkmark is missing, click **Lint Files on Save**.
3. After editing your HTML, choose **File → Save File** (`Ctrl+S` on Windows or Linux, `Cmd+S` on macOS).
4. If the **Problems** panel is hidden, choose **View → Problems**. The panel opens below the editor. Click an error to jump to its line.

## Try it with a duplicate ID

An ID names one element on a page. To see what happens when two elements share an ID, [create a new HTML file](/blog/how-to-create-an-html-file) in your project and name it `lint-check.html`. Paste this HTML and save the file.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Trail notes</title>
</head>
<body>
  <h1 id="trail">Trail notes</h1>
  <p id="trail">Forest walk</p>
</body>
</html>
```

In **Problems**, click **Duplicate ID "trail" (no-dup-id)**. Phoenix Code takes you to the paragraph on line 9.

<a href="/tutorials/media/html-lint-duplicate-id.png"><img src="/tutorials/media/html-lint-duplicate-id.png" loading="lazy" style={{height: 'auto'}} width="1096" height="404" alt='The heading and paragraph both use id="trail". The Problems panel flags the paragraph on line 9 with Duplicate ID "trail".' /></a>

Change the paragraph’s `id="trail"` to `id="walk"` and leave the heading as it is. Save again. The panel now says **No HTML problems found**.

<div style={{maxWidth: '27rem', marginInline: 'auto'}}>
  <RecordedVideo video={video} showWatchLink />
</div>

## Advanced Use Cases

Phoenix Code uses [HTML-validate](https://html-validate.org/) to check your HTML. To change which rules it checks, save a file named `.htmlvalidate.json` in the top level of your project folder.

### Example `.htmlvalidate.json` config file for stricter HTML validation.

To use the recommended rules, put this in `.htmlvalidate.json` and save the file.

```json
{
    "extends": ["html-validate:recommended"]
}
```

### Read more on supported configurations

-   [Custom rules usage guide](https://html-validate.org/usage/index.html#configuration)
-   [Choose a configuration preset](https://html-validate.org/rules/presets.html)

## FAQ

### Q: Why is my HTML Validator custom configuration not working?

Phoenix Code only supports plain JSON configuration file
[.htmlvalidate.json](https://html-validate.org/usage/index.html#configuration).
Other config files like `.htmlvalidate.js` and `.htmlvalidate.cjs` are not
supported.

### Q: How is HTML linting triggered in Phoenix Code?

With **View → Lint Files on Save** checked, saving the active HTML file runs the validator. Open **View → Problems** to see the results. The validator also supports HTM and XHTML files and HTML inside PHP, JSP, and ASP files. For a JavaScript file, see [JavaScript linting in Phoenix Code](./02-ESLint.md).
