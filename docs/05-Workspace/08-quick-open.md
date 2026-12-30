---
title: Open a file by name with Quick Open
sidebar_label: Quick Open
sidebar_position: 1.5
slug: /Features/quick-open
description: Type part of a filename in Phoenix Code to open it without browsing folders. Find Quick Open in the Navigate menu and check which project you’re searching.
image: /tutorials/media/quick-open-results.png
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import quickOpen from '@site/src/data/quick-open-video.json';

Know the filename but unsure which folder it’s in? **Quick Open** finds files by name in your current project. It works the same way in **Phoenix Pro** and **Community (free)**.

## Find a file in your project

Look under **Files** on the left. The folder listed there is your project. If you see **default project**, click `index.html` to start on the same screen as the video. If you have your own [website folder open](/docs/quick-start-project#open-folder), use a filename from that folder.

1. Above the code, click **Navigate** and choose **Quick Open**. A search box appears.
2. Type part of the filename. For example, type `sty` to find `styles.css`. The list gets shorter as you type.
3. Click **styles.css** in the list. The search box closes and **styles.css** appears on the active tab above the code.

<RecordedVideo video={quickOpen} preload="none" showWatchLink />

If two files have the same name, check the folder path under each result before you open it.

[![Quick Open with sty in the search box and styles.css highlighted below it.](/tutorials/media/quick-open-results.png)](pathname:///tutorials/media/quick-open-results.png)

## Use the keyboard

Press **Ctrl + Shift + O** on Windows or Linux, or **Command + Shift + O** on Mac. Type part of the name, use the arrow keys to highlight a file and press **Enter** to open it. Press **Esc** to close the list without opening a file.

If your browser handles the shortcut, use **Navigate → Quick Open**. The menu shows your current shortcut. You can also [change it](/docs/Features/keyboard-shortcuts).

## Need help?

### Where is Navigate?

In a narrow window, click the **three horizontal lines** above the code. Point to **Navigate**, then click **Quick Open** at the top of the next menu.

[![The three-line menu above the editor is open. Pointing to Navigate reveals Quick Open as the first command.](/tutorials/media/quick-open-menu.png)](pathname:///tutorials/media/quick-open-menu.png)

### Why can’t I find my file?

Check the folder name under **Files**. If your file is in a different project, [open that folder](/docs/quick-start-project#recent-projects) and try again. If you’re in the right folder, try typing just the first few letters of the name.

If you remember words on the page, such as a heading, [use Find in Files](/docs/Features/find-in-files) to search the text inside the files.
