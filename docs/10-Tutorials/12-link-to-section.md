---
title: Link to a section on the same page in Phoenix Code
sidebar_label: Link to a section on the same page
slug: /tutorials/link-to-section
description: Make an Opening hours link jump down a café menu. Use Phoenix Pro’s visual controls, edit two HTML tags in Community, or ask desktop Visual AI to connect them.
image: /tutorials/media/anchor-pro-link.png
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import videos from '@site/src/data/anchor-tutorial-videos.json';

Click **Opening hours** at the top of a café menu and the page scrolls down to the café’s weekday and weekend hours. This is an **HTML anchor link**. Its destination is a spot on the same page, also called a **page anchor** or *Sprungmarke* in German. You can try one right here. [Jump to the link test in this guide](#test-your-link).

You’ll give the link and its destination a matching name. Use the visual controls in **Phoenix Pro** or edit two HTML tags in **Community (free)**. In the desktop app, you can also [ask AI to make both edits](#desktop-ask-ai).

## 1. Open the practice café menu

1. [Download the Alder Street Café practice project](/tutorials/cafe-hours.zip). On Windows, right-click the ZIP and choose **Extract All**. On macOS, double-click the ZIP. On Linux, use your file manager’s **Extract** action.
2. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus" /> at the top left and choose **Open Folder…**. Select the extracted `cafe-hours` folder that contains `index.html`, `styles.css`, and `breakfast.jpg`. Use the desktop app on Windows, macOS, or Linux, or the web app in Chrome or Edge. If Chrome asks to view the files in **cafe-hours**, choose **Allow**. [More about opening a folder](/docs/quick-start-project#open-folder).
3. Double-click **index.html** in the file list. If the preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If prompted for this practice folder, choose **Trust & Execute Preview**.

Look for **Alder Street Café**, the **Opening hours** link at the top right, and a photo of mushroom toast. Scroll down in the preview to find the green **Opening hours** heading below the lunch menu, then scroll back up. The starter link currently points to the top of the page.

## 2. Connect the link to the heading

Choose your edition below, or skip to [the desktop Ask AI steps](#desktop-ask-ai). You only need one method. In Chrome, the first save can bring up **Save changes to cafe-hours?** Choose **Save changes** to write your edits to the extracted folder.

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Set the link destination {#pro-set-link}

1. In the preview toolbar, click the <TutorialIcon name="expand" label="maximize icon" /> to enter **Design Mode**. Click the <TutorialIcon name="pen" label="pen" /> if it’s gray. An orange pen means **Edit Mode** is on.
2. Click **Opening hours** at the top right of the café menu. A blue toolbar appears beside the selected link. Click its <TutorialIcon name="link" label="chain icon" /> to open **Edit Hyperlink**.
3. In the URL field, replace `#` with `#opening-hours` and press **Enter**. The `#` tells the browser to look for a destination on this page.

[![The Opening hours link is selected in Design Mode and the URL field contains #opening-hours.](/tutorials/media/anchor-pro-link.png)](pathname:///tutorials/media/anchor-pro-link.png)

### Name the destination heading {#pro-set-id}

1. Scroll down **inside the preview**. Click the words **Opening hours** in the green panel. Look for **h2** in the blue toolbar. If you see **section**, click the heading text itself.
2. Click **h2** on the left of the toolbar to open **Element Properties**. In the **ID** field, type `opening-hours` and press **Enter**. The field has its own **#** label. Type only the name.
3. Press **Esc** to close the panel. Click the <TutorialIcon name="save" label="Save File icon" /> in the narrow strip to the left of the preview to save **index.html**. Click the orange pen to turn off editing.

[![The h2 Element Properties panel shows opening-hours in the ID field beside the green café heading.](/tutorials/media/anchor-pro-id.png)](pathname:///tutorials/media/anchor-pro-id.png)

<RecordedVideo video={videos.pro} showWatchLink />

</TabItem>
<TabItem value="community" label="Community (free)">

### Change the link in index.html {#community-set-link}

1. Keep the code editor and Live Preview side by side. If the preview fills the app, click the <TutorialIcon name="restore" label="restore icon" /> in its toolbar. Click the <TutorialIcon name="modes" label="small arrow beside the pen" /> and choose **Highlight Mode**. This lets you click a heading in the preview to find its HTML.
2. Near the top of **index.html**, find the link between `<header>` and `</header>`. It reads `<a href="#">Opening hours</a>`. Select just `href="#"` and replace it with `href="#opening-hours"`. Compare your line with the example below.

   ```html
   <a href="#opening-hours">Opening hours</a>
   ```

[![The editor shows href="#opening-hours" beside the link at the top of the café preview.](/tutorials/media/anchor-community-link.png)](pathname:///tutorials/media/anchor-community-link.png)

### Give the heading its matching ID {#community-set-id}

1. Scroll down **inside the preview** and click **Opening hours** in the green panel. The editor moves to `<h2>Opening hours</h2>`.
2. Select just the opening `<h2>` and replace it with `<h2 id="opening-hours">`. Keep the heading text and closing `</h2>` as shown below.

   ```html
   <h2 id="opening-hours">Opening hours</h2>
   ```

3. Click **File → Save File** or the <TutorialIcon name="save" label="Save File icon" /> beside the editor. You can also press **Ctrl+S** on Windows or Linux, or **Cmd+S** on macOS. Open the small arrow beside the preview pen and choose **Preview Mode** to try the link as a visitor.

[![The editor shows id="opening-hours" on the h2 tag beside the corresponding green heading in Live Preview.](/tutorials/media/anchor-community-id.png)](pathname:///tutorials/media/anchor-community-id.png)

<RecordedVideo video={videos.community} showWatchLink />

</TabItem>
</Tabs>

## Use Ask AI in the desktop app {#desktop-ask-ai}

With **index.html** open, you can point to the café link and tell **Visual AI** where it should go. This works in **Phoenix Pro** and in **Community (free)** with a signed-in account and chats available. In the sidebar’s **AI** tab, choose **Visual AI with Claude Code**. For a first chat, follow [Set up Visual AI](https://docs.phcode.dev/docs/Pro%20Features/ai-setup).

1. At the top of **Live Preview**, click the <TutorialIcon name="askAI" label="Ask AI sparkle button" />. In the dialog, click **Select element**. Move over **Opening hours** at the top of the café menu. When the blue outline surrounds the link, click it. A small picture of the link appears in the dialog.
2. Click the **Ask AI** text box and paste this request.

   ```text
   In index.html, make this link jump to the existing Opening hours heading below Lunch. Use opening-hours as the heading ID. Keep the menu text and design.
   ```

3. Click the paper-plane button, **Send to Visual AI**, or press **Enter**. Your request and the picture appear in the AI panel. If the dialog says **Not sent**, wait for the AI panel to open, then click **Send to Visual AI** again. Your draft stays in the dialog.

[![The desktop Ask AI dialog has a picture of the Opening hours link, the request to connect it to the heading, and the send button.](/tutorials/media/anchor-desktop-ai-prompt.png)](pathname:///tutorials/media/anchor-desktop-ai-prompt.png)

If Visual AI offers a plan, check that it connects the existing link and heading, then choose **Approve**. When it finishes, find **Edit index.html** in the chat. Click **Show diff** on an edit to see what changed. Look for `href="#opening-hours"` on the link and `id="opening-hours"` on the heading. Visual AI saves the edits to **index.html**.

If the preview pen is orange, click it to turn editing off. Then [test your saved link](#test-your-link).

[![The AI edit card shows the new heading ID in green. Beside it, the café preview shows the weekday and weekend hours after the link was clicked.](/tutorials/media/anchor-desktop-ai-result.png)](pathname:///tutorials/media/anchor-desktop-ai-result.png)

<RecordedVideo video={videos.desktopAI} showWatchLink />

## 3. Test your link {#test-your-link}

Scroll back to the **top of the preview** and click **Opening hours**. The same menu should scroll until you can see the green heading, **Monday to Friday, 8 am – 4 pm**, and **Saturday and Sunday, 9 am – 2 pm**.

You can also open the saved **index.html** from your file manager in a browser. Press **Tab** to focus the link and **Enter** to follow it. The address now ends in `#opening-hours`. If the whole menu already fits on your screen, make the window shorter and try again to see the jump.

**If clicking the link takes you back to the top**, check both values in `index.html`. The link needs `href="#opening-hours"` and the heading needs `id="opening-hours"`. Match the spelling, capital letters, and hyphen. Give that ID to just one element on the page, then save and try again.

On your own page, choose a short name for the section you want to link to. For example, a link to `#desserts` finds the element with `id="desserts"`. To open a separate file such as a contact page, follow [Link to another page](/docs/tutorials/link-pages).
