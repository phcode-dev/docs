---
title: Link to a section on the same page in Phoenix Code
sidebar_label: Link to a section on the same page
slug: /tutorials/link-to-section
description: Make the Opening hours link jump to the café hours. Ask AI in plain English, use Phoenix Pro’s visual tools, or edit the HTML in Community.
image: /tutorials/media/anchor-pro-link.png
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CodeBlock from '@theme/CodeBlock';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import videos from '@site/src/data/anchor-tutorial-videos.json';
import styles from '@site/src/css/anchor-tutorial.module.css';
import aiMenuPreview from '@site/static/tutorials/media/anchor-method-ai.webp';

Give visitors a way to jump from **Opening hours** at the top of a café menu to the hours at the bottom. [Try a jump on this page](#test-your-link).

If you already have the practice menu open, [compare the three ways to make the link](#compare-methods).

## 1. Open the practice café menu

1. [Download the Alder Street Café practice project](/tutorials/cafe-hours.zip). On Windows, right-click the ZIP and choose **Extract All**. On macOS, double-click the ZIP. On Linux, use your file manager’s **Extract** action.
2. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus" /> at the top left and choose **Open Folder…**. Select the extracted `cafe-hours` folder that contains `index.html`, `styles.css`, and `breakfast.jpg`. Use the desktop app on Windows, macOS, or Linux, or the web app in Chrome or Edge. If Chrome asks to view the files in **cafe-hours**, choose **Allow**. [More about opening a folder](/docs/quick-start-project#open-folder).
3. Double-click **index.html** in the file list. If the preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If prompted for this practice folder, choose **Trust & Execute Preview**.

Look for **Opening hours** at the top right of the menu. That’s the link you’ll change.

## 2. Choose how to make the link {#compare-methods}

Pick one method. Each one makes the same **Opening hours** link jump to the same green hours box.

<nav className={styles.methods} aria-label="Three ways to make the Opening hours link">
  <a href="/docs/tutorials/link-to-section?edition=pro#pro-set-link">
    <img src="/tutorials/media/anchor-method-pro.webp" alt="The Edit Hyperlink field in Live Preview." width="440" height="200" />
    <span><strong>Phoenix Pro</strong><span className={styles.description}>Use the chain button in the preview and name the hours section.</span></span>
  </a>
  <a href="/docs/tutorials/link-to-section?edition=community#community-set-link">
    <img src="/tutorials/media/anchor-method-community.webp" alt="The Opening hours link in the HTML editor." width="440" height="200" />
    <span><strong>Community (free)</strong><span className={styles.description}>Change two lines of HTML, one for the link and one for the heading.</span></span>
  </a>
  <a href="#desktop-ask-ai">
    <img src={aiMenuPreview} alt="The sent request in Visual AI on the left and the café menu with its Opening hours link on the right." width="440" height="200" />
    <span><strong>Ask AI (desktop)</strong><span className={styles.description}>In either edition, point to the link and tell AI where it should go.</span></span>
  </a>
</nav>

### Use the preview or edit the HTML {#2-connect-the-link-to-the-heading}

Choose your edition. In Chrome, if the first save asks **Save changes to cafe-hours?**, choose **Save changes**.

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

#### Set the link destination {#pro-set-link}

1. In the preview toolbar, click the <TutorialIcon name="expand" label="maximize icon" /> to enter **Design Mode**. Click the <TutorialIcon name="pen" label="pen" /> if it’s gray. An orange pen means **Edit Mode** is on.
2. Click **Opening hours** at the top right of the café menu. A blue toolbar appears beside the selected link. Click its <TutorialIcon name="link" label="chain icon" /> to open **Edit Hyperlink**.
3. In the URL field, replace `#` with `#opening-hours` and press **Enter**. The `#` tells the browser to look for a destination on this page.

[![The Opening hours link is selected in Design Mode and the URL field contains #opening-hours.](/tutorials/media/anchor-pro-link.png)](pathname:///tutorials/media/anchor-pro-link.png)

#### Name the destination heading {#pro-set-id}

1. Scroll down **inside the preview**. Click the words **Opening hours** in the green panel. Look for **h2** in the blue toolbar. If you see **section**, click the heading text itself.
2. Click **h2** on the left of the toolbar to open **Element Properties**. In the **ID** field, type `opening-hours` and press **Enter**. The field has its own **#** label. Type only the name.
3. Press **Esc** to close the panel. Click the <TutorialIcon name="save" label="Save File icon" /> in the narrow strip to the left of the preview to save **index.html**. Click the orange pen to turn off editing.

[![The h2 Element Properties panel shows opening-hours in the ID field beside the green café heading.](/tutorials/media/anchor-pro-id.png)](pathname:///tutorials/media/anchor-pro-id.png)

<RecordedVideo video={videos.pro} showWatchLink />

</TabItem>
<TabItem value="community" label="Community (free)">

#### Change the link in index.html {#community-set-link}

1. Keep the code editor and Live Preview side by side. If the preview fills the app, click the <TutorialIcon name="restore" label="restore icon" /> in its toolbar. Click the <TutorialIcon name="modes" label="small arrow beside the pen" /> and choose **Highlight Mode**. This lets you click a heading in the preview to find its HTML.
2. Near the top of **index.html**, find the link between `<header>` and `</header>`. It reads `<a href="#">Opening hours</a>`. Select just `href="#"` and replace it with `href="#opening-hours"`. Compare your line with the example below.

   ```html
   <a href="#opening-hours">Opening hours</a>
   ```

[![The editor shows href="#opening-hours" beside the link at the top of the café preview.](/tutorials/media/anchor-community-link.png)](pathname:///tutorials/media/anchor-community-link.png)

#### Give the heading its matching ID {#community-set-id}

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

After saving, [try the link](#test-your-link).

### Use Ask AI in the desktop app {#desktop-ask-ai}

You can use Ask AI in **Phoenix Pro** or **Community (free)** when you’re signed in and have a chat available. [Set up Visual AI](https://docs.phcode.dev/docs/Pro%20Features/ai-setup) if this is your first chat.

1. Click the <TutorialIcon name="askAI" label="Ask AI sparkle button" /> at the top of **Live Preview**. Choose **Select element**, then click **Opening hours** at the top of the menu. A little picture of the link appears in the dialog.
2. In the **Ask AI** box, type this.

   <CodeBlock language="text" className={styles.prompt}>{'Make this link go to the hours at the bottom of the menu.'}</CodeBlock>

3. Click the paper-plane button, **Send to Visual AI**. Ask AI saves the change when it finishes.

[![The Ask AI dialog is open over the café menu. The Opening hours link is visible at the top right and attached to the request in the dialog.](/tutorials/media/anchor-desktop-ai-prompt.png)](pathname:///tutorials/media/anchor-desktop-ai-prompt.png)

<RecordedVideo video={videos.desktopAI} showWatchLink />

## 3. Try the link {#test-your-link}

Click **Opening hours** at the top of the preview. The menu should scroll to the green box showing **Monday to Friday, 8 am – 4 pm**, and **Saturday and Sunday, 9 am – 2 pm**.

[![The green Opening hours box shows the weekday and weekend hours below the lunch menu.](/tutorials/media/anchor-desktop-ai-result.png)](pathname:///tutorials/media/anchor-desktop-ai-result.png)

<details>
<summary>What if it doesn’t work?</summary>

- **Ask AI says “Not sent.”** Open the sidebar’s **AI** tab and choose **Visual AI with Claude Code**. Click **Send to Visual AI** again. Your draft stays in the box.
- **Ask AI shows a plan.** If it says it will connect the link to the café hours, choose **Approve** and let it finish.
- **Clicking selects the link.** Click the orange pen in the preview toolbar to turn editing off, then try **Opening hours** again.
- **The whole menu fits on screen.** Make the preview shorter so there’s room to scroll, then try the link again.

</details>

To try it with a keyboard, open the saved **index.html** in a browser. Press **Tab** to focus **Opening hours**, then press **Enter** to follow it.

If you edited the HTML and the link takes you back to the top, check the two values in **index.html**. The link needs `href="#opening-hours"` and the heading needs `id="opening-hours"`. Match the spelling and give that ID to just one element. Save the file and try again.

This kind of link is called a **same-page anchor link**, or *Sprungmarke* in German. On your own page, a link to `#desserts` can take visitors to a section with `id="desserts"`. To send visitors to a separate file, follow [Link to another page](/docs/tutorials/link-pages).
