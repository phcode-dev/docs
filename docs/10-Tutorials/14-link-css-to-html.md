---
title: How to link CSS to HTML in Phoenix Code
sidebar_label: Link CSS to HTML
slug: /tutorials/link-css-to-html
description: Connect styles.css to index.html with a link tag, check the result in Live Preview and fix paths when your HTML and CSS are in different folders.
image: /tutorials/media/link-css-result.png
---

import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import linkCss from '@site/src/data/link-css-video.json';

To link a CSS file to an HTML page, put this line inside `<head>`, just above `</head>`. It works in **Phoenix Pro** and **Community (free)** when `styles.css` is in the same folder as your HTML file.

```html
<link rel="stylesheet" href="styles.css">
```

The browser reads `href` to find the file. The words `rel="stylesheet"` tell it to apply that file’s styles to this page.

Working with a `.scss` file? [Compile SCSS to CSS](/docs/tutorials/compile-scss-to-css) and link the generated `.css` file.

## 1. Open the practice page

1. [Download the Plant swap project](pathname:///tutorials/link-css.zip). Extract the ZIP. On Windows, right-click it and choose **Extract All**. On macOS, double-click it. On Linux, use **Extract** in your file manager.
2. Click the <TutorialIcon name="startProject" label="folder with a plus" /> at the top left of Phoenix Code. Choose **Open Folder…** and select the extracted `link-css` folder. You should see `index.html` and `styles.css` together in the file list.
3. Open `index.html`. Click the <TutorialIcon name="preview" label="lightning bolt" /> on the right if Live Preview is closed. If prompted for this practice folder, choose **Trust & Execute Preview**.

**Plant swap** appears in black on a white page. The design is already in `styles.css`. The page needs one line to load it.

[![The two files in Phoenix Code, a blank line above the closing head tag and the plain Plant swap invitation in Live Preview.](/tutorials/media/link-css-before.png)](pathname:///tutorials/media/link-css-before.png)

## 2. Add the stylesheet link {#add-the-link}

1. Copy the `<link>` line at the top of this guide.
2. In `index.html`, click the blank line between `</title>` and `</head>` (line 7 in the example). Paste the line there.
3. Click the <TutorialIcon name="save" label="Save File icon" /> beside the editor. You can also press **Ctrl+S** on Windows or Linux, or **Cmd+S** on macOS.

You should see a teal **Plant swap** heading on a cream card with a gold stripe. The words are the same. The stylesheet changed how they look.

<RecordedVideo video={linkCss} showWatchLink />

**Try a change.** Open `styles.css`. In the first rule, change `teal` to `navy` and save. Click `index.html` again. Only the heading should turn dark blue.

## Which path goes in href?

Start in the folder that contains the **HTML page**. Use forward slashes even on Windows.

| Where your files are | What to put in the link |
| --- | --- |
| `index.html` and `styles.css` are together | `href="styles.css"` |
| `index.html` is beside a folder called `css` that contains `styles.css` | `href="css/styles.css"` |
| `pages/about.html` needs `styles.css` from the folder above `pages` | `href="../styles.css"` |

If two pages share a stylesheet, include a link in **each** page. The path can be different on each one.

## Why is my CSS still not working?

- **The whole page looks plain.** Check the filename in the file list, including capitals and the final `s` in `styles.css`. Make sure the link uses `href` and the correct path from the table.
- **Only one element looks wrong.** If the card appears, the file loaded. Check which element your rule selects. In this example, `h1` selects the heading. A rule for `p` changes the paragraphs.
- **A symbol before the heading is missing.** Check the [`::before` rule](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::before). For example, `h1::before { content: "★ "; }` adds a star before the heading. Keep the two colons next to `h1` and put the star inside quotes. Keep important words in the HTML.
- **You pasted HTML into a separate viewer.** A link to a file on your computer needs that file too. Open the project folder in Phoenix Code or follow [the HTML Viewer guide](/blog/html-preview-missing-css-images-javascript).

Next, try [centering text and buttons](/docs/tutorials/center-text-and-buttons) or [linking two HTML pages](/docs/tutorials/link-pages).
