---
slug: how-to-add-a-favicon-in-html
title: How to Add a Favicon in HTML
description: Add a favicon to your HTML pages, choose the right icon path for a site in a subfolder, and check it from a browser tab.
image: /tutorials/media/favicon-generator-tab-previews.png
date: 2026-11-20
authors:
  - key: charly
    name: Charly Abraham
tags: [Tools, HTML]
---

A favicon is the small picture beside a page title in a browser tab. If you already have an icon, one line in your HTML can put it on the tab. If you’re starting with a logo, you can make the icon and use it on every page of your site.

<!-- truncate -->

## Add an existing favicon

Put `favicon.ico` at the top of your published site. For example, if your site is `https://example.com`, the icon should open at `https://example.com/favicon.ico`. In each HTML page, add this line just before `</head>`, or update the existing icon link.

```html
<link rel="icon" href="/favicon.ico">
```

Save and publish the HTML and icon, then open the page in a new browser tab. If your site lives in a folder such as `/trail-notes/`, use `href="/trail-notes/favicon.ico"` instead. [Check the icon on both pages](#check-the-icon-on-both-pages).

## Make the icon files

1. Open the free [Phoenix Code Favicon Generator](https://phcode.dev/tools/favicon-generator.html). Click **Choose image** to open a PNG, JPG, or WebP file. To follow along without artwork, click **Try a sample**.
2. Look at **Light tab** and **Dark tab**. Both show the icon at 16 × 16 pixels. If the lettering disappears at this size, try a single letter or a simpler shape.
3. Click **Download icons** and extract `favicon.zip`. Copy `favicon.ico`, `favicon-96x96.png`, and `apple-touch-icon.png` into the folder that holds your home page. The ZIP also includes a `README.txt` you can keep for reference.

<a href="/tutorials/media/favicon-generator-tab-previews.png"><img src="/tutorials/media/favicon-generator-tab-previews.png" width="574" height="512" style={{height: 'auto'}} loading="lazy" alt="Favicon Generator shows the sample letter F beside the page title on light and dark tabs, above the Download icons button." /></a>

## Link the files from each HTML page

In the generator, scroll to **Add it to your website** and click **Copy HTML**. The links start with `/`, which means the top of your domain. Check the address where your icon will be published before pasting them.

| Where the icon file opens | What to use |
| --- | --- |
| `https://example.com/favicon.ico` | Use the generator’s HTML as copied. |
| `https://example.com/trail-notes/favicon.ico` | Add `/trail-notes/` before each filename as shown below. Substitute your own public folder name. |

For the second case, the project folder contains these files.

```text
trail-notes/
├── index.html
├── favicon.ico
├── favicon-96x96.png
├── apple-touch-icon.png
└── guides/
    └── about.html
```

Open `index.html` in your editor. Place these three lines just before `</head>`. If the page already has icon links, update their paths. Do the same in `guides/about.html`, then save both files and publish them along with the icons.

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

If the image opens directly but the tab still shows an old icon, try a fresh private window. To see which icon URL the browser requested, open developer tools, select **Network**, and reload the page. [Check a failed resource in an HTML preview](/blog/html-preview-missing-css-images-javascript#check-a-failed-resource).
