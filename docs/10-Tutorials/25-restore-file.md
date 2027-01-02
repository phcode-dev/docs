---
title: Restore an earlier version of a file with Git
sidebar_label: Restore a file from Git
slug: /tutorials/restore-file
description: Find a previous version of a file in Phoenix Code, check the contents before you restore it and keep the latest changes to your other files.
image: /tutorials/media/git-file-history.png
toc_max_heading_level: 2
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import videos from '@site/src/data/restore-file-videos.json';

To restore an earlier file version in Phoenix Code, open the file’s Git history and find the **commit** (a snapshot of your project) that has the text you want.

In this example, the page says **Meet at 10**. We’ll bring back **Meet at 9** in `index.html` and keep the newer packing list in `notes.txt`.

**Never used Git?** [Check Undo and backup copies first](#without-git). Starting Git now won’t recover earlier saves.

These steps work in **Phoenix Pro** and **Community (free)** in the [desktop app](/docs/intro) on Windows, Mac and Linux. You’ll need [Git installed](https://git-scm.com/downloads).

## 1. Find the file in Git history {#file-history}

1. Choose **File → Open Folder…** and open your project. Under **Files** on the left, click the file you want to restore.
2. Back up the current file first. Use File Explorer on Windows, Finder on Mac or your file manager on Linux to copy it to a folder outside the project. If the editor has unsaved edits, save a separate copy of those too.
3. Click the **Git** branch icon near the bottom right. Look for **Nothing to commit, working directory clean**. If the file has unsaved or uncommitted changes, stop. Save and [commit the edits you want to keep](/docs/Features/git#commit) first. **Discard Changes** can erase those edits.
4. Click **Show file history**, the sheet of paper beside the clock in the Git panel. Find the row for the version you want. Write down the short code at the right of that row. This **commit ID** is `fbb50b5` for **Meet at 9** in our example. Yours will be different.

[![The Git panel lists two commits for index.html. The earlier row says Meet at 9 and ends in fbb50b5.](/tutorials/media/git-file-history.png)](pathname:///tutorials/media/git-file-history.png)

### Part 1 of 2 · Find the commit ID {#history-video}

<RecordedVideo video={videos.history} showWatchLink />

Opening the terminal leaves **Meet at 10** in the editor. [Watch part 2 to see the restore](#restore-video) or follow the steps below.

## 2. Preview the previous version {#preview}

Right-click `index.html` under **Files** (Control-click on Mac). Choose **Open In → Integrated Terminal**. The [terminal](/docs/Features/terminal) opens below the code in the file’s folder. For more room, click the double arrow at the top of the sidebar.

[![Open In on index.html with Integrated Terminal highlighted in the submenu.](/tutorials/media/git-restore-terminal.png)](pathname:///tutorials/media/git-restore-terminal.png)

The commands below are for text files with simple names like `index.html` or `my page.html`. Use your own filename inside the quotes. If it contains special characters such as `*`, `?` or `[`, don’t use these examples.

Type one command at a time, or copy it and right-click in the terminal to choose **Paste**. Check the line before pressing **Enter**.

First check the file for uncommitted edits.

```sh
git status --short -- "index.html"
```

**Continue only if the terminal is ready for another command with nothing printed in between.** In the video, you see `trail-notes $` again. If Git prints a filename or an error, stop. Check the project and save a copy of any changes before you continue.

Now replace `fbb50b5` with the ID you wrote down. Keep the colon and `./` immediately before the filename.

```sh
git --no-pager show "fbb50b5:./index.html"
```

Look at the text in the terminal. In the example, it says **Meet at 9** while the editor above still says **Meet at 10**. If it’s the wrong version, try another ID here. This command only reads the file.

[![The editor still shows Meet at 10. Below it, git show prints the older heading Meet at 9.](/tutorials/media/git-preview-version.png)](pathname:///tutorials/media/git-preview-version.png)

## 3. Restore one file {#restore}

**This replaces the whole file on your computer.** If you only need one line, copy that line from the preview instead. To bring back the whole file, check that you have a backup and that the [status check](#preview) still shows no changes.

Use the same ID and filename you just checked. Keep the space on each side of `--`.

```sh
git restore --overlay --source=fbb50b5 -- "index.html"
```

Check the editor. The heading should now say **Meet at 9**. If the editor still shows **Meet at 10**, close and reopen the saved file. If asked about a conflict, stop and compare your copies before saving over either one.

In the **Git** panel, click the same sheet of paper again if the history list is still open. If you started with a clean project, only `index.html` should appear as modified. [Review its changes](/docs/Features/git#file-status) and [commit just that file](/docs/Features/git#commit) to keep the restored version in history. Your later commits and the newer list in `notes.txt` are still there.

### Part 2 of 2 · Restore the file {#restore-video}

Watch line 3 in the editor. About 25 seconds in, **Meet at 10** changes to **Meet at 9**.

<RecordedVideo video={videos.restore} preload="none" showWatchLink />

## What if I never used Git? {#without-git}

- **The file is still open.** Try **Edit → Undo**. If the text comes back, save a separate copy before making more edits.
- **An AI edit changed it.** [Review and undo the AI changes](/docs/Pro%20Features/ai-review#undo-and-restore) in the original chat.
- **Phoenix Code closed unexpectedly.** Reopen it and [check the file recovery prompt](/docs/startup-crash#recover-files).
- **You saved over the file and closed it.** Look for version history in the service that syncs the folder, or check your computer’s backups. If there’s no earlier copy, the file on disk alone can’t tell you what was there before.

## Why can’t I find the version? {#troubleshooting}

**No Git icon or no history.** Open the whole project folder. Check that Git is installed and the file was committed. If the file was renamed, look for its earlier name in [the project history](/docs/Features/git#show-history).

**Git can’t find the file or commit.** Check the ID, spelling and capitalization. Open the terminal from the file itself so `./` points to the correct folder. Run the preview again. If it still fails, leave the file as it is.

**Git doesn’t recognize `restore`.** [Update Git](https://git-scm.com/downloads), restart Phoenix Code and check the preview again. The [Git restore reference](https://git-scm.com/docs/git-restore) explains how `--overlay` keeps Git from deleting a file that’s missing from the chosen commit.
