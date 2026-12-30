---
slug: how-to-add-a-favicon-in-html
title: How to add a favicon in HTML with a PNG or ICO file
description: Copy the HTML for a PNG or ICO favicon, see where to put the file and check the browser tab. Fix a missing icon on a local page or a page in a subfolder.
image: /tutorials/media/favicon-generator-tab-previews.png
date: 2026-11-20
authors:
  - key: charly
    name: Charly Abraham
tags: [Tools, HTML]
---

A favicon is the small picture beside a page title in a browser tab. Put your PNG or ICO file in the same folder as `index.html`, then add a link to it inside `<head>`. If you need to turn a logo into icons, [make the icon files](/blog/how-to-add-a-favicon-in-html#make-the-icon-files) first.

<!-- truncate -->

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import video from '@site/src/data/favicon-html-video.json';

## Add an existing favicon

Open `index.html` in **Phoenix Pro** or **Community (free)**. Find `</head>` near the top of the file. Copy **one** of the following lines just above it. If you already have a line with `rel="icon"`, replace that line.

**PNG example** (`favicon.png`)

```html
<link rel="icon" type="image/png" href="favicon.png">
```

**ICO example** (`favicon.ico`)

```html
<link rel="icon" href="favicon.ico">
```

Match the filename in `href` to yours, including capital letters and the extension. For example, if your file is `Logo.png`, use `href="Logo.png"`. Choose **File → Save File**, reload the page and look for your icon on the tab.

These examples also work when you [open a local HTML file in Chrome](/blog/open-an-html-file-in-chrome). If the icon appears on the home page but is missing from another page, check [how to link it from a subfolder](#link-the-files-from-each-html-page).

## Make the icon files

Open the [Phoenix Code Favicon Generator](https://phcode.dev/tools/favicon-generator.html). The video uses the sample **F** and a Trail Notes practice site running on a local web server. Its home page is at the site root, so the copied links work as written.

<RecordedVideo video={video} showWatchLink />

1. Click **Choose image** to open a PNG, JPG or WebP file. To follow along without artwork, click **Try a sample**.
2. Look at **Light tab** and **Dark tab**. Both show the icon at 16 × 16 pixels. If the lettering disappears at this size, try a single letter or a simpler shape.
3. Click **Download icons** and open your **Downloads** folder. Right-click `favicon.zip` and choose **Extract All** on Windows or **Extract** in Ubuntu Files. On a Mac, double-click the ZIP.
4. Open the extracted folder. Select `favicon.ico`, `favicon-96x96.png` and `apple-touch-icon.png`. Copy the three files into the folder that holds `index.html`. You can leave `README.txt` behind.

<a href="/tutorials/media/favicon-generator-tab-previews.png"><img src="/tutorials/media/favicon-generator-tab-previews.png" width="574" height="512" style={{height: 'auto'}} loading="lazy" alt="Favicon Generator shows the sample letter F beside the page title on light and dark tabs, above the Download icons button." /></a>

## Link the files from each HTML page

In the generator, scroll to **Add it to your website** and click **Copy HTML**. A leading `/` starts at the root of the website. For a page opened directly from your computer with `file:`, use the [same-folder link](#add-an-existing-favicon) instead.

| Where the icon file opens | What to use |
| --- | --- |
| `https://example.com/favicon.ico` | Use the generator’s HTML as copied. |
| `https://example.com/trail-notes/favicon.ico` | Add `/trail-notes/` before each filename as shown below. Substitute your own public folder name. |

**Site at the root.** Open `index.html` in Phoenix Code. Make a new line before `</head>`, paste the copied links and choose **File → Save File**. Repeat on each page. Publish the HTML and the three icons together, then [check your tabs](#check-the-icon-on-both-pages).

**Site in a subfolder.** Suppose the site lives at `https://example.com/trail-notes/` with this layout.

```text
trail-notes/
├── index.html
├── favicon.ico
├── favicon-96x96.png
├── apple-touch-icon.png
└── guides/
    └── about.html
```

Use these three lines just before `</head>` in both `index.html` and `guides/about.html`. Replace existing icon links so they don’t compete. Save both files and publish them along with the icons.

```html
<link rel="icon" href="/trail-notes/favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" type="image/png" href="/trail-notes/favicon-96x96.png" sizes="96x96">
<link rel="apple-touch-icon" href="/trail-notes/apple-touch-icon.png" sizes="180x180">
```

The first two links give browsers a choice of tab icons. The last supplies the icon for an Apple home-screen shortcut. Both HTML pages can use the same links because each address starts at the domain root.

## Check the icon on both pages

1. Open the published home page in its own browser tab. Look to the left of its title for your icon.
2. Open the nested About page in a second tab. It should show the same icon. If only the home page works, look for `href="favicon.ico"` on the About page. That spelling makes the browser look for `guides/favicon.ico`. Use the shared path from the example.
3. If the icon is missing on both pages, open its address directly on your own domain. For Trail Notes, that path is `/trail-notes/favicon-96x96.png`. You should see the image. A missing-page message or your site’s home page means the image is unavailable at that address.

<a href="/tutorials/media/favicon-chrome-tabs.png"><img src="/tutorials/media/favicon-chrome-tabs.png" width="664" height="108" style={{height: 'auto'}} loading="lazy" alt="The Home and About tabs both show the orange F. The About page is inside the guides folder." /></a>

If the image opens directly but the tab still shows an old icon, try a fresh private window. To see which icon URL the browser requested, open developer tools, select **Network**, and reload the page. [Check a failed resource in an HTML preview](/blog/html-preview-missing-css-images-javascript#check-a-failed-resource).
