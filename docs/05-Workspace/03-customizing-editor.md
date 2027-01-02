---
title: Change editor themes, fonts and zoom
slug: "/customizing-editor"
description: Make code easier to read in Phoenix Code. Change the editor font size, zoom in or out, reset zoom to 100% or switch between light and dark themes.
---

import React from 'react';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import editorFont from '@site/src/data/editor-font-video.json';
import editorTheme from '@site/src/data/editor-theme-video.json';
import sizing from '@site/src/data/editor-sizing-videos.json';
import indentGuides from '@site/src/data/indent-guides-video.json';

In **Phoenix Pro** and **Community (free)**, you can resize the text in the editor or [switch to a light or dark theme](#switching-the-theme) without changing your website.

## Make small text easier to read {#text-size}

- **File names and code are too small.** [Zoom in on the whole app](#zoom). The menus get bigger too.
- **Only the code is too small.** [Make the code bigger](#font-size) or [set an exact font size](#font). The file names stay the same size.
- **Long lines run off the screen after zooming in.** [Turn on Word Wrap](/docs/editing-text#word-wrap) to keep the larger text and read the whole line.
- **The text in Live Preview is too small.** To make it bigger for visitors, [resize the text on your website](/docs/tutorials/edit-text-fonts).

## Zoom in, zoom out or reset zoom to 100% {#zoom}

1. In the desktop app, click **View** above the editor. Point to **Zoom UI and Fonts**. A second menu opens.
2. Check the percentage beside **Zoom In**. The example below shows **110%**.
3. Click **Zoom In** to make the menus bigger. The file names and code grow with them. Click **Zoom Out** to make everything smaller. The new percentage appears briefly in the middle of the window.

[![The Zoom UI and Fonts menu shows 110% beside Zoom In, with Zoom Out directly below it.](/tutorials/media/zoom-ui-and-fonts.png)](pathname:///tutorials/media/zoom-ui-and-fonts.png)

**To get back to 100%**, choose **Zoom Out** if the number is above 100%, or **Zoom In** if it’s below. Repeat until you see **100%**. If the menus look right but the code still looks too big, [restore the editor font size](#font-size).

<RecordedVideo video={sizing.zoom} preload="none" showWatchLink />

### Zoom shortcuts

Hold **Ctrl** on Windows or Linux, or **Command** on Mac. Press the plus key (`+`) to zoom in or the minus key (`-`) to zoom out. If `+` shares a key with `=`, press that key without **Shift**.

In [Phoenix Code in a browser](https://web.phcode.dev/), choosing **Zoom In** or **Zoom Out** can open a message called **Use Keyboard Shortcuts to Zoom**. Click **OK**, then use the shortcut shown in the message.

## Change the editor theme {#themes}

To follow your computer’s light or dark appearance, choose **System Default** under **Current Theme**. To keep the same colors when your computer switches modes, choose a specific theme.

### Change the editor background color {#switching-the-theme}

1. Open a file so you can see how the colors look with your code.
2. Choose **View → Themes…** above the editor.
3. In **Current Theme**, select **Phoenix Dark Neo** for a dark background or **Phoenix Light Neo** for a light one. The editor previews the colors immediately.
4. Click **Done** to keep the theme or **Cancel** to go back.

[![Themes Settings with Phoenix Dark Neo selected under Current Theme and Done in the lower right corner.](/tutorials/media/editor-current-theme.png)](pathname:///tutorials/media/editor-current-theme.png)

Want more colors? Click **Get More...** beside **Current Theme** to open the **Themes** tab in Extension Manager. [Install and apply a new theme](/docs/extensions#themes), then return to **View → Themes…** whenever you want to switch back.

<RecordedVideo video={editorTheme} showWatchLink />

### Can I change the text cursor color? {#cursor-color}

The blinking line where you type is the **text cursor** (also called the **caret** or **insertion point**). Its color comes from the editor theme. **Themes Settings** has no separate cursor color picker.

If the cursor is hard to see, [switch themes](#switching-the-theme), click **Done**, then click inside a line of code. **Phoenix Dark Neo** uses a light cursor and **Phoenix Light Neo** uses a dark one.

In this example, the light line between the **k** and **s** in **walks** shows where the next letter will go.

[![A light text cursor between the k and s in Coastal walks on a dark editor background.](/tutorials/media/editor-dark-cursor.png)](pathname:///tutorials/media/editor-dark-cursor.png)

### Use Theme Scrollbars

Select **Use Theme Scrollbars** below **Current Theme** to use the theme’s scrollbar style. [See the checkbox in Themes Settings](../images/editingText/themes-settings-theme.png).

- **On** (default): scrollbars use colors from the active theme.
- **Off**: scrollbars use your operating system's default style.

## Change the editor font and font size {#font}

1. Open a file so you can check how the code looks.
2. Choose **View → Themes…** in the menu above the editor.
3. To make the code larger, replace the value in **Font Size** with `16px`. Include the `px`.
4. To change the typeface, enter an installed font in **Font Family**, for example `'Fira Code', monospace`. Leave this field alone if you only want larger text.
5. Click **Done** at the bottom right. Check the text in your open file.

<RecordedVideo video={editorFont} showWatchLink />

[![Themes Settings with Font Size set to 16px, Font Family set to Fira Code with a monospace fallback, and Done at the bottom right](../images/editingText/editor-font-done.png)](../images/editingText/editor-font-done.png)

The default size is `12px`. In **View → Themes…**, use `1px` to `72px` or `0.1em` to `7.2em` and click **Done**. Decimals such as `12.5px` also work.

### Font Family

In **View → Themes…**, enter one font name or a comma-separated list in **Font Family**, then click **Done**. Put single quotes around a name with spaces. Phoenix Code uses the first available font in the list.

```
'Fira Code', 'JetBrains Mono', monospace
```

**Still seeing the same font?** Check that the name matches the font installed on your computer. In the example, if neither Fira Code nor JetBrains Mono is installed, you'll see your system's default monospace font.

## Make just the code bigger or smaller {#font-size}

1. Under **Files**, double-click a file such as `index.html` or `styles.css`.
2. Click **View** and point to **Zoom UI and Fonts**.
3. Choose **Increase Font Size** or **Decrease Font Size**. The text in the editor changes size. The menus and file names stay the same.

To return to the default, choose **View → Zoom UI and Fonts → Restore Font Size**. This sets the editor text to `12px` and keeps your [app zoom](#zoom) unchanged. To return to a size you chose earlier, such as `16px`, [enter it in Themes](#font).

<RecordedVideo video={sizing.text} preload="none" showWatchLink />

### Why are the font size controls gray?

The three font commands need an open file. If **Files** is empty, [open a project folder](/docs/quick-start-project#open-folder). Double-click a text file, then open **View → Zoom UI and Fonts** again.

[![With no file open, Increase Font Size, Decrease Font Size and Restore Font Size are gray. Zoom In and Zoom Out are still available.](/tutorials/media/editor-font-disabled.png)](pathname:///tutorials/media/editor-font-disabled.png)

### Editor font size shortcuts

Hold **Ctrl** and **Shift** on Windows or Linux, or **Command** and **Shift** on Mac. Then press one key.

| To change the code size | Press |
| --- | --- |
| Increase font size | The plus key (`+`) |
| Decrease font size | The minus key (`-`) |
| Restore font size | The opening parenthesis key (`(`) |

For example, if `(` is above `9` on your keyboard, press `Ctrl+Shift+9` on Windows or Linux, or `Cmd+Shift+9` on Mac. If your keyboard layout differs, use the menu.

## Line Height

The **Line Height** feature lets you customize the vertical spacing between lines of text in the editor.

### Adjusting Line Height

To adjust line height:
1. Click on `View` in the menu bar.
2. Navigate to the `Themes...` option.
3. Use the Line Height slider to set a value between 1 and 3. The default is 1.5.  

![Line Height slider in Themes Settings](../images/editingText/themes-settings-line-height.png "Go to View > Themes... to adjust line height")

Adjustments apply instantly, updating the editor dynamically.

### Modifying Line Height via Preferences

You can also modify the line height by updating the `themes.editorLineHeight` property in the preferences file. [Click Here](./editing-text#editing-preferences) to read on how to edit the preferences.

## Scroll Sensitivity

**Scroll Sensitivity** sets a multiplier for mouse-wheel scroll speed in the editor. Increase it if scrolling feels too slow, decrease it if scrolling feels too fast.

### Adjusting Scroll Sensitivity

1. Click `View` in the menu bar.
2. Select `Themes...`.
3. Use the **Scroll Sensitivity** slider to set a value between `0.1` and `10`. The default is `1` (normal speed).

![Scroll Sensitivity slider in Themes Settings](../images/editingText/themes-settings-scroll-sensitivity.png "Go to View > Themes... to adjust scroll sensitivity")

The new value applies immediately.

### Modifying Scroll Sensitivity via Preferences

Set the `mouseWheelScrollSensitivity` property in the preferences file. Accepts any number from `0.1` to `10`. [Click Here](./editing-text#editing-preferences) to read on how to edit the preferences.

## Show or hide indent guide lines {#indent-guide-lines}

The faint vertical lines to the left of your code are **indent guides**. They help you see which lines belong together. In **Phoenix Pro** and **Community (free)**, hiding the guides leaves the code in your file exactly where it is.

To move the code itself, [use Tab or Shift+Tab](/docs/editing-text#indent-lines). To change how far it moves, see [Tabs and spaces](/docs/editing-text#auto-space-detection).

### Find the setting in the View menu {#enablingdisabling-indent-guide-lines}

1. Open a file with some lines indented. Look for a line that starts farther to the right than the one above it.
2. Click **View** above the editor. Find **Indent Guide Lines** just below **Rulers**.
3. If the option is checked, click it to hide the guides. If it’s unchecked, click it to show them.

[![In the View menu, Indent Guide Lines has a check mark. It sits just below Rulers and above Problems.](/tutorials/media/indent-guides-menu.png)](pathname:///tutorials/media/indent-guides-menu.png)

In the video, watch the space beside lines **3** and **4**. The two guides disappear and come back. The heading and paragraph stay in place.

<div style={{width: 'min(100%, 62vh)', maxWidth: indentGuides.width, marginInline: 'auto'}}>
  <RecordedVideo video={indentGuides} preload="none" showWatchLink />
</div>

**Still can’t see the guides?** If every line starts at the left edge, there’s no indentation to mark. [Create a new HTML file](/docs/file-management#new-file-tab) and paste this example, keeping the spaces at the start of each line. With the guides on, look just to the left of `<h1>` and `<p>`.

```html
<main>
    <section>
        <h1>Trail Club</h1>
        <p>Meet at 9</p>
    </section>
</main>
```

### Indent guide preferences {#editor-preferences-for-indent-guides}

If you use [the preferences file](/docs/editing-text#modifying-preferences), the **View** menu setting is called `editor.indentGuides`. Set it to `true` to show the guides or `false` to hide them.

To hide only the leftmost guide, leave the guides on and set `editor.indentHideFirst` to `true`. Save `phcode.json` and return to your HTML file. Set it back to `false` and save again to see the first guide.

## Editor Rulers

Add vertical column rulers to the editor to keep track of line lengths. By
default, a single ruler is set at the 120-character position.

### Enabling and Disabling Rulers

Toggle the visibility of rulers through the `View > Rulers` menu option.

<img src="https://github.com/phcode-dev/phoenix/assets/5336369/bb68fafa-395c-4da6-8aa2-a617918286ce" width="377" height="399" loading="lazy" alt="Rulers checked in the View menu" />

### Adding Multiple Rulers

To add multiple rulers, edit the preferences file. [Click Here](./editing-text#editing-preferences) to read on how to edit the preferences.

Add the following entries to the JSON configuration:

```js
{
    // existing json items
    "editor.rulers": [20, 40],
    "editor.rulerColors": ["green", "#f34d5a"],
}
```

The green ruler marks column 20 and the red ruler marks column 40.

<img src="https://github.com/phcode-dev/phoenix/assets/5336369/71b8b04c-d2ca-47b8-84bb-53cd0fb4593c" width="483" height="140" loading="lazy" alt="Green and red rulers at columns 20 and 40 in the preferences file" />

#### Configuration Options

1. `editor.rulers` : Specifies an array of column numbers where vertical rulers
   will appear.
1. `editor.rulerColors` : An optional array to set colors for each ruler,
   corresponding to the positions listed in `editor.rulers`.

#### Q: How do I add different rulers for each project?

To set up different rulers for individual projects, create a `.phcode.json` file
in the root directory of each project. Include the same ruler configurations as
shown in the example above.

## No-Distractions Mode
**No-Distractions Mode** helps you focus by minimizing visual clutter and hiding non-essential interface elements, creating a clean, minimalist editing environment.

### Activating No-Distractions Mode
#### **Using Editor Interface** :
Toggle between `No-Distractions` Mode and `Normal` Mode through `View > Menu` option.

![No Distractions Mode Image](../images/editingText/no-distractions.png "Click on View tab in menu bar and select No Distractions")

#### **Using Keyboard** :
Press `Shift + F11` to toggle between `No-Distractions` Mode and `Normal` Mode.
