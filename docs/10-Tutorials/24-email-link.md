---
title: How to add an email link in HTML
sidebar_label: Add an email link
slug: /tutorials/email-link
description: Make an email address clickable in Phoenix Pro or with a mailto link in HTML. Check the recipient in Chrome without sending a message.
image: /tutorials/media/email-link-pro.png
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import videos from '@site/src/data/email-link-videos.json';

To make an email address clickable, put `mailto:` before it in the link destination. On the **Trail Notes** Contact page, visitors will see `hello@example.com`. Clicking it asks their email app to start a message. They still choose whether to send it.

## 1. Open the Contact page {#open-contact}

If you already have Trail Notes open in Phoenix Code, skip to step 4.

1. [Download Trail Notes (ZIP)](pathname:///tutorials/first-website.zip). In **Downloads**, find `first-website.zip`. On Windows, right-click it and choose **Extract All… → Extract**. On Mac, double-click it. On Linux, right-click it and choose **Extract Here**.
2. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus sign" /> at the top left, then **Open Folder…**. Open the extracted **first-website** folder. If there's another **first-website** inside, open that one too.
3. When you see the **images** folder, stay where you are. Click **Select Folder** on Windows, **Open** on Mac, or **Select** or **Open** on Linux. In a browser, click **Allow** if asked to view the folder.
4. Under **Files** on the left, double-click `contact.html`. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If asked, choose **Trust & Execute Preview** for this practice site.

Look for **Keep in touch.** You’ll put the address between the two paragraphs below it. If you see the hills, you’re on the home page. Open `contact.html` in **Files**. [Watch how to open the practice folder](/docs/quick-start-project#practice-site).

## 2. Make the email address clickable {#add-the-link}

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Add an email link in Phoenix Pro {#pro-email-link}

1. Click the <TutorialIcon name="expand" label="maximize icon" /> at the top of Live Preview to enter **Design Mode**. If the <TutorialIcon name="pen" label="pen" /> is gray, click it to turn on **Edit Mode**. It turns orange.
2. Click once in the paragraph that starts **This is a sample contact page.** Look for **p** on the blue toolbar above the paragraph.
3. Click the <TutorialIcon name="insert" label="plus sign" /> on that toolbar. In **Insert Element**, choose **After** at the top, then **Link**.

   [![Insert Element with After selected and Link in the left column below Form.](/tutorials/media/email-link-insert.png)](pathname:///tutorials/media/email-link-insert.png)

4. Double-click **Link text** on the page. When the **B** and *I* buttons appear, press **Ctrl+A** on Windows or Linux, or **Cmd+A** on Mac. Type `hello@example.com` and press **Enter**.
5. Click the new address once. Click the <TutorialIcon name="link" label="chain icon" /> on the blue toolbar. In **Edit Hyperlink**, replace `#` with `mailto:hello@example.com`. Leave **Opens in new tab** off.

   [![Edit Hyperlink shows mailto:hello@example.com above the visible address hello@example.com.](/tutorials/media/email-link-destination.png)](pathname:///tutorials/media/email-link-destination.png)

6. Press **Enter**, then close the panel with **×**. Click the <TutorialIcon name="save" label="Save File icon" /> on the left. If asked, choose **Save changes**.

<div style={{width: 'min(100%, 72vh)', maxWidth: videos.pro.width, marginInline: 'auto'}}>
  <RecordedVideo video={videos.pro} preload="none" showWatchLink />
</div>

</TabItem>
<TabItem value="community" label="Community (free)">

### Add a mailto link in HTML {#html-email-link}

Click **Copy** (the two overlapping squares) at the top right of this example.

<div className="wrap-code show-copy-button">

```html
<a href="mailto:hello@example.com">hello@example.com</a>
```

</div>

The address inside the quotes sets the recipient. The address between `>` and `</a>` is the text visitors can click or copy.

1. In Phoenix Code, keep the editor and Live Preview side by side. If the preview fills the app, click its <TutorialIcon name="restore" label="restore icon" />.
2. In the preview toolbar, click the <TutorialIcon name="modes" label="small down arrow beside the pen" /> and choose **Highlight Mode**. Click the paragraph that starts **For now, try the links above**. The editor highlights its HTML.
3. In the editor, click just before the `<` in the opening `<p>` on that line. Press **Enter**. The paragraph moves down one line.
4. Click the blank line you just made above **For now**. In the original file, it’s line 22.

   [![In contact.html the cursor sits on the empty line 22, just above the paragraph that starts For now.](/tutorials/media/email-link-blank.png)](pathname:///tutorials/media/email-link-blank.png)

5. Press **Ctrl+V** on Windows or Linux, or **Cmd+V** on Mac. Look for the underlined address in Live Preview. The **Back to the home page** link should still be there.
6. Click the <TutorialIcon name="save" label="Save File icon" /> on the left. If asked, choose **Save changes**.

<div style={{width: 'min(100%, 72vh)', maxWidth: videos.community.width, marginInline: 'auto'}}>
  <RecordedVideo video={videos.community} preload="none" showWatchLink />
</div>

</TabItem>
</Tabs>

## 3. Check the recipient without sending an email {#check-the-link}

1. Open a new tab in Chrome. Press **Ctrl+O** on Windows or Linux, or **Cmd+O** on Mac. Choose `contact.html` from the **first-website** folder you edited and click **Open**.
2. Move the pointer over `hello@example.com` without clicking. Look at the bottom left of the window. You should see `mailto:hello@example.com`.

[![The saved Contact page with hello@example.com between the paragraphs and mailto:hello@example.com at the bottom left of Chrome.](/tutorials/media/email-link-check.png)](pathname:///tutorials/media/email-link-check.png)

**See a file path or `#` instead?** Check the destination in **Edit Hyperlink** or inside the `href` quotes. It should start with `mailto:` followed immediately by the address. Save the file and reload the tab in Chrome.

**No email app opens when you click?** If the destination is correct, the browser may ask you to choose an app, or the computer may have no email app set up. Visitors can still copy the visible address into their email.

**On your own site**, replace `hello@example.com` in both places with an address you’re happy to make public. Check that the address on the page matches the one after `mailto:`.
