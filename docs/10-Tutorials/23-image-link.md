---
title: How to make an image a link in HTML
sidebar_label: Make an image clickable
slug: /tutorials/image-link
description: Make a picture open another page in Phoenix Code. Link the hills to the About page in Live Preview or HTML, then test the link with a mouse and keyboard.
image: /tutorials/media/image-link-html.png
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import videos from '@site/src/data/image-link-videos.json';

To make an image clickable, put the whole `<img>` tag between `<a href="about.html">` and `</a>`. The picture stays in place. Clicking it opens the About page.

Try it on the green hills in **Trail Notes**. In **Phoenix Pro**, you can add the link directly in Live Preview. In **Community (free)**, you can paste the HTML below.

## 1. Open the page with the hills {#open-the-page}

Already have a page with a picture? [Use your own image](#link-the-picture) and choose the page it should open.

1. [Download Trail Notes (ZIP)](pathname:///tutorials/first-website.zip). In **Downloads**, find `first-website.zip`. On Windows, right-click it and choose **Extract All… → Extract**. On Mac, double-click it. On Linux, right-click it and choose **Extract Here**.
2. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus sign" /> at the top left, then **Open Folder…**. Open the extracted **first-website** folder. If there's another **first-website** inside, open that one too.
3. When you see the **images** folder, stay where you are. Click **Select Folder** on Windows, **Open** on Mac, or **Select** or **Open** on Linux. In a browser, click **Allow** if asked to view the folder.
4. Under **Files** on the left, double-click `index.html`. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If asked, choose **Trust & Execute Preview** for this practice site.

Look for **A little time outside.** above the hills. The file `about.html` should be beside `index.html` in **Files**. [Watch how to open the practice folder](/docs/quick-start-project#practice-site).

## 2. Link the picture {#link-the-picture}

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Wrap the picture in a link in Phoenix Pro {#pro-image-link}

1. Click the <TutorialIcon name="expand" label="maximize icon" /> at the top of Live Preview to enter **Design Mode**. If the <TutorialIcon name="pen" label="pen" /> is gray, click it to turn on **Edit Mode**. It turns orange.
2. Click the hills once. The blue toolbar above the picture should say **img**. If the Image Gallery opens at the bottom, keep working in the blue toolbar.
3. In that toolbar, click the <TutorialIcon name="insert" label="plus sign" />. Under **Insert Element**, choose **Wrap** at the top right. Type the single letter `a` in **Search elements**, then click **Create `<a>`**.

   [![Insert Element with Wrap selected, the letter a in the search field and the Create option below.](/tutorials/media/image-link-wrap.png)](pathname:///tutorials/media/image-link-wrap.png)

4. The toolbar now says **a**. Click the <TutorialIcon name="link" label="chain icon" /> next to **+**. Under **Edit Hyperlink**, replace `#` with `about.html` and press **Enter**.

   [![Edit Hyperlink with about.html in the address field above the hills.](/tutorials/media/image-link-destination.png)](pathname:///tutorials/media/image-link-destination.png)

5. Click the picture again, then click **img** on its blue toolbar to open **Element Properties**. Beside `alt`, replace the description with `About Trail Notes` and press **Enter**. Leave `src` alone.
6. Click the <TutorialIcon name="save" label="Save File icon" /> on the left. If asked, choose **Save changes**. Click the <TutorialIcon name="pen" active label="orange pen" /> to turn off editing before you test the link.

<div style={{width: 'min(100%, 72vh)', maxWidth: videos.pro.width, marginInline: 'auto'}}>
  <RecordedVideo video={videos.pro} preload="none" showWatchLink />
</div>

**No chain icon?** The chain belongs to the link, so it appears when **a** is selected. If a new item appeared below the hills, you may have left **After** selected. Undo that edit with **Ctrl+Z** on Windows or Linux, or **Cmd+Z** on Mac, then choose **Wrap**.

</TabItem>
<TabItem value="community" label="Community (free)">

### Put the image inside an HTML link {#html-image-link}

Keep the code and Live Preview side by side. If the preview fills the app, click its <TutorialIcon name="restore" label="restore icon" />. Already changed the hills to your own photo? [Keep your picture and add the link around it](#own-picture).

1. In `index.html`, find `<img` on line 22. If the end of the line is off the screen, turn on **View → Word Wrap**.
2. For the original hills, use the **Copy** button in the top right of this code block. Move your pointer over the code if the button is hidden.

   <div className="wrap-code">

   ```html
       <a href="about.html">
         <img src="images/trail.svg"
              alt="About Trail Notes"
              width="960" height="480">
       </a>
   ```

   </div>

3. Back in Phoenix Code, drag from the start of line 22 through the final `>` after `height="480"`. Include the whole image tag, even if it takes up several lines on screen.

   [![The full image tag selected on line 22. The paragraph on line 23 is outside the selection.](/tutorials/media/image-link-selection.png)](pathname:///tutorials/media/image-link-selection.png)

4. Choose **Edit → Paste** or press **Ctrl+V** on Windows or Linux, or **Cmd+V** on Mac. You should see one picture in the preview.
5. Click the <TutorialIcon name="save" label="Save File icon" /> to the left of the editor. If asked, choose **Save changes**.

<RecordedVideo video={videos.community} preload="none" showWatchLink />

#### Link your own photo {#own-picture}

Use [Highlight Mode](/docs/tutorials/add-images?edition=community#find-the-pictures-html) to find the picture. Keep your existing `<img>` tag, including its file path, size and classes. Put `<a href="about.html">` just before it and `</a>` just after it. If it already sits inside a link, change the existing `href` instead. Update `alt` to name the destination and save.

</TabItem>
</Tabs>

## 3. Test the link {#test-the-link}

1. In Live Preview, click the hills. The About page should open with **Small walks. Good stories.** Click **Home** at the top to return.
2. Keep the preview active. Press **Tab** until the brown outline moves from **Contact** to the picture. Press **Enter**. The same About page should open.

[![A brown outline surrounds the linked picture when it has keyboard focus.](/tutorials/media/image-link-focus.png)](pathname:///tutorials/media/image-link-focus.png)

**No outline?** Click **Home** in Live Preview so the keyboard works in the preview. Try **Tab** again. Older copies of Trail Notes may have no outline around pictures. You can try the current download in a separate folder.

**Picture missing?** Check `src`. It tells the browser which picture to show. The practice file is `images/trail.svg`.

**Still on the home page?** If clicking the picture selects it, turn off Edit Mode. Replace the `#` in `href` with `about.html`. The `href` value tells the browser where to go. For another page in the same folder, use its filename, such as `contact.html`. For another website, use its full address, such as `https://phcode.dev/`.

**What does `alt` do?** When the picture is the only thing inside a link, a screen reader can read its `alt` text as the link's name. **About Trail Notes** tells someone where the link goes. If you change the destination to the Contact page, change the name to **Contact Trail Notes** too.
