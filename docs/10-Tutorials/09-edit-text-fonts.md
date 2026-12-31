---
title: Edit text and fonts on a web page
sidebar_label: Edit text and fonts
slug: /tutorials/edit-text-fonts
description: Change a heading’s text, font and size on your website. Use the Styles Bar in Phoenix Pro or edit the CSS in Community, then check the result in Live Preview.
image: /tutorials/media/web-font-pro-size.png
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import webFonts from '@site/src/data/web-font-videos.json';

Want to make text bigger or smaller on your web page? In **Phoenix Pro**, click the heading in Live Preview and use the **Styles Bar**. In **Community (free)**, change `font-size` in your CSS file. Both methods change what visitors see.

On the practice website, you’ll change the heading to **“Plan your next walk.”** and set it to **Arial, 40 pixels**. To change just the size, leave the words and font name as they are.

To style just part of a sentence, you can [change the color of one word](#change-the-color-of-one-word-in-html) or [make one word bold](/blog/how-to-bold-text-in-html).

**Is the code too small while you type?** [Change the editor font size](/docs/customizing-editor#font) to make the code easier to read. Your website stays the same.

## 1. Open the practice website

1. <a href="/tutorials/first-website.zip" download="first-website.zip">Download the practice website</a>. Look for `first-website.zip` in your **Downloads** folder.
2. Extract the ZIP. On Windows, right-click it and choose **Extract All**. On macOS, double-click it. On Linux, use your file manager's **Extract** option.
3. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus" /> at the top left. Choose **Open Folder…** and select the extracted `first-website` folder.
4. Double-click `index.html` in the file list. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right.
5. If asked, choose **Trust & Execute Preview** for this practice project.

Look for the **Trail Notes** website and its large **“A little time outside.”** heading. This is the same project used in the [image](/docs/tutorials/add-images) and [page-link](/docs/tutorials/link-pages) tutorials.

Use the desktop app or the web app in Chrome or Edge to open a local folder. See [Open Folder](/docs/quick-start-project#open-folder) if you need help.

## 2. Change the heading and its font

Choose your edition. If you try both methods, open a fresh copy of the practice website for each one. Otherwise, the font saved in the HTML by Phoenix Pro can override your changes in `styles.css`.

Click any screenshot to open it at full size.

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Edit the words {#pro-edit-text}

1. Click the <TutorialIcon name="expand" label="maximize icon" /> in the preview toolbar to enter **Design Mode**. The preview fills the workspace.
2. Click the <TutorialIcon name="pen" label="pen button" /> if it is gray. An <TutorialIcon name="pen" active label="orange pen" /> means **Edit Mode** is on.
3. Double-click **“A little time outside.”** in the preview. You can now type inside that heading.
4. Select the words and replace them with **“Plan your next walk.”** Press **Enter** to apply the text. Press **Esc** instead if you want to cancel an unfinished edit.
5. Keep `index.html` selected in Working Files. Click the <TutorialIcon name="save" label="floppy-disk icon" /> beside the file list to **Save File**.

[![Editing the Trail Notes heading directly in Phoenix Pro Design Mode](/tutorials/media/text-font-pro-edit.png)](/tutorials/media/text-font-pro-edit.png)

Use **Shift+Enter** for a line break while editing text.

If double-clicking selects the element but you can’t type, click the **Edit Text** pencil beside **+** on the blue toolbar. [See where to click when editing a footer](/docs/tutorials/html-special-characters?edition=pro#pro-copyright).

### Change the font size in Live Preview {#pro-change-font}

1. With **Edit Mode** on, click the heading once. The **Styles Bar** appears at the bottom of Live Preview.
2. Keep **Save changes to** set to **Inline**, the default. This applies the font settings to this heading in `index.html`.
3. To change the font, click the current font name (**Georgia** in this example). Under **System**, type `Arial` in **Search fonts…**, then click **Arial**. Click the <TutorialIcon name="close" label="X" /> (**Done**) to close the font picker.
4. To resize the heading, click the number beside the font name in the Styles Bar. If the unit isn’t **px**, click the unit until it reads **px**. Replace the number with **40** and press **Enter**.
5. Close the size control with its <TutorialIcon name="close" label="X" />. After the heading updates, click the <TutorialIcon name="save" label="floppy-disk icon" /> to save `index.html` again.

[![The selected heading in Phoenix Pro with Arial and the Font size box set to 40 px at the bottom of Live Preview](/tutorials/media/web-font-pro-size.png)](pathname:///tutorials/media/web-font-pro-size.png)

<RecordedVideo video={webFonts.pro} preload="none" showWatchLink />

The font picker also has **Google** and **Manual** tabs. Use Google to choose a Google Font, or Manual to enter a font name or upload your own font file. See [Font Family](/docs/Pro%20Features/styles-bar#font-family) for those options.

For a font change that should affect several elements, use **Save changes to** to choose a matching CSS rule before making the change. Check the number of affected elements shown beside the rule. See [Save Changes To](/docs/Pro%20Features/styles-bar#save-changes-to).

</TabItem>
<TabItem value="community" label="Community (free)">

### Find and edit the words {#community-edit-text}

1. Keep the code editor and Live Preview side by side. If the editor is hidden, click the <TutorialIcon name="restore" label="restore icon" /> in the preview toolbar.
2. Click the <TutorialIcon name="modes" label="small down arrow" /> beside the pen in the preview toolbar. Choose **Highlight Mode**.
3. Click **“A little time outside.”** in the preview. Phoenix Code moves to its `<h1>` element in `index.html`.
4. In the code editor, replace that whole `<h1>...</h1>` line with this:

```html
<h1>Plan your next walk.</h1>
```

5. Save with **Ctrl+S** on Windows/Linux or **Cmd+S** on macOS. Check that the preview shows the new heading.

[![HTML for the heading in the code editor beside the Trail Notes page in Live Preview](/tutorials/media/text-font-community-html.png)](/tutorials/media/text-font-community-html.png)

Keep both the opening `<h1>` and closing `</h1>` tags. The words between them are the text visitors see. You can use the same approach for a paragraph between `<p>` and `</p>`.

### Change the font size in CSS {#community-change-font}

1. Open `styles.css` from the file list.
2. Choose **Find → Find** above the code. Type `h1` and press **Esc** to close Find. Look for the block that starts with `h1 {` and contains the `font-family` and `font-size` lines.
3. Copy the two lines below. In `styles.css`, select both font lines, including the spaces before `font-family` and the semicolon after `clamp(...)`. Paste over the selection.

   ```css
     font-family: Arial, sans-serif;
     font-size: 40px;
   ```

4. Click the <TutorialIcon name="save" label="floppy-disk icon" /> to save `styles.css`. Check the heading in Live Preview.

[![The h1 rule in styles.css with Arial and 40px beside the updated heading in Live Preview](/tutorials/media/web-font-community-rule.png)](pathname:///tutorials/media/web-font-community-rule.png)

<RecordedVideo video={webFonts.community} preload="none" showWatchLink />

**Only changing the size?** Keep the `font-family` line and replace just the `font-size` line. The `h1` rule affects the heading on every page that uses `styles.css`, including About and Contact.

</TabItem>
</Tabs>

## 3. Check the result

In Pro, turn off the <TutorialIcon name="pen" label="pen button" /> to see the page without editing outlines. In Community, choose **Preview Mode** from the arrow beside the pen.

- **“Plan your next walk.”** should now be **40px**. The original size depended on the preview width, so the heading may grow or shrink when you change it. The paragraph below it should stay the same.
- If Arial isn’t installed, the browser uses another sans-serif font.
- [Try a narrower preview](/docs/Pro%20Features/device-preview). The heading may wrap onto another line. All the words should stay on the page.
- Use the preview's **Reload Page** button after saving. Your new words and font should remain.

## Change the color of one word in HTML {#change-the-color-of-one-word-in-html}

In both **Phoenix Pro** and **Community (free)**, wrap the word in a `<span>` and set its CSS `color`. Try it on the word **walks** in Trail Notes.

1. Open `index.html` with Live Preview beside the code. If the preview fills the workspace, click the <TutorialIcon name="restore" label="restore icon" /> to bring the editor back.
2. Click the <TutorialIcon name="modes" label="down arrow" /> beside the pen and choose **Highlight Mode**. Click the paragraph beginning **Welcome to Trail Notes**. Phoenix Code takes you to that paragraph in the HTML.
3. In the code, select just `walks` in `favorite walks, quiet views`. Leave the comma in place. Paste this over the selected word:

   ```html
   <span style="color: #9c2c48">walks</span>
   ```

4. Save `index.html` with **Ctrl+S** (Windows/Linux) or **Cmd+S** (macOS). If your browser asks for permission to save, choose **Save changes**. Switch back to **Preview Mode** to check the result.

[![The Trail Notes paragraph with only the word walks in burgundy](/tutorials/media/text-font-one-word-color.png)](/tutorials/media/text-font-one-word-color.png)

Only **walks** should appear burgundy. The comma and **quiet views** keep their original color because they come after `</span>`. To try another color, replace `#9c2c48` with a CSS color such as `navy` and save again.

## Common questions

<details>
<summary>Why did the words change but the font stay the same?</summary>

HTML sets the words on the page. To change how they look, use the [Styles Bar in Phoenix Pro](/docs/tutorials/edit-text-fonts?edition=pro#pro-change-font) or [edit the CSS in Community](/docs/tutorials/edit-text-fonts?edition=community#community-change-font). In Community, save `styles.css` as well as `index.html`.

</details>

<details>
<summary>Why does my CSS font change have no effect?</summary>

Check that you changed the `h1` rule, saved `styles.css`, and still have `<link rel="stylesheet" href="styles.css">` in the HTML's `<head>`. An inline `style` on the heading can override the stylesheet. If you previously followed the Pro steps, start with a fresh practice copy before following the Community steps.

</details>

<details>
<summary>How do I change just one heading on my own website?</summary>

In Pro, select that heading and keep **Save changes to → Inline**. In Community, give the heading a class, such as `<h1 class="page-title">Your heading</h1>`, then use `.page-title` instead of `h1` as the CSS selector. That rule applies to elements with that class.

</details>
