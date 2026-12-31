---
title: Wrap an HTML element in a div
sidebar_label: Wrap an element in a div
slug: /tutorials/wrap-in-div
description: Put an existing heading inside a div in Phoenix Code. Use Wrap in Live Preview or edit the HTML, then check that the heading and its text are intact.
image: /tutorials/media/wrap-div-menu.png
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import videos from '@site/src/data/wrap-div-videos.json';

A `<div>` is a container you can use to group and style parts of a web page. **Wrapping a heading** puts the whole heading, including its `<h1>` and `</h1>` tags, inside that container.

In **Phoenix Pro**, select the heading in Live Preview and choose **+ → Wrap → Div**. In **Community (free)**, move the heading between `<div>` and `</div>` in the HTML.

## 1. Open the practice website {#open-the-page}

Already have a page open? [Start with your own heading](#wrap-the-heading).

1. [Download Trail Notes (ZIP)](pathname:///tutorials/first-website.zip). In **Downloads**, find `first-website.zip`. On Windows, right-click it and choose **Extract All… → Extract**. On Mac, double-click it. On Linux, right-click it and choose **Extract Here**.
2. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus sign" /> at the top left and choose **Open Folder…**. Open the extracted **first-website** folder. If you see another **first-website** inside, open that one too.
3. When you see **images**, stay in **first-website**. Click **Select Folder** on Windows, **Open** on Mac, or **Select** or **Open** on Linux. In a browser, click **Allow** if asked to view this folder.
4. Under **Files** on the left, double-click `index.html`. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If asked, choose **Trust & Execute Preview** for this practice site.

Look for **A little time outside.** above the hills. If you see **Sunday walks**, you opened the Visual AI example. [Watch how to open Trail Notes on Windows, Mac or Linux](/docs/quick-start-project#practice-site).

## 2. Wrap the heading {#wrap-the-heading}

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Wrap with the Insert Element menu in Phoenix Pro {#pro-wrap}

1. Click the <TutorialIcon name="expand" label="maximize icon" /> at the top of Live Preview to enter **Design Mode**. If the <TutorialIcon name="pen" label="pen" /> is gray, click it to turn on **Edit Mode**. The pen turns orange.
2. Click **A little time outside.** once. Check that the blue toolbar above the heading says **h1**.
3. On that toolbar, click the <TutorialIcon name="insert" label="plus sign" /> to open **Insert Element**. At the top right of the panel, click **Wrap**. The list changes.

   [![Insert Element with Wrap selected and Div first in the list below the heading.](/tutorials/media/wrap-div-menu.png)](pathname:///tutorials/media/wrap-div-menu.png)

4. Click **Div** at the top left of the list. The blue toolbar now says **div** because the new container is selected. The heading stays in place.
5. Click the <TutorialIcon name="save" label="Save File icon" /> on the left. If your browser asks for permission, choose **Save changes**.
6. Click the <TutorialIcon name="restore" label="restore icon" /> at the top of the preview to see the code. Look for `<div>` above the heading and `</div>` below it.

<div style={{width: 'min(100%, 72vh)', maxWidth: videos.pro.width, marginInline: 'auto'}}>
  <RecordedVideo video={videos.pro} preload="none" showWatchLink />
</div>

**See the word “Content” below the heading?** You added a separate div with **After**, the default choice. If that was your last edit, press **Ctrl+Z** on Windows or Linux, or **Cmd+Z** on Mac. Click the heading again and choose **+ → Wrap → Div**.

</TabItem>
<TabItem value="community" label="Community (free)">

### Wrap the heading in HTML in Community {#community-wrap}

1. In the code editor, find `<h1>A little time outside.</h1>` in `index.html`. Drag from just before `<h1>` to just after `</h1>` to select the heading and both tags.
2. Choose **Edit → Cut** (**Ctrl+X** on Windows or Linux, **Cmd+X** on Mac). The heading disappears for a moment. Leave the cursor on that line.
3. Type `<div>` yourself. Copying it would replace the heading you just cut. Phoenix Code adds `</div>` and leaves the cursor between the tags.

   [![The cursor between the opening and closing div tags on line 20 of index.html.](/tutorials/media/wrap-div-caret.png)](pathname:///tutorials/media/wrap-div-caret.png)

4. Choose **Edit → Paste** (**Ctrl+V** on Windows or Linux, **Cmd+V** on Mac). The heading returns, with `<div>` at the start and `</div>` at the end of the line.
5. Click the <TutorialIcon name="save" label="Save File icon" /> on the left to save `index.html`. Check that the heading still appears once in Live Preview.

<div style={{width: 'min(100%, 72vh)', maxWidth: videos.community.width, marginInline: 'auto'}}>
  <RecordedVideo video={videos.community} preload="none" showWatchLink />
</div>

**No closing tag?** If you only see `<div>`, paste the heading immediately after it. Then type `</div>` after `</h1>` and save.

</TabItem>
</Tabs>

## 3. Check the saved HTML {#check-the-html}

The page can look exactly the same. A plain [div](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div) has no visible border or background. In `index.html`, check that the heading is inside the two tags and the paragraph beginning **Welcome to Trail Notes** is still outside them.

<div className="wrap-code">

```html
<div>
  <h1>A little time outside.</h1>
</div>
```

</div>

The same HTML works on one line. To see how a container can control the position of several items, try [centering two buttons together](/docs/tutorials/center-text-and-buttons).
