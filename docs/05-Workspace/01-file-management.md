---
title: File management with Working Files and tabs
sidebar_label: File Management
slug: "/file-management"
description: Open a mapped network drive on Windows, copy files into a Phoenix Code project, sort Working Files, compare files side by side and recover unsaved work.
---

import React from 'react';
import TabItem from '@theme/TabItem';
import OperatingSystemTabs from '@site/src/components/OperatingSystemTabs';
import TutorialIcon from '@site/src/components/TutorialIcon';
import VideoPlayer from '@site/src/components/Video/player';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import copyFile from '@site/src/data/copy-file-to-project-video.json';
import sortFiles from '@site/src/data/sort-files-video.json';
import compareFiles from '@site/src/data/compare-files-video.json';
import asciidoc from '@site/src/data/preview-asciidoc-video.json';
import fileTabs from '@site/src/data/file-tabs-videos.json';
import windowsDrive from '@site/src/data/windows-drive-video.json';

## Show open files in the sidebar (Working Files) {#showing-or-hiding-working-files}

<p id="1-from-the-sidebar">In Phoenix Pro and Community (free), the <strong>Working Files</strong> list shows which files you have open in each editor pane.</p>

1. If the sidebar is hidden, choose **View → Show Sidebar**.
2. Click the **double-arrow** at the top right of the sidebar. When you hover over it, the tooltip reads **Configure Working Files**.
3. Choose **Show Working Files**. Your open files appear above the project’s file tree. Click a filename to switch to it.

![The double-arrow menu in the sidebar with Show Working Files checked](../images/fileManagement/disable-working-files.png)

To hide the list, open the same menu and uncheck **Show Working Files**.

## File Tree

The **File Tree** in the sidebar shows the files and folders in your project, including files you haven't opened.

Know the filename but can't remember its folder? [Use Quick Open to open a file by name](/docs/Features/quick-open).

![File Tree](../images/fileManagement/file-tree.png "File Tree")

### Create a new file in its own tab {#new-file-tab}

