---
title: Install Node.js and npm for Phoenix Code
sidebar_label: Install Node.js and npm
slug: /tutorials/install-node-js
description: Install Node.js LTS on Windows, macOS or Linux. Check Node and npm in the Phoenix Code terminal and fix a command that the editor cannot find.
image: /tutorials/media/node-terminal.png
toc_max_heading_level: 2
---

import OperatingSystemTabs from '@site/src/components/OperatingSystemTabs';
import TabItem from '@theme/TabItem';
import OpenNightMarket from './_open-night-market.mdx';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import clips from '@site/src/data/node-sass-videos.json';

Install **Node.js** to run tools such as [Sass](/docs/tutorials/compile-scss-to-css) on your computer. The download includes **npm**, which installs packages for a project. You can already preview plain HTML, CSS and JavaScript without installing either tool.

Use the [Phoenix Code desktop app](/docs/intro). The terminal steps are the same in **Phoenix Pro** and **Community (free)**. Already have Node.js? [Check both commands](#check) before installing anything.

## 1. Get Node.js for your computer {#install}

Open the [Node.js download page](https://nodejs.org/en/download) and pick the version marked **LTS** (long-term support). The version number changes over time.

<OperatingSystemTabs groupId="tutorial-os" queryString="os">
<TabItem value="windows" label="Windows">

1. Scroll past the commands to **Or get a prebuilt Node.js® for**. Set the menu on **that line** to **Windows**.
2. Open **Settings → System → About** in Windows. Under **System type**, look for **x64-based processor** or **ARM-based processor**. Choose **x64** or **ARM64** to match.
3. Click **Windows Installer (.msi)**. Open the downloaded file, follow the prompts and keep **npm** and **Add to PATH** selected. Finish the installation.

[![The Windows download row with x64 selected and Windows Installer (.msi) on the left.](/tutorials/media/node-windows.png)](pathname:///tutorials/media/node-windows.png)

<RecordedVideo video={clips.windows} preload="none" showWatchLink />

</TabItem>
<TabItem value="macos" label="macOS">

1. Scroll past the commands to **Or get a prebuilt Node.js® for**. Set the menu on **that line** to **macOS**.
2. Open the Apple menu and choose **About This Mac**. If you see **Chip** with an Apple chip name, choose **ARM64** on the download page. If you see **Processor** with an Intel name, choose **x64**. [Identify your Mac’s processor](https://support.apple.com/en-us/116943).
3. Click **macOS Installer (.pkg)**. Open the downloaded package, follow the prompts and click **Close** when installation finishes.

[![The macOS download row with ARM64 selected and macOS Installer (.pkg) on the left.](/tutorials/media/node-macos.png)](pathname:///tutorials/media/node-macos.png)

<RecordedVideo video={clips.macos} preload="none" showWatchLink />

</TabItem>
<TabItem value="linux" label="Linux">

1. At the **top** of the download page, choose **Linux** using **nvm** with **npm**. The commands below install Node Version Manager (nvm) for your account, load it and install Node.js.
2. Open a **Bash** terminal on your computer. If you already use nvm, run `nvm install --lts` and skip the installer.
3. For a first installation, review the commands on **nodejs.org** and click **Copy to clipboard** under the code. Paste them in Bash and press `Enter`. Wait for the Node.js and npm version numbers. If Bash cannot find `curl`, install it with your distribution’s package manager first.

[![Linux, nvm and npm selected above the Bash commands. Copy to clipboard is at the bottom right.](/tutorials/media/node-linux.png)](pathname:///tutorials/media/node-linux.png)

<RecordedVideo video={clips.linux} preload="none" showWatchLink />

</TabItem>
</OperatingSystemTabs>

## 2. Check Node.js and npm in Phoenix Code {#check}

If you just installed Node.js, save your work, quit Phoenix Code completely and reopen it. You can check both commands in any project.

<details>
<summary>Open the Night market project shown in the recording</summary>

<OpenNightMarket />

</details>

Choose **View → Terminal**. To make the panel bigger, click the four corners at its top right. Type the first command and press `Enter` (`Return` on Mac). When the prompt returns, run the second command.

```sh
node --version
npm --version
```

The first command prints a version starting with `v`. The second prints npm’s own version. **The two numbers can be different.** If both appear, you can [run a React app with Vite](/docs/Features/Live%20Preview/live-preview-settings#react) or [compile SCSS to CSS in Night market](/docs/tutorials/compile-scss-to-css#install-sass).

[![The Phoenix Code terminal shows a version under each command and a fresh night-market prompt.](/tutorials/media/node-terminal.png)](pathname:///tutorials/media/node-terminal.png)

<RecordedVideo video={clips.terminal} preload="none" showWatchLink />

## Frequently asked questions {#help}

### Why is node or npm “not recognized” or “command not found”?

Run the same commands outside Phoenix Code. Then use the arrow next to **+** in the [Phoenix Code terminal](/docs/Features/terminal#shell-selection) to open a matching shell.

| System | Check outside Phoenix Code | Shell to try in Phoenix Code |
| --- | --- | --- |
| Windows | Search for **Command Prompt** in Start. | **Command Prompt** |
| macOS | Press `Cmd+Space`, type `Terminal` and press `Return`. | **zsh** on a Mac using the default shell |
| Linux | Open **Terminal** and use Bash for the nvm setup above. | **bash** |

If the commands fail in both places, [check the installation](#install). If Bash cannot find nvm, follow [nvm’s Linux troubleshooting steps](https://github.com/nvm-sh/nvm#troubleshooting-on-linux).

### What if PowerShell says npm.ps1 cannot be loaded? {#powershell}

Click the arrow next to **+** in the [terminal panel](/docs/Features/terminal#shell-selection), select **Command Prompt** and run `npm --version` there. You can run the Sass commands in that tab too.

### Why can’t I find Terminal?

The integrated terminal is available in the desktop app. If you’re using Phoenix Code in a browser, open the same folder in the desktop app to follow these steps.
