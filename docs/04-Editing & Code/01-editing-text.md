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
import indentation from '@site/src/data/indentation-videos.json';

Use [Go to Line](#go-to-line) to find the code an error message points to. To type in several places at once, use [multiple cursors](#multi-cursor).

You can [indent a new line as you type](#auto-indent) or [move a block of code left or right](#indent-lines). To change what the **Tab** key inserts, see [Tabs and spaces](#auto-space-detection).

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

## Auto indent when you press Enter {#auto-indent}

An *indent* is space at the start of a line. **Auto indentation** adds that space for you when you press **Enter** (**Return** on Mac).

In **Phoenix Pro** and **Community (free)**, the closing HTML tag needs to be on its own line. If `<main>` and `</main>` are already on separate lines, start at step **3**.

1. [Open a project folder](/docs/quick-start-project#open-folder) and [create a file](/docs/file-management#new-file-tab) named `index.html`. If you already have an `index.html`, use `practice.html` so you can try this without changing your page.
2. Copy `<main></main>` and paste it on line **1**. Click between the two tags, right where `>` meets `<`. Press **Enter** to split the line. The closing tag `</main>` moves to line **2**.
3. Click just after `<main>` on **line 1**. Press **Enter**. The cursor should now be one step in from the left edge on the new line **2**.

   [![The opening main tag is on line 1 and the closing tag is on line 3. The cursor is indented on line 2.](/tutorials/media/auto-indent-new-line.png)](pathname:///tutorials/media/auto-indent-new-line.png)

4. Type `Trail Club` and click **Save File** <TutorialIcon name="save" label="Save File icon" /> to the left of the editor. Both tags should line up on the left, with `Trail Club` indented between them.

[![The saved file shows Trail Club indented between two main tags that line up at the left edge.](/tutorials/media/auto-indent-result.png)](pathname:///tutorials/media/auto-indent-result.png)

The video starts with both tags on line **1**.

<div style={{width: 'min(100%, 74vh)', maxWidth: indentation.enter.width, marginInline: 'auto'}}>
  <RecordedVideo video={indentation.enter} preload="none" showWatchLink />
</div>

**Still at the left edge?** Check that `</main>` is on a line of its own below the cursor. To indent the current line once, choose **Edit → Indent**. If this keeps happening on new lines, [check smart indent](#smart-indent).

## Indent lines with Tab or unindent with Shift+Tab {#indent-lines}

To indent a block of code in **Phoenix Pro** or **Community (free)**, select the lines and choose **Edit → Indent**. They move one step to the right. Choose **Edit → Unindent** to move them left.

You can also use the keyboard. Press **Tab** to indent selected lines or **Shift+Tab** to unindent multiple lines at once.

If you’re starting here, [create a new file](/docs/file-management#new-file-tab) called `practice.html`. Otherwise, reuse the practice file from the [Enter example](#auto-indent). Replace the contents of your practice file with these four lines. The video uses `index.html`.

```html
<main>
<h1>Trail Club</h1>
<p>Meet at 9</p>
</main>
```

1. Drag from just before `<h1>` on line **2** to just after `</p>` on line **3**. Leave `<main>` and `</main>` outside the selection.

   [![The selection covers the heading on line 2 and the paragraph on line 3. The outer tags are outside the selection.](/tutorials/media/indent-lines-selection.png)](pathname:///tutorials/media/indent-lines-selection.png)

2. Choose **Edit → Indent**. The heading and paragraph move right together. The two outer lines stay at the left edge.

   [![Only the heading and paragraph are selected. The Edit menu shows Indent directly above Unindent.](/tutorials/media/indent-lines-menu.png)](pathname:///tutorials/media/indent-lines-menu.png)

3. With both lines still selected, press **Shift+Tab** to unindent them. Press **Tab** once to move them right again.
4. Click at the end of line **3** to clear the selection. Click **Save File** <TutorialIcon name="save" label="Save File icon" /> on the left. The heading and paragraph should line up one step inside `<main>`.

[![The saved HTML has the heading and paragraph indented under the opening main tag. Both main tags line up on the left.](/tutorials/media/indent-lines-saved.png)](pathname:///tutorials/media/indent-lines-saved.png)

<div style={{width: 'min(100%, 74vh)', maxWidth: indentation.lines.width, marginInline: 'auto'}}>
  <RecordedVideo video={indentation.lines} preload="none" showWatchLink />
</div>

**Just one line?** Click anywhere in that line and choose **Edit → Indent** or **Edit → Unindent**. For the shortcut, hold **Ctrl** on Windows or Linux, or **Cmd** on Mac. Press `]` to indent or `[` to unindent. Choose **Edit → Undo** if you moved the wrong lines.

To adjust how far each step moves, see [Tabs and spaces](#auto-space-detection). To tidy spacing and line breaks throughout a file, try [Beautify Code](/docs/Features/beautify-code#how-to-use).

**Looking for the faint vertical lines beside your code?** [Show or hide the guides in the View menu](/docs/customizing-editor#indent-guide-lines) without changing the spacing in your file.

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

To apply your indentation settings to existing HTML, CSS or JavaScript, click once inside the code and choose **Edit → Beautify Code**. Check the line breaks and spacing before you save. [Try it on one CSS rule](/docs/Features/beautify-code#how-to-use) or [watch the formatting steps](/videos/format-css).

## Turn smart indent off or back on {#smart-indent}

To disable auto indent after an opening tag, set `smartIndent` to `false` in `phcode.json`. The **Auto** button at the bottom of the editor [detects the tabs or spaces in your file](#automatic-and-fixed-modes). Leave it as it is if you only want to change what **Enter** does.

In a [practice HTML file](#auto-indent), put `<main>` on line **1** and `</main>` on line **2**. Keep the file open.

1. Choose **File → Open Preferences File**. [Edit `phcode.json` on the right](#modifying-preferences). The file on the left shows the defaults.
2. Find `"smartIndent": true` on the right. Double-click `true` and type `false` without quotes. If the setting is missing, add `"smartIndent": false` inside the outer braces. Keep the other settings and put a comma **between** settings. Leave the last setting without a comma.
3. Choose **File → Save File** to save `phcode.json`. Click your HTML file’s tab on the left.
4. Click just after `<main>` and press **Enter**. Type `Trail Club` and save the file. The text should start at the left edge, in line with both tags.

[![In phcode.json on the right, smartIndent is false. In index.html on the left, Trail Club starts at the same position as both tags.](/tutorials/media/smart-indent-off.png)](pathname:///tutorials/media/smart-indent-off.png)

In the video, the close-up shows the setting on the right.

<div style={{width: 'min(100%, 92vh)', maxWidth: indentation.preference.width, marginInline: 'auto'}}>
  <RecordedVideo video={indentation.preference} preload="none" showWatchLink />
</div>

This setting leaves existing lines alone. A new line can still copy the spacing of the previous line. To restore smart indent, change `false` to `true` and save `phcode.json` again.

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