In **Phoenix Pro** and **Community (free)**, choose **File → New File** to start a blank file in your project. If the file already exists, [open it in a new tab](#preview-tabs).

Try it in a folder you have open in Phoenix Code or [open the Trail Notes practice website](/docs/quick-start-project#practice-site). The video starts with `index.html` open.

1. Under **Files** on the left, double-click `index.html`. In your own project, pick a file in the folder where you want the new one.
2. Choose **File → New File**. Look in the sidebar below the filenames. A suggested name such as `Untitled-1` is already selected.
3. Type `notes.txt`, including the dot. The `.txt` ending makes this a plain text file. If you already have a file with that name, choose another name.

   [![The filename box below styles.css in the Files sidebar contains notes.txt.](/tutorials/media/new-file-name.png)](pathname:///tutorials/media/new-file-name.png)

4. Press **Enter**. The new file tab appears beside `index.html`. Click the blank first line in the editor and type `Walk to the lake.`
5. Look for the dot beside `notes.txt` on the tab. It means your edit is unsaved. Click the <TutorialIcon name="save" label="Save File icon" /> to the left of the editor. The dot disappears.

   [![Before saving, a dot appears beside notes.txt. The Save File icon is at the lower left of this picture.](/tutorials/media/new-file-unsaved.png)](pathname:///tutorials/media/new-file-unsaved.png)

6. Click **×** on the `notes.txt` tab to close it. Double-click `notes.txt` under **Files**. You should see **Walk to the lake.** again.

<div style={{width: 'min(100%, 92vh)', maxWidth: fileTabs.create.width, marginInline: 'auto'}}>
  <RecordedVideo video={fileTabs.create} preload="none" showWatchLink />
</div>

**Name box in the wrong folder?** Press **Esc** before you finish naming the file. Select a file in the folder you want, then choose **File → New File** again.

### Open a folder on a Windows network drive {#windows-network-drive}

On Windows, the Phoenix Code desktop app can’t open a network share directly by its address, such as `\\server\team`. Mount the share first. Windows calls this **mapping a network drive**. The steps are the same in **Phoenix Pro** and **Community (free)**.

**Already see a drive letter under This PC?** Skip to step 4 and use that letter.

1. Press `Windows + E` to open File Explorer. Right-click **This PC** in the sidebar and choose **Map network drive**.
2. Pick an available letter under **Drive**, such as `Z:`. In **Folder**, enter your share address. The screenshot uses `\\localhost\team`, a test share on the same computer.

   [![The Map Network Drive dialog shows drive Z and the test share in Folder, with Finish at the bottom right.](/tutorials/media/windows-map-network-drive.png)](pathname:///tutorials/media/windows-map-network-drive.png)

3. Click **Finish**. Look for the new drive under **This PC**.
4. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus sign" /> at the top left. Choose [Open Folder…](/docs/quick-start-project?os=windows#open-folder).
5. In **Folder**, enter the path using the drive letter. For a project named `website` on the new drive, enter `Z:\website`.

   [![The Windows folder picker in Phoenix Code with Z:\website in the Folder box and Select Folder below it.](/tutorials/media/windows-mapped-project.png)](pathname:///tutorials/media/windows-mapped-project.png)

6. Click **Select Folder**. Look for your project in the **Files** sidebar and open a file to check it.

<RecordedVideo video={windowsDrive} showWatchLink />

If the drive won’t open in File Explorer, check your network connection and permission to use the share. [Microsoft’s network drive instructions](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows) show where to find the command on Windows 10 and 11.

### Drag a photo from your computer into Phoenix Code {#drag-photo-into-phoenix-code}

In the **desktop app**, dropping a photo on the code editor opens the original in **Working Files**. To save a copy in your project, use **Copy** and **Paste** in the sidebar. The steps are the same in **Phoenix Pro** and **Community (free)**.

To follow along, [download the practice ZIP](pathname:///tutorials/Practice.zip) and extract it. In Phoenix Code, [open the `first-website` folder](/docs/quick-start-project#open-folder) and click `index.html`. Leave the **Practice** folder open in your file manager so you can see `photo.jpg` beside `first-website`.

1. Drag `photo.jpg` from your file manager and release it over the **code in the editor**. The photo opens in a tab.
2. Under **Working Files**, right-click `photo.jpg` and choose **Copy**. If you can't see the list, [show Working Files](#showing-or-hiding-working-files).
3. Under **first-website**, right-click **images** and choose **Paste**. Expand **images** to check that `photo.jpg` appears beside `trail.svg`.

<RecordedVideo video={copyFile.drag} preload="none" showWatchLink />

The original stays in **Practice**. If the preview tab is blank, close it and click `photo.jpg` under **images** to reopen the copy.

Copying the photo leaves your web page unchanged. To show it on the page, open `index.html` and [replace the hills in Live Preview or edit the image tag](/docs/tutorials/add-images#3-add-your-photo).

**Why didn't dropping the photo onto the folder work?** Dragging inside the File Tree moves a file already in the project. For a photo outside the project, drop it on the editor first. If the photo doesn't open or you're using Phoenix Code in a browser, [copy it with your file manager](#copy-file-to-project).

### Copy an existing file into your project folder {#copy-file-to-project}

You can add a photo to a [local project](/docs/quick-start-project#open-folder) without changing your HTML. For the practice website, use your computer's file manager to put a copy of the image in `first-website/images`. The steps are the same in **Phoenix Pro** and **Community (free)**.

Already dragged the photo into the editor? [Copy it from Working Files](#drag-photo-into-phoenix-code).

[Download the practice ZIP](pathname:///tutorials/Practice.zip). Each video starts in the **Practice** folder with `photo.jpg` beside `first-website`.

<OperatingSystemTabs groupId="tutorial-os" queryString="os">
<TabItem value="windows" label="Windows">

In **File Explorer**, right-click the ZIP, choose **Extract All…** and click **Extract**. Open the extracted **Practice** folder.

1. Click `photo.jpg` once and press **Ctrl+C** to copy it. Windows may show the name as **photo**.
2. Double-click **first-website**, then double-click **images**.
3. Press **Ctrl+V** to paste. You should see **photo** and **trail** together.

<RecordedVideo video={copyFile.windows} preload="none" showWatchLink />

</TabItem>
<TabItem value="macos" label="macOS">

In **Finder**, double-click the ZIP to extract it. Open the **Practice** folder.

1. Click `photo.jpg` once and press **Command+C** to copy it.
2. Double-click **first-website**, then double-click **images**.
3. Press **Command+V** to paste. You should see `photo.jpg` and `trail.svg` together.

<RecordedVideo video={copyFile.macos} preload="none" showWatchLink />

</TabItem>
<TabItem value="linux" label="Linux">

Extract the ZIP and open **Practice** in your file manager. The video uses **Files** on Ubuntu.

1. Click `photo.jpg` once and press **Ctrl+C** to copy it.
2. Open **first-website**, then open **images**. In Ubuntu Files, double-click each folder.
3. Press **Ctrl+V** to paste. You should see `photo.jpg` and `trail.svg` together.

<RecordedVideo video={copyFile.linux} preload="none" showWatchLink />

</TabItem>
</OperatingSystemTabs>

To check the copy in Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus" /> at the top left. Choose **Open Folder…** and select `first-website`. In the File Tree, click the arrow beside **images**. Both files should be there.

<img src="/tutorials/media/copied-photo-file-tree.png" width="360" height="226" alt="The expanded images folder in first-website contains photo.jpg and trail.svg" />

Your original photo stays in **Practice**. Open `index.html` and you'll still see the hills in Live Preview because the page uses `trail.svg`. To display your photo, [add it to the page](/docs/tutorials/add-images).

For your own site, copy your file and paste it into the folder you opened in Phoenix Code or one of its subfolders. If the name is already in use, rename the copy to keep both files.

### File Tree Context Menu

When you right-click within the File Tree, a context menu appears which allows you to perform various operations.
> All file and folder operations, such as creating, renaming, deleting and many more are generally performed through this context menu.

The element you right-click in the File Tree becomes the selected context, meaning any operation performed will apply to that item. For example:
- Right-click a **file** → the action applies to that file.
- Right-click a **folder** → the action applies to or inside that folder (e.g., add file, create subfolder, delete contents).
- Right-click on **empty space** → the action applies to the project’s root directory.

> In the image shown below, `index.html` is selected as the context. Any action from the context menu will apply to that file.

![File Tree Keyboard Shortcuts](../images/fileManagement/file-tree-context-menu-key-shortcut.png "File Tree Keyboard Shortcuts")

You can also assign or update keyboard shortcuts for any File Tree action through the context menu using the keyboard button at the side.

See the [Keyboard Shortcuts Guide](./Features/keyboard-shortcuts) for complete details.

### Sort open files and project folders {#sorting-files-and-folders}

The sidebar has two lists. **Working Files** shows the files you have open. The **File Tree** below it shows the contents of your project. You can sort them separately in Phoenix Pro and Community (free). If the upper list is hidden, [show Working Files](#showing-or-hiding-working-files) first.

**Looking for the newest file on disk?** [Check the creation date in your file manager](#sort-by-creation-date). **Sort by Added** puts the file you most recently added to Working Files first.

To follow the video, [download the practice website](/tutorials/first-website.zip), unzip it and open `first-website` with **File → Open Folder**. Double-click `contact.html`, then `about.html`, then `styles.css` so all three stay open.

<RecordedVideo video={sortFiles} showWatchLink />

1. Click **Configure Working Files** (two small arrows at the top right of the sidebar). If the arrows are missing, drag the right edge of the sidebar to make it wider.
2. Choose **Sort by Name**. In Working Files, `about.html` comes first. The File Tree stays in the same order.
3. Open the same menu and choose **Sort by Added**. Now `styles.css` comes first because you opened it last. You can also choose **Sort by Type** to group files by extension.
4. To list folders and files together, open the menu again and uncheck **Sort Folders First**. In the File Tree, `images` now appears between `contact.html` and `index.html`. Check the option again to put folders back at the top.

<details>
<summary>Compare the sidebar before and after turning off Sort Folders First</summary>

With **Sort Folders First** checked, the `images` folder appears above the files.

![Configure Working Files menu with Sort Folders First checked and images above about.html](../images/fileManagement/file-tree-sort-folders-option.png)

With the option off, only the lower list changes.

![The file tree lists images between contact.html and index.html while styles.css remains first in Working Files](../images/fileManagement/file-tree-sorted.png)

You can also set `sortDirectoriesFirst` to `false` in [Preferences](/docs/editing-text#editing-preferences) to mix files and folders, or `true` to show folders first.

</details>

### Can I sort files by creation date? {#sort-by-creation-date}

Phoenix Code's File Tree sorts by name. To find the most recently created file, open your project folder in your computer's file manager.

- **Windows.** In File Explorer, use **Details** view. Right-click a column heading and select **Date created**. If it is missing, choose **More**, check **Date created** and click **OK**. Click the date heading to sort.
- **macOS.** In Finder, switch to list view. Control-click a column heading, select **Date Created** and click it to sort.
- **Linux.** In your file manager's list view, look for a **Created** column. Its availability depends on the file manager and file system.

If the oldest file is first, click the date heading again. **Date modified** tells you when the contents last changed. To reopen a file you used recently, see [Recent Files](#recent-files).

### Collapse All Folders

The **Collapse All Folders** feature helps you quickly reset your view by collapsing all expanded folders to their root level, leaving only the top-level items visible in the File Tree.

To collapse all folders:
1. Hover over the File Tree header at the top-right.
2. Click the `collapse icon` (two arrows pointing toward each other) that appears.

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/file-management/collapse-folders.mp4"
/>

## Tab Bar

The **Tab Bar** shows filenames above the editor. Click a name to switch files. If you can see the code but the tabs are missing, choose **View → File Tab Bar**.

To start a blank file, [create a new file](#new-file-tab). To [keep two files open](#preview-tabs), double-click each filename in the sidebar.

![Tab Bar](../images/fileManagement/tab-bar.png "Tab Bar")

The blue line marks the active tab.

To close a tab, click the `×` button beside its name.
For inactive tabs, this button appears only when you hover over them.

The dot **•** on a tab means the file has unsaved changes. Choose **File → Save File** to save now. To [save automatically when you switch apps](/docs/popular-extensions#autosave-files-on-window-blur), install **Autosave Files on Window Blur**. Switching between tabs in Phoenix Code won’t trigger a save.

If the dot comes back right after you save, [check whether Beautify Code After Save changed the file](/docs/Features/beautify-code#automatic-formatting-on-save).

If you try to close a tab with unsaved changes, **Phoenix Code** displays a confirmation dialog with three options:
* **Don't Save**: Closes the tab without saving changes. All unsaved changes will be lost.
* **Save**: Saves the file and then closes the tab.
* **Cancel**: Keeps the tab open and returns you to editing.

![Save File Dialog](../images/fileManagement/save-file-dialog.png "Save File Dialog")

When multiple tabs have the same filename, **Phoenix Code** displays their parent folder name so you can easily tell them apart.
> Hovering over a tab will show a tooltip with its full path.

![Tab Bar UI](../images/fileManagement/tab-bar-main.png "Tab Bar UI")

> The image above shows various UI elements of a tab.

### Open a file in a new tab {#preview-tabs}

To keep two files open in **Phoenix Pro** or **Community (free)**, double-click each filename under your project folder in **Files**. You can switch between them without editing or saving either file.

1. [Open the Trail Notes folder](/docs/quick-start-project#practice-site) or use any project with two files. If the sidebar is hidden, choose **View → Show Sidebar**.
2. Under **first-website**, double-click `index.html`. Then double-click `styles.css`.
3. Look above the code. Both tabs should be there. Click `index.html` to see the HTML, then click `styles.css` to return to the stylesheet.

[![The editor shows index.html and styles.css in separate tabs. A blue line marks styles.css as active.](/tutorials/media/two-file-tabs.png)](pathname:///tutorials/media/two-file-tabs.png)

<div style={{width: 'min(100%, 92vh)', maxWidth: fileTabs.keep.width, marginInline: 'auto'}}>
  <RecordedVideo video={fileTabs.keep} preload="none" showWatchLink />
</div>

### Preview tabs {#tab-replaced}

Click an unopened file once under **Files**. Look above the code. If the filename is in italics, you're looking at a temporary **preview tab**.

**Why does my tab get replaced?** Each editor pane has one preview tab. Click another unopened file once and it takes the first file's place. The first file is still in your folder.

[![After a single click on each file, only styles.css appears in the tab bar, in italics. Both files are still in the sidebar.](/tutorials/media/file-preview-tab.png)](pathname:///tutorials/media/file-preview-tab.png)

To keep the preview open, click its name **on the tab above the code**. You can also double-click the filename in the sidebar, edit the file or save it. The name loses its italics and the file joins [Working Files](#showing-or-hiding-working-files).

To see the contents of both files at once, [split the editor](#compare-two-files).

### Compare two files side by side {#compare-two-files}

In **Phoenix Pro** and **Community (free)**, choose **View → Vertical Split** to see two files at once. This works without Git. To have Git mark every line that changed, [compare the files in the terminal](/docs/Features/git#compare-two-files).

1. Open a project with two files. To try the example, [download the two CSS files](pathname:///tutorials/compare-css.zip), extract the ZIP and choose **File → Open Folder…**. Open the `compare-css` folder.
2. Double-click `old.css` in the file list. Choose **View → Vertical Split**.
3. Click inside the empty pane on the right, then double-click `new.css` in the file list. If both files open on the left, click on the right and open `new.css` again.
4. Compare line 2. The color changed from `navy` to `teal`. Both files still underline the link.

<RecordedVideo video={compareFiles} showWatchLink />

Choose **View → No Split** to return to a single editor.

### Tab Bar in Split Panes
When multiple panes are open, each pane has its own Tab Bar and maintains its own list of open tabs.

The active tab in the **active pane** is marked in *blue*,
while the active tab in an **inactive pane** appears in *gray*.

![Split Pane Tab Bar](../images/fileManagement/split-panes-tabs.png "Split Pane Tab Bar")

> A file can appear as a tab in more than one pane.

### Hidden Tabs
When you open a new file, its tab is added to the right of the existing tabs.
If there are more tabs than can fit within the visible area, **Phoenix Code** displays a **Show Hidden Tabs** button.

![Show hidden tabs button](../images/fileManagement/overflow-button.png "Show Hidden Tabs button")

Clicking this button opens a dropdown list of all tabs that are not fully visible.
From this list, you can select a tab to bring it into view or close tabs directly from the dropdown.

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/file-management/overflow-tabs.mp4"
/>

### Drag-Drop Tabs
You can reorder tabs by dragging and dropping them.
While dragging, **Phoenix Code** highlights the drop position with a vertical blue marker, showing exactly where the tab will be placed.

Tabs can also be dragged between panes.
<VideoPlayer
  src="https://docs-images.phcode.dev/videos/file-management/drag-drop-tabs.mp4"
/>

### Tab Bar Context Menu
When you right-click a tab, a context menu appears which has multiple options so that you can work with tabs easily.

![Tab bar context menu](../images/fileManagement/tab-bar-context-menu.png "Tab bar context menu")
> These options provide quick access to common file operations directly from the Tab Bar.

### Git - Tab Bar
The Tab Bar displays Git file status indicators, showing which files are **untracked** or **modified**.

![Tab bar Git](../images/fileManagement/tab-bar-git.png "Tab bar Git")

- A **green marker** indicates an **untracked** file.
- An **orange marker** indicates a **modified** file.

For files that are **gitignored**, **Phoenix Code** shows the tab name in *gray italics*.

> These indicators appear only when your project is a Git repository.

### Limiting the Number of Tabs
**Phoenix Code** allows you to control the maximum number of tabs displayed in the Tab Bar at once.
By default, the value is set to `-1`, which means all open tabs are displayed.

For example, if you want to show a maximum of **3 tabs** in the Tab Bar, you can add the following to your preferences file:

```json
"tabBar.options": {
    "numberOfTabs": 3,
    "showTabBar": true
}
```
You can set `numberOfTabs` to any positive number to define the maximum tab limit.
If you set it to `0`, the Tab Bar will be hidden entirely.
Any negative value (such as `-1`) displays all open tabs without restriction.
> The active tab is always visible, except when the `numberOfTabs` value is set to `0`.

### Showing or Hiding the Tab Bar
You can enable or disable the Tab Bar in several ways:

#### 1. From the View Menu
Go to `View > File Tab Bar` to toggle it on or off.

![View > File Tab Bar](../images/fileManagement/disable-tab-bar-1.png "View > File Tab Bar")

#### 2. From the Sidebar
Click the **double-arrow** icon in the top-right corner of the sidebar,
then use the `Show File Tab Bar` option in the dropdown to toggle the Tab Bar.

![Disable Tab Bar](../images/fileManagement/disable-tab-bar-2.png "Disable Tab Bar")

#### 3. From Preferences
You can also toggle the Tab Bar by updating the `showTabBar` option in the preferences file.
```json
"tabBar.options": {
    "showTabBar": false
}
```
*Add this in your preferences file to hide the Tab Bar.*
Set the value to `true` to enable it.
See [Editing Preferences](./editing-text#editing-preferences) if you need help in editing the preferences.

## Working Files
**Working Files** lists the files you have open in each editor pane. Double-click a file in the project’s file tree to add it to the list.

![Working Files](../images/fileManagement/working-files.png "Working Files")

Working Files and Tab Bar are synchronized, which means that any operation performed on one (closing, reordering, opening files, etc.) is automatically reflected on the other.

Working Files displays the same UI elements as the Tab Bar:
* `•` icon for unsaved files
* `×` button to close files
* Parent folder names when multiple files have the same filename
* Tooltip showing full file path on hover
* Git status indicators (green for untracked, orange for modified files and gray italics for gitignored files)

> See the [Tab Bar](#tab-bar) section for detailed explanations of these features.

> **Note**: Unlike Tab Bar, you cannot control the maximum number of files displayed in Working Files.

### Working Files in Split Panes
When using split panes, each pane maintains its own list of open files in Working Files.

The panes are labeled based on the split orientation:
* **Vertical Split**: *Left* (first pane) and *Right* (second pane)
* **Horizontal Split**: *Top* (first pane) and *Bottom* (second pane)

![Working Files Split Panes](../images/fileManagement/working-files-split-panes.png "Working Files Split Panes")

### Drag-Drop in Working Files
You can reorder files in Working Files by dragging and dropping them, just like in the Tab Bar.

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/file-management/drag-drop-working-files.mp4"
/>

### Working Files Context Menu
When you right-click a file in Working Files, a context menu appears with various file operations.

![Working Files context menu](../images/fileManagement/working-files-context-menu.png "Working Files context menu")
> These options provide quick access to common file operations directly from Working Files.

### Change the Working Files preference {#2-from-preferences}

You can also toggle Working Files by updating the `showWorkingSet` property in the preferences file.
```json
"showWorkingSet": true
```
Set the value to `false` to hide Working Files.
See [Editing Preferences](./editing-text#editing-preferences) if you need help editing the preferences.

## Recent Files

The **Recent Files** dialog provides quick access to files you've recently worked on.

### Opening Recent Files
* **Desktop App**: Press `Ctrl + R`.
* **Browser**: Press `Ctrl + Alt + Shift + O` (as `Ctrl + R` is reserved for browser reloads).

To customize the keyboard shortcut, refer to the [Keyboard Shortcuts Guide](./Features/keyboard-shortcuts#changing-a-keyboard-shortcut).

![Recent Files Dialog](../images/fileManagement/recent-files.png "Recent Files Dialog Box")

The dialog shows your recently opened files. Closed files appear in gray. Hover over them to see an `x` icon. Click it to remove them from the list. The `Clear` button at the bottom removes all closed files at once.

> Currently open files cannot be removed from this list. Close them first to remove them.

To view a file's full path, hover over it or check the bottom-left corner of the dialog when a file is selected.

## File Recovery

**Phoenix Code** has a built-in **File Recovery** feature to help you retrieve unsaved changes after unexpected events like crashes or accidental closures.

### Recovering Files After a Crash
When you reopen the editor, if there are any unsaved changes from the previous session, a dialog box will appear with two options: `Discard` and `Restore`.

![File Recovery Dialog Box](../images/fileManagement/file-recovery.png "File Recovery Dialog Box")

* **Restore**: Recovers your unsaved files by reinstating all changes made before the last save.

* **Discard**: Removes the unsaved changes. *This will permanently delete the data.*

## Language and Encoding

Each file has two settings that control how **Phoenix Code** interprets its contents: the **language** it should be treated as, and the **character encoding** used to read and write it. Both are controlled from buttons in the editor's status bar.

### File Encoding
**File encoding** is the method used to represent text in a file by converting characters into bytes. We need it to ensure that text is displayed correctly across different platforms and to handle special characters or symbols. Phoenix Code Editor supports multiple file encoding formats.

*`UTF-8`* is the default encoding format in Phoenix.

The **utf8** menu changes how Phoenix Code reads and saves the open file. If Arabic letters look disconnected or out of order in the terminal, leave the file encoding alone and [check the terminal output](/docs/Features/terminal#arabic-and-english).

Some files open in another encoding on their own. A file that starts with a UTF-16 byte order mark opens as UTF-16. An HTML, PHP, or XML file that declares a charset and is not valid UTF-8 opens in the declared charset. The status bar shows the encoding in use. An encoding you pick yourself is always kept.

#### Set Encoding of a file
1. Click on the `utf8` button on the status bar. (UTF-8 represents the default encoding format).
2. A list of available encoding formats will appear. Select your desired format, or start typing to filter and find matching options in the drop-down menu.

![File Encoding Image](../images/editingText/file-encoding.png "Click on utf8 button on status bar and select the encoding format")

### File Type Associations
**File Type Associations** *(Associating a file type with a language)* allows Phoenix Code Editor to provide language-specific features, such as syntax highlighting, code completion, and error checking, based on the file extension. This ensures that your files are treated according to their intended programming or markup language.

*When you create a new file, if the file extension is recognized, it is associated with the default language. If the extension is unknown, a generic text file is opened.*

For example, [highlight the HTML tags in a Jinja2 template](/docs/Features/syntax-highlighting#jinja) without changing the filename.

#### Associate a new file type with a language
To associate a new file type with a specific language in Phoenix Code Editor, use the Language dropdown button in the status bar. For example, if you want files with `.myjs` extension to be treated as JavaScript files, follow these steps:
1. Create a new file with the desired extension. For our example, we create (newfile.myjs). By default, it will be associated with a Text file.
2. Click on `Text` button on the status bar.
3. A list of all the supported languages will appear. Select the language you want to associate with the file type. For our example, we select `JavaScript`.

![File Association Image](../images/editingText/file-association.png "Click on Text button on status bar and select the language")

4. At the top of the popup box, you'll find an option labeled `Set as default for .myjs files`. Click on it.

Now, files with `.myjs` extension will be treated as JavaScript files.

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/editing-text/file_association.mp4"
/>

## Preview an AsciiDoc file as HTML {#asciidoc}

If you open a file ending in `.adoc` and see **Nothing to preview!**, keep that file as your editable copy. You can use **Asciidoctor** to make an HTML page that Live Preview can display.

Use the desktop app, **Phoenix Pro** or **Community (free)**. First [install Asciidoctor for Windows, macOS or Linux](https://docs.asciidoctor.org/asciidoctor/latest/install/). The steps below are the same on all three systems.

1. [Open a project folder](/docs/quick-start-project#open-folder). For this example, use a folder without a file called `walks.html`. The command will write to that name.
2. Choose **File → New File**, paste the text below and choose **File → Save File**. Save it as `walks.adoc` directly inside the project folder.

   ```text
   = Trail guide

   == Saturday

   Meet beside the lake.
   ```

3. Choose **View → Terminal**. In the [terminal](/docs/Features/terminal#opening-the-terminal), type the command below and press **Enter** (**Return** on Mac).

   ```sh
   asciidoctor walks.adoc
   ```

4. Look in **Files** for **walks.html**. It can appear even if the terminal prints nothing. Open it and click the <TutorialIcon name="preview" label="lightning bolt" /> on the right.
5. Look for **Trail guide** and **Saturday** without the equals signs. Make future changes in `walks.adoc`, save it and run the same command again. Each run replaces the generated HTML.

<RecordedVideo video={asciidoc} showWatchLink />

[![The original walks.adoc on the left and its generated page with Trail guide and Saturday in Live Preview.](/tutorials/media/asciidoc-preview.png)](pathname:///tutorials/media/asciidoc-preview.png)

If the command is missing, open a new terminal after installation and type `asciidoctor --version`. A version number means the tool is ready. If it can’t find the file, check that you saved `walks.adoc` in the folder where the terminal opened.

## Can I open an EPUB or use a hex editor? {#binary-files}

- **EPUB books.** Open the `.epub` file in an ebook reader to read it. If you’re building a book, [EPUB packages](https://www.w3.org/TR/epub-33/) can contain chapters, styles and pictures. Open the folder containing your source files in Phoenix Code to edit the XHTML and CSS.
- **Binary files.** Use a dedicated hex editor to inspect the individual bytes of a file. Choosing a different text encoding in Phoenix Code won’t turn it into a byte viewer. If you meant a hex color such as `#245c43`, use the [inline color editor](/docs/editing-colors#inline-color-editor).
