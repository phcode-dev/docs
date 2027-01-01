---
title: Quick start guide
sidebar_label: Quick start
toc_max_heading_level: 2
slug: "/quick-start-project"
description: Open an existing project in Phoenix Code on Windows, Mac or Linux. Preview your website, change a heading and save it in Phoenix Pro or Community.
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

Phoenix Code calls the folder that holds your website a **project**. You can open an existing website from your computer and edit it right where it is.

Starting from scratch? [Create a new HTML project](#create-a-html-project) or [follow the videos with a practice website](#practice-site). If you have [just one HTML file](#one-file), you can open it directly in the desktop app.

## Open a local project folder {#open-folder}

To open an existing project in **Phoenix Pro** or **Community (free)**, choose **File → Open Folder…**. This works in the [desktop app](/docs/intro) and at [web.phcode.dev](https://web.phcode.dev/) in Chrome or Edge on a computer.

If you’re on the **Start Project** screen, click the yellow **Open Folder…** icon. You can bring this window back with the <TutorialIcon name="startProject" label="folder with a plus sign" /> at the top left.

[![In Start Project, Open Folder is the yellow folder below Default Project.](/tutorials/media/start-project-open-folder.png)](pathname:///tutorials/media/start-project-open-folder.png)

1. Find the folder that holds your website. For example, if `index.html`, `styles.css` and an `images` folder are all inside `first-website`, select **first-website**.
2. On Windows, click **Select Folder**. On Mac, click **Open**. On Linux, look for **Select** or **Open**.
3. If your browser asks to view the files, check the folder name before you click **Allow**. If it shows the wrong folder, decline and choose again.

### Open your website in Live Preview {#open-the-site}

Look under **Files** on the left. You should see your folder’s name and the files inside it. If you see **default project** or `phoenix-pro.html`, open **Start Project** again. [Choose your folder under Recent Projects](#recent-projects) or click **Open Folder…** if it isn’t listed.

[![The first-website project in Files with index.html selected alongside about.html, contact.html and styles.css.](/tutorials/media/first-website-files.png)](pathname:///tutorials/media/first-website-files.png)

Click the HTML page you want to see, often `index.html`. If **Live Preview** is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. Choose **Trust & Execute Preview** only if you trust the project’s source. You can now [edit a heading](#save-your-edit).

### Try the practice website {#practice-site}

[Download Trail Notes (ZIP)](pathname:///tutorials/first-website.zip) to follow the videos. Look in **Downloads** for `first-website.zip`. Extract it to get a folder you can open in Phoenix Code.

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

Click `index.html` under **Files**. Look for **Trail Notes** and the heading **A little time outside.** in [Live Preview](#open-the-site).

If opening `styles.css` replaces `index.html`, [keep both files open in separate tabs](/docs/file-management#preview-tabs).

## Change a heading and save it {#save-your-edit}

In **Phoenix Pro**, edit the heading directly on the page. In **Community (free)**, edit the HTML. On your own site, choose a heading you want to change and use your own text.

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

Save your work in **Phoenix Pro** or **Community (free)**, then choose **File → Open Folder…**. These steps assume you [extracted the practice site](#practice-site) into **Documents**.

<OperatingSystemTabs groupId="tutorial-os" queryString="os">

<TabItem value="windows" label="Windows">

Choose **Documents** on the left. Click `first-website` once, then click **Select Folder**. [Watch the Windows steps](#practice-site).

</TabItem>

<TabItem value="macos" label="macOS">

Click **Documents** in the sidebar. Select `first-website` and click **Open**. [Watch the Mac steps](#practice-site).

</TabItem>

<TabItem value="linux" label="Linux">

Click **Documents** in the path at the top of the window. If you don’t see it, choose **Home** and double-click **Documents**. Click `first-website` once, then click **Select** or **Open**.

[![The Linux folder picker with first-website selected in Documents and the Select button at the bottom right.](/tutorials/media/folder-select-linux.png)](pathname:///tutorials/media/folder-select-linux.png)

<RecordedVideo video={chooseFolder} preload="none" showWatchLink />

</TabItem>

</OperatingSystemTabs>

Look for `first-website` under **Files**. If Live Preview says **Nothing to preview!**, click `index.html` in that list. You should see **Trail Notes**.

## Open one HTML file {#one-file}

In the desktop app, choose **File → Open Files…** and select the HTML file. In the web app, [open its folder](#open-folder) and select the file in **Files**.

If the page looks plain or pictures are missing, check that you have the files it links to. [Find the missing CSS, images or JavaScript](/blog/html-preview-missing-css-images-javascript#keep-local-files-in-the-expected-folders).

## Create a new HTML project {#create-a-html-project}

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
