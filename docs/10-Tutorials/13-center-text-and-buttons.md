---
title: Center text and buttons in a div in Phoenix Code
sidebar_label: Center text and buttons
slug: /tutorials/center-text-and-buttons
description: Center text and buttons in a div with Phoenix Pro or Community, then move the whole group to the middle of the page in Design Mode or with CSS.
image: /tutorials/media/center-buttons-result.png
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import videos from '@site/src/data/center-buttons-videos.json';

To center **text**, select the heading or paragraph and change its text alignment. To center **two buttons together**, select the box around both buttons and change its layout.

In this example, you'll center **Choose a drink** above a green box, then move **Tea** and **Coffee** to the middle of the box.

Already have the buttons in place? [Center the whole container on the page](#center-container-on-page).

![The heading is centered above the green box. Tea and Coffee sit side by side, with equal space above and below them.](/tutorials/media/center-buttons-result.png)

## 1. Open the practice page

1. [Download the Tea and Coffee project](pathname:///tutorials/center-buttons.zip). Extract the ZIP. On Windows, right-click it and choose **Extract All**. On macOS, double-click it. On Linux, use **Extract** in your file manager.
2. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus" /> at the top left. Choose **Open Folder…** and select the extracted `center-buttons` folder containing `index.html` and `styles.css`.
3. Open `index.html`. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If prompted for this project, choose **Trust & Execute Preview**.

The heading starts on the left. Both buttons sit near the top left of the green box. The sample buttons are for layout practice only.

For help opening a local folder in the desktop app or in Chrome or Edge, see [Open Folder](/docs/quick-start-project#open-folder).

## 2. Center the heading and both buttons

Pick the edition you're using. If you want to try both, start each with a fresh copy of the practice folder. Pro saves these changes directly in the HTML, where they take priority over the stylesheet.

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Center the heading in Design Mode {#pro-center-text}

The clip starts in Design Mode with the orange pen on. Watch which part of the page gets selected each time.

<RecordedVideo video={videos.pro} preload="none" showWatchLink />

1. In the Live Preview toolbar, click the <TutorialIcon name="expand" label="maximize icon" /> to enter **Design Mode**. If the code editor is already hidden, you're there.
2. If the <TutorialIcon name="pen" label="pen" /> is gray, click it. An <TutorialIcon name="pen" active label="orange pen" /> means **Edit Mode** is on.
3. Click **Choose a drink** in the preview. The floating toolbar should say **h1**. Leave **Save changes to** set to **Inline** in the Styles Bar.
4. Click **Text style** (the **T** in the Styles Bar). Under **Format → Text alignment**, click **Align center**, the second icon with centered lines. Close the panel with **×**.

<a href="/tutorials/media/center-buttons-text.png">
  <img src="/tutorials/media/center-buttons-text.png" width="412" height="289" alt="The Format tab with Align center selected under Text alignment" />
</a>

Only the heading should move. The two buttons are inside a different element.

### Center the buttons in their box {#pro-center-buttons}

1. Click the empty green space below the buttons. The blue outline should surround **both** buttons. Check for **div** and **.actions** in the floating toolbar.
2. Click <TutorialIcon name="layout" label="Layout" /> in the Styles Bar. Look for a rectangle divided into smaller boxes.
3. Under **Display**, change **Block** to **Flex**. Leave **Direction** on **Row**, the arrow pointing right.
4. Under **Placement**, click the **middle dot** in the grid of nine dots. Its tooltip says **Center**.
5. Set **Gap** to `12`, keep **px**, and press **Enter**. Close the panel and save with `Ctrl+S` on Windows or Linux, or `Cmd+S` on macOS.
6. Click the orange pen to turn off Edit Mode. The selection toolbar disappears so you can see the whole heading.

<a href="/tutorials/media/center-buttons-layout.png">
  <img src="/tutorials/media/center-buttons-layout.png" width="412" height="462" alt="The Layout panel shows Flex, Row, the middle Placement dot selected, and a 12 px gap" />
</a>

If the outline surrounds just **Tea** or **Coffee**, click an empty part of the green box and try again. Changing a single button's alignment can move its label while leaving the button in place.

</TabItem>
<TabItem value="community" label="Community (free)">

### Center the text and buttons with CSS {#community-center}

1. In `index.html`, find the heading and the two buttons. Both buttons are inside the same `div` with the class `actions`. Leave this HTML in place.

   ```html
   <h1>Choose a drink</h1>
   <div class="actions">
     <button type="button">Tea</button>
     <button type="button">Coffee</button>
   </div>
   ```

2. Click `styles.css` in the file list. At the bottom, below the comment **Add your centering rules below**, paste these rules.

   ```css
   h1 {
     text-align: center;
   }

   .actions {
     display: flex;
     justify-content: center;
     align-items: center;
     gap: 12px;
   }
   ```

3. Click the <TutorialIcon name="save" label="Save File icon" /> to save `styles.css`. You can also press `Ctrl+S` on Windows or Linux, or `Cmd+S` on macOS. Open `index.html` again to check Live Preview.

<RecordedVideo video={videos.community} preload="none" showWatchLink />

`text-align` centers the words in the heading. The dot in `.actions` selects the box by its class name. With the buttons in a row, `justify-content` moves them horizontally and `align-items` moves them vertically. The `gap` keeps them apart.

</TabItem>
</Tabs>

## 3. Check your page

The heading should be centered over the box. **Tea** and **Coffee** should sit together in the middle with a small gap. Narrow the preview and check that the pair stays centered.

## Center the whole container on the page {#center-container-on-page}

To move **Choose a drink** and the green box together, select the space around the whole group. The outer container needs to be taller than the group so there's room to move it down.

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Center the group in Design Mode {#pro-center-container}

Open `page.html` in the [Tea and Coffee project](pathname:///tutorials/center-buttons.zip). This second practice page starts with the heading and buttons together at the top left. A white box called `.page` fills the preview.

In Live Preview, click the <TutorialIcon name="expand" label="maximize icon" /> to enter **Design Mode**. If the pen is gray, click it to turn on **Edit Mode**. The video starts with the <TutorialIcon name="pen" active label="orange pen" /> on.

1. Click the **white space below the green box**. Check that the blue toolbar says **div** and **.page**. If it says **.actions**, you selected the green box.
2. Click <TutorialIcon name="layout" label="Layout" /> in the bottom bar. Under **Display**, click **Block** and choose **Flex**.
3. Under **Placement**, click the **middle dot** in the grid of nine dots. The heading and green box move together.
4. Close the panel with **×** and save with **Ctrl+S** or **Command+S** on Mac. Click the orange pen to hide the editing controls.

<RecordedVideo video={videos.pagePro} preload="none" showWatchLink />

On your own page, select the parent that surrounds the entire group. The practice page gives that parent a minimum height of `100dvh`, the height of the visible browser window.

</TabItem>
<TabItem value="community" label="Community (free)">

### Center the group with CSS {#community-center-container}

Continue in `index.html` from step 2 with Live Preview beside the editor. The `<main>` element holds the heading and the green box.

1. In `index.html`, click the opening `<main>` tag above **Choose a drink**. In Highlight Mode, the outline in Live Preview surrounds the heading and the green box.
2. Open `styles.css`. Keep the earlier rules and paste this CSS on a new line after the last `}`.

   ```css
   body {
     margin: 0;
     min-height: 100dvh;
     display: flex;
   }

   main {
     width: 90%;
     max-width: 360px;
     margin: auto;
   }

   h1 { margin-top: 0; }
   ```

3. Click <TutorialIcon name="save" label="Save File" /> to the left of the editor. Drag the divider between the editor and Live Preview to the right. The heading and box should stay in the middle, with equal space above and below the group.

<RecordedVideo video={videos.page} preload="none" showWatchLink />

`min-height: 100dvh` makes the page at least as tall as the visible browser window. With `display: flex` on the parent, `margin: auto` centers `main` in both directions. The box can shrink on narrow screens.

On this practice page, `main` is the only element inside `body`. If your page also has a header or footer, apply the flex layout to the section that should hold the centered content. Give that section enough height for the content to move.

</TabItem>
</Tabs>

## Use the same steps on your own page

**How do I center text in a div?** If the div contains a line of text, select it and choose **Align center**. In CSS, if your HTML is `<div class="message">Welcome</div>`, use `.message { text-align: center; }`.

**Why didn't the buttons move vertically?** A box that's only as tall as its buttons has no extra height. The practice project gives `.actions` a `min-height` of `180px`. Try adding `min-height: 180px;` to your own container's CSS rule.

**How do I center a box horizontally only?** Give the box a maximum width and let the browser split the leftover space between its side margins. This is how the practice page starts.

```css
main {
  max-width: 520px;
  margin-inline: auto;
}
```

To arrange a photo and a paragraph in a row, see [Put an image next to text](/docs/tutorials/image-text-layout).
