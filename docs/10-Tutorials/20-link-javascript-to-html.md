---
title: How to link JavaScript to HTML in Phoenix Code
sidebar_label: Link JavaScript to HTML
slug: /tutorials/link-javascript-to-html
description: Connect script.js to index.html with a script tag. Light up a lighthouse in Live Preview, then check the file path if your button does nothing.
image: /tutorials/media/link-js-result.png
---

import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import video from '@site/src/data/link-js-video.json';

Use a `<script>` tag to connect HTML and JavaScript (JS). In this project, `index.html` puts a button on the page. The JavaScript file, `script.js`, listens for a click and switches the lighthouse on or off. The steps are the same in **Phoenix Pro** and **Community (free)**.

## 1. Copy the script tag {#script-tag}

If `index.html` and `script.js` are in the same folder, put this line in `index.html` just above `</head>`.

<div className="wrap-code">

```html
  <script src="script.js" defer></script>
```

</div>

`src` tells the browser where to find the file. [`defer`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script#defer) tells it to wait until it has read the HTML before running the script. That way, the button exists when the script looks for it.

**Try the finished page.** Click **Turn on the light** below. A yellow beam should appear over the water. Click again to turn it off.

<iframe
  src="/tutorials/link-js/finished.html"
  title="Try the lighthouse button with JavaScript connected"
  style={{display: 'block', width: '100%', maxWidth: '480px', aspectRatio: '480 / 284', margin: '1rem auto', border: 0}}
/>

## 2. Open the lighthouse project

Already have both files? [Check the path to your script](#script-path), then [add the script tag](#add-the-script).

<a className="button button--primary margin-bottom--md" style={{color: 'var(--ifm-color-black)', paddingBlock: '0.7rem', whiteSpace: 'normal'}} href="/tutorials/link-js.zip" download="link-js.zip">Download lighthouse project (.zip)</a>

1. Find `link-js.zip` in **Downloads**. On Windows, right-click it and choose **Extract All…**. On Mac, double-click it. On Linux, right-click it and choose **Extract Here** or **Extract**.
2. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus" /> at the top left. Choose **Open Folder…** and select the extracted `link-js` folder containing `index.html` and `script.js`.
3. Under **Files**, double-click `index.html`. Keep `finished.html` for comparison. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If asked, choose **Trust & Execute Preview** only for a project you trust.
4. At the top of Live Preview, click the <TutorialIcon name="modes" label="small arrow beside the pen" /> and choose **Preview Mode**. Click **Turn on the light**.

The light stays off. The button is there, but the page hasn’t loaded `script.js` yet.

## 3. Put the script tag in index.html {#add-the-script}

1. In `index.html`, click the blank line just above `</head>` (line 8 in the project). If you’re using your own page, add a blank line there first.
2. Paste the [script tag](#script-tag) with **Ctrl+V** on Windows or Linux, or **Cmd+V** on Mac. If your file has a different name, replace `script.js` with its [path](#script-path).
3. Click the <TutorialIcon name="save" label="Save File icon" /> to the left of the editor. Click **Reload Page** (the circular arrow at the top left of Live Preview).
4. Click **Turn on the light** again. Look for the yellow beam and the new button text, **Turn off the light**.

[![The script tag on line 8 of index.html and the yellow beam shining from the lighthouse in Live Preview.](/tutorials/media/link-js-result.png)](pathname:///tutorials/media/link-js-result.png)

The recording starts with `index.html` open beside Live Preview and the script tag copied.

<RecordedVideo video={video} preload="none" showWatchLink />

## Which file path goes in src? {#script-path}

Start in the folder containing the **HTML page**. Use forward slashes, even on Windows.

| Where you saved the files | What to use in the script tag |
| --- | --- |
| `index.html` and `script.js` together | `src="script.js"` |
| `index.html` beside a folder named `js` containing `script.js` | `src="js/script.js"` |
| `pages/about.html` with `script.js` one folder above `pages` | `src="../script.js"` |

Each HTML page that uses the file needs its own script tag. If a page already loads the file, edit the existing `src` instead of adding a second tag. Keep the closing `</script>` even when the JavaScript is in a separate file.

## Why is my JavaScript not working in HTML?

- **Clicking selects the button.** Switch to **Preview Mode** to use it as a visitor.
- **I added the tag to my own page. Where’s the button?** The tag loads an existing JavaScript file. To see where the button comes from, open the practice project’s `index.html` and find the `<button>` line. In `script.js`, `document.querySelector("button")` finds the first button on the page.
- **The button does nothing.** Check the filename of the external JavaScript file, including capital letters and the `.js` ending. Use `src` for your script. The `href` on the line above it belongs to the [CSS stylesheet](/docs/tutorials/link-css-to-html).
- **Still stuck?** [Open the browser console](/docs/Features/Live%20Preview#javascript-console) and reload. A `404` for the script means the browser couldn’t find it at that address. If an error names a line inside `script.js`, the browser found the file. Check that line first.

The lighthouse runs in the browser. For a standalone program that prints a message in the Terminal, follow [Run a JavaScript file with Node.js](/docs/run-code#run-js).
