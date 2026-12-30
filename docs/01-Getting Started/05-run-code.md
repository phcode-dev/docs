---
title: How to run code in Phoenix Code
sidebar_label: Run your code
slug: /run-code
description: Run HTML and JavaScript in Live Preview, run a JavaScript file with Node.js in the desktop Terminal, or find the steps for your Python file.
image: /tutorials/media/run-html-preview-mode.png
toc_max_heading_level: 2
---

import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import clips from '@site/src/data/run-code-videos.json';

**Looking for the Run button?** For a web page, open the HTML file and click the <TutorialIcon name="preview" label="lightning bolt" /> on the right if the preview is closed. For a program that prints a message, use the **Terminal** in the desktop app.

## Which file do you have?

Look at the end of the filename under **Files** on the left. The steps below work in **Phoenix Pro** and **Community (free)**.

| My file | Where to see the result |
| --- | --- |
| `index.html` or another `.html` file | [Open the page in Live Preview](#run-html). |
| `styles.css` or a `.js` file used by a web page | [Open the HTML file that uses it](#page-files). |
| A `.js` file written for Node.js | [Run it in the Terminal](#run-js). |
| A Python file ending in `.py` | [Run Python on Windows, Mac or Linux](/docs/tutorials/run-python). |

## How to run HTML in Live Preview {#run-html}

Already have a website? [Open its folder](/docs/quick-start-project#open-folder) and start at step 3. You can use the desktop app or [Phoenix Code in Chrome or Edge](https://web.phcode.dev/) on a computer.

1. [Download the practice button](pathname:///tutorials/arrow-button.zip). Find `arrow-button.zip` in **Downloads**. On Windows, right-click it and choose **Extract All…**. On Mac, double-click it. On Linux, right-click it and choose **Extract Here** or **Extract**.
2. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus" /> at the top left. Choose **Open Folder…** and select the extracted `arrow-button` folder.
3. In **Files**, double-click `index.html`. If the page doesn't appear beside the code, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If asked, choose **Trust & Execute Preview** only for a project you trust.
4. To use the page as a visitor, click the <TutorialIcon name="modes" label="small arrow beside the pen" /> at the top of Live Preview and choose **Preview Mode**.

[![The arrow beside the pen opens the menu with Preview Mode highlighted above the practice button.](/tutorials/media/run-html-preview-mode.png)](pathname:///tutorials/media/run-html-preview-mode.png)

Click the **green bar**. The yellow arrow moves and the text changes to **Arrow on the right**. That’s the JavaScript in `index.html` responding to your click. Click **Reload Page** (the circular arrow at the top left of Live Preview) to start again.

The recording starts with the practice folder open and Live Preview closed.

<RecordedVideo video={clips.html} preload="none" showWatchLink />

### How do I run JavaScript or CSS that belongs to a page? {#page-files}

Open the **HTML page**. It loads the files it links to. If you have a separate `script.js` file, [link it to your HTML page](/docs/tutorials/link-javascript-to-html) first.

In the practice project, `styles.css` draws the green bar and the code inside `<script>` in `index.html` moves the arrow. You can [add keyboard controls to this button](/docs/tutorials/javascript-arrow-keys#add-the-keys) next.

If your own page is missing a style or a click does nothing, [check the stylesheet and script paths](/blog/html-preview-missing-css-images-javascript). For a message printed by `console.log()` on a web page, [open the browser console](/docs/Features/Live%20Preview#javascript-console).

## How to run a JavaScript file with Node.js {#run-js}

Use this method for a script that runs outside a web page. You’ll need the [desktop app](/docs/intro) and [Node.js for Windows, macOS or Linux](/docs/tutorials/install-node-js). The **Terminal** is the panel where you type commands and read their output.

**Already have a script?** Save it, right-click its name under **Files** and choose **Open In → Integrated Terminal**. For a file called `app.js`, type `node app.js` and press **Enter**. Use your own filename. Put quotes around it if it contains spaces, as in `node "my script.js"`.

### Try your first script

1. [Open a project folder](/docs/quick-start-project#open-folder). You can reuse `arrow-button` from the example above. In **Files**, right-click the empty space below the filenames and choose **New File**. On a Mac you can hold **Control** while you click.
2. Type `hello.js` and press **Enter** (**Return** on Mac). In the empty file, enter this one line.

   ```js
   console.log("Hello, Phoenix!")
   ```

3. Click the <TutorialIcon name="save" label="Save File button" /> beside the editor.
4. Choose **View → Terminal**. Click beside the blinking cursor in the panel at the bottom. Type the following command and press **Enter**.

   ```sh
   node hello.js
   ```

You should see **Hello, Phoenix!** on the next line. To try a different message, change the words inside the quotes, save the file and run the command again.

[![The saved hello.js file above the Terminal, with Hello, Phoenix! printed below the node hello.js command.](/tutorials/media/run-node-output.png)](pathname:///tutorials/media/run-node-output.png)

The recording starts with Node.js installed and the practice folder open.

<RecordedVideo video={clips.node} preload="none" showWatchLink />

## If you don’t see the result {#troubleshooting}

- **Clicking selects part of the page.** Switch to [Preview Mode](#run-html) to try the button or follow a link.
- **The Terminal says it cannot find `hello.js`.** Right-click `hello.js` under **Files** and choose **Open In → Integrated Terminal**. This opens the file’s folder. Run `node hello.js` there.
- **`node` is not recognized or the command is missing.** [Check the Node.js installation](/docs/tutorials/install-node-js#help).
- **`document is not defined`.** If the code uses `document` to find a button or change text on a page, [open that page in Live Preview](#page-files). Node.js has no web page for that code to change.
