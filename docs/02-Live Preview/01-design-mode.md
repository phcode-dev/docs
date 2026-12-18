---
title: Design Mode
slug: "/design-mode"
description: Expand Live Preview in Phoenix Code, bring the code editor back and learn when to use Edit Mode to change the page.
---

import React from 'react';
import VideoPlayer from '@site/src/components/Video/player';

**Design Mode** hides the code editor to give Live Preview more space. You can switch it on and off in **Phoenix Pro** and **Community (free)**. If you see a full-width page and want your code back, click the **expand** icon beside **Reload** in Live Preview.

To change text directly on the page, use [Edit Mode](/docs/Pro%20Features/live-preview-edit) in Phoenix Pro. To change the HTML in either edition, leave Design Mode and edit the code beside the preview.

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/design-mode/design-mode.mp4"
/>

## Why use Design Mode

- **Check the page layout.** See how headings, images and navigation fit when the preview has more space.
- **Try different screen sizes.** In Phoenix Pro, [Device Preview](/docs/Pro%20Features/device-preview) shows the page at phone, tablet and desktop widths.
- **Review a change.** In the desktop app, keep the [AI panel](/docs/Pro%20Features/ai-chat) open beside the page while you check an edit.

## Switching to Design Mode

There are three ways to switch to Design Mode:

- Click the **Design Mode** button *(pen nib icon)* near the top of the **Control Bar**, the narrow vertical strip between the sidebar and the editor.
- Click the **fullscreen** button *(expand icon)* in the Live Preview toolbar, right after the reload button.
- Choose **File > Toggle Design Mode** from the menu bar.

![Design Mode entry points](../images/designMode/design-mode-toggle.png "Design Mode entry points")

All three toggle the same mode. Use any of them again to switch back to the code editor.

## The Design Mode layout

The sidebar stays visible alongside the expanded preview. Select **Files** to switch between pages. If Live Preview was closed, Phoenix Code opens it for you.

![Design Mode layout](../images/designMode/design-mode-layout.png "Design Mode layout")

To hide the sidebar too, click the **toggle sidebar** button *(double left-arrow icon)* just below the Design Mode toggle in the Control Bar. Click it again to bring the sidebar back.

In Design Mode, the chevron next to the pen icon in the Live Preview toolbar is hidden, so the mode dropdown is not available. The pen still switches Edit Mode on and off.
