---
title: Quick start guide
sidebar_label: Quick start
toc_max_heading_level: 2
slug: "/quick-start-project"
description: Open a website folder on Windows, macOS or Linux. Edit a heading on the page in Phoenix Pro or in HTML in Community, then save your work.
image: /tutorials/media/open-project-pro-windows.jpg
---

import React from 'react';
import TutorialIcon from '@site/src/components/TutorialIcon';
import VideoPlayer from '@site/src/components/Video/player';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import EditionVideos from '@site/src/components/Video/EditionVideos';
import OperatingSystemTabs from '@site/src/components/OperatingSystemTabs';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import chooseFolder from '@site/src/data/choose-project-linux-video.json';
import openProject from '@site/src/data/open-project-videos.json';

Open a website folder and save your first edit in Phoenix Code. You’ll change a heading on your own website or follow along with the practice site below.

Phoenix Code calls the folder that holds your website a **project**. You can leave your HTML, CSS and images where they are.

Have [just one HTML file](#one-file)? You can open it directly in the desktop app. To start from scratch, [create an HTML project in Phoenix Code](#create-a-html-project). Already working in another folder? [Switch projects](#recent-projects).

## Open a folder {#open-folder}

In **Phoenix Pro**, you can change a heading directly on the page. In **Community (free)**, edit the HTML and watch Live Preview update. Both methods save the change in `index.html`.

Use the [desktop app](/docs/intro) or open [web.phcode.dev](https://web.phcode.dev/) in Chrome or Edge on a computer. To follow the videos, [download the practice website](pathname:///tutorials/first-website.zip).

<OperatingSystemTabs groupId="tutorial-os" queryString="os">

<TabItem value="windows" label="Windows">

Right-click the ZIP, choose **Extract All…**, then **Browse** to **Documents** and click **Extract**. In Phoenix Code, choose **Open Folder…**, select `first-website` and click **Select Folder**.

<EditionVideos pro={openProject.proWindows} community={openProject.windows} />

</TabItem>

<TabItem value="macos" label="macOS">

In Finder, move the ZIP to **Documents** and double-click it. In Phoenix Code, choose **Open Folder…**, select `first-website` and click **Open**.

<EditionVideos pro={openProject.proMacos} community={openProject.macos} />

</TabItem>

<TabItem value="linux" label="Linux">

In your file manager, move the ZIP to **Documents**, right-click it and choose **Extract Here**. In Phoenix Code, choose **Open Folder…**, select `first-website` and click **Select** or **Open**.

<EditionVideos pro={openProject.proLinux} community={openProject.linux} />

</TabItem>

</OperatingSystemTabs>

### Open the site in Phoenix Code {#open-the-site}

1. Click the <TutorialIcon name="startProject" label="folder with a plus sign" /> at the top left to open **Start Project**. If the window is already open, go to step 2.
2. Choose **Open Folder…**. Select the folder that contains `index.html`, then confirm. For the practice site, choose `first-website`. If your browser asks to view the folder, check its name before allowing access.
3. In **Files** on the left, check that you see your folder's name. If you see **default project** or `phoenix-pro.html`, [reopen your folder](#recent-projects).
4. Click `index.html`. If **Live Preview** is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. Choose **Trust & Execute Preview** only for a project you trust.

The practice page shows **Trail Notes** and the heading **A little time outside.**

## Change a heading and save it {#save-your-edit}

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">

<TabItem value="pro" label="Phoenix Pro">

### Edit the heading in Live Preview {#edit-heading-in-preview}

1. Click the <TutorialIcon name="expand" label="maximize icon" /> in the preview toolbar. In **Design Mode**, the page fills the workspace.
2. Check the <TutorialIcon name="pen" active label="orange pen" /> in the toolbar. If the pen is gray, click it to turn on **Edit Mode**.
3. Double-click **A little time outside.** on the page. A text box appears around the heading.
4. Double-click **outside** to select just that word. Type `away` and press **Enter**. The heading now reads **A little time away.**
5. Click the <TutorialIcon name="save" label="floppy disk" /> beside the file list to **Save File**.

</TabItem>

<TabItem value="community" label="Community (free)">

### Edit the heading in HTML {#edit-heading-in-html}

1. In `index.html`, find the heading on line 20. Double-click just the word `outside` and type `away`. Leave the `<h1>` and `</h1>` tags in place.
2. Look for **A little time away.** in Live Preview. The page can update while the file still has unsaved changes.
3. Choose **File → Save File** or press `Ctrl+S` (`Cmd+S` on Mac).

</TabItem>

</Tabs>

If your browser asks to save changes to the folder, choose **Save changes**. The dot beside `index.html` disappears. To check the saved copy, open `index.html` from your folder in a browser and look for **A little time away.**

Next, [change the font](/docs/tutorials/edit-text-fonts) or [replace the picture](/docs/tutorials/add-images).

## Switch projects or open another folder {#recent-projects}

Save your work first. To open another folder, click the <TutorialIcon name="startProject" label="folder with a plus sign" /> at the top left.

- **Used this project before?** Select it under **Recent Projects**. If two folders have the same name, check the path under each name.
- **New or moved folder?** Choose **Open Folder…** and [select the folder on your computer](#folder-picker).

Check the new folder name under **Files**. Click a file to open it or [use Quick Open to find a file by name](/docs/Features/quick-open). The **×** beside a recent project removes it from the list. Your files stay in their folder.

[![Recent Projects lists each project’s name and folder path.](../images/quickStartProject/recent-projects.png)](../images/quickStartProject/recent-projects.png)

### What is the default folder when opening Phoenix Code?

On the first launch, **Default Project** opens a sample site. When you start the desktop app again, it tries to reopen your last project. If that folder is unavailable, you may see the welcome project instead. To choose a folder each time, [show Start Project at startup](#start-project-dialog).

### Why does Open Folder show my current project? {#folder-picker}

In the desktop app, your current project can be the default folder when **Open Folder…** brings up the file picker. You can go back to **Documents** to choose a different project.

Save your work in **Phoenix Pro** or **Community (free)**, then choose **File → Open Folder…**. These steps assume you [extracted the practice site](#open-folder) into **Documents**.

<OperatingSystemTabs groupId="tutorial-os" queryString="os">

<TabItem value="windows" label="Windows">

Choose **Documents** on the left. Click `first-website` once, then click **Select Folder**. [Watch the Windows steps](#open-folder).

</TabItem>

<TabItem value="macos" label="macOS">

Click **Documents** in the sidebar. Select `first-website` and click **Open**. [Watch the Mac steps](#open-folder).

</TabItem>

<TabItem value="linux" label="Linux">

Click **Documents** in the path at the top of the window. If you don’t see it, choose **Home** and double-click **Documents**. Click `first-website` once, then click **Select** or **Open**.

[![The Linux folder picker with first-website selected in Documents and the Select button at the bottom right.](/tutorials/media/folder-select-linux.png)](pathname:///tutorials/media/folder-select-linux.png)

<RecordedVideo video={chooseFolder} preload="none" showWatchLink />

</TabItem>

</OperatingSystemTabs>

Look for `first-website` under **Files**. If Live Preview says **Nothing to preview!**, click `index.html` in that list. You should see **Trail Notes**.

## What if I only have one HTML file? {#one-file}

In the desktop app, choose **File → Open Files…** and select the HTML file. In the web app, [open its folder](#open-folder) and select the file in **Files**.

If the page looks plain or pictures are missing, check that you have the files it links to. [Find the missing CSS, images or JavaScript](/blog/html-preview-missing-css-images-javascript#keep-local-files-in-the-expected-folders).

## Create an HTML project {#create-a-html-project}

1. Click the <TutorialIcon name="startProject" label="folder with a plus sign" /> at the top left. In **Start Project**, choose **HTML5**.
2. Enter a **Project name** and check the **Location** where Phoenix Code will create the folder. Choose a location you can find again.
3. Click **Create Project**. Open `index.html` in **Files**. If **Live Preview** is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. Look for **Hello World** on the page.

<VideoPlayer src="https://docs-images.phcode.dev/videos/quick-start-project/html-project.mp4" />

### Choose a template {#view-more-option}

In **Start Project**, choose **View More…**. Select a template such as **Blog Page**, check the preview, choose where to keep it and click **Create Project**.

<VideoPlayer src="https://docs-images.phcode.dev/videos/quick-start-project/view-more-option.mp4" />

## Open a project from GitHub {#create-a-project-from-github}

1. Copy the repository's HTTPS URL from the **Code** menu on GitHub.
2. In **Start Project**, choose **Get from Git** and paste the URL into **Git Clone URL**.
3. Select a destination folder and click **Create Project**. When the files appear, open the page you want to edit.

The older recording shows a GitHub icon. Look for **Get from Git** in the current app.

<VideoPlayer src="https://docs-images.phcode.dev/videos/quick-start-project/github-project.mp4" />

## Where does the default project save my work? {#default-project}

**Default Project** opens a sample website. If you saved changes there, open **Default Project** again to find them. To switch to your own site, save your work first, then choose **Open Folder…**.

In the web app, a project marked **Stored in Your Browser** lives in that browser profile. Use **File → Download Project** to keep a ZIP copy before clearing browser data or changing computers. When you open a local folder, **Save File** writes to the folder you chose.

<VideoPlayer src="https://docs-images.phcode.dev/videos/quick-start-project/default-project.mp4" />

### Does my project use cloud sync? {#cloud-sync}

Phoenix Code has no automatic cloud sync switch for local project folders. Saving a file updates the copy on that computer. Signing in on a different computer won’t move the folder there. A folder you already sync with a service such as OneDrive follows that service’s settings.

To work on a second computer, [copy the whole project as a ZIP](/docs/tutorials/share-website?share=zip#package-your-website-files), transfer it, extract it and [open the extracted folder](#open-folder). Check that the page still loads its images and styles. Edits to one copy won’t update the other.

## Show or hide Start Project at startup {#start-project-dialog}

Open **Start Project** with the <TutorialIcon name="startProject" label="folder with a plus sign" /> or **File → Start Project…**. Click the gear at the bottom right and uncheck **Show This Dialogue On Startup**. Check it again to bring the window back at startup.

<VideoPlayer src="https://docs-images.phcode.dev/videos/quick-start-project/turn-off-start-dialog.mp4" />
