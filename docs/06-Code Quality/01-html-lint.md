---
title: Check HTML for errors with the HTML linter
sidebar_label: HTML Validator
slug: "/Features/Problems Panel/html-lint"
description: Enable HTML linting on save in Phoenix Code, fix a duplicate ID in the Problems panel and find out why a file is treated as plain text.
image: /tutorials/media/html-lint-duplicate-id.png
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import video from '@site/src/data/html-lint-video.json';
import textFile from '@site/src/data/fix-html-linter-video.json';
import TutorialIcon from '@site/src/components/TutorialIcon';

Open your HTML file and choose **View → Problems**. The built-in **HTML Validator** checks the file when you save it and points to the line that needs attention. The steps are the same in **Phoenix Pro** and **Community (free)**.

If you see only the preview, click the <TutorialIcon name="restore" label="inward arrows" /> beside **Reload** to [leave Design Mode](/docs/design-mode). You should see your code and the **View** menu.

If you don't have an HTML file yet, [try the example](#try-it-with-a-duplicate-id). If you see **No linter available for Text**, [check the filename](#no-linter-for-text).

## Lint HTML when you save {#turn-on-html-linting}

Linting means checking your code for mistakes. If the panel says **Linting is disabled**, turn it on and save your file.

1. Open the `.html` file you want to check. Look for **HTML** in the bottom bar.
2. Open **View** in the top menu and look for **Lint Files on Save**. A checkmark means it’s on. If the checkmark is missing, click **Lint Files on Save**.
3. After editing your HTML, choose **File → Save File** (`Ctrl+S` on Windows or Linux, `Cmd+S` on macOS).
4. If the **Problems** panel is hidden, choose **View → Problems**. The panel opens below the editor. Click an error to jump to its line.

**No HTML problems found** means the check ran and found no errors.

## Try HTML validation with a duplicate ID {#try-it-with-a-duplicate-id}

An ID gives one element a unique name on the page. In this example, the heading and the paragraph both use `id="trail"`. They can look fine in Live Preview even though the ID is repeated.

1. [Open a project folder](/docs/quick-start-project#open-folder) in Phoenix Code. Choose [**File → New File**](/docs/file-management#new-file-tab).
2. Under **Files** on the left, type `lint-check.html` over the suggested name. If that name is taken, pick another ending in `.html`. Press **Enter** (**Return** on Mac).
3. Copy the example below. Back in Phoenix Code, click inside the code editor on your new file's tab.
4. If Phoenix Code filled in a starter page, select all its code with `Ctrl+A` on Windows or Linux, or `Cmd+A` on Mac. Do this only in the new practice file.

   [![The starter code is selected from the first line through the closing html tag, ready to replace.](/tutorials/media/html-starter-selected.png)](pathname:///tutorials/media/html-starter-selected.png)

5. Press `Ctrl+V` (`Cmd+V` on Mac) to paste. Check that [Lint Files on Save](#turn-on-html-linting) is on, then choose **File → Save File**.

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

The file should end with `</html>` on line 11. If you see a second `<!DOCTYPE html>` below it, select all the code in the practice file and paste the example again.

Choose **View → Problems** if the panel is hidden. Click **Duplicate ID "trail" (no-dup-id)**. Phoenix Code takes you to the paragraph on line 9.

<a href="/tutorials/media/html-lint-duplicate-id.png"><img src="/tutorials/media/html-lint-duplicate-id.png" loading="lazy" style={{height: 'auto'}} width="1096" height="404" alt='The heading and paragraph both use id="trail". The Problems panel flags the paragraph on line 9 with Duplicate ID "trail".' /></a>

Change the paragraph’s `id="trail"` to `id="walk"` and leave the heading as it is. Save again. The panel now says **No HTML problems found**.

<div style={{maxWidth: '27rem', marginInline: 'auto'}}>
  <RecordedVideo video={video} showWatchLink />
</div>

## Fix “No linter available for Text” {#no-linter-for-text}

Phoenix Code sees the open file as plain text. A file called `lint-check.txt` can contain HTML tags and still show **Text** in the bottom bar. Turning linting on again won’t change the file type.

[![The editor tab says lint-check.txt, the bottom bar says Text and the Problems panel reports No linter available for Text.](/tutorials/media/html-linter-text-warning.png)](pathname:///tutorials/media/html-linter-text-warning.png)

If this is an HTML page saved with the wrong extension, save your changes first. Leave ordinary text files alone.

1. In the project file list on the left, right-click the file and choose **Rename**.
2. Select the **whole filename**, including `.txt`, with `Ctrl+A` (`Cmd+A` on Mac). Type the name ending in `.html`, such as `lint-check.html`, and press **Enter**.
3. Check that the bottom bar says **HTML**. Open **View → Problems** if the panel closed. If you [enabled linting](#turn-on-html-linting), the [example above](#try-it-with-a-duplicate-id) now shows a duplicate ID on line 9.

<RecordedVideo video={textFile} showWatchLink />

## Advanced Use Cases

Phoenix Code uses [HTML-validate](https://html-validate.org/) to check your HTML. To change which rules it checks, save a file named `.htmlvalidate.json` in the top level of your project folder.

### Example `.htmlvalidate.json` config file for stricter HTML validation

To use the recommended rules, put this in `.htmlvalidate.json` and save the file.

```json
{
    "extends": ["html-validate:recommended"]
}
```

### Read more on supported configurations

- [Custom rules usage guide](https://html-validate.org/usage/index.html#configuration)
- [Choose a configuration preset](https://html-validate.org/rules/presets.html)

## FAQ

### Q: Why is my HTML Validator custom configuration not working?

Phoenix Code only supports plain JSON configuration file
[.htmlvalidate.json](https://html-validate.org/usage/index.html#configuration).
Other config files like `.htmlvalidate.js` and `.htmlvalidate.cjs` are not
supported.

### Q: How is HTML linting triggered in Phoenix Code?

With **View → Lint Files on Save** checked, saving the active HTML file runs the validator. Open **View → Problems** to see the results. The validator also supports HTM and XHTML files and HTML inside PHP, JSP, and ASP files.

For separate files, see [how to check CSS for errors](./03-css-lint.md) or [how to check JavaScript with ESLint](./02-ESLint.md).
