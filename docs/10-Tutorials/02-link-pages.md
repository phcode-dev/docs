---
title: How to link two HTML pages in Phoenix Code
sidebar_label: Link to another page
slug: /tutorials/link-pages
description: Link two HTML pages in Phoenix Code. Open a link in a new tab with the Phoenix Pro switch or target="_blank" in HTML, then test both tabs in Chrome.
image: /tutorials/media/new-tab-switch.png
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import videos from '@site/src/data/new-tab-videos.json';

Make a **Contact me** link on your home page (`index.html`) that opens `contact.html`. You’ll also check that visitors can get back to Home.

Already have a link? [Open it in a new tab](#open-link-new-tab) in Phoenix Pro or Community (free).

To make a link scroll to a heading on the page you already have open, follow [Link to a section on the same page](/docs/tutorials/link-to-section).

## 1. Open the practice website

If you followed [Add an image to your website](/docs/tutorials/add-images), keep that project open.

If you’re starting here, open the **Trail Notes** practice site.

1. [Download Trail Notes (ZIP)](pathname:///tutorials/first-website.zip). In **Downloads**, find `first-website.zip`. On Windows, right-click it and choose **Extract All… → Extract**. On Mac, double-click it. On Linux, right-click it and choose **Extract Here**.
2. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus sign" /> at the top left, then **Open Folder…**. Open the extracted **first-website** folder. If there's another **first-website** inside, open that one too.
3. When you see the **images** folder, stay where you are. Click **Select Folder** on Windows, **Open** on Mac, or **Select** or **Open** on Linux. In a browser, click **Allow** if asked to view the folder.

[Watch how to open the practice folder](/docs/quick-start-project#practice-site).

Look in the file list on the left. You should see three HTML files.

- `index.html` — the home page.
- `about.html` — the About page.
- `contact.html` — the Contact page.

## 2. Find the link you'll change

1. Double-click `index.html` in the file list.
2. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If asked, choose **Trust & Execute Preview** for this practice site.
3. Scroll below the picture. Find **Read about this project →**.

You'll turn that link into **Contact me** and make it open `contact.html`.

## 3. Change the link

Choose your edition. Both methods change the same link.

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

1. Click the <TutorialIcon name="expand" label="maximize icon" /> in the Live Preview toolbar to enter **Design Mode**. If the editor is already hidden, keep this view.
2. If the <TutorialIcon name="pen" label="pen button" /> in the preview toolbar is gray, click it to turn on **Edit Mode**. An <TutorialIcon name="pen" active label="orange pen" /> means visual editing is on.
3. Double-click **Read about this project →**.
4. Press **Ctrl+A** on Windows or Linux, or **Cmd+A** on Mac, to select the words. Type `Contact me` and press **Enter**.
5. Click the link once to select it.
6. Click the <TutorialIcon name="link" label="chain icon" /> in its floating toolbar to open **Edit Hyperlink**.
7. Enter `contact.html` in the URL field and press **Enter**.
8. Click the <TutorialIcon name="save" label="floppy-disk icon" /> in the narrow toolbar to the left of the preview. Its tooltip says **Save File**.

Design Mode gives the preview more room. Edit Mode enables visual changes. Phoenix Code updates the HTML for you, and you can save without leaving Design Mode.

[![The first-website project in Design Mode, with Contact me selected and contact.html in Edit Hyperlink](/tutorials/media/pro-link-design-mode.png)](/tutorials/media/pro-link-design-mode.png)

</TabItem>
<TabItem value="community" label="Community (free)">

For Trail Notes, click **Copy** (the two squares) at the top right of this example.

<div className="wrap-code show-copy-button">

```html
    <a href="contact.html">Contact me</a>
```

</div>

1. Keep `index.html` open in the code editor. If the preview fills the app, click its <TutorialIcon name="restore" label="restore icon" /> to show the editor again.
2. In the Live Preview toolbar, click the <TutorialIcon name="modes" label="small down arrow beside the pen" /> and choose **Highlight Mode**.
3. Click the paragraph beginning **Every website starts with a first page**, just above the link. The editor moves to that paragraph's `<p>` tag.
4. Find `<a href="about.html">Read about this project →</a>` on the next line.
5. Drag to select that entire line. Paste with **Ctrl+V** on Windows or Linux, or **Cmd+V** on Mac.
6. Save with **Ctrl+S** on Windows or Linux, or **Cmd+S** on Mac.

`Contact me` is what the visitor sees. `contact.html` is the page that opens when they click it.

We use the nearby paragraph to find the code because clicking the link in Highlight Mode can open its destination.

[![The paragraph selected in the first-website preview, with the link's HTML directly below its paragraph tag in the editor](/tutorials/media/community-link-location.png)](/tutorials/media/community-link-location.png)

Click the screenshot to view it full size. It uses the original practice page. Your picture may look different if you followed the image guide first.

</TabItem>
</Tabs>

**You should now see “Contact me” below the picture.**

## 4. Test the link

1. Open a new tab in Chrome. Press **Ctrl+O** on Windows or Linux, or **Cmd+O** on Mac. Choose `index.html` from the `first-website` folder you edited and click **Open**.
2. Scroll below the picture and click **Contact me**. You should see **Keep in touch.** in the same tab.
3. Click **Home** at the top. The hills and **Contact me** should be back. Leave this tab open for the next step.

You can also use the <TutorialIcon name="popout" label="Pop Out to New Window icon" /> in the Live Preview toolbar. For this practice site, click **Trust & Execute Preview** if asked. If a preview gets stuck on **Loading…**, open the saved file in Chrome as above.

## 5. Open a link in a new tab (optional) {#open-link-new-tab}

To keep Home open while someone reads Contact, turn on **Opens in new tab** in Phoenix Pro or add `target="_blank"` to the HTML link. Tell visitors what to expect by adding **(new tab)** to the link text. For everyday navigation, the same tab is usually easier.

Try it here by clicking <a href="/tutorials/first-website/contact.html" target="_blank" rel="noopener">Contact me (new tab)</a>. Look for **Keep in touch.** in the new tab, then close it to return to these instructions. Depending on your browser settings, you may get a new window.

To make your own link do this, return to `index.html` in Phoenix Code. Use the **Contact me** link you made in step 3.

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Use the Opens in new tab switch {#new-tab-pro}

1. In **Design Mode**, click the <TutorialIcon name="pen" label="pen" /> if it’s gray. It turns orange when **Edit Mode** is on. Double-click **Contact me** below the picture.
2. Press **Ctrl+A** on Windows or Linux, or **Cmd+A** on Mac, to select the words. Type `Contact me (new tab)` and press **Enter**.
3. Click the link once, then click the <TutorialIcon name="link" label="chain icon" /> on the blue toolbar. Check that the address is still `contact.html`.
4. Turn on **Opens in new tab**. The switch turns blue.

   [![Edit Hyperlink shows contact.html with the blue Opens in new tab switch on.](/tutorials/media/new-tab-switch.png)](pathname:///tutorials/media/new-tab-switch.png)

5. Close **Edit Hyperlink** with **×**. Click the <TutorialIcon name="save" label="Save File icon" /> on the left.

<div style={{width: 'min(100%, 80vh)', maxWidth: videos.pro.width, marginInline: 'auto'}}>
  <RecordedVideo video={videos.pro} preload="none" showWatchLink />
</div>

</TabItem>
<TabItem value="community" label="Community (free)">

### Open a link in a new tab with HTML {#new-tab-html}

In your own link, add a space and `target="_blank"` after the closing quote of the address, before the `>`. Keep your existing address. Add `(new tab)` to the words people click.

For Trail Notes, click **Copy** (the two squares) at the top right of this example.

<div className="wrap-code show-copy-button">

```html
    <a href="contact.html"
       target="_blank">
      Contact me (new tab)
    </a>
```

</div>

1. In `index.html`, find the line with **Contact me** below the paragraph that starts **Every website starts with a first page**. In the original practice project, it’s line 24.
2. Drag from the start of that line through `</a>` to select the whole link.

   [![Only the Contact me link on line 24 is selected. The paragraph above and the closing main tag below are outside the selection.](/tutorials/media/new-tab-select.png)](pathname:///tutorials/media/new-tab-select.png)

3. Paste with **Ctrl+V** on Windows or Linux, or **Cmd+V** on Mac. Check that the preview shows **Contact me (new tab)** once.
4. Click the <TutorialIcon name="save" label="Save File icon" /> on the left.

<div style={{width: 'min(100%, 80vh)', maxWidth: videos.community.width, marginInline: 'auto'}}>
  <RecordedVideo video={videos.community} preload="none" showWatchLink />
</div>

</TabItem>
</Tabs>

### Check both tabs

Go back to **Home | Trail Notes** in Chrome. Click **Reload** (the circular arrow beside the address bar). Scroll down and click **Contact me (new tab)**. Look for **Contact | Trail Notes** next to **Home | Trail Notes**. Close the Contact tab to return to the hills.

[![Chrome shows the Home and Contact tabs side by side. The active Contact page says Keep in touch.](/tutorials/media/new-tab-result.png)](pathname:///tutorials/media/new-tab-result.png)

**Still in the same tab?** Click the link below the picture. The **Contact** link at the top still opens in the same tab. If the words below the picture haven’t changed, save `index.html` and reload the same file in Chrome.

**To switch back**, turn off **Opens in new tab** in Pro or remove `target="_blank"` in HTML. Change the text back to `Contact me` and save.

### Try one more change {#5-try-one-more-change}

Now that visitors can reach your Contact page, [add a clickable email address](/docs/tutorials/email-link) under **Keep in touch.**

To practice changing a destination, open `index.html` and edit the link below the hills. Use `about.html` as the destination and `About me` as the text. If you kept the new tab setting, use `About me (new tab)`. Save and test it again.

Want visitors to click a picture? [Link the hills to the About page](/docs/tutorials/image-link) or [make a clickable PDF preview with a two-page café menu](/blog/clickable-pdf-preview-html).

When you're ready, [share your website](/docs/tutorials/share-website).

## Need help?

<details>
<summary>I can't find the link in the code</summary>

Open `index.html`, press **Ctrl+F** on Windows/Linux or **Cmd+F** on macOS, and search for `Read about this project`. If you've already changed the words, search for `Contact me` instead.

If the preview fills Phoenix Code, click the <TutorialIcon name="restore" label="restore icon" /> in its toolbar to show the editor again.

</details>

<details>
<summary>The link says “file not found”</summary>

Check that `contact.html` is saved beside `index.html` in the same folder. The link must use its exact filename, including `.html` and matching capital letters.

If you put the Contact page in a folder named `pages`, use `pages/contact.html` instead. To return from that folder to the home page, use `../index.html`.

</details>

<details>
<summary>How do I add a new link to my own page?</summary>

In **Phoenix Pro**, select a nearby element in Edit Mode, click the <TutorialIcon name="insert" label="plus icon" />, choose **Before** or **After**, then **Link**. Follow the text and destination steps above.

In **Community (free)**, keep your HTML file open and use **Highlight Mode** to click a paragraph near where you want the link. In the editor, click after that paragraph's closing `</p>` and press **Enter**. Paste `<a href="contact.html">Contact me</a>` on the new line, inside the page's `<body>`, then save.

Save the destination page first. A link points to another file. It doesn't create that file for you.

</details>

<details>
<summary>How do I change the link color?</summary>

In **Phoenix Pro**, select the link in Edit Mode and open the [Styles Bar](/docs/Pro%20Features/styles-bar#save-changes-to). Under **Save changes to**, choose the `a` rule in `styles.css`, then choose a text color.

In **Community (free)**, open `styles.css` and change the `color` value inside the `a { ... }` rule.

All three practice pages use that stylesheet, so their links will share the change. Choosing an inline style in Pro changes only the selected link.

</details>
