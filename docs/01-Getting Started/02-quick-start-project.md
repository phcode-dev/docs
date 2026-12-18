---
title: Open a website folder and save your first edit
sidebar_label: Quick start
slug: "/quick-start-project"
description: Open your HTML, CSS and images together in Phoenix Code. Preview a change, save it to your computer and find your project again. Includes a practice website.
image: /tutorials/media/open-project.jpg
---

import React from 'react';
import TutorialIcon from '@site/src/components/TutorialIcon';
import VideoPlayer from '@site/src/components/Video/player';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import Tabs from '@site/src/components/OperatingSystemTabs';
import TabItem from '@theme/TabItem';
import openProject from '@site/src/data/open-project-videos.json';

In Phoenix Code, your **project** is the folder where you keep your website. If you already have a site, open that folder. You can keep your HTML, CSS and images where they are.

Have [just one HTML file](#one-file)? You can open it directly in the desktop app. To start from scratch, [create an HTML site](#create-a-html-project) or [write your first HTML file](/blog/how-to-create-an-html-file#create-a-file-named-indexhtml).

## Open a folder {#open-folder}

These steps work in **Phoenix Pro** and **Community (free)**. Use the [desktop app](/docs/intro) or open [web.phcode.dev](https://web.phcode.dev/) in Chrome or Edge on a computer.

To follow along, [download the practice website](pathname:///tutorials/first-website.zip). Choose your computer below to see how to open the folder and save an edit.

<Tabs groupId="tutorial-os" queryString="os">

<TabItem value="windows" label="Windows">

Right-click the ZIP, choose **Extract All…**, then **Browse** to **Documents** and click **Extract**. In Phoenix Code, choose **Open Folder…**, select `first-website` and click **Select Folder**. Press `Ctrl+S` to save your edit.

<RecordedVideo video={openProject.windows} preload="none" showWatchLink />

</TabItem>

<TabItem value="macos" label="macOS">

In Finder, move the ZIP to **Documents** and double-click it. In Phoenix Code, choose **Open Folder…**, select `first-website` and click **Open**. Press `Cmd+S` to save your edit.

<RecordedVideo video={openProject.macos} preload="none" showWatchLink />

</TabItem>

<TabItem value="linux" label="Linux">

In your file manager, move the ZIP to **Documents**, right-click it and choose **Extract Here**. In Phoenix Code, choose **Open Folder…**, select `first-website` and click **Open**. Choose **File → Save File** or press `Ctrl+S` to save your edit.

<RecordedVideo video={openProject.linux} preload="none" showWatchLink />

</TabItem>

</Tabs>

### Open the site in Phoenix Code {#open-the-site}

1. Click the <TutorialIcon name="startProject" label="folder with a plus sign" /> at the top left to open **Start Project**. If the window is already open, go to step 2.
2. Choose **Open Folder…**. Select the folder that contains `index.html`, then confirm. For the practice site, choose `first-website`. If your browser asks to view the folder, check its name before allowing access.
3. In **Files** on the left, check that you see your folder's name. If you see **default project** or `phoenix-pro.html`, [reopen your folder](#recent-projects).
4. Click `index.html`. If **Live Preview** is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. Choose **Trust & Execute Preview** only for a project you trust.

The practice page shows **Trail Notes** and the heading **A little time outside.**

## Change a heading and save it {#save-your-edit}

1. In the code for `index.html`, find the heading on line 20. Double-click just the word `outside` and type `away`. Leave the `<h1>` and `</h1>` tags in place.
2. Look for **A little time away.** in Live Preview. The page can update while the file still has unsaved changes.
3. Choose **File → Save File** or use the shortcut shown above the video. If Chrome asks to save changes to the folder, choose **Save changes**.
4. The dot on the `index.html` tab disappears. To check the saved copy, open `index.html` from your folder in a browser. You should see the new heading there too.

To change text directly on the page in Phoenix Pro, see [Edit text and fonts](/docs/tutorials/edit-text-fonts). To try another change in either edition, [replace the picture](/docs/tutorials/add-images).

## Find a project you opened before {#recent-projects}

If you see a welcome page after an update, check the folder name in **Files**. Click the <TutorialIcon name="startProject" label="folder with a plus sign" /> and select your folder under **Recent Projects**. Check the path if two projects have the same name.

If yours is missing or you moved it, choose **Open Folder…** and select its current location. Then click the file you were editing.

The **×** beside a recent project removes it from this list. Your files stay in their folder.

![Recent Projects lists each project’s name and folder path.](../images/quickStartProject/recent-projects.png)

## What if I only have one HTML file? {#one-file}

In the desktop app, choose **File → Open Files…** and select the HTML file. In the web app, [open its folder](#open-folder) and select the file in **Files**.

If the page looks plain or pictures are missing, check that you have the files it links to. [Find the missing CSS, images or JavaScript](/blog/html-preview-missing-css-images-javascript#keep-local-files-in-the-expected-folders).

## Create an HTML project {#create-a-html-project}

1. In **Start Project**, choose **HTML5**.
2. Enter a **Project name** and check the **Location** where Phoenix Code will create the folder. Choose a location you can find again.
3. Click **Create Project**. Open `index.html` in **Files** to see the starter page.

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

## Show or hide Start Project at startup {#start-project-dialog}

Open **Start Project** with the <TutorialIcon name="startProject" label="folder with a plus sign" /> or **File → Start Project…**. Click the gear at the bottom right and uncheck **Show This Dialogue On Startup**. Check it again to bring the window back at startup.

<VideoPlayer src="https://docs-images.phcode.dev/videos/quick-start-project/turn-off-start-dialog.mp4" />
