---
title: Live Preview
slug: "/Features/Live Preview"
description: Preview HTML and CSS in Phoenix Code, use the Live Preview toolbar, and open the JavaScript console in Chrome to see messages and errors from your page.
---
import React from 'react';
import TutorialIcon from '@site/src/components/TutorialIcon';
import VideoPlayer from '@site/src/components/Video/player';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import previewConsole from '@site/src/data/live-preview-console-video.json';

**Live Preview** shows your page as you edit its HTML and CSS in Phoenix Pro and Community (free). [Open your website folder](/docs/quick-start-project#open-folder) and select an HTML file. The preview normally opens automatically.

The preview can change before the file on your computer does. Choose **File → Save File** to keep your edit.

Building a [React app with Vite](/docs/Features/Live%20Preview/live-preview-settings#react)? Run it in the terminal and connect Live Preview. For Angular, Astro or another development server, [start with your project](/docs/Features/Live%20Preview/live-preview-settings#start-your-project).

If a script isn't working, [open the JavaScript console](#javascript-console) to check for errors.

## Show or hide Live Preview {#showing-or-hiding-live-preview}

To remove the preview window beside your code, click the <TutorialIcon name="preview" label="lightning bolt" /> at the top of the right toolbar. The editor expands into that space. Click the bolt again to bring the preview back.

If you opened the preview in a separate browser tab, close that tab. The lightning bolt controls the panel inside Phoenix Code.

![Live Preview Toggle](../images/livePreview/lp-bolt.png "Live Preview toggle button")

You can also choose **File → Live Preview** or press `Ctrl + Alt + L` on Windows/Linux or `Cmd + Option + L` on macOS.

To customize the keyboard shortcut, see the [Keyboard Shortcuts Guide](./keyboard-shortcuts).

![Live Preview toggle menu option](../images/livePreview/lp-menu.png "Live Preview toggle menu option")


## Understanding the Bolt Icon

The Live Preview bolt icon appears in different colors, each indicating a different status:

![Live Preview gray bolt icon](../images/livePreview/lp-gray-bolt.png "Live Preview gray bolt icon")

* **Gray bolt**: Live Preview is currently turned off.

![Live Preview half yellow bolt icon](../images/livePreview/lp-half-bolt.png "Live Preview half yellow bolt icon")

* **Half yellow bolt**: Live Preview is connecting.

![Live Preview full yellow bolt icon](../images/livePreview/lp-full-bolt.png "Live Preview full yellow bolt icon")

* **Full yellow bolt**: Live Preview is successfully connected. Changes will now appear in real-time.

![Live Preview pink bolt icon](../images/livePreview/lp-pink-bolt.png "Live Preview pink bolt icon")

* **Pink bolt**: There is a syntax error in your code. Live Preview is not updating because of that.

> You can also hover over the bolt icon to see a tooltip showing the current status.

<!-- @devansh - commenting this out for now because we are not shipping status overlays -->
<!-- ### Status Overlays

When there's a syntax error, the bolt icon turns pink and Phoenix Code also displays an overlay in Live Preview stating that there is an error.

![Live Preview syntax error overlay](../images/livePreview/lp-syntax-error-overlay.png "Live Preview syntax error overlay")

You can close this overlay by clicking the `×` icon and the overlay won't appear again.

Phoenix Code also displays a connecting overlay while Live Preview is establishing a connection.

![Live Preview connecting overlay](../images/livePreview/lp-connecting-overlay.png "Live Preview connecting overlay")
 -->

## Live Preview Toolbar

Phoenix Code provides various options in the Live Preview toolbar.

![Live Preview Toolbar](../images/livePreview/lp-toolbar.png "Live Preview toolbar")

> The browser icons and settings button are hidden by default and appear only on hover.

### Toolbar Options

![Live Preview left toolbar](../images/livePreview/lp-left.png "Reload, Design Mode, and the mode controls")

The left side of the toolbar groups three controls:

* **Reload Live Preview**: The leftmost icon is the reload icon. Clicking on it refreshes the Live Preview. It is useful when Live Preview gets out of sync with your code.

* **Design Mode**: The maximize icon after the reload button is for Design Mode. This mode hides the editor and expands the Live Preview to take over the full window, giving you more room to work on the page with [Edit Mode](../Pro%20Features/live-preview-edit) or [Phoenix Code AI](../Pro%20Features/ai-chat). Click the icon again to exit Design Mode.

* **Live Preview Modes**: The pen icon lets you quickly switch between [Edit Mode](../Pro%20Features/live-preview-edit) and Preview Mode. The pen lights up when Edit Mode is active. You can also press `F8` to toggle between these two modes.

  For more mode options, click the chevron next to the pen icon. This opens a dropdown where you can select from all available Live Preview modes:

  ![Live Preview mode dropdown](../images/livePreview/lp-mode.png "Live Preview mode dropdown")

  * In **Edit Mode** (Phoenix Pro), [edit text, insert elements or swap images](../Pro%20Features/live-preview-edit) directly on the page. Phoenix Code updates the source.
  * In **Preview Mode**, test links, hover effects and buttons. If a link opens a different page in the preview, select that page's file in **Files** to edit it.
  * In **Highlight Mode**, click an element to see its padding and margins and locate its HTML in the editor.

  Preview Mode and Highlight Mode are available in both editions.

  When Edit Mode is active, two extra options appear in the same dropdown:

  * **Inspect Element on Hover**: Highlights elements as you hover, instead of only on click. This option is enabled by default. [Learn more](../Pro%20Features/live-preview-edit#inspect-element-on-hover).
  * **Show Measurements**: Displays ruler lines from the edges of the selected element to the edges of the Live Preview, with labels showing the exact pixel positions. This option is disabled by default. [Learn more](../Pro%20Features/measurements).

  In the desktop app, the dropdown also has **Show Ask AI**, which shows or hides the Ask AI buttons in the preview. [Learn more](../Pro%20Features/ai-ask).

  <VideoPlayer
    src="https://docs-images.phcode.dev/website/videos/lp-edit-pro-dialog.mp4"
  />

![Live Preview center toolbar](../images/livePreview/lp-central.png "Live Preview pin, file name, and pop out")

The center section of the toolbar groups three controls for the currently previewed page:

* **Pin or Unpin Preview Page**: The pin icon on the left. Pin a file in Live Preview so it remains displayed even when you switch to other files. Click again to unpin.

* **File Name**: The label in the middle shows the name of the currently previewed file. Click it to open that file in the editor (if not already open).

* **Pop Out to New Window**: The arrow icon on the right. Opens Live Preview in your default browser. Use this to see the page in a full browser window or [check its JavaScript console](#javascript-console).


![Live Preview browsers](../images/livePreview/lp-browsers.png "Live Preview browsers")

* **Browser Icons**: Select a specific browser icon to open the page in that browser. This helps you see how your page looks across different browsers. The icons are hidden by default and only appear when you hover over the toolbar.

  > This option is available only in Desktop apps.


![Live Preview right toolbar](../images/livePreview/lp-right.png "Live Preview settings and device size")

The right end of the toolbar has two controls:

* **Live Preview Settings**: The gear icon on the left. Clicking it opens the Live Preview settings dialog. This icon is hidden by default and only appears when you hover over the toolbar. [Read more about Live Preview Settings](./Live%20Preview/live-preview-settings#accessing-live-preview-settings).

* **Device Preview** in **Phoenix Pro** lets you [choose a phone, tablet or desktop width](/docs/Pro%20Features/device-preview?edition=pro#phone-width). Click the device icon to cycle through sizes, or click the <TutorialIcon name="modes" label="down arrow" /> beside it to pick a device or a CSS breakpoint. In **Community (free)**, [drag the divider to check a narrow layout](/docs/Pro%20Features/device-preview?edition=community#drag-the-divider).


## Using Live Preview with HTML Files

1. Open the HTML file you want to preview.
2. Click the **Lightning Bolt** icon to open Live Preview (if it's closed).
3. Make changes to the HTML file and see them update in Live Preview in real-time.

> If changes don't appear, reload Live Preview and wait until the bolt icon turns full yellow.


## Show console messages and JavaScript errors in Live Preview {#javascript-console}

To see what your page prints with `console.log()`, open the **Console** in the browser tab that displays your page. The same console shows JavaScript errors when a button does nothing or a script stops. These steps work in **Phoenix Pro** and **Community (free)**.

If you're debugging a Phoenix Code extension, use [Phoenix Code Developer Tools](/api/debugging-extensions#phoenix-code-developer-tools) instead.

1. In Phoenix Code, open your HTML file. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right.
2. Click the <TutorialIcon name="popout" label="arrow pointing out of a square" /> beside the filename in the preview toolbar. This opens the preview in your browser. If Chrome isn't your default browser, the desktop app also lets you hover over the toolbar and choose the Chrome icon. If the new preview asks you to **Trust & Execute Preview**, choose it for a project you trust.

   [![The pop-out arrow just to the right of index.html and the orange lightning bolt on the far right of Live Preview.](/tutorials/media/live-preview-popout.png)](pathname:///tutorials/media/live-preview-popout.png)

3. With the **preview tab** active in Chrome, press **Ctrl+Shift+J** (Windows/Linux) or **Cmd+Option+J** (macOS). You can also open Chrome's **⋮** menu, choose **More tools → Developer tools**, then select **Console**.
4. Reload the preview tab and repeat the action that failed. Look for the first red error from your own file. Click the filename and line number on the right, such as `app.js:12`, to see where it happened. Make your fix in Phoenix Code, save, and try the action again.

To keep the Console **below the page**, open the **⋮** menu *inside DevTools*. In **Dock side**, choose **Dock to bottom** (the rectangle with a strip along its lower edge). To keep it visible while you edit, place that browser window beside Phoenix Code. [Chrome's docking guide](https://developer.chrome.com/docs/devtools/customize/placement)

### Why doesn't the console display my message? {#check-that-youre-seeing-your-pages-messages}

Make sure the Console belongs to the **preview tab**. If you use Phoenix Code in a browser, the editor and the page you opened with the pop-out arrow have separate consoles.

In your HTML file, add this line just before `</body>`:

```html
<script>console.log("Preview connected");</script>
```

Save in Phoenix Code and reload the preview tab. Clear the Console's **Filter** box. If there are lots of messages, type `Preview connected` into **Filter**. Look for your HTML filename on the right. The number after it tells you which line printed the message.

[![Chrome Console filtered to Preview connected, showing index.html at line 11 as the source.](/tutorials/media/live-preview-chrome-console.png)](pathname:///tutorials/media/live-preview-chrome-console.png)

Clear **Filter** again so you can see other errors. Remove the test line from your HTML and save.

<RecordedVideo video={previewConsole} showWatchLink />

## Live Preview Demonstrated

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/phcode.io-site/live_preview.mp4"
/>

