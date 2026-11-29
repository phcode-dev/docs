---
title: Phoenix Code won’t open or crashes on startup
sidebar_label: Startup crash recovery
slug: /startup-crash
description: Get the Phoenix Code desktop editor running again on Windows, macOS, or Linux. Copy a startup error, repair the app, and reopen your saved project.
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import videos from '@site/src/data/startup-recovery-videos.json';

If you click Phoenix Code and it closes or no editor window appears, start with what you see. **Phoenix Pro and Phoenix Code Community (free)** use the same desktop app and the same recovery steps.

- **An error box appears.** [Copy the error before closing the app](#copy-error).
- **No window opens, or it closes straight away.** [Restart the computer and try again](#no-window).
- **The editor is open again.** [Check your project and recover unsaved changes](#recover-files).

## If you see “Oops! Something went wrong” {#copy-error}

1. In the error box, click **Copy Error**. When you see **Error Message copied!**, click **OK**. Paste the message into a note so you can find it again after restarting.
2. Click **Quit App**. Wait for the Phoenix Code window to close, then open Phoenix Code again.
3. If the editor opens, [check your files](#recover-files). If the same error returns, **Get Help** opens the [Phoenix Code support discussions](https://github.com/phcode-dev/phoenix/discussions) in your browser.

## How do I fix startup crashes if no window opens? {#no-window}

Save any work you have open in other apps, then restart your computer. Once you’re signed in, open Phoenix Code from **Start** on Windows, **Finder → Go → Applications** on Mac, or your **applications menu** on Linux.

If the editor opens, skip to [checking your files](#recover-files). If it still closes, follow the repair steps for [Windows](#windows), [Mac](#mac), or [Linux](#linux).

## Reinstall the desktop app

These steps replace the app’s program files and keep your personal settings. Projects you saved in a folder such as **Documents** stay there. If you saved a project inside the Phoenix Code installation folder, copy that project to **Documents** before continuing. For work you hadn’t saved, look for the [recovery prompt when the editor reopens](#recover-files).

### Repair a startup crash on Windows {#windows}

1. Download the Windows installer from [phcode.dev](https://phcode.dev/). In **File Explorer → Downloads**, double-click the file whose name ends in **-setup.exe**. If a language box appears, choose your language and click **OK**.
2. Click **Next** on the welcome screen. Review the license agreement and click **I Agree** if you accept it.
3. On the **Already Installed** screen for the same version, choose **Add/Reinstall components** and click **Next**.
   If Setup says you have an older version, choose the option to keep your existing installation and continue with the update.

   [![Phoenix Code Setup on Windows. Under Already Installed, the first option, Add/Reinstall components, is selected. Next is at the bottom.](/img/startup-recovery/windows-reinstall.png)](pathname:///img/startup-recovery/windows-reinstall.png)

4. On **Choose Install Location**, keep your existing folder and click **Next**. On **Choose Start Menu Folder**, click **Install**.
5. When you see **Installation Complete**, click **Next**. Leave **Run Phoenix Code** checked and click **Finish**. To open it again later, type **Phoenix Code** in **Start** and click the app.

<RecordedVideo video={videos.windows} showWatchLink />

### Repair Phoenix Code on a Mac (macOS) {#mac}

On a Mac, you repair Phoenix Code by copying a fresh app into **Applications**. Your editor settings and projects saved in **Documents** stay in place. If Phoenix Code is still open, save any work you can. Hold **Control** while clicking its icon in the Dock, then choose **Quit**.

1. **Download the right Mac version.** Open the **Apple menu** at the top left of your screen and choose **About This Mac**. On [phcode.dev](https://phcode.dev/), click the arrow beside **Download**. Choose the entry that matches your Mac.

   - **Chip** with an Apple name such as **Apple M1** → **Mac - Apple Silicon DMG**
   - **Processor** with an **Intel** name → **Mac - Intel DMG**

   Now click the large **Download** button. It shows the Mac version you selected.

2. **Open the download.** Click **Finder** (the smiling face in the Dock), then **Downloads** in the sidebar. Double-click the Phoenix Code file ending in **.dmg**. If the license window appears, review it and click **Agree** if you accept. A Finder window opens with an orange **Phoenix Code** app and a blue **Applications** folder.
3. **Drag the app into the folder.** Press and hold the orange **Phoenix Code** icon. Move it onto the blue **Applications** folder in the same window, then let go. The folder is a shortcut to the place where your Mac keeps installed apps.

   [![The installer window in Finder. An arrow points from the orange Phoenix Code app on the right to the blue Applications folder on the left.](/img/startup-recovery/mac-drag-app-to-folder.png)](pathname:///img/startup-recovery/mac-drag-app-to-folder.png)

4. **Replace the existing copy.** If Finder says **Phoenix Code** already exists, click **Replace** on the right. Enter your Mac login password if Finder asks. If copying starts immediately, just let it finish.

   [![Finder asks whether to replace Phoenix Code. The three buttons are Keep Both, Stop, and Replace. Choose Replace on the right.](/img/startup-recovery/mac-confirm-replace.png)](pathname:///img/startup-recovery/mac-confirm-replace.png)

5. **Open the repaired app.** Once copying has finished, close the installer window with its red button. Click **Finder**, then choose **Go → Applications** from the menu bar at the top of the screen. Double-click **Phoenix Code** in that folder. When the editor opens, [check your project and any recovered files](#recover-files).

   [![Finder’s Applications folder with the installed Phoenix Code app selected in the list.](/img/installation/mac-select-phoenix-code.png)](pathname:///img/installation/mac-select-phoenix-code.png)

<RecordedVideo video={videos.mac} showWatchLink />

### Repair Phoenix Code on Linux with the AppImage installer {#linux}

If you installed Phoenix Code with the one-line command, sign in to the **same Linux account**. Running the command again replaces the **AppImage**, the file that contains the app. A project you saved in **Documents** stays in its folder. The screenshots show Ubuntu 24.04.

1. **Open Terminal.** Open your desktop’s applications menu, search for **Terminal**, and click the result named **Terminal**. On Ubuntu you can start the search by pressing **Super**, the key that often has a Windows logo.

   [![Ubuntu’s applications search shows two results. The outlined Terminal icon on the right has a prompt symbol.](/img/startup-recovery/linux-find-terminal.png)](pathname:///img/startup-recovery/linux-find-terminal.png)

2. **Run the repair.** Copy the entire line below. In Ubuntu Terminal, right-click and choose **Paste**, or press **Ctrl+Shift+V**. Press **Enter** to run it.

   ```bash
   wget -qO- https://updates.phcode.io/linux/installer.sh | bash
   ```

3. **Wait for the success message.** Terminal shows **Reinstalling Phoenix Code...** when it finds your existing installation. Leave Terminal open until you see **Installation completed successfully. Phoenix Code is now installed.**

   [![Ubuntu Terminal shows “Installation completed successfully. Phoenix Code is now installed.” above the next prompt.](/img/startup-recovery/linux-repair-terminal.png)](pathname:///img/startup-recovery/linux-repair-terminal.png)

4. **Reopen your project.** Search for **Phoenix Code** in your applications menu and open it. If your project is in the left sidebar, click a saved file and check its contents. If another project is open, choose **File → Open Folder…** and select your project folder. From **Start Project**, click **Open Folder**. [See how to open a project folder](/docs/quick-start-project#open-folder).

   [![The repaired editor has garden.html open in the Garden Notes project. Its preview reads “My kitchen garden” and “Plant basil by the window.”](/img/startup-recovery/linux-repair-project.png)](pathname:///img/startup-recovery/linux-repair-project.png)

<RecordedVideo video={videos.linux} showWatchLink />

If the menu shortcut hasn’t appeared yet, type `~/.local/bin/phcode` in Terminal and press **Enter**.

If you downloaded a standalone **.AppImage** yourself, use the [standalone AppImage steps](/docs/intro#manual-installation) to open a fresh copy. If you see an error mentioning **FUSE** or `libfuse.so.2`, see [Linux requirements](/docs/intro#dependencies).

## Check your project and recover unsaved changes {#recover-files}

If Phoenix Code asks **Recover Unsaved Files?**, choose **Restore**. Open each recovered file, check the text, then choose **File → Save File**. Recovery can offer changes that Phoenix Code kept before the crash.

[![The Recover Unsaved Files prompt. The blue Restore button is at the lower right.](/img/startup-recovery/restore-unsaved-files.png)](pathname:///img/startup-recovery/restore-unsaved-files.png)

[Learn more about File Recovery](/docs/file-management#file-recovery).

If your project is already open, click a file in the left sidebar and check its contents. If you see the **Start Project** dialog, choose **Open Folder**, select your saved project folder, then click a file in the sidebar. [See how to open a project folder](/docs/quick-start-project#open-folder).

## If Phoenix Code still closes {#get-help}

Open the [Phoenix Code support discussions](https://github.com/phcode-dev/phoenix/discussions). Include your operating system and version, what you saw when you opened the app, and which step you tried. If you copied an error, remove any private names or file paths before sharing it. If no error appeared, say so.
