---
title: Phoenix Code Installation Guide
sidebar_label: Installation Guide
slug: "/intro"
description: Install or uninstall the Phoenix Code desktop app on Windows, macOS, or Linux. Learn how to remove the app and keep your saved projects and settings.
toc_max_heading_level: 2
---

import OperatingSystemTabs from '@site/src/components/OperatingSystemTabs';
import TabItem from '@theme/TabItem';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import clips from '@site/src/data/uninstall-videos.json';

You can install Phoenix Code on Windows, macOS, or Linux, or [use it in your browser](#use-it-in-the-browser). To remove the desktop app, [uninstall Phoenix Code](#uninstall-phoenix-code) and choose whether to keep your settings.

## Download

Visit [phcode.dev](https://phcode.dev) and click **Download** for your operating system.

![Download Phoenix Code from the website](../images/Website/download.png)

> **Linux users:** see [Installing on Linux](#linux) below for the one-line terminal installer.

### Choosing a different installer

If you need a build for another operating system, or have specific requirements:

1. Click the **Download** drop-down on the website.
2. Select the installer you need from the list.

![Download options drop-down](../images/Website/downloadOptions.png)

Phoenix Code supports a wide range of operating systems:

- **macOS** — Apple Silicon (M1+) and Intel chipsets
- **Windows** — x64 architectures
- **Linux** — 64-bit Intel or AMD computers (x86_64)

## Install

If you already installed Phoenix Code and it closes before you can use it, follow [Recover from a startup crash](/docs/startup-crash).

### Windows & macOS

- **Windows** — Open **File Explorer → Downloads**. Double-click the Phoenix Code file ending in `-setup.exe` and follow the instructions. Open **Start**, type **Phoenix Code** and choose the app.
- **Mac** — Open **Finder → Downloads**. Double-click the Phoenix Code file ending in `.dmg`. Drag **Phoenix Code** onto the **Applications** folder in the window that opens. In Finder, choose **Go → Applications** and double-click **Phoenix Code**.

When the editor opens, [open your website folder](/docs/quick-start-project#open-folder).

### Linux {#linux}

Phoenix Pro and Community (free) use the same Linux **AppImage**, a single file that contains the app. The installer downloads it and adds **Phoenix Code** to your applications menu.

1. Open **Terminal** from your Linux desktop’s applications menu.
2. Copy this command, paste it into Terminal, and press **Enter**.

   ```bash
   wget -qO- https://updates.phcode.io/linux/installer.sh | bash
   ```

3. If Terminal asks for your password to install a missing package, type your Linux login password and press **Enter**. The characters stay hidden as you type.
4. When you see **Installation completed successfully. Phoenix Code is now installed.**, open **Phoenix Code** from your applications menu.

   [![The Ubuntu terminal shows where the AppImage was installed. The last green line confirms that Phoenix Code is now installed.](/img/installation/linux-appimage-installed.png)](pathname:///img/installation/linux-appimage-installed.png)

If the installer reports a missing library or an older system, see [Linux requirements](#dependencies). If you downloaded a single `.AppImage` file yourself, follow the [standalone AppImage steps](#manual-installation).

## After installation {#after-installation}

Choose **Open Folder…** in **Start Project** to work on an existing website. If a sample project opens instead, choose **File → Open Folder…**. [Open a website and save your first edit](/docs/quick-start-project#open-folder) includes a practice folder and a video.

Students and teachers can [check whether their school qualifies for free Phoenix Pro](/docs/phoenix-pro-school#who-is-eligible).

## Use it in the browser

Open [web.phcode.dev](https://web.phcode.dev/) to edit HTML and CSS in your browser. To [open a folder from your computer](/docs/quick-start-project#open-folder), use Chrome or Edge. If the project is [stored in your browser](/docs/quick-start-project#default-project), download a ZIP copy before switching computers.

Use the desktop app if you need the built-in [Terminal](/docs/Features/terminal) or [AI panel](/docs/Pro%20Features/ai-chat).

If you used the browser app at phcode.dev before, your projects, settings, and extensions are copied over the first time you open web.phcode.dev. To run the copy again, choose **Help > Migrate My Data From phcode.dev…**. This transfer is not available in Safari or on iOS.

### Can I install Phoenix Code on Android or iPhone? {#phones}

The [download page](https://phcode.dev/downloads) has desktop installers for Windows, macOS and Linux. There’s no Android or iPhone installer on that page.

If you want to see how your site looks on a phone, use [Device Preview](/docs/Pro%20Features/device-preview) in Phoenix Pro to check the layout at phone width. In either edition, open your site’s web address in the phone’s browser. If the site is still on your computer, you can [publish a temporary preview](/docs/tutorials/share-website#publish-a-temporary-preview) for a project you’re comfortable making public.

## Uninstall Phoenix Code {#uninstall-phoenix-code}

Phoenix Pro and Community (free) use the same desktop app. **Removing the app normally keeps your settings.** If the app won’t start, try [repairing the installation](/docs/startup-crash#reinstall-the-desktop-app) first.

### Before you remove the app {#before-removing}

1. Save each open file. If the app won’t open and you have unsaved changes, try [recovering your files](/docs/startup-crash#recover-files) first. Removing app data can erase recovery copies.
2. Copy each project folder to a safe place outside the installation folder, such as **Documents**. Open the copy and check that your files are there.
3. Quit Phoenix Code. On a Mac, press `Command+Q`. Choose your computer below.

If you reset your settings, work only with the exact names shown. If you can’t find a folder, skip it. Leave the folder that contains it alone.

<OperatingSystemTabs groupId="tutorial-os" queryString="os">
<TabItem value="windows" label="Windows">

### Uninstall Phoenix Code on Windows {#uninstall-windows}

[Save your work and quit Phoenix Code](#uninstall-phoenix-code). **To keep your settings**, leave **Delete the application data** unchecked. To remove the settings too, back them up before you start.

<details>
<summary>Back up your Windows settings before a reset</summary>

1. In **Documents**, make a folder called **Phoenix backup**. Inside it, create two folders called **Local** and **Roaming**. Use **New → Folder** or press `Ctrl+Shift+N` to make a folder.
2. Press `Windows+E` to open another File Explorer window. Press `Ctrl+L`, type `%LOCALAPPDATA%` and press **Enter**. Right-click **io.phcode** and choose **Copy**. Open your **Local** backup folder and press `Ctrl+V`.
3. Repeat with `%APPDATA%` and paste that **io.phcode** folder into **Roaming**. Keep the two copies separate, even though they have the same name.
4. Open each copy to check the files are there. If you can’t find a folder or the copy fails, leave the checkbox clear.

</details>

1. Open **Start → Settings → Apps**. Choose **Installed apps** on Windows 11 or **Apps & features** on Windows 10.
2. Find **Phoenix Code**. Click the three dots next to its name on Windows 11 or the name itself on Windows 10. Choose **Uninstall** and confirm. If asked, select a language and click **OK**.
3. In **Phoenix Code Uninstall**, check **Delete the application data** only if you want to remove both `%LOCALAPPDATA%\io.phcode` and `%APPDATA%\io.phcode` for your account.

   [![The Windows uninstaller with Delete the application data unchecked to keep your settings.](/img/installation/windows-uninstall-phoenix-code.png)](pathname:///img/installation/windows-uninstall-phoenix-code.png)

4. Click **Uninstall**. When you see **Completed**, click **Close**. Phoenix Code disappears from the installed apps list.

The video shows the **reset** option after a backup.

<div style={{maxWidth: '68svh', marginInline: 'auto'}}>
  <RecordedVideo video={clips.windows} preload="none" showWatchLink />
</div>

**Used the portable ZIP?** There’s no uninstall window. Move the folder where you extracted Phoenix Code to the Recycle Bin after copying out any projects.

</TabItem>
<TabItem value="macos" label="macOS">

### Uninstall Phoenix Code on a Mac {#uninstall-mac}

1. [Save your work and quit Phoenix Code](#uninstall-phoenix-code). Click **Finder** in the Dock. From the menu bar at the top of the screen, choose **Go → Applications**.
2. Click **Phoenix Code** once. If you installed it just for yourself, look in **Go → Home → Applications**.

   [![Phoenix Code selected in Finder’s Applications folder, with Application in the Kind column.](/img/installation/mac-select-phoenix-code.png)](pathname:///img/installation/mac-select-phoenix-code.png)

3. Press `Command+Delete` or choose **File → Move to Trash** (**Move to Bin** in some regions). Enter your Mac login details if asked. The app disappears from **Applications**.

**Stop here to keep your settings.** For a fresh start, set the settings folder aside before reinstalling.

1. In Finder, choose **Go → Go to Folder…** or press `Shift+Command+G`. Paste `~/Library/Application Support/io.phcode` and press **Return**.
2. Press `Command+Up Arrow` to go back one folder. Check that only **io.phcode** is selected in **Application Support**.
3. Choose **File → Rename**. With the name ready to edit, press `Command+A`, type `io.phcode-backup` and press **Return**. If the name is taken, use a new name such as `io.phcode-backup-2`.

[![Finder shows io.phcode-backup in the name field in Application Support.](/tutorials/media/uninstall-mac-rename.png)](pathname:///tutorials/media/uninstall-mac-rename.png)

<div style={{maxWidth: '68svh', marginInline: 'auto'}}>
  <RecordedVideo video={clips.macos} preload="none" showWatchLink />
</div>

<details>
<summary>Where does the Mac app keep other local data?</summary>

To set aside the app’s web data and cache too, repeat the Finder steps for `~/Library/WebKit/io.phcode` and `~/Library/Caches/io.phcode` if present. You may also see `io.phcode.binarycookies` in `~/Library/HTTPStorages`. Keep a backup if you move this file. Leave the enclosing folders and other apps’ files alone.

</details>

</TabItem>
<TabItem value="linux" label="Linux">

### Uninstall Phoenix Code on Linux {#uninstalling}

[Save your work and quit Phoenix Code](#uninstall-phoenix-code) before you start.

**Downloaded a standalone AppImage?** Move the **.AppImage** file to the Trash in your file manager and skip the command below. For an older manual installation from an archive, remove the extracted app folder after moving any projects out of it.

**Used the [one-line installer](#linux)?** Check that you’ve moved any projects out of `~/.phoenix-code`. The command removes that entire installation folder and the launcher immediately.

1. Open your applications menu, search for **Terminal** and open it.
2. Copy the entire command, including `--uninstall` at the end. Right-click in Terminal, choose **Paste** and press **Enter**.

   ```bash
   wget -qO- https://updates.phcode.io/linux/installer.sh | bash -s -- --uninstall
   ```

3. Look for **Uninstallation of Phoenix Code completed.** If the shortcut still appears, sign out of your desktop and sign back in.

**Stop here to keep your settings.** For a fresh start, set the settings folder aside. These steps use **Files** on Ubuntu.

1. Open **Files**, press `Ctrl+L`, type `~/.local/share/io.phcode` and press **Enter**. The `~` stands for your home folder.
2. Press `Alt+Up Arrow` to go up one folder. Right-click **io.phcode** and choose **Rename**.
3. With the name ready to edit, press `Ctrl+A`, type `io.phcode-backup` and click **Rename**. If the name is taken, use a new name such as `io.phcode-backup-2`.

[![Ubuntu Files shows the io.phcode folder and the new name io.phcode-backup above the orange Rename button.](/tutorials/media/uninstall-linux-rename.png)](pathname:///tutorials/media/uninstall-linux-rename.png)

<div style={{maxWidth: '86svh', marginInline: 'auto'}}>
  <RecordedVideo video={clips.linux} preload="none" showWatchLink />
</div>

<details>
<summary>What if my settings are elsewhere or I still see old app data?</summary>

If you’ve set a custom `XDG_DATA_HOME`, look for **io.phcode** inside that folder. The Linux app can also keep web data in `~/.config/Phoenix Code Experimental Build`. We saw that name in version 5.5.13. If you’re sure it belongs to this installation, quit the app and add `-backup` to that folder’s name too. Leave it alone if another build might use it.

</details>

</TabItem>
</OperatingSystemTabs>

## Reinstall Phoenix Code or restore settings {#restore-settings}

[Install Phoenix Code again](#install) and [open your saved project](/docs/quick-start-project#open-folder). If you kept your settings, check a change you remember, such as the editor font. After a reset, the app creates fresh settings the first time you open it.

**Want your old settings back?** Quit Phoenix Code. If a new folder has the original name, give that new folder a different, unused name so you can keep both copies.

- **Windows** — Copy the backed-up `Local\io.phcode` folder into `%LOCALAPPDATA%` and the `Roaming\io.phcode` folder into `%APPDATA%`.
- **Mac and Linux** — Return to each folder you renamed and give it its original name, such as `io.phcode`. Put any files you moved back in their original folders.

Reopen Phoenix Code and check your project and settings. Keep backups private. If you’re finished with Phoenix Code and want to remove the remaining data, delete only the app backups you’ve identified and no longer need. Keep your project copies.

## Advanced Linux installation {#linux-advanced}

### Run a standalone AppImage {#manual-installation}

For a copy you launch directly from your file manager, download the Linux file ending in **.AppImage** from the [latest Phoenix Code desktop release](https://github.com/phcode-dev/phoenix-desktop/releases/latest). In the release’s **Assets** list, the file ending in `.sig` is its signature.

1. Open **Downloads** in your file manager and find the Phoenix Code **.AppImage** file.
2. Right-click the file, choose **Properties**, and allow it to run as a program. Depending on your file manager, look for **Executable as Program** or a **Permissions** tab with an **Is executable** checkbox.
3. Close **Properties** and double-click the AppImage. Keep the file in the folder you want to launch it from.

If double-clicking produces no window, use the [one-line installer](#linux) to set up the desktop launcher and check for missing libraries. The [AppImage quickstart](https://docs.appimage.org/introduction/quickstart.html#how-to-run-an-appimage) shows the file permissions step.

### Desktop menu shortcut {#desktop-environment-compatibility}

With the one-line installation, search for **Phoenix Code** in your desktop’s applications menu. If the shortcut hasn’t appeared yet, sign out and back in, or type `~/.local/bin/phcode` in Terminal and press **Enter**.

### Linux requirements {#dependencies}

The official installer checks for a **64-bit Intel or AMD system (x86_64)** and **glibc 2.35 or newer**. glibc is part of your Linux distribution. If Terminal says your version is too old, use [Phoenix Code in your browser](#use-it-in-the-browser) or upgrade to a supported distribution release.

On many desktops the AppImage runs with the libraries already installed. If Terminal mentions **FUSE** or **libfuse.so.2**, run the [one-line installer](#linux). It chooses the FUSE package for your distribution, such as `libfuse2t64` on Ubuntu 24.04. For storing credentials, the installer also handles **libsecret** and checks for **GNOME Keyring** on desktops other than KDE. [Read the official installer script](https://updates.phcode.io/linux/installer.sh).

### FAQ

**How do I update the Linux app?**

If you used the installer, open Phoenix Code and follow its update notification. If you use a standalone AppImage, download the new **.AppImage** from the same release page and repeat the [file permissions step](#manual-installation).

**Phoenix won’t start after installing. What can I do?**

Follow the [startup recovery steps](/docs/startup-crash#no-window). They cover the first restart and how to reinstall the Linux AppImage while keeping your saved projects.
