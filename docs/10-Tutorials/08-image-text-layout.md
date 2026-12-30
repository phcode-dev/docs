---
title: Put an image next to text in Phoenix Code
sidebar_label: Put an image next to text
slug: /tutorials/image-text-layout
description: Put text beside a photo on a wide screen and below it on a phone. Follow the video for Phoenix Pro’s Layout controls or use CSS in Community.
image: /tutorials/media/layout-result-desktop.png
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import layoutVideos from '@site/src/data/layout-tutorial-videos.json';

Start with a photo above a paragraph. You'll move the text beside the photo on a wide screen and let it drop below the photo on a phone.

In **Phoenix Pro**, use the **Layout** controls in Live Preview. In **Community (free)**, paste a CSS rule. Both methods change the **container**, the part of the page that holds the photo and text together.

## 1. Open the practice project

<a className="button button--primary margin-bottom--md" style={{color: 'var(--ifm-color-black)', paddingBlock: '0.7rem', whiteSpace: 'normal'}} href="/tutorials/image-text-layout.zip" download="image-text-layout.zip">Download practice project (.zip)</a>

1. Open your **Downloads** folder and find `image-text-layout.zip`. On Windows, right-click it and choose **Extract All**. On macOS, double-click it. On Linux, right-click it and choose **Extract** or **Extract Here**.
2. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus" /> at the top left. Choose **Open Folder…**, then select the extracted `image-text-layout` folder that contains `index.html`.
3. Open `index.html` from the file list. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right.
4. If you're asked, choose **Trust & Execute Preview** for this practice project.

The folder contains `index.html`, `styles.css`, and `images/woodland.jpg`. In the preview, look for **“Plan a woodland walk”** and the woodland photo.

