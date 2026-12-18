---
title: Editing Text
slug: "/editing-text"
description: Jump to a line and column in Phoenix Code, edit with multiple cursors, switch off overwrite mode and choose tabs or spaces for indentation.
---

import React from 'react';
import VideoPlayer from '@site/src/components/Video/player';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import goToLine from '@site/src/data/go-to-line-video.json';

Use [Go to Line](#go-to-line) to find the code an error message points to. To type in several places at once, use [multiple cursors](#multi-cursor). To change what the **Tab** key inserts, see [Tabs and spaces](#auto-space-detection).

## Go to a line number or column {#go-to-line}

If an error points to `index.html:20:9`, open **index.html** and jump to **line 20, column 9**. **Go to Line** works in the current file in both Phoenix Pro and Community (free).

1. Click the filename in the sidebar. Check the name on the active editor tab.
2. Choose **Navigate → Go to Line**. A field opens above the code with a colon already in it.
3. Type `20` after the colon. When the field reads `:20`, the editor highlights line 20.
4. If you also have a column number, add `:9` so the field reads `:20:9`. Press **Enter** to put the cursor there. With just `:20`, the cursor goes to the start of the line.

**Try it with the video.** [Download the practice website](/tutorials/first-website.zip), extract the ZIP and use [Open Folder](/docs/quick-start-project#open-folder) to open `first-website`. In `index.html`, `:20:9` puts the cursor just before the **A** in **A little time outside.**

<RecordedVideo video={goToLine} showWatchLink />

**Keyboard shortcut.** In the desktop app, press `Ctrl+G` on Windows or Linux, or `Cmd+L` on macOS. If your shortcut differs, check the keys beside **Go to Line** in the **Navigate** menu.

To cancel a jump, press **Esc** while the field is open. If you can't see the numbers beside your code, turn on **View → Line Numbers**.

## Multi Cursor
Using **Multi-Cursor**, you can place multiple cursors in different locations, allowing you to edit text simultaneously. This feature is especially useful for making quick, consistent changes across multiple lines or sections of a file.

### Creating multiple cursors 
#### **Using Mouse** : 
Hold the `Alt` key on Windows/Linux (`Option` key on macOS) and `Click` on the desired locations to place additional cursors. To quickly place cursors across multiple lines, drag the mouse while holding the same key.
<VideoPlayer 
  src="https://docs-images.phcode.dev/videos/editing-text/multi_cursor.mp4"
  winLinuxTitle="Multi Cursors: Alt + Click"
  macTitle="Multi Cursors: Option + Click"
/>

#### **Using Keyboard** :
If you want the cursor to be placed in the line above, use `Alt + Shift + Up Arrow` on Windows/Linux and `Option + Shift + Up Arrow` on MacOS.
If you want the cursor to be placed in the line below, use `Alt + Shift + Down Arrow` on Windows/Linux and `Option + Shift + Down Arrow` on MacOS. 

### Switching back to single cursor
To revert back to a single cursor, just press the `Esc` key.

## Quick Docs
**Quick Docs** provides immediate access to documentation for code elements directly within the editor.

### Accessing Quick Docs
1. Right click on the element you want details about.
2. A context menu will appear, click on **Quick Docs** or simply press `F1` to bring up Quick Docs directly.

![Quick Docs Image](../images/editingText/quick-docs.png "Right click on the element and select Quick Docs option")

## Auto Rename Tag
The **Auto Rename Tag** feature updates matching tags automatically when you rename one. It works with HTML, XHTML, HTM, XML, SVG, PHP, and JSP files.

### How It Works
When you rename an opening or closing tag, the corresponding tag updates instantly.

<VideoPlayer 
  src="https://docs-images.phcode.dev/videos/editing-text/auto-rename-tag.mp4"
/>

### Enabling/Disabling Auto Rename Tag feature
#### Toggle the Feature
To enable or disable the **Auto Rename Tag** feature, go to `Edit` > `Auto Rename HTML Tags`.

![Auto Rename Tag Disable Image](../images/editingText/auto-rename-tag.png "Click on Edit & toggle Auto Rename HTML Tags option")

*The **Auto Rename HTML Tags** feature is enabled by default.*

#### Temporary Disabling
To temporarily disable tag synchronization for the current tag:
Press `ESC`.

To re-enable synchronization:
Move your cursor out of the tag and then back into the tag.

<VideoPlayer 
  src="https://docs-images.phcode.dev/videos/editing-text/auto-rename-temp-disable.mp4"
/>

## Insert and Overwrite Mode
Users can toggle between **Insert Mode** and **Overwrite Mode** for different text input behaviors.

*Insert Mode is enabled by default when you begin typing in a file.*

### Understanding Insert Mode
When in **Insert Mode**, any text you type is inserted at the current cursor position, pushing the existing text to the right.

<VideoPlayer 
  src="https://docs-images.phcode.dev/videos/editing-text/insert-mode-video.mp4"
/>

### Understanding Overwrite Mode
**Overwrite Mode** replaces the existing text at the cursor position with the new text you type. Instead of pushing text to the right, it overwrites the characters directly under the cursor.

<VideoPlayer 
  src="https://docs-images.phcode.dev/videos/editing-text/overwrite-mode-video.mp4"
/>


### Toggle between Insert Mode & Overwrite Mode

#### **Using Editor Interface**
Click on the `INS(OVR)` button on the status bar to toggle between Insert Mode and Overwrite Mode. `INS` represents Insert Mode. `OVR` represents Overwrite Mode.

![Insert/Overwrite Mode Image](../images/editingText/toggle-ins-ovr.png "Click on INS/OVR button on status bar to toggle between Insert and Overwrite Mode")

#### **Using Keyboard**
Press the `Ins` or the Insert key to toggle between Insert Mode and Overwrite Mode.

## Tabs and spaces {#auto-space-detection}

In **Phoenix Pro** and **Community (free)**, open a file and look at the bottom right of the code editor. The status bar tells you what pressing **Tab** will insert at the start of a line.

### Use four spaces for Python {#toggle-between-auto-mode--fixed-mode}

1. Open your `.py` file. If the status bar says **Auto**, click it once to switch to **Fixed**. If it already says **Fixed**, leave it there.
2. Look at the label beside the number. If it says **Tab Size**, click the words **Tab Size** once. The label changes to **Spaces**.
3. Click the **number** beside **Spaces**, type `4`, and press **Enter**.
4. Check for **Spaces: 4 Fixed**. Put the cursor at the start of an empty line and press **Tab** once to insert four spaces.

[![The editor status bar reads Python and Spaces: 4 Fixed](/tutorials/media/python-indent-spaces.png)](pathname:///tutorials/media/python-indent-spaces.png)

[Python's style guide](https://peps.python.org/pep-0008/#indentation) recommends four spaces per level. Changing this setting leaves existing lines untouched. If Python reports `TabError`, [fix the indentation on the affected lines](#python-tab-error).

### Insert a tab character instead {#tab-characters}

If your project uses tabs, switch to **Fixed**, then click **Spaces** so it reads **Tab Size**. Click the number, enter the width you want, and press **Enter**.

[![The editor status bar reads Python and Tab Size: 4 Fixed](/tutorials/media/python-indent-tabs.png)](pathname:///tutorials/media/python-indent-tabs.png)

With **Tab Size: 4**, pressing **Tab** at the start of a line inserts one tab character. The number controls how wide it looks.

### Fix a Python TabError {#python-tab-error}

If Python reports **inconsistent use of tabs and spaces in indentation**, two lines can look aligned but start with different characters.

1. Check how the rest of the block is indented. In the bottom-right status bar, [set **Spaces: 4 Fixed**](/docs/editing-text#toggle-between-auto-mode--fixed-mode) or, if the project uses tabs, [switch to **Tab Size**](/docs/editing-text#tab-characters).
2. Go to the line in the error message. Delete just the spaces and tabs before the first character. Press **Tab** once for each level of indentation. Repeat for any other lines in the block that mix the two styles.
3. Save the file and [run it again](/docs/tutorials/run-python#4-run-your-program). Check that the error is gone and that the statements run in the intended block.

Fix the indentation before using **Beautify Code**. The [Python formatter](/docs/Features/python-code-intelligence#formatting-with-ruff) can stop at a syntax error, and its default settings can turn tabs back into spaces.

### Follow each file's indentation {#automatic-and-fixed-modes}

Click **Fixed** to return to **Auto**. Phoenix Code checks the indentation in the current file. Use **Auto** when switching between projects that use different styles. **Fixed** keeps your chosen settings across files, so switch back when you're finished.

In the German interface, the indentation (*Einzug*) controls are **Leerzeichen** (spaces), **Tab-Schrittweite** (tab size), and **Fest** (fixed).

### Reformat existing lines {#quick-tips}

For a supported file such as HTML or CSS, right-click in the editor and choose [Beautify Code](/docs/Features/beautify-code#modifying-indentation-with-beautify-code). Review the changes before saving, since formatting can also change line breaks and spacing elsewhere in the file.

<VideoPlayer 
  src="https://docs-images.phcode.dev/videos/editing-text/beautify_format.mp4"
  winLinuxTitle="Beautify Code: Ctrl + B"
  macTitle="Beautify Code: Cmd + B"
/>

## Editing Preferences
You can personalize Phoenix to suit your workflow by adjusting the preferences.

### Open the Preferences File:
![Open Preferences File Image](../images/editingText/preferences.png "Click on File and then click on Open Preferences File")
To modify the preferences, go to `File` > `Open Preferences File`.

### Understanding the Preferences Layout
Once selected, two files will appear side by side:
* defaultPreferences.json (on the left) :- This file is a read-only file containing the default settings.
* phcode.json (on the right) :- This file is editable and used for any custom preferences you wish to apply.

### Modifying Preferences
![Modify Preferences Image](../images/editingText/modify-preferences.png "Modify phcode.json file to update the preferences settings")
To change a preference, simply write the desired configuration and values in the **phcode.json** and save the file. These custom settings will automatically override the corresponding values in the default preferences.

