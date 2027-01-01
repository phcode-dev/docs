---
title: Editing Text
slug: "/editing-text"
description: Jump to a line, turn Word Wrap on or off, comment out HTML, use multiple cursors, change indentation and edit your Phoenix Code preferences.
---

import React from 'react';
import VideoPlayer from '@site/src/components/Video/player';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import comment from '@site/src/data/comment-html-video.json';
import TutorialIcon from '@site/src/components/TutorialIcon';
import goToLine from '@site/src/data/go-to-line-video.json';
import wordWrap from '@site/src/data/word-wrap-video.json';
import preferences from '@site/src/data/edit-preferences-video.json';
import pythonIndent from '@site/src/data/python-indentation-videos.json';

Use [Go to Line](#go-to-line) to find the code an error message points to. To type in several places at once, use [multiple cursors](#multi-cursor). To change what the **Tab** key inserts, see [Tabs and spaces](#auto-space-detection).

If a line runs off the screen, [turn on Word Wrap](#word-wrap). To change a setting in `phcode.json`, [open the editor preferences](#open-the-preferences-file).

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

## Stop scrolling sideways with Word Wrap {#word-wrap}

If your code scrolls sideways, choose **View → Word Wrap** in **Phoenix Pro** or **Community (free)**. Long lines fit in the editor without adding line breaks to your file.

**Is the page cut off in Live Preview?** Word Wrap only changes how you see the code. [Check whether a box is wider than the page](/blog/test-website-on-different-screen-sizes#sideways-scrolling).

1. Open a file and find a line that runs past the right edge of the editor.
2. Click **View** above the code. If you see **three horizontal lines** instead, click them and point to **View**.
3. Click **Word Wrap** just below **Line Numbers**. The rest of the line continues on the row below.

**To turn off Word Wrap**, choose **View → Word Wrap** again. A check mark beside **Word Wrap** means it’s on.

To try the video example, [open the Trail Notes practice website](/docs/quick-start-project#practice-site). Under **Files**, double-click `about.html` and look at line **21**. If the whole paragraph already fits, make the window narrower.

<div style={{width: 'min(100%, 61vh)', maxWidth: wordWrap.width, marginInline: 'auto'}}>
  <RecordedVideo video={wordWrap} preload="none" showWatchLink />
</div>

**Did the file gain extra lines?** Check the numbers on the left. Here, line **21** takes up three rows, and **22** still starts with the next heading. Only the first row of a wrapped line has a number.

[![Line 21 in about.html shows the whole Trail Notes paragraph across three rows. Line 22 starts with the heading Make it yours.](/tutorials/media/word-wrap-lines.png)](pathname:///tutorials/media/word-wrap-lines.png)

## Comment out a line of HTML {#comment-out-code}

A comment lets you hide part of a page while keeping the code. Try it in the code editor in **Phoenix Pro** or **Community (free)**.

1. [Open the Lake session practice page](/docs/tutorials/add-video-and-audio#1-open-the-practice-page) and leave the two headings in place. In `index.html`, click anywhere on the line with `Listen to the chimes`.
2. Choose **Edit → Toggle Line Comment**. The line turns gray in the light theme, and the heading disappears from Live Preview. The browser skips the text between `<!--` and `-->`.
3. To bring the heading back, click the same line and choose **Edit → Toggle Line Comment** again. Check that both headings appear, then click <TutorialIcon name="save" label="Save File" />.

[![An HTML comment surrounds the second heading on line 13. Only Watch the sunset remains below Lake session in the preview.](/tutorials/media/comment-result.png)](pathname:///tutorials/media/comment-result.png)

<RecordedVideo video={comment} showWatchLink />

Comments are visible to anyone who reads the page source. Keep private information out of them.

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

If you already see `TabError` when you run Python, [find the hidden tab in your file](#python-tab-error). Changing the setting leaves existing lines untouched.

### Use four spaces for Python {#toggle-between-auto-mode--fixed-mode}

1. Open your `.py` file. If the status bar says **Auto**, click it once to switch to **Fixed**. If it already says **Fixed**, leave it there.
2. Look at the label beside the number. If it says **Tab Size**, click the words **Tab Size** once. The label changes to **Spaces**.
3. Click the **number** beside **Spaces**, type `4`, and press **Enter**.
4. Check for **Spaces: 4 Fixed**. Pressing **Tab** at the left edge of a line now inserts four spaces. **Fixed** applies across files. Click **Fixed** to go back to **Auto** when you're done.

[![The editor status bar reads Python and Spaces: 4 Fixed](/tutorials/media/python-indent-spaces.png)](pathname:///tutorials/media/python-indent-spaces.png)

[Python's style guide](https://peps.python.org/pep-0008/#indentation) recommends four spaces per level. In this example, both messages should appear only when the score is at least 10. Click just before `print` on line **4** and press **Tab** once. The two `print` lines should line up.

<details>
<summary>Try the example in a new Python file</summary>

[Create a Python file](/docs/tutorials/run-python#2-create-your-python-file) and paste these four lines. The last line starts at the left edge so you can move it yourself.

```python
score = 10
if score >= 10:
    print("You win!")
print("Next level")
```

</details>

<div style={{width: 'min(100%, 68vh)', maxWidth: pythonIndent.spaces.width, marginInline: 'auto'}}>
  <RecordedVideo video={pythonIndent.spaces} preload="none" showWatchLink />
</div>

### Insert a tab character instead {#tab-characters}

If your project uses tabs, switch to **Fixed**, then click **Spaces** so it reads **Tab Size**. Click the number, enter the width you want, and press **Enter**.

[![The editor status bar reads Python and Tab Size: 4 Fixed](/tutorials/media/python-indent-tabs.png)](pathname:///tutorials/media/python-indent-tabs.png)

With **Tab Size: 4**, pressing **Tab** at the start of a line inserts one tab character. The number controls how wide it looks.

### Fix a Python TabError from mixed tabs and spaces {#python-tab-error}

Two lines can look aligned even if one starts with four spaces and the other starts with a single tab. When Python reports `TabError: inconsistent use of tabs and spaces in indentation`, check the start of the line it names and the lines around it.

<details>
<summary>Practice on a file with a hidden tab</summary>

1. [Download python-tabs.zip](pathname:///tutorials/python-tabs.zip). Look in **Downloads** for the ZIP file.
2. On Windows, right-click it and choose **Extract All**. On macOS, double-click it. On Linux, right-click it and choose **Extract Here**.
3. In Phoenix Code, choose [Open Folder](/docs/quick-start-project#open-folder) and open the extracted `python-tabs` folder. Under **Files**, double-click `hello.py`. Line **3** starts with four spaces. Line **4** starts with one tab.

</details>

**Find tab characters.** Choose **Find → Find**. Turn on **Regular Expression** (`.*`) in the search bar and type `\t` (a backslash followed by a lowercase `t`). In the practice file, **1 of 1** means there's just one tab. The yellow highlight shows it before `print` on line **4**.

[![Find shows one match for backslash t and highlights the tab at the start of line 4 in hello.py](/tutorials/media/python-tab-match.png)](pathname:///tutorials/media/python-tab-match.png)

1. Check the highlighted text. If there are several matches, use **◀** or **▶** to reach the tab you want. Leave tabs inside quoted text alone.
2. Press **Esc** to close Find. The tab stays selected. Without clicking anywhere, press the **space bar** four times to match line **3** in the example.
3. Click <TutorialIcon name="save" label="Save File" /> on the left. Open **Find → Find** and check `\t` again. In the practice file the search box turns red because there are no tabs left. Turn off `.*` and press **Esc**.

<div style={{width: 'min(100%, 68vh)', maxWidth: pythonIndent.fix.width, marginInline: 'auto'}}>
  <RecordedVideo video={pythonIndent.fix} preload="none" showWatchLink />
</div>

**Check the result.** In the desktop app, [open the terminal](/docs/tutorials/run-python#3-open-the-terminal) for `hello.py`. Run `py hello.py` on Windows or `python3 hello.py` on macOS and Linux. You should see `You win!` followed by `Next level` on the next line.

**Still getting an error?** In your own file, match the lines that belong at the same level. For example, a line inside a second `if` may need eight spaces. If your project uses [tab characters](#tab-characters), remove only the spaces and tabs before the code on the affected line and press **Tab** once per level. Save and [run your program again](/docs/tutorials/run-python#4-run-your-program).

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

## Editor preferences and settings {#editing-preferences}

To [change the editor font or background](/docs/customizing-editor), choose **View → Themes…**. To [change what the Tab key inserts](#auto-space-detection), use the bottom bar. Both settings are available without editing a file.

### Open the preferences file {#open-the-preferences-file}

In **Phoenix Pro** and **Community (free)**, choose **File → Open Preferences File**. Two files open side by side.

<a href="/tutorials/media/open-preferences-menu.png"><img src="/tutorials/media/open-preferences-menu.png" width="247" height="510" style={{height: 'auto'}} loading="lazy" alt="File menu with Open Preferences File highlighted just above Keyboard Shortcuts." /></a>

### Which file can I edit? {#understanding-the-preferences-layout}

**Edit `phcode.json` on the right.** The left file, `defaultPreferences.json`, is read-only. Use it to look up setting names and their default values.

[![The read-only defaults on the left and the editable phcode.json on the right with font size, code hints and word wrap settings.](/tutorials/media/editor-preferences.png)](pathname:///tutorials/media/editor-preferences.png)

### Change a preference in phcode.json {#modifying-preferences}

If the setting already appears on the right, change its value in place. Otherwise, add just that setting inside the braces. Keep the other settings. Separate entries with commas and leave the last entry without a comma.

For example, to make the code larger, find `"fonts.fontSize": "12px"` on the right. Select just `12px` and type `16px`. Keep the quotes. If the setting is missing, add `"fonts.fontSize": "16px"` inside the braces.

With **phcode.json** active, choose **File → Save File**. Click your original file's tab. Its text should now look larger. You can change the value back the same way.

<RecordedVideo video={preferences} showWatchLink />

For another example, see [how to turn off autocomplete and check the result](/docs/Features/Code%20Intelligence#turn-off-autocomplete).

