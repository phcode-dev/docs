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

Try it in the **footer**, the last line at the bottom of a page. You’ll change **Made with Phoenix Code.** to **© Trail Notes**.

Already have your page open? [Add the symbol](#copyright) or [look up the HTML codes for other characters](#html-entities).

## 1. Open the practice page

1. [Download Trail Notes (ZIP)](pathname:///tutorials/first-website.zip). In **Downloads**, find `first-website.zip` and [extract it on Windows, Mac or Linux](/docs/quick-start-project#practice-site).
2. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus sign" /> at the top left. Choose **Open Folder…** and open the extracted `first-website` folder.
3. Double-click `index.html` in the file list. If the website is hidden, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If asked, choose **Trust & Execute Preview** for this practice site.
4. Scroll to the bottom of **Live Preview**. Look below **Read about this project →** for the footer.

## 2. Add a copyright symbol {#copyright}

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Paste © in Live Preview {#pro-copyright}

Copy this line using the copy button in the box.

```text
© Trail Notes
```

1. Click the <TutorialIcon name="expand" label="maximize icon" /> in the preview toolbar for **Design Mode**. If the <TutorialIcon name="pen" label="pen" /> is gray, click it to turn on **Edit Mode**. The pen turns orange.
2. Click **Made with Phoenix Code.** once. Look for the blue toolbar marked **footer**. Click the pencil beside the **+** on that toolbar.

   [![The blue footer toolbar in Phoenix Pro with the pencil between the plus and duplicate buttons](/tutorials/media/html-symbols-pro-tools.png)](pathname:///tutorials/media/html-symbols-pro-tools.png)

   If the dark **Styles Bar** covers the footer, click the button at its far right to move the bar to the top.

3. When the **B**, **I** and **U** buttons appear, select the footer text. Press **Ctrl+A** on Windows or Linux, or **Cmd+A** on Mac. Only the words in the footer should be highlighted.
4. Paste with **Ctrl+V** on Windows or Linux, or **Cmd+V** on Mac. Press **Enter** to apply the change.
5. Click the <TutorialIcon name="save" label="floppy disk" /> on the left to save `index.html`. Click the orange pen to turn off **Edit Mode** and check for **© Trail Notes**.

<div style={{maxWidth: videos.pro.width, marginInline: 'auto'}}>
  <RecordedVideo video={videos.pro} preload="none" showWatchLink />
</div>

</TabItem>
<TabItem value="community" label="Community (free)">

### Type the copyright symbol in HTML {#community-copyright}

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

An **HTML entity** is a code that a browser displays as a character. Use these codes in the HTML editor. When you edit the words directly in Live Preview, paste the character you want people to see.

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
