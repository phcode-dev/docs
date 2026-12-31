---
title: Add special characters in HTML
sidebar_label: Add special characters
slug: /tutorials/html-special-characters
description: Add a copyright symbol to your website in Phoenix Code. Paste © in Live Preview or use HTML entities to show symbols, ampersands and angle brackets.
image: /tutorials/media/html-symbols-pro-tools.png
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import videos from '@site/src/data/html-symbols-videos.json';

To add a copyright symbol to a web page, paste **©** into the text in **Phoenix Pro**. In **Community (free)**, type `&copy;` in the HTML where you want **©** to appear.

**Trail Notes** is the name of the practice website. You’ll change the **footer** at the bottom of its home page from **Made with Phoenix Code.** to **© Trail Notes**.

Already working on your own website? [Add the symbol to your text](#copyright) or [look up other HTML character codes](#html-entities).

## 1. Open Trail Notes in Phoenix Code {#1-open-the-practice-page}

1. [Download the Trail Notes website (ZIP)](pathname:///tutorials/first-website.zip). Open **Downloads** on your computer and look for `first-website.zip`.
2. Unpack the ZIP to get a folder called **first-website**. On Windows, right-click it and choose **Extract All…**, then **Extract**. On Mac, double-click it. On Linux, right-click it and choose **Extract Here**.
3. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus sign" /> at the top left, then **Open Folder…**. Open **first-website**. If you see another folder with the same name inside, open that one too.
4. When you see the **images** folder, stay in **first-website**. The folder picker may hide `index.html`. Click **Select Folder** on Windows, **Open** on Mac, or **Select** or **Open** on Linux. In a browser, click **Allow** if it asks to view the files in **first-website**.
5. Look for **Files** on the left. If it’s hidden, click the double arrows at the left edge. Double-click `index.html` under **first-website**.
6. If **Live Preview** is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If asked, choose **Trust & Execute Preview** for this practice site.

Look for **Trail Notes** above **A little time outside.** in Live Preview. [Watch how to open Trail Notes on Windows, Mac or Linux](/docs/quick-start-project#practice-site).

[![The first-website folder under Files and the Trail Notes home page in Phoenix Pro](/tutorials/media/html-symbols-trail-notes.png)](pathname:///tutorials/media/html-symbols-trail-notes.png)

**Seeing Sunday walks?** That’s the Visual AI example. For this footer, [download the Trail Notes website](pathname:///tutorials/first-website.zip), extract `first-website.zip` and open the **first-website** folder.

## 2. Insert a copyright symbol in the footer {#copyright}

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Edit footer text in Live Preview {#pro-copyright}

In **Phoenix Pro**, you can change the footer directly on the page. [Open the Trail Notes practice site](#1-open-the-practice-page) first.

1. Click **Copy** (the two overlapping squares on the right of the box below). A check mark means you’ve copied **© Trail Notes**.

   <div className="wrap-code show-copy-button">

   ```text
   © Trail Notes
   ```

   </div>

2. Switch back to Phoenix Pro. Click the <TutorialIcon name="expand" label="maximize icon" /> at the top of Live Preview for **Design Mode**. If the <TutorialIcon name="pen" label="pen" /> is gray, click it to turn on **Edit Mode**. The pen turns orange.
3. Scroll to the bottom of the page. Click **Made with Phoenix Code.** once, just below **Read about this project →**. A blue toolbar marked **footer** appears.
4. On that blue toolbar, click **Edit Text**, the pencil just to the right of **+**. The toolbar changes to **B**, **I** and **U**.

   [![The footer in Phoenix Pro with the Edit Text pencil just to the right of the plus sign](/tutorials/media/html-symbols-pro-tools.png)](pathname:///tutorials/media/html-symbols-pro-tools.png)

5. Press **Ctrl+A** on Windows or Linux, or **Cmd+A** on Mac. Only **Made with Phoenix Code.** should be highlighted.
6. Press **Ctrl+V** on Windows or Linux, or **Cmd+V** on Mac. When **© Trail Notes** appears in place of the old words, press **Enter**.
7. Click the <TutorialIcon name="save" label="floppy disk" /> on the left to save `index.html`. If your browser asks to save changes to **first-website**, click **Save changes**.
8. Click the orange pen to turn off **Edit Mode**. Check that **© Trail Notes** appears at the bottom of the page.

<div style={{maxWidth: videos.pro.width, marginInline: 'auto'}}>
  <RecordedVideo video={videos.pro} preload="none" showWatchLink />
</div>

**Can’t see the footer?** If the dark **Styles Bar** covers it, click the button at the far right of the bar to move it to the top.

**Already have your site name in the footer?** To insert a copyright symbol without replacing the text, copy just **©**. Click your footer, then the **Edit Text** pencil. Click before the first letter of your name, paste and press **Space** once. Press **Enter** and save.

</TabItem>
<TabItem value="community" label="Community (free)">

### Type the copyright symbol in HTML {#community-copyright}

To keep the existing text in **Community (free)**, put the cursor where you want **©** and type `&copy;`. To replace the whole practice footer, follow these steps.

1. In the code editor, scroll to the bottom of `index.html`. If the preview fills the workspace, click the <TutorialIcon name="restore" label="restore icon" /> in its toolbar to bring back the code.
2. Find `<footer>Made with Phoenix Code.</footer>`. Drag across **Made with Phoenix Code.** including the period. Leave `<footer>` and `</footer>` in place.
3. Type `&cop`. Click the suggestion that shows `&copy;` beside **©**. The red mark next to the unfinished code should disappear.

   [![Phoenix Code shows the copyright symbol beside its HTML code in the suggestions for the footer](/tutorials/media/html-symbols-community-hint.png)](pathname:///tutorials/media/html-symbols-community-hint.png)

4. After the semicolon, press **Space** once and type `Trail Notes`. Your line should look like this.

   <div className="wrap-code">

   ```html
   <footer>&copy; Trail Notes</footer>
   ```

   </div>

5. Choose **File → Save**. You can also press **Ctrl+S** on Windows or Linux, or **Cmd+S** on Mac. Check that Live Preview shows **© Trail Notes**.

<RecordedVideo video={videos.community} preload="none" showWatchLink />

**No suggestion?** Finish typing `&copy;` yourself, including the semicolon. To bring suggestions back, see [Code Hints](/docs/Features/Code%20Intelligence#code-hints).

</TabItem>
</Tabs>

## HTML entities for other special characters {#html-entities}

An **HTML entity** is a code that a browser displays as a character. When you edit the words directly in Live Preview, paste the character you want people to see.

### Display an ampersand or angle brackets in HTML

In the HTML editor, use `&amp;` for **&amp;**. To display **&lt;** and **&gt;** on the page, type `&lt;` and `&gt;`. Keep the semicolon at the end of each code.

| Character | Type in HTML | What visitors see |
| --- | --- | --- |
| Copyright | `&copy; Trail Notes` | © Trail Notes |
| Ampersand | `Maps &amp; trails` | Maps &amp; trails |
| Less than | `2 &lt; 5` | 2 &lt; 5 |
| Greater than | `5 &gt; 2` | 5 &gt; 2 |

### Show HTML tags as text

If you type `<h1>` in the code, the browser starts a heading. To show the tag itself, replace the angle brackets with `&lt;` and `&gt;`. For example, add this line just above `</main>` in `index.html` and save.

<div className="wrap-code">

```html
<p>Use &lt;h1&gt; for the main heading.</p>
```

</div>

Live Preview should show **Use `<h1>` for the main heading.**

**Seeing `&copy;` on your page?** In the HTML, look for `&amp;copy;` and change it to `&copy;`. In Pro’s visual editor, paste **©** directly.

To change every `(c)` in a file to **©**, use [Find and Replace](/docs/tutorials/find-and-replace#special-characters).
