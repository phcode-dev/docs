---
title: Move an arrow inside a button with JavaScript
sidebar_label: Use the arrow keys
slug: /tutorials/javascript-arrow-keys
description: Make a button respond to the left and right arrow keys with JavaScript. Try the working example, then add the keyboard controls in Phoenix Code.
image: /tutorials/media/arrow-button.png
---

import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import arrowVideo from '@site/src/data/arrow-button-video.json';

**Try the finished button.** Click the green bar once. The yellow circle moves to the right. Press **← Left Arrow**, then **→ Right Arrow** on your keyboard. The button stays in place while the arrow inside it moves.

<iframe
  src="/tutorials/arrow-button/finished.html"
  title="Move the arrow with a click, a tap or the left and right arrow keys"
  style={{display: 'block', width: '100%', maxWidth: '32rem', height: '17rem', margin: '1rem auto', border: 0, borderRadius: '1rem'}}
/>

On a phone, tap the bar to switch sides. With a keyboard, you can also press **Tab** until the button has an orange outline, then use the arrow keys.

You’ll start with a button that already responds to clicks and taps. Four lines of JavaScript will make the arrow keys work too. The steps are the same in **Phoenix Pro** and **Community (free)**.

## 1. Open the practice button

1. [Download the arrow-button project](pathname:///tutorials/arrow-button.zip). Look for `arrow-button.zip` in **Downloads**. On Windows, right-click it and choose **Extract All**. On macOS, double-click it. On Linux, right-click it and choose **Extract Here** or **Extract**.
2. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus sign" /> at the top left. Choose **Open Folder…** and select the extracted `arrow-button` folder containing `index.html`, `styles.css` and `finished.html`.
3. Double-click **index.html** in **Files** on the left. Keep **finished.html** for comparison. If you can’t see the button beside the code, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right to open **Live Preview**. If asked about this practice project, choose **Trust & Execute Preview**.
4. At the top of Live Preview, click the <TutorialIcon name="modes" label="small down arrow beside the pen" /> and choose **Preview Mode**. This lets you use the button as a visitor would.

[![The menu beside the pen in Live Preview, with Preview Mode highlighted above Highlight Mode and Edit Mode.](/tutorials/media/arrow-button-preview.png)](pathname:///tutorials/media/arrow-button-preview.png)

Click the green bar once. The text changes to **Arrow on the right**. Press **Left Arrow**. It stays on the right because the page only listens for clicks so far.

## 2. Add the arrow keys {#add-the-keys}

Move the pointer over the code below. Click **Copy** (two overlapping pages) in the top right to copy all four lines.

```js
button.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") move("right");
  if (event.key === "ArrowLeft") move("left");
});
```

1. In **index.html**, scroll to the bottom. Find `// Add keyboard controls here` just above `</script>`. The two slashes mark a note in the code.
2. Drag from the first slash to the end of `here` to select the whole note. Leave `</script>` in place.

   [![Line 33 in index.html with only the comment selected, between the click handler and the closing script tag.](/tutorials/media/arrow-button-insert.png)](pathname:///tutorials/media/arrow-button-insert.png)

3. Paste over the selection with **Ctrl+V** on Windows or Linux, or **Cmd+V** on macOS.
4. Click the <TutorialIcon name="save" label="Save File icon" /> beside the editor. You can also press **Ctrl+S** on Windows or Linux, or **Cmd+S** on macOS.
5. Click **↻ Reload Page** at the top left of Live Preview to run the updated script. The arrow starts on the left again.

<RecordedVideo video={arrowVideo} showWatchLink />

## 3. Test the button

Click the green bar once. The orange outline means the button has **focus**. It now receives the keys you press.

- Press **← Left Arrow**. The arrow moves left and the text reads **Arrow on the left**.
- Press **→ Right Arrow**. The arrow moves right and the text reads **Arrow on the right**.
- Press **Enter** or the **Space** bar. The button still switches sides just as it does when you click it.

## How does the arrow move?

`button.addEventListener("keydown", …)` tells the button to listen for a key press. JavaScript puts the name of that key in `event.key`. The two `if` lines check for the exact names `ArrowRight` and `ArrowLeft`.

The practice file already has a [function](/docs/tutorials/javascript-functions) called `move`. Calling `move("right")` changes the button’s `data-side` value to `right` and updates the text below it.

Open **styles.css** and find `button[data-side="right"] span`. This CSS selector picks out the `<span>` that holds the arrow when the button is set to `right`. The `left` property controls how far the arrow moves from the left edge. When you press **Left Arrow**, the selector stops matching and the arrow returns to its starting point.

## Why do the arrow keys move the text cursor?

The editor still has focus. Click the green bar in **Preview Mode** and look for the orange outline. If a toolbar appears over the button, check the menu beside the pen again.

If clicking works but the keys do nothing, check the capital letters in `ArrowLeft` and `ArrowRight`. Save and reload. You can open **finished.html** in the same folder to compare the last few lines with yours.
