---
slug: open-an-html-file-in-chrome
title: How to Open an HTML File in Chrome
description: Open index.html in Chrome on Windows, Mac or Linux. Edit the same file in Phoenix Code, reload the page and fix missing styles or images.
image: /tutorials/media/chrome-local-html.png
date: 2026-11-20
authors:
  - key: charly
    name: Charly Abraham
tags: [Tools, HTML]
---

In Chrome, press **Ctrl+O** on Windows or Linux, or **Command+O** on a Mac. Find your `.html` file and double-click it. Chrome opens the page from your computer. You can check it before you publish it.

<!-- truncate -->

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import videos from '@site/src/data/chrome-html-videos.json';

## Open a page from a folder

Already looking at your page? [Make a change and reload it](#see-the-html-and-check-a-saved-change). If you have a blank folder, [create your first HTML file](/blog/how-to-create-an-html-file).

1. To follow along, download the <a href="/tutorials/first-website.zip" download="first-website.zip">Trail Notes practice website</a> and extract the ZIP. Keep `index.html`, `styles.css` and the `images` folder together.
2. Click **+** beside the current Chrome tab. Press **Ctrl+O** (**Command+O** on Mac), open the extracted `first-website` folder and double-click **index.html**.
3. Look for **A little time outside.** above a picture of a winding trail. The address bar shows **File** and a path ending in `first-website/index.html`. Click **About** to check the second page, then use the back arrow to return.

<a href="/tutorials/media/chrome-local-html.png"><img src="/tutorials/media/chrome-local-html.png" width="1004" height="860" style={{height: 'auto'}} loading="lazy" alt="Chrome shows the local file first-website/index.html with a green heading, an About link and a winding trail." /></a>

## Edit the page and reload it in Chrome {#see-the-html-and-check-a-saved-change}

Leave the Chrome tab open. In Phoenix Code, [open the same folder](/docs/quick-start-project#open-folder) and click **index.html** in **Files**. If you can’t see the page, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right to open **Live Preview**.

The videos start with the project open in Phoenix Code on Linux. On a Mac, use **Command** in place of **Ctrl** for the shortcuts shown here.

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Change the heading in Live Preview {#edit-in-phoenix-pro}

<RecordedVideo video={videos.pro} preload="none" showWatchLink />

1. Click the <TutorialIcon name="expand" label="maximize icon" /> above the preview to enter **Design Mode**. Look for the <TutorialIcon name="pen" active label="orange pen" />. If the pen is gray, click it to turn on **Edit Mode**.
2. Double-click **A little time outside.** on the page. When the text toolbar appears, press **Ctrl+A** (**Command+A** on Mac). Check that only the heading is selected.

   <a href="/tutorials/media/chrome-pro-edit-heading.png"><img src="/tutorials/media/chrome-pro-edit-heading.png" width="1168" height="358" style={{height: 'auto'}} loading="lazy" alt="The heading alone is selected in Design Mode. The text toolbar floats just above it." /></a>

3. Type `My weekend walks.` and press **Enter**. Click the <TutorialIcon name="save" label="floppy disk" /> beside the file list to **Save File**.

</TabItem>
<TabItem value="community" label="Community (free)">

### Change the heading in HTML {#edit-the-html-in-community}

<RecordedVideo video={videos.community} preload="none" showWatchLink />

1. Click the <TutorialIcon name="modes" label="down arrow beside the pen" /> above Live Preview and choose **Highlight Mode**.
2. Click **A little time outside.** in the preview. Phoenix Code takes you to the matching `<h1>` on line 20 of the sample.

   <a href="/tutorials/media/chrome-highlight-heading.png"><img src="/tutorials/media/chrome-highlight-heading.png" width="1136" height="516" style={{height: 'auto'}} loading="lazy" alt="The heading outlined in the preview matches the highlighted h1 tags on line 20 of index.html." /></a>

3. Drag across just the words between `<h1>` and `</h1>` and type `My weekend walks.` Keep both tags. Check the new heading in Live Preview.
4. Choose **File → Save File** or press **Ctrl+S** (**Command+S** on Mac).

</TabItem>
</Tabs>

Return to **Home | Trail Notes** in Chrome and click **Reload**, the circular arrow beside the address bar. The page should now say **My weekend walks.** The tab still says **Home | Trail Notes** because Chrome uses the page’s `<title>` for that label.

## How do I view the HTML source?

Press **Ctrl+U** on Windows or Linux, or **Command+Option+U** on Mac. Chrome opens a read-only tab whose address starts with `view-source:`. In the sample, `href="styles.css"` tells Chrome which stylesheet to load. [Chrome keyboard shortcuts](https://support.google.com/chrome/answer/157179?hl=en)

<a href="/tutorials/media/chrome-local-html-source.png"><img src="/tutorials/media/chrome-local-html-source.png" width="1000" height="248" style={{height: 'auto'}} loading="lazy" alt="Chrome’s source tab shows the link to styles.css inside the head of index.html." /></a>

## Why do I see tags or a missing image?

- **The tab shows HTML tags.** If the address starts with `view-source:`, switch back to the page tab. If the filename ends in `.html.txt`, save it as plain text named `index.html` in your editor and open that file.
- **The page looks plain or the picture is missing.** Extract the whole ZIP. In the sample, `styles.css` belongs beside `index.html` and `trail.svg` belongs in `images`.
- **Live Preview changed but Chrome still shows the old heading.** Save the file, then reload the page in Chrome. If you extracted the ZIP twice, check the folder in Chrome’s address bar against the folder you opened in Phoenix Code.

## Can I preview just one HTML file online?

Yes. Open the [Phoenix HTML Viewer](https://phcode.dev/tools/html-viewer.html), click **Open .html file** and select your file. If you see **Source** and **Preview** tabs, select **Preview**. The viewer reads the file you chose. The sample’s stylesheet and illustration stay in the project folder. To see the complete site, open the local `index.html` directly in Chrome.

[Troubleshoot missing CSS, images or JavaScript](/blog/html-preview-missing-css-images-javascript) or [test your site on different screen sizes](/blog/test-website-on-different-screen-sizes).
