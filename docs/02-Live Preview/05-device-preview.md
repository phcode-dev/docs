---
title: Preview a website on phone and tablet screens
sidebar_label: Device Preview
slug: "/Pro Features/device-preview"
description: Check your website at phone, tablet and desktop widths. Choose a device in Phoenix Pro or drag the edge of Live Preview in Phoenix Code Community.
---

import React from 'react';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import previews from '@site/src/data/phone-preview-videos.json';

Will your links still fit on a phone? Preview your page at different screen sizes without changing your files. In **Phoenix Pro**, choose a phone or tablet in **Device Preview**. In **Community (free)**, drag the edge of **Live Preview** to make the page narrower.

## Open your page in Live Preview

1. [Open your website folder](/docs/quick-start-project#open-folder) in Phoenix Code and double-click `index.html` under **Files**.
2. Look for your page next to the code. If you only see code, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right to [open Live Preview](/docs/Features/Live%20Preview#showing-or-hiding-live-preview).

**Need a practice page?** <a href="/tutorials/first-website.zip" download="first-website.zip">Download Trail Notes</a> and find `first-website.zip` in **Downloads**. Right-click the ZIP and choose **Extract All** on Windows or **Extract Here** on Linux. On Mac, double-click the ZIP. [Open the extracted folder](/docs/quick-start-project#open-folder) that contains `index.html`, then open that file. Look for the green hills and the links **Home**, **About** and **Contact**.

## Switch to a phone or tablet view {#choosing-a-device-size}

The phone preview runs on your computer. As you switch from a desktop view to a mobile view, watch the **Home**, **About** and **Contact** links in Trail Notes.

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Choose a phone or tablet in Device Preview {#phone-width}

1. Click the <TutorialIcon name="expand" label="expand icon" /> beside **Reload** to enter [Design Mode](/docs/design-mode). The page fills the workspace. If it already fills the workspace, skip this step.
2. At the top right of Live Preview, click the <TutorialIcon name="modes" label="small down arrow" /> beside the device icon. Its shape can change with the width of the preview.
3. Choose **iPhone SE** for a width of **320px**. In Trail Notes, look for the three links below the site name. Can you see all three without scrolling sideways?
4. Open the same menu and choose **iPad Mini** to try **768px**. The links fit beside the name again.
5. To go back to a wider view, choose **Fit to screen** at the top of the menu. Click the <TutorialIcon name="restore" label="inward arrows" /> beside **Reload** to bring back the code.

[![The device menu at the top right of Live Preview shows iPhone SE at 320px and iPad Mini at 768px.](/tutorials/media/preview-device-menu.png)](pathname:///tutorials/media/preview-device-menu.png)

<RecordedVideo video={previews.pro} preload="none" showWatchLink />

**Device name is gray?** Make the app window wider or [zoom out](/docs/customizing-editor#zoom). Larger sizes need more room. To switch quickly between mobile, tablet and desktop widths, click the device icon itself.

**Seeing a crown or “Available in Phoenix Pro”?** Choose **Not Now**, then follow the [Community steps](/docs/Pro%20Features/device-preview?edition=community#drag-the-divider).

</TabItem>
<TabItem value="community" label="Community (free)">

### Drag the edge of Live Preview {#drag-the-divider}

1. Look for the thin vertical line between the code and the page. If you only see the page, click the <TutorialIcon name="restore" label="inward arrows" /> beside **Reload** to leave [Design Mode](/docs/design-mode).
2. Move the pointer over the line until it becomes a double-headed arrow. Hold the left mouse button down, drag to the **right** and let go. The page gets narrower.
3. In Trail Notes, check that **Home**, **About** and **Contact** move below the site name. Drag the line **left** to widen the page again.

[![The pointer becomes a double-headed arrow over the blue divider between the code and Trail Notes.](/tutorials/media/preview-divider.png)](pathname:///tutorials/media/preview-divider.png)

<RecordedVideo video={previews.community} preload="none" showWatchLink />

Dragging lets you check many widths. The menu of named devices is a [Phoenix Pro feature](https://phcode.dev/pricing).

</TabItem>
</Tabs>

## What to check in a responsive preview {#what-to-check-on-a-narrow-screen}

A **responsive layout** adjusts to the space available. In the Trail Notes example, the links move below the site name in the mobile view. That’s fine as long as you can still see and use them.

- Does part of the page disappear? If you have to scroll sideways, [check for a box wider than the screen](/blog/test-website-on-different-screen-sizes#fix-the-card-and-test-again).
- Is a sidebar squeezing the main text? [Stack the columns on small screens](/blog/responsive-css-grid-sidebar#check-what-happens-on-a-phone).
- Do the words fit beside the image? If they get squeezed into a thin column, [let the text move below the photo](/docs/tutorials/image-text-layout).
- Can you tap each link? Open the published page on a real phone to try the touch controls and keyboard. The preview checks the layout at a particular width.

## CSS breakpoints

A **breakpoint** is a width where a CSS rule changes how the page looks. If your stylesheet has a media query such as `@media (max-width: 768px)`, open the device menu in **Phoenix Pro** and choose **@media 768px** near the bottom. Make the page slightly wider and narrower to check both sides of that change.

Phoenix Pro updates the menu and ruler as you edit the breakpoints. You can still choose a device size if your page has no media queries.

## Width ruler

In **Phoenix Pro**, drag the edge of the preview. The ruler shows the current width and colored bands between the breakpoints in your stylesheet.

![Live Preview ruler with colored bands and a label showing the device and width.](../images/pro/width-ruler.png)

### In Design Mode

In [Design Mode](/docs/design-mode), drag the left or right handle to change the width, or the bottom handle to change the height. The label shows both dimensions. Use **Fit to screen** in the device menu to go back to the available space.