To open the practice folder, use the desktop app or the web app in Chrome or Edge. See [Open Folder](/docs/quick-start-project#open-folder) for more help.

## 2. Put the photo and text in a row

Choose your edition below. Both use the `.feature` container around the photo and text.

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Select the shared container

1. Click the <TutorialIcon name="expand" label="maximize icon" /> in the preview toolbar to enter **Design Mode**. The preview will fill the workspace.
2. Click the <TutorialIcon name="pen" label="pen button" /> if it's gray. An <TutorialIcon name="pen" active label="orange pen" /> means **Edit Mode** is on.
3. Click an empty part of the pale green area around the photo and text. The blue selection box should surround **both** the photo and the text. Look for **section** and **.feature** in the floating toolbar.

If the blue outline surrounds only the photo, click the empty pale green space beside it to select the whole `.feature` container.

[![The selected section.feature container surrounds the photo and text in Phoenix Pro Design Mode](/tutorials/media/layout-select-container.png)](/tutorials/media/layout-select-container.png)

### Set the layout

Keep **Save changes to** set to **Inline** (the default). Pro will save these settings in the selected section of `index.html`.

1. Click <TutorialIcon name="layout" label="Layout" /> in the Styles Bar. Look for the rectangle divided into smaller boxes. Hover over it to see **Layout – Block**.
2. In the **Display** tab, change **Block** to **Flex**. Leave **Direction** as **Row** (the arrow pointing right).
3. Under **Placement**, choose the **middle-left dot** (the tooltip is **Center / Left**). This keeps the row on the left and centers the photo and text vertically.
4. Change **Wrap** from **No Wrap** to **Wrap**. This lets the text move below the photo on narrow screens.
5. Set **Gap** to **24** and leave the unit as **px**. Press **Enter** to apply it.

[![Layout panel in Phoenix Pro with Flex, Row, Center / Left placement, Wrap, and a 24 px gap](/tutorials/media/layout-flex-settings.png)](/tutorials/media/layout-flex-settings.png)

Close the panel with its <TutorialIcon name="close" label="X" />. Keep **index.html** selected and click the <TutorialIcon name="save" label="floppy-disk icon" /> next to the file list to save your changes. Hover over it to see **Save File**. You can stay in Design Mode.

### Watch the steps

The video starts with the project open in Design Mode and Edit Mode on. Follow along as we select the container, change the layout, and check the result.

<RecordedVideo video={layoutVideos.pro} preload="none" showWatchLink />

</TabItem>
<TabItem value="community" label="Community (free)">

### Find the shared container

Keep the code editor and Live Preview side by side. If the editor is hidden, click the <TutorialIcon name="restore" label="restore icon" /> in the preview toolbar.

In `index.html`, find the section with `class="feature"`. Inside it are the image (`<img>`) and a `<div class="feature-text">` holding the heading and paragraphs:

```html
<section class="feature" aria-label="Walk suggestion">
  <img src="images/woodland.jpg"
       alt="A sunlit path between tall trees"
       width="1200" height="675">
  <div class="feature-text">
    <h2>Take the scenic route</h2>
    <p>Your text goes here.</p>
  </div>
</section>
```

This HTML is already in the practice project. The example above uses shorter text so you can see the structure.

### Add four CSS settings

If you've already done the Pro steps, extract a fresh copy of the practice project. The Pro settings saved in `index.html` take priority over the CSS below, so start with the original files.

Move the pointer over the code below. Click **Copy** (two overlapping rectangles) at the top right. This copies the whole rule, keeping the padding and background and adding the four highlighted lines.

```css {4-7}
.feature {
  padding: 24px;
  background: #edf1e7;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
}
```

1. Open `styles.css` from the file list. Scroll to **“Add your layout settings inside this rule”**.
2. Just below that comment, drag from the dot in `.feature` through the closing `}` on line 64. Leave the next rule, `.feature img`, alone.
3. Choose **Edit → Paste**. On a wide preview, **Take the scenic route** moves to the right of the photo.
4. Click <TutorialIcon name="save" label="Save File" /> beside the editor. You can also press **Ctrl+S** on Windows or Linux, or **Cmd+S** on macOS.

The video starts with the code copied and the practice project open. Watch how the text moves when you drag the divider between the editor and Live Preview.

<RecordedVideo video={layoutVideos.community} preload="none" showWatchLink />

[![The four layout settings in styles.css beside the photo and text in Live Preview](/tutorials/media/layout-community-css.png)](/tutorials/media/layout-community-css.png)

- `display: flex` puts the photo and text side by side.
- `flex-wrap: wrap` lets the text move below the photo when there isn't enough room.
- `align-items: center` keeps the photo and text centered vertically.
- `gap: 24px` adds 24 pixels of space between them.

On your own page, keep your existing styles. Add just the four highlighted lines inside the rule for the container that holds both items. The practice project already sets the photo's width and lets the text fill the space beside it.

</TabItem>
</Tabs>

## 3. Check the result at two sizes

In Pro, turn off the <TutorialIcon name="pen" label="pen button" /> to see the finished page without selection outlines.

If the editor and Live Preview are side by side, drag the divider to the right to narrow the preview. Drag it back to the left to widen it.

- **Wide preview:** photo on the left, text on the right, with a gap between them.
- **Phone preview:** click the small down arrow next to the device icon in the preview toolbar. Select **iPhone 14 (390px)** or another phone width. The text should sit below the photo, with no need to scroll left or right. Select **Fit to screen** to return to the full preview width.

[![The finished photo and text row in the wide Live Preview in Phoenix Code](/tutorials/media/layout-result-desktop.png)](/tutorials/media/layout-result-desktop.png)

## Use the layout on your own page

To move a whole row to the middle of a box, try [Center text and buttons](/docs/tutorials/center-text-and-buttons).

On your own page, put the image and a text `<div>` inside the same `<section>` or `<div>`. Apply **Flex** to the outer element using the steps for your edition above. Keep the heading and paragraphs inside the text element so they move together.

To use the CSS below, give the outer element `class="feature"` and the text element `class="feature-text"`, as in the HTML example. Add these settings to your stylesheet below the `.feature` rule so the image and text fit both wide and narrow screens:

```css
.feature img {
  display: block;
  width: 320px;
  max-width: 100%;
  height: auto;
}

.feature-text {
  flex: 1 1 260px;
  min-width: 0;
}
```

The photo is `320px` wide but can shrink to fit its container. The text uses `260px` as a starting width and grows to fill the space beside the photo. Change these two sizes to suit your content.

Need a different picture? Follow [Add an image to your website](/docs/tutorials/add-images). For more controls, see the [Styles Bar Layout guide](/docs/Pro%20Features/styles-bar#layout) or [MDN's introduction to Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts).

## Frequently asked questions

<details>
<summary>Why is the text still below the image?</summary>

Check that **Flex** is set on the container holding both the image and the text. In Community, make sure you've saved `styles.css` and linked it from `index.html`. On a narrow screen, the text should be below the photo. Widen the preview or choose **Fit to screen** to see the row.

</details>

<details>
<summary>Can I put two images side by side instead?</summary>

Yes. Put both `<img>` elements directly inside the same container and apply the same Flex, Wrap, and Gap settings to it. Set the image widths so both fit in the row. Keep Wrap on so one image can go below the other on smaller screens.

</details>

<details>
<summary>Do I need Phoenix Pro for Flexbox?</summary>

No. Flexbox works in both editions. In Pro, use the Layout controls. In Community, edit the CSS and check your changes in Live Preview.

</details>
