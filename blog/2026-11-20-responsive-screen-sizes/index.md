---
slug: test-website-on-different-screen-sizes
title: How to Test Your Website on Different Screen Sizes
description: Preview one HTML page at desktop, tablet, and phone widths. Find the card that makes the phone scroll sideways, fix its CSS, and check all three sizes again.
image: /tutorials/media/responsive-card-mobile-fit.png
date: 2026-11-20
authors:
  - key: charly
    name: Charly Abraham
tags: [Tools, HTML, CSS]
---

If your website scrolls sideways on a phone, a single wide box can be the cause. The **Woodland loop** card below fits on a laptop and a tablet, but the distance disappears off the right edge on a phone. Try the three screen widths in the free Phoenix HTML Viewer, then add one line of CSS to bring **2 miles** back into view.

<!-- truncate -->

import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import video from '@site/src/data/fix-mobile-overflow-video.json';
import sideways from '@site/src/data/sideways-scrolling-video.json';

**Already in Phoenix Code?** [Try the card in Live Preview](#sideways-scrolling) or [test your own project](#test-a-project-with-separate-files).

## Open the same page at three widths

1. Open the [Phoenix HTML Viewer](https://phcode.dev/tools/html-viewer.html) in a new tab. On this page, use the copy button at the top right of the code block below.
2. Paste it into **HTML source** in the viewer. If you see separate **Source** and **Preview** tabs, paste into **Source** and switch to **Preview**.
3. Under **Rendered preview**, open the menu that says **Responsive**. Choose **Desktop**, then **Tablet**, then **Mobile**. Look for **2 miles** at the top right of the green card each time.

```html
<!doctype html>
<html lang="en">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Weekend walks</title>
  <style>
    body { margin: 0; font: 18px/1.5 system-ui, sans-serif; }
    .walk {
      box-sizing: border-box;
      width: 720px;
      padding: 24px;
      color: #173c32;
      background: #e5f2e8;
    }
    .distance { float: right; }
  </style>
</head>
<body>
  <main class="walk">
    <strong class="distance">2 miles</strong>
    <h1>Woodland loop</h1>
    <p>Start at the old oak and follow the green signs.</p>
  </main>
</body>
</html>
```

| Screen width | What you should see |
| --- | --- |
| Desktop, 1280 pixels | The full green card and some white space to its right. |
| Tablet, 768 pixels | The full card, with a much smaller gap on the right. |
| Mobile, 390 pixels | The heading is visible. You have to scroll sideways inside the preview to reach **2 miles**. |

<a href="/tutorials/media/responsive-card-mobile-overflow.png"><img src="/tutorials/media/responsive-card-mobile-overflow.png" width="692" height="350" style={{height: 'auto'}} loading="lazy" alt="Mobile is selected in the Phoenix HTML Viewer. The Woodland loop heading is visible, but the distance lies outside the right edge of the phone preview." /></a>

## Fix horizontal scrolling on mobile with CSS {#fix-the-card-and-test-again}

If only the code runs off the screen in Phoenix Code, [turn on Word Wrap](/docs/editing-text#word-wrap). Use the CSS below when the **page** is too wide.

With the [Woodland loop example](#open-the-same-page-at-three-widths) open, find `.walk` near the top of **HTML source**. Click just after the semicolon in `width: 720px;` and press **Enter**. Add this line below it.

```css
max-width: 100%;
```

The recording starts with the example open at **Tablet**.

<RecordedVideo video={video} showWatchLink />

Switch back to **Preview** if needed. At **Mobile**, you should see **2 miles** and **Woodland loop** together without scrolling sideways. At **Tablet** and **Desktop**, the card still stops at 720 pixels.

<a href="/tutorials/media/responsive-card-mobile-fit.png"><img src="/tutorials/media/responsive-card-mobile-fit.png" width="692" height="350" style={{height: 'auto'}} loading="lazy" alt="After adding max-width, the Mobile preview shows both Woodland loop and 2 miles inside the green card. The description wraps within its right edge." /></a>

**Why did that work?** The card asked for 720 pixels when only 390 were available. `max-width: 100%` lets the card shrink to fit. The existing `box-sizing: border-box` keeps the space around the text inside that width. [How CSS max-width works](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/max-width)

For a page with a sidebar, you can also move the two columns into reading order on a phone. [Build a responsive CSS Grid sidebar](/blog/responsive-css-grid-sidebar).

## When the code and Live Preview both scroll sideways {#sideways-scrolling}

Look for a horizontal scroll bar under the code and another under the page. In **Phoenix Pro** and **Community (free)**, you can fix each side separately.

1. [Create a new `index.html` in an empty folder](/blog/how-to-create-an-html-file#create-a-file-named-indexhtml). Paste the [Woodland loop example](#open-the-same-page-at-three-widths) into the empty file and choose **File → Save File**.
2. If you see only code, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If the preview fills the window, click the <TutorialIcon name="restore" label="restore icon" /> in its toolbar. Drag the divider to the right until **2 miles** disappears.
3. **In the editor**, choose **View → Word Wrap** if it’s unchecked. The long lines now fit. The distance is still missing in Live Preview.
4. **For the page**, find `.walk`. Click at the end of `width: 720px;`, press **Enter** and type `max-width: 100%;`. Click <TutorialIcon name="save" label="Save File" /> on the left.

<div style={{width: 'min(100%, 88vh)', maxWidth: sideways.width, marginInline: 'auto'}}>
  <RecordedVideo video={sideways} preload="none" showWatchLink />
</div>

**Check the result.** You should see **2 miles** at the top right of the card. Drag the divider back to the left. The card grows until it reaches 720 pixels.

<a href="/tutorials/media/sideways-scrolling-fit.png"><img src="/tutorials/media/sideways-scrolling-fit.png" width="922" height="542" style={{height: 'auto'}} loading="lazy" alt="Line 11 sets max-width to 100% below width in the .walk rule. The narrow Live Preview shows 2 miles and the full sentence below Woodland loop." /></a>

## Test a project with separate files

If your page uses a separate stylesheet or pictures, [open the whole website folder](/docs/quick-start-project#open-folder) in Phoenix Code and double-click your HTML file. If you see only code, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right to open Live Preview.

- In **Phoenix Pro**, [choose a phone or tablet width in Device Preview](/docs/Pro%20Features/device-preview?edition=pro#phone-width).
- In **Community (free)**, [drag the divider to narrow Live Preview](/docs/Pro%20Features/device-preview?edition=community#drag-the-divider).

If a box sticks out, check its width in your stylesheet. If the width is fixed, [try adding a maximum width](#fix-the-card-and-test-again) to that box. Save the stylesheet and check the narrow and wide layouts again. Open your published page on a real phone to test the links and keyboard.

[Styles or pictures missing from the preview?](/blog/html-preview-missing-css-images-javascript)
