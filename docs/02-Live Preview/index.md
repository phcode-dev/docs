---
title: Live Preview
slug: "/Features/Live Preview"
description: Preview HTML and CSS in Phoenix Code, use the Live Preview toolbar, and open the JavaScript console in Chrome to see messages and errors from your page.
---
import React from 'react';
import TutorialIcon from '@site/src/components/TutorialIcon';
import VideoPlayer from '@site/src/components/Video/player';

The **Live Preview** feature in **Phoenix Code** provides instant feedback on changes made to **HTML** and **CSS** files, letting you see your edits in real-time.

> For HTML files, Live Preview is enabled by default. For other file types, you might need to do some manual setup.


## Showing or Hiding Live Preview

To show or hide Live Preview, click the **Lightning Bolt** icon at the top of the right toolbar.

![Live Preview Toggle](../images/livePreview/lp-bolt.png "Live Preview toggle button")
> This button toggles the visibility of the Live Preview panel.

Alternatively, toggle from `File > Live Preview` or use the keyboard shortcut (default: `Ctrl + Alt + L` on Windows/Linux, `Cmd + Alt + L` on macOS).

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

  - **Preview Mode**: View-only. The page behaves like a normal browser but still updates as you edit code. All interactions with the page (clicks, hovers, etc.) are disabled.
  - **Highlight Mode**: Click any element to see its paddings and margins. Phoenix Code also jumps to that element in your source code so you can start editing right away.
  - **Edit Mode**: Edit elements directly in the preview. Insert elements, change text, drag elements, swap images, and more. Phoenix Code updates your source code automatically. [Learn more](../Pro%20Features/live-preview-edit).

  When Edit Mode is active, two extra options appear in the same dropdown:

  - **Inspect Element on Hover**: Highlights elements as you hover, instead of only on click. This option is enabled by default. [Learn more](../Pro%20Features/live-preview-edit#inspect-element-on-hover).
  - **Show Measurements**: Displays ruler lines from the edges of the selected element to the edges of the Live Preview, with labels showing the exact pixel positions. This option is disabled by default. [Learn more](../Pro%20Features/measurements).

  In the desktop app, the dropdown also has **Show Ask AI**, which shows or hides the Ask AI buttons in the preview. [Learn more](../Pro%20Features/ai-ask).

  <VideoPlayer
    src="https://docs-images.phcode.dev/website/videos/lp-edit-pro-dialog.mp4"
  />

  :::note
  Edit Mode is a Phoenix Pro feature.
  :::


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

* **Device Preview**: Resize the Live Preview to common phone, tablet, and desktop widths, or snap to your CSS breakpoints. Click the icon to cycle through sizes, or click the chevron for the full list. See [Device Preview](../Pro%20Features/device-preview) for more.

  <VideoPlayer
    src="https://docs-images.phcode.dev/website/videos/device-size-pro-dialog.mp4"
  />

  :::note
  Device Preview is a Phoenix Pro feature.
  :::


## Using Live Preview with HTML Files

1. Open the HTML file you want to preview.
2. Click the **Lightning Bolt** icon to open Live Preview (if it's closed).
3. Make changes to the HTML file and see them update in Live Preview in real-time.

> If changes don't appear, reload Live Preview and wait until the bolt icon turns full yellow.


## See JavaScript errors in Live Preview {#javascript-console}

When a button does nothing or a script stops halfway through, open the **Console** for the page you're previewing. These steps work in **Phoenix Pro** and **Community (free)**.

1. In Phoenix Code, open your HTML file. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right.
2. Click the <TutorialIcon name="popout" label="arrow pointing out of a square" /> beside the filename in the preview toolbar. This opens the preview in your browser. If Chrome isn't your default browser, the desktop app also lets you hover over the toolbar and choose the Chrome icon. If the new preview asks you to **Trust & Execute Preview**, choose it for a project you trust.
3. With the **preview tab** active in Chrome, press **Ctrl+Shift+J** (Windows/Linux) or **Cmd+Option+J** (macOS). You can also open Chrome's **⋮** menu, choose **More tools → Developer tools**, then select **Console**.
4. Reload the preview tab and repeat the action that failed. Look for the first red error from your own file. Click the filename and line number on the right, such as `app.js:12`, to see where it happened. Make your fix in Phoenix Code, save, and try the action again.

To keep the Console **below the page**, open the **⋮** menu *inside DevTools*. In **Dock side**, choose **Dock to bottom** (the rectangle with a strip along its lower edge). To keep it visible while you edit, place that browser window beside Phoenix Code. [Chrome's docking guide](https://developer.chrome.com/docs/devtools/customize/placement)

### Check that you're seeing your page's messages

In your HTML file, add this line just before `</body>`:

```html
<script>console.log("Preview connected");</script>
```

Save in Phoenix Code and reload the preview tab. You should see **Preview connected** in the Console. If there are several messages, type `Preview connected` in the Console's **Filter** box. Clear the filter when you want to see errors again. You can remove the test line after checking.

[![Chrome Console docked below the Trail Notes preview, showing Preview connected and its source in index.html](/tutorials/media/live-preview-chrome-console.png)](/tutorials/media/live-preview-chrome-console.png)


## Live Preview Demonstrated

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/phcode.io-site/live_preview.mp4"
/>

