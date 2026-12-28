---
title: Install extensions and themes
slug: "/extensions"
description: Use the Phoenix Code Extension Manager to install or update extensions, apply a new editor theme and troubleshoot missing Install buttons or failed downloads.
---

import React from 'react';
import VideoPlayer from '@site/src/components/Video/player';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import installTheme from '@site/src/data/install-editor-theme-video.json';

Phoenix Pro and Community (free) use the same **Extension Manager** to add features, themes, and language support.

To open **Extension Manager**, click the building block icon on the right, just below the lightning bolt. For a new color scheme, [go to the theme instructions](#themes).

![Extension Manager icon location on the right toolbar](../images/extensions/extension-manager-button.png "Click the Extension Manager icon on the right toolbar")

The dialog has four tabs:

| Tab | Contents |
| --- | --- |
| **Available** | Marketplace extensions. A search box at the top filters the list. |
| **Themes** | Marketplace themes. |
| **Installed** | Everything you've installed. Apply, update, or remove from here. |
| **Default** | Built-in extensions that ship with Phoenix Code. |

A **Sort** dropdown at the top of the dialog orders the list by **Last Updated** (most recently published first), **Downloads** (most-installed first), **Star Rating** (highest GitHub stars), or **Verified** (Phoenix-verified extensions first).

<VideoPlayer src="https://docs-images.phcode.dev/videos/extensions/extension-manager.mp4" />

- **Install**: pick an item from **Available** or **Themes** and click **Install**.
- **Update**: when a newer version is available, an **Update** button appears on the extension's card in **Installed**.
- **Remove**: click **Remove** on the card in **Installed**, then confirm with **Remove Extensions and Reload**.

## Install and apply an editor theme {#themes}

For a built-in light or dark theme, [choose one in View → Themes…](/docs/customizing-editor#switching-the-theme). To try a community theme such as **Earth**, open **Extension Manager** and connect to the internet.

1. Click **Themes** (the paint palette) and type `Earth` in **Search**.
2. Find **Earth** in the results. Use **More info…** to check the source, then click **Install** on that row if you trust it.

   [![The Themes tab with Earth in Search and an Install button at the right end of the Earth row.](/tutorials/media/lake-theme-search.png)](pathname:///tutorials/media/lake-theme-search.png)

3. When you see **Installation successful!**, click **Close**.
4. Click **Installed** and find **Earth**. Click **Apply** beside it, then **Done**. The background behind your code turns dark.

   [![The Installed tab shows Earth with an Apply button beside Remove.](/tutorials/media/extension-installed-theme.png)](pathname:///tutorials/media/extension-installed-theme.png)

<RecordedVideo video={installTheme} preload="none" showWatchLink />

To switch back, open **View → Themes…**, choose your previous theme under **Current Theme** and click **Done**. Earth stays installed.

## Why won't my extension install? {#extension-wont-install}

Open the **Extension Manager** on the right. Choose **Available** for features or **Themes** for color themes, then type the name in **Search**. Look at the message on the matching item. Click or tap the screenshots below to see them full size.

### I found the extension, but there’s no Install button

Check the note beside its name. For example, the **Code Folding** listing says it works only with older versions of Phoenix Code. Choose another compatible item with an **Install** button. Some features already come with the editor, including [Beautify Code](/docs/Features/beautify-code).

[![The Code Folding listing in Available says it only works with older versions of Phoenix Code. There is no Install button on its row.](/tutorials/media/extension-older-version.png)](pathname:///tutorials/media/extension-older-version.png)

### I clicked Install and saw “Installation failed.”

1. Read the second line of the message and click **Close**. An interrupted download can show **Unknown internal error**. If your connection dropped, reconnect and click **Install** on the same item again.

   [![The Install Extension dialog shows Installation failed, the detail Unknown internal error, and a Close button.](/tutorials/media/extension-download-failed.png)](pathname:///tutorials/media/extension-download-failed.png)

2. When you see **Installation successful!**, click **Close**. Choose **Installed** and search for the same name. If you installed a theme, [apply it to the editor](#themes).

If the next attempt also fails, choose **Help → Phoenix Code Support**. Include the extension name, the exact message, your operating system, and your Phoenix Code version.

## Create your own

For authoring extensions and themes, see the API section:

- [Creating Themes](/api/creating-themes)
- [Creating Extensions](/api/creating-extensions)
- [Creating Node Extensions](/api/creating-node-extensions)
- [Debugging Extensions](/api/debugging-extensions)
- [Publishing Extensions](/api/publishing-extensions)

## Popular Extensions

For a curated list of community extensions worth checking out, see [Popular Extensions](./popular-extensions).
