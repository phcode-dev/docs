---
title: Find and replace text in one file
slug: /tutorials/find-and-replace
description: Find and replace text or special characters in one file in Phoenix Code. Split a list at commas or replace line breaks with commas to join the lines.
image: /tutorials/media/find-replace-one-file.png
toc_max_heading_level: 2
---

import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import videos from '@site/src/data/find-replace-videos.json';

Use **Find → Replace** to change a heading or correct a word in the file you have open. Enter the old text and the words you want to use in its place.

The steps are the same in **Phoenix Pro** and **Community (free)**. You can also [replace special characters](#special-characters), [split a list into lines](#replace-commas-with-line-breaks) or [join lines with commas](#replace-line-breaks).

## 1. Open your file

If Live Preview fills the app, click its <TutorialIcon name="restore" label="restore icon" /> to show the editor and sidebar, the file list on the left.

If the file you want to edit is already open, go to step 2. If its project is open, start at item 3 below.

**Need a sample file?** [Download the optional practice website](/tutorials/first-website.zip) and extract the ZIP. Use its `first-website` folder and `index.html` file in the steps below.

1. Click the <TutorialIcon name="startProject" label="folder with a plus sign" /> in the **top-left corner** of Phoenix Code. The **Start Project** window opens.
2. Click **Open Folder**, select the folder containing your files, and confirm. This folder is your **project**.
3. In the sidebar, **double-click the file** you want to change. Its contents open in the code editor. Check the filename above the code.

![The first-website project in the sidebar, with index.html selected and the folder-with-plus button at the top left](../images/find/magnifier-toolbar.png)

This example uses `index.html` in the `first-website` project. You can follow the steps with your own file.

### Watch the walkthrough {#watch-the-steps-in-26-seconds}

The video starts with the project already open.

<RecordedVideo video={videos.replaceInFile} showWatchLink />

## 2. Enter the old and new text

1. Open the **Find** menu at the top of the code editor and click **Replace**. Two text boxes appear above the code.
2. In **Find…**, enter the word or phrase you want to change. Use text that appears in this file.
3. In **Replace with…**, enter the new text.
4. Leave the **Regular Expression** (`.*`) button off for an ordinary text search.

[![Replace in index.html, with A little time outside. in Find, My weekend walks. in Replace with, and the original heading highlighted in the code](/tutorials/media/find-replace-one-file.png)](/tutorials/media/find-replace-one-file.png)

This example changes `A little time outside.` to `My weekend walks.` Use your own words when following the steps. Click the screenshot to view it full size.

A **match** is one place where the old text appears. Phoenix Code highlights a match in the editor and shows a count in the search box. **1 of 1** means it found one match in this file.

## 3. Replace and save

1. Check the highlighted match in the editor. Use the **◀** and **▶** buttons to move between matches.
2. Click **Replace** to change the highlighted match, or **Replace All** to change every match in this file.
3. Press **Esc** to close the search bar.
4. Choose **File → Save File**, or press **Ctrl+S** on Windows/Linux or **Cmd+S** on macOS.

**Check that the new text appears where you expected.** In the example, the heading in `index.html` should now read `My weekend walks.`

**Shortcut:** open Replace with **Ctrl+H** on Windows/Linux or **Cmd+Option+F** on macOS. Use **Find → Replace** if your browser or operating system handles the shortcut instead.

## Find and replace special characters {#special-characters}

To [add a symbol to a web page](/docs/tutorials/html-special-characters), you can paste it directly in Phoenix Pro or type its HTML code. Use the steps below to replace text that’s already there.

In [Find → Replace](#2-enter-the-old-and-new-text), leave **Regular Expression** (`.*`) off to search for punctuation exactly as you typed it.

- **Replace `(c)` with ©.** Type `(c)` in **Find…** and paste `©` into **Replace with…**. This changes `Trail (c)` to `Trail ©`.
- **Change punctuation.** To change `Hello.` to `Hello!`, enter `.` in **Find…** and `!` in **Replace with…**. With regular expressions on, a period can match almost any character.

Check the highlighted match and click **Replace** once before changing the rest of the file.

**Looking for a tab character?** Choose **Find → Find**, turn on **Regular Expression** (`.*`) and type `\t`. This highlights tabs even when they look like spaces. See [how to replace a hidden tab in Python](/docs/editing-text#python-tab-error). Turn off `.*` when you're done.

## Replace commas with new lines {#replace-commas-with-line-breaks}

**Start with one line** like `red,green,blue` in a plain text file. To split a list into one item per line, replace the commas with line breaks (newlines).

Use **Enter** on the selected commas. Typing `\n` in **Replace with…** inserts a backslash and the letter `n`, even with **Regular Expression** turned on.

1. In the editor, click just before the first comma. Hold **Shift** and press **Right Arrow** once to select only the comma.
2. Open **Find** and click the words **Select All Occurrences**. The menu closes and both commas in `red,green,blue` are highlighted. In your own file, check that you want to replace every highlighted comma.

   [![The Find menu with Select All Occurrences outlined](/tutorials/media/find-select-all-occurrences.png)](/tutorials/media/find-select-all-occurrences.png)

3. With the commas still selected, press **Enter**. Each comma becomes a line break, leaving one item per line.

```text
red
green
blue
```

Choose **File → Save File** to keep the result, or **Edit → Undo** to bring the commas back.

For another separator, such as a semicolon, select that character instead of the comma in step 1.

<RecordedVideo video={videos.replaceCommasWithLineBreaks} showWatchLink />

## Replace line breaks with commas {#replace-line-breaks}

**Start with one item per line.** To put a list on one line, replace the line breaks (newlines) between items with commas. Check the line numbers on the left first. If [Word Wrap](/docs/editing-text#word-wrap) moves part of a line to the next row, that row has no new line number and there’s no break to replace.

Try it with `red`, `green` and `blue` on three separate lines, with no empty line after `blue`. Use `\n` in **Find…** to match an existing line break.

1. Choose **Find → Replace** and turn on **Regular Expression** (`.*`). The button turns blue.
2. Type `\n` in **Find…**. The counter should show **1 of 2** because three lines have two breaks between them.
3. Type a comma in **Replace with…**. To join sentences, you can enter a single space instead.

   [![The Find box contains a backslash followed by n, Regular Expression is blue, the counter reads 1 of 2 and Replace with contains a comma.](/tutorials/media/find-line-breaks.png)](pathname:///tutorials/media/find-line-breaks.png)

4. Click **Replace All** only if you want to join every line in the file. Otherwise, use **Replace** on individual matches. A final line break after the last word also counts as a match.
5. Check for `red,green,blue` on one line. If the result looks right, choose **File → Save File**. To reverse the change, choose **Edit → Undo**.

<RecordedVideo video={videos.replaceLineBreaks} showWatchLink />

For your next ordinary search, switch **Regular Expression** off again.

## Need help?

<details>
<summary>Why did Change Keyboard Shortcut open?</summary>

The small keyboard icon beside **Select All Occurrences** opens the shortcut settings. Click **Cancel**, open **Find** again, and click the words **Select All Occurrences**. Both commas should now be highlighted in the example.

</details>

<details>
<summary>Why can't I find the text?</summary>

Check that the intended file is open. Copy the text directly from that file to avoid differences in spacing or punctuation.

Leave **Regular Expression** (`.*`) off. The **Match Case** (`Aa`) button makes capital and lowercase letters matter; turn it off if you want to find both.

If you don't know which file contains the text, first use [Find in Files](/docs/Features/find-in-files#use-the-magnifying-glass) to locate and open it.

</details>

<details>
<summary>How do I undo a replacement?</summary>

Choose **Edit → Undo** in the same file, check the result, then save again.

</details>

To change several files, follow [Replace text across files](/docs/tutorials/replace-in-files). To search across a project, see [Find in Files](/docs/Features/find-in-files).
