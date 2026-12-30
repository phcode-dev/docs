---
slug: responsive-css-grid-sidebar
title: Build a responsive CSS Grid sidebar that stacks on phones
description: Make a header, sidebar, and content area in Phoenix’s CSS Grid Generator. Check the layout at two widths and open the finished HTML file in your browser.
image: /tutorials/media/grid-sidebar-960.png
date: 2026-11-20
authors:
  - key: charly
    name: Charly Abraham
tags: [Tools, CSS, HTML]
---

A walking guide needs room for a list of walks beside the route description. On a phone, people should be able to read the description without scrolling sideways. You can build both layouts in Phoenix’s free CSS Grid Generator and download a single HTML file that switches between them.

You’ll make three blocks called **Trail notes**, **Walks**, and **Route details**. All you need is a browser.

<!-- truncate -->

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import video from '@site/src/data/stack-grid-sidebar-video.json';

## Set up the sidebar

1. Open the [CSS Grid Generator](https://phcode.dev/tools/css-grid-generator.html). At the top of the builder, choose **Sidebar**. The first block stretches across the top. The two below it share a row.
2. On a phone, tap **Layout controls**. Under **Selected item**, choose **Item 1**. Type `Trail notes` in **Label**. Press **Tab** or tap outside the field.
3. Use the same menu to select **Item 2** and name it `Walks`. Name **Item 3** `Route details`. Leave **Stack on small screens** checked.

<a href="/tutorials/media/grid-sidebar-controls.png"><img src="/tutorials/media/grid-sidebar-controls.png" width="352" height="321" style={{height: 'auto'}} loading="lazy" alt="In Layout controls, Stack on small screens is checked and the Label field for item 3 contains Route details." /></a>

Beside **Live preview**, open the width menu and choose **Desktop · 960px**. On a phone, tap **Preview & code** first.

The preset uses four equal columns. The heading spans all four. Below it, **Walks** takes the first column and **Route details** takes the other three.

<a href="/tutorials/media/grid-sidebar-960.png"><img src="/tutorials/media/grid-sidebar-960.png" width="908" height="565" style={{height: 'auto'}} loading="lazy" alt="The 960-pixel grid preview shows Trail notes across the top, Walks in the narrow left column, and Route details beside it." /></a>

## Stack the sidebar on a phone {#check-what-happens-on-a-phone}

In the [CSS Grid Generator](https://phcode.dev/tools/css-grid-generator.html), open the width menu beside **Live preview** and choose **Mobile · 375px**. Look for **Stacked layout** under the preview. From top to bottom, you should see **Trail notes**, **Walks**, then **Route details**.

<a href="/tutorials/media/grid-sidebar-375.png"><img src="/tutorials/media/grid-sidebar-375.png" width="908" height="590" style={{height: 'auto'}} loading="lazy" alt="The 375-pixel preview shows the three labeled blocks in one column with Route details below Walks." /></a>

**Still seeing two columns?** Look under **Layout** and check **Stack on small screens**. On a phone, tap **Layout controls** to find the checkbox, then **Preview & code** to see the change.

The recording starts with all three labels in place. Watch what happens to **Walks** when you turn stacking off and back on.

<RecordedVideo video={video} showWatchLink />

## Save and try the finished page

1. Click **Download HTML** below the code. Open `phoenix-grid.html` from your browser’s downloads.
2. On a computer, make the browser window narrower. At 640 pixels or less the blocks stack. Make it wider again and **Walks** moves back beside **Route details**. The rule `@media (max-width: 640px)` in the downloaded file controls the switch.
3. To use your own text, [open the downloaded HTML file in Phoenix Code](/docs/quick-start-project#one-file). Find `Route details` inside `<body>` and replace just those words with `Start at the old oak.` Choose **File → Save File** and reload the page in your browser. You should see the new sentence in the green block.

Keep the three blocks in the order you want people to read them on a phone. To check both layouts inside Phoenix Code, [choose a device width in Phoenix Pro](/docs/Pro%20Features/device-preview?edition=pro#phone-width) or [drag the divider in Community](/docs/Pro%20Features/device-preview?edition=community#drag-the-divider).

If your own content sticks out past the right edge after the columns stack, check whether an item inside the grid has a fixed width. [Test a page at different screen sizes](/blog/test-website-on-different-screen-sizes).
