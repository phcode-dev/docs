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

### Reinstall the AppImage on Linux {#linux}

The official Linux installer downloads Phoenix Code as an **AppImage**. If you used the one-line installer before, run it again from the **same Linux account**.

1. Open **Terminal** from your applications menu. Copy the following line, paste it into Terminal, and press **Enter**.

   ```bash
   wget -qO- https://updates.phcode.io/linux/installer.sh | bash
   ```

2. Terminal shows **Reinstalling Phoenix Code...** when it recognizes the existing installation. Wait for **Installation completed successfully. Phoenix Code is now installed.**

   [![The Ubuntu terminal after reinstalling the AppImage. The green success message appears just above the prompt.](/img/installation/linux-appimage-installed.png)](pathname:///img/installation/linux-appimage-installed.png)

3. Open **Phoenix Code** from your applications menu. You can also type `~/.local/bin/phcode` in Terminal and press **Enter**.

If you downloaded a standalone **.AppImage** yourself, use the [standalone AppImage steps](/docs/intro#manual-installation) to open a fresh copy.

## Check your project and recover unsaved changes {#recover-files}

If Phoenix Code asks **Recover Unsaved Files?**, choose **Restore**. Open each recovered file, check the text, then choose **File → Save File**. Recovery can offer changes that Phoenix Code kept before the crash.

[![The Recover Unsaved Files prompt. The blue Restore button is at the lower right.](/img/startup-recovery/restore-unsaved-files.png)](pathname:///img/startup-recovery/restore-unsaved-files.png)

[Learn more about File Recovery](/docs/file-management#file-recovery).

If your project is already open, click a file in the left sidebar and check its contents. If you see the **Start Project** dialog, choose **Open Folder**, select your saved project folder, then click a file in the sidebar. [See how to open a project folder](/docs/quick-start-project#open-folder).

## If Phoenix Code still closes {#get-help}

Open the [Phoenix Code support discussions](https://github.com/phcode-dev/phoenix/discussions). Include your operating system and version, what you saw when you opened the app, and which step you tried. If you copied an error, remove any private names or file paths before sharing it. If no error appeared, say so.
