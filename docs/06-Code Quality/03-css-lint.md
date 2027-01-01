---
title: Check CSS for errors with the CSS linter
sidebar_label: CSS Linter
slug: "/Features/Problems Panel/css-lint"
description: Use the built-in CSS linter in Phoenix Code to find a misspelled property, jump to its line in the Problems panel and check your fix.
image: /tutorials/media/css-lint-warning.png
---

import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import video from '@site/src/data/css-lint-video.json';

Open a `.css` file and choose **View → Problems** to see CSS warnings. **Phoenix Pro** and **Community (free)** both include a CSS linter. It checks your code for mistakes such as a misspelled property name. You don’t need to install anything.

## Enable CSS linting on save {#enable-css-linting}

1. Click your CSS file, such as `styles.css`. Check that the bar at the bottom of the editor says **CSS**.
2. Open **View** at the top. If **Lint Files on Save** already has a checkmark, leave it on. If the checkmark is missing, click **Lint Files on Save**.
3. After editing, choose **File → Save File** (`Ctrl+S` on Windows and Linux or `Cmd+S` on Mac).
4. If **Problems** is hidden, choose **View → Problems**. Click a warning to jump to the line that needs attention.

## Fix “Unknown property” in the Problems panel {#unknown-property}

You can try this in a separate CSS file without changing your website. You don’t need an HTML page for this check.

1. [Open a project folder](/docs/quick-start-project#open-folder). Under **Files** on the left, right-click the empty space below the filenames and choose **New File**. On a Mac, you can hold **Control** while you click.
2. Type `check.css` and press **Enter** (**Return** on Mac). Paste the following example into the empty file and save it. The spelling mistake on line 2 is deliberate.

```css
h1 {
  colour: green;
}
```

In **Problems**, click **Unknown property: 'colour' (unknownProperties)**. Phoenix Code takes you to line 2. The word before the colon tells the browser what to change. CSS spells that property `color`, even if you normally write “colour”.

[![In check.css, the warning on line 2 points to the underlined word colour. The Problems panel shows Unknown property next to the same line number.](/tutorials/media/css-lint-warning.png)](pathname:///tutorials/media/css-lint-warning.png)

Delete the `u` so the line reads `color: green;`. Click the <TutorialIcon name="save" label="Save File button" /> to the left of the editor. The warning disappears and the panel says **No CSS problems found**.

<div style={{width: 'min(100%, 68vh)', maxWidth: video.width, marginInline: 'auto'}}>
  <RecordedVideo video={video} showWatchLink />
</div>

## Why don’t I see CSS warnings? {#missing-warnings}

- **Linting is disabled.** [Turn on Lint Files on Save](#enable-css-linting) and save your changes.
- **No linter available for Text.** Check the full filename. If you saved your CSS as `check.css.txt`, right-click it under **Files**, choose **Rename** and remove the final `.txt`. Press **Enter** and look for **CSS** in the bottom bar.
- **No linter available for CSS.** Phoenix Code skips files ending in `.min.css`. Open the original stylesheet, such as `styles.css`, to check it.
- **No CSS problems found, but the page looks wrong.** The linter checks the CSS file itself. [Check that the HTML page loads the right stylesheet](/docs/tutorials/link-css-to-html#why-is-my-css-still-not-working).
