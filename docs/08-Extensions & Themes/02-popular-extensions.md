---
title: Popular Extensions
slug: "/popular-extensions"
description: Save files automatically when you switch apps, add a minimap or remove comments with community extensions in Phoenix Code.
---

import React from 'react';
import VideoPlayer from '@site/src/components/Video/player';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import autosave from '@site/src/data/enable-autosave-video.json';

A curated list of community extensions worth checking out. Install any of them from the [Extension Manager](./extensions).

## Minimap

Created by: [Zorgzerg](https://github.com/zorgzerg)

This extension adds a minimap preview of your code on the side of your editor, making it easier to navigate and get an overview of your code structure.

For more details, visit the [GitHub repository](https://github.com/zorgzerg/brackets-minimap) of the extension.

`Minimap` in action :-

![Minimap](../images/popular-extensions/minimap.png)

## Show Whitespace

Created by: [Dennis Kehrig](https://github.com/DennisKehrig)

This extension allows users to visualize spaces and tabs, making code more readable and helping maintain formatting consistency.

For more details, visit the [GitHub repository](https://github.com/DennisKehrig/brackets-show-whitespace) of the extension.

`Show Whitespace` in action :-

![Show Whitespace](../images/popular-extensions/Show-Whitespace.png)

## 1-2-3

Created by: [Michal Jeřábek](https://github.com/michaljerabek)

This extension generates number sequences directly in your editor, making it easy to create ordered lists or numbered markers with minimal effort.

For more details, visit the [GitHub repository](https://github.com/michaljerabek/1-2-3) of the extension.

`1-2-3` in action :-

![1-2-3](../images/popular-extensions/1-2-3.gif)

## Remove Comments

Created by: [Pluto](https://github.com/devvaannsh)

This extension allows you to remove unwanted comments from your code. You can delete all comments at once or only those within a selected section.

For more details, visit the [GitHub repository](https://github.com/devvaannsh/Remove-Comments) of the extension.

`Remove Comments` in action :-

<VideoPlayer src="https://docs-images.phcode.dev/videos/popular-extensions/Remove-Comments.mp4" />

## How to save automatically when you switch apps {#autosave-files-on-window-blur}

To automatically save files in **Phoenix Pro** or **Community (free)**, install **Autosave Files on Window Blur**. “Window blur” means Phoenix Code loses focus, for example when you switch to your browser. Switching tabs inside Phoenix Code or pausing while you type leaves your changes unsaved.

1. Choose **File → Extension Manager…**. In **Available**, search for `autosave`.
2. Find [Autosave Files on Window Blur by Marty Penner](https://github.com/martypenner/brackets-autosave-files-on-window-blur). Click **Install** on that row. **Autosave every edit!** is a different extension.
3. When you see **Installation successful!**, click **Close**, then **Done**. Autosave starts automatically.

### Did the automatic save work? {#check-that-autosave-works}

1. Open a saved practice file and change a word. In the video, we change `teal` to `navy` in `new.css`.
2. Look for a small dot (**●**) to the left of the filename on the tab. It means you have unsaved changes.
3. Without saving, switch to any other open app. Press **Alt+Tab** on Windows or Linux, or **Cmd+Tab** on macOS.
4. Press the same shortcut again to return to Phoenix Code. Your edit should still be there and the dot should be gone.

<RecordedVideo video={autosave} showWatchLink />

**To turn autosave off or back on**, choose **Edit → Enable Autosave On Window Blur** near the bottom of the menu. Repeat the test after changing it. With autosave off, the dot stays until you save.

If the dot stays when you expect a save, choose **File → Save File** to keep your work. Check that the extension appears under [Installed](/docs/extensions) and that you can save the file manually.
