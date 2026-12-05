---
slug: how-to-bold-text-in-html
title: How to bold one word or letter in HTML
description: Make one word or a single letter bold in Phoenix Code. Select the text visually in Phoenix Pro or wrap it in HTML tags in Community, then check the result.
image: /tutorials/media/bold-text-pro-selection.png
date: 2026-12-02
authors:
  - key: charly
    name: Charly Abraham
tags: [HTML]
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import boldVideos from '@site/src/data/bold-text-videos.json';

Want just one word to stand out? In Phoenix Pro, select the word in Live Preview and click **B**. In Community (free), wrap the word in HTML tags, as in `<b>walks</b>`. Both methods give you “favorite **walks**, quiet views” with the comma and the rest of the sentence in regular type.

<!-- truncate -->

## Open the paragraph you want to edit

You can use your own HTML page. To follow the screenshots, <a href="/tutorials/first-website.zip" download="first-website.zip">download the Trail Notes practice website</a> and extract the ZIP. Open the extracted `first-website` folder in Phoenix Code using the <TutorialIcon name="startProject" label="folder with a plus" /> at the top left and **Open Folder…**.

Double-click `index.html` in the file list. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If prompted, choose **Trust & Execute Preview** for the practice folder. Look for the paragraph beginning **“Welcome to Trail Notes.”** beneath the heading **“A little time outside.”**

## Make part of a paragraph bold

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Select the word in Design Mode {#pro-bold-text}

1. Click the <TutorialIcon name="expand" label="maximize icon" /> in the preview toolbar to enter **Design Mode**. If the <TutorialIcon name="pen" label="pen button" /> is gray, click it to turn on **Edit Mode**. The pen turns orange.
2. Click the paragraph to select it, then double-click its text. The formatting toolbar appears above or below the paragraph.
3. Drag across just the five letters in **walks**. Leave the comma outside the selection. Click **B**, the first button on the formatting toolbar.

   <a href="/tutorials/media/bold-text-pro-selection.png"><img src="/tutorials/media/bold-text-pro-selection.png" width="696" height="150" style={{height: 'auto'}} loading="lazy" alt="Phoenix Pro shows the formatting toolbar above the paragraph. Only the word walks is selected, and the comma is outside the highlight." /></a>

4. Press **Enter** to finish editing. With `index.html` active, click the <TutorialIcon name="save" label="floppy-disk icon" /> beside the file list to save the change. Click the orange pen to see the result without editing outlines.

<RecordedVideo video={boldVideos.pro} showWatchLink />

For **one letter**, place the cursor just before it while editing the paragraph. Hold **Shift** and press **Right Arrow** once to select it. Click **B**, press **Enter**, and save as before.

</TabItem>
<TabItem value="community" label="Community (free)">

### Wrap the word in HTML tags {#community-bold-text}

1. Keep the code editor and Live Preview side by side. If the preview fills the workspace, click its <TutorialIcon name="restore" label="restore icon" />. Open the <TutorialIcon name="modes" label="small down arrow beside the pen" /> and choose **Highlight Mode**.
2. Click the **“Welcome to Trail Notes.”** paragraph in the preview. Phoenix Code takes you to its `<p>` line in `index.html`.
3. In the code, double-click `walks` to select just that word. Leave the comma outside the selection. Copy this snippet and paste it over the selected word.

   ```html
   <b>walks</b>
   ```

4. Save `index.html` with **Ctrl+S** (Windows/Linux) or **Cmd+S** (macOS). Choose **Preview Mode** from the arrow beside the pen. You should see **walks** in bold and the surrounding words in regular type.

<RecordedVideo video={boldVideos.community} showWatchLink />

For **one letter**, put the tags around that letter alone. For example, `<b>W</b>elcome` makes only the first letter of “Welcome” bold.

</TabItem>
</Tabs>

<a href="/tutorials/media/bold-text-result.png"><img src="/tutorials/media/bold-text-result.png" width="473" height="132" style={{height: 'auto'}} loading="lazy" alt="The saved Trail Notes paragraph reads “favorite walks, quiet views” with only walks in bold." /></a>

## Why did the whole paragraph turn bold?

In Pro, clicking **B** with no text selected formats the whole paragraph. Undo the change, double-click the paragraph, and check which letters are highlighted before clicking **B** again. In HTML, check the position of `</b>`. Everything between `<b>` and `</b>` gets the formatting.

## When should I use `<strong>`?

Use `<strong>` when the words carry importance or urgency. For example, `<strong>Trail closed</strong> after heavy rain.` marks “Trail closed” as a warning. Use `<b>` to draw attention to an ordinary word, as you did with “walks.” [Read the HTML definition of `<strong>`](https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-strong-element).
