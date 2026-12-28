---
title: Terminal
slug: "/Features/terminal"
description: Open a terminal in your project folder, switch shells and tabs, and check Arabic and English output in the Phoenix Code desktop app.
---

import React from 'react';
import VideoPlayer from '@site/src/components/Video/player';

Phoenix Code has a built-in terminal so you can run commands without leaving the editor.

> The terminal is available only in desktop apps.

Try [checking Node.js and npm](/docs/tutorials/install-node-js#check) or [running Sass when you save an SCSS file](/docs/tutorials/compile-scss-to-css).

<VideoPlayer src="https://docs-images.phcode.dev/videos/terminal/terminal-workflow.mp4" />

## What you can do

A real terminal lives inside Phoenix Code now.

- **[Tabbed terminal](#tabs)** — open multiple shells at once, each with running-process info and friendly close prompts.
- **Right-click** for Copy, Paste, and Clear.
- **Clickable links**: `http` and `https` addresses in the output open in your default browser.
- **[Open in Integrated Terminal](#opening-the-terminal)** from any folder in the file tree.
- **[Shift+Escape](#keyboard-shortcuts)** flips focus between editor and terminal; **F4** opens the panel and cycles between terminal tabs when multiple are open.
- **[All keyboard shortcuts](#keyboard-shortcuts)** route to the terminal when it's focused — `Ctrl+L`, `Ctrl+K`, the works.

## Opening the Terminal

Open the terminal in any of these ways:

- Click the **Terminal** button in the bottom-right toolbar
- Go to **View > Terminal** from the menu bar
- Press `F4`
- Right-click a file or folder in the project tree and choose **Open In > Integrated Terminal**. The terminal opens at that folder (or the file's containing folder)

![Integrated Terminal item in the project tree right-click menu](../images/terminal/integrated-terminal-context-menu.png "Right-click a file or folder, then Open In > Integrated Terminal")

:::note
**Terminal** opens your system's terminal app (macOS Terminal, Windows Command Prompt, etc.) at that location. 

**Integrated Terminal** opens inside Phoenix Code's built-in panel.
:::

## Tabs

You can have multiple terminals open at the same time, each in its own tab. The tab sidebar shows the running process name for each terminal.

To create a new tab, click the **+** button at the bottom of the tab sidebar.

To close a single tab, hover over it and click the **X** button. To close every terminal at once, click the panel's X button. Phoenix Code asks for confirmation if any process is still running.

When the terminal is focused and more than one tab is open, pressing `F4` cycles to the next tab.

![Terminal panel with multiple tabs in the sidebar](../images/terminal/terminal-tabs.png "Terminal panel showing the tab sidebar, new-tab button, and shell dropdown")

### Renaming a Terminal

Hover a tab and click the **pencil**, type a name, and press `Enter`. Press `Escape` to cancel. Clear the name to go back to the process name.

Named tabs come back the next time the panel opens with no terminals. The shells start fresh, only the tabs and their names are restored. Closing a named tab removes it from this list.

![Renaming a terminal tab](../images/terminal/terminal-rename.png "Renaming a terminal tab")

## Shell Selection

Click the **dropdown button** *(chevron icon)* next to the new tab button to pick a different shell. The default options are:

- **macOS**: zsh, bash, fish
- **Linux**: bash, zsh, fish
- **Windows**: PowerShell, Command Prompt, Git Bash, WSL

Selecting a shell sets it as the default and opens a new terminal with it right away.

> Only shells installed on your system are shown. Any other compatible shell on your system (for example, PowerShell Core on Windows) also appears in the list.

## Switching Projects

When you switch projects, open terminals stay in their current folders.
Running commands keep going.

A banner in the panel reads **Project switched to** with the project name, followed by the folder the terminals would restart in. It gives you two choices:

- **Restart All Terminals** restarts all tabs in the new project folder. This stops running commands and clears the output.
- **x** closes the banner and keeps your terminals running.

The banner shows only while a terminal still belongs to another project. It goes away when you return to that project or close those terminals.

![Terminal project banner](../images/terminal/project-switch-banner.png)

If a command is still running, Phoenix Code asks for confirmation before restarting.

To keep your sessions and open a terminal in the new project, click **+ Terminal** shown on the bottom of the right sidebar.

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/terminal/project-switching.mp4"
/>

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Open terminal / cycle to next tab (when more than one is open) | `F4` |
| Switch focus between editor and terminal | `Shift + Escape` |
| Clear terminal buffer | `Ctrl/Cmd + K` |

## Read Arabic and English in the terminal {#arabic-and-english}

If you clicked **utf8** below the editor, press **Esc** to close the list. That menu controls the [open file’s encoding](/docs/file-management#file-encoding). It has no effect on the terminal’s text direction.

Try this check in the **Phoenix Pro** or **Community (free)** desktop app.

1. Right-click a file in your project and choose **Open In → Integrated Terminal**.
2. Copy this line. Right-click inside the terminal, choose **Paste**, and press **Enter**.

   ```shell
   echo Hello مرحبا
   ```

3. Look at the output below the command. You should see **Hello** and **مرحبا**. Compare the shape and order of the Arabic letters with the example above.

If the letters look disconnected or appear in the wrong order, drag across the output, right-click the selection and choose **Copy**. Paste it into a blank document in a text editor that displays Arabic correctly.

If the pasted text looks right, you can read it there without changing the original file. To compare terminals, right-click the same project file, choose **Open In → Terminal** and run the test in your computer’s terminal app.

If both terminals still show boxes, question marks or garbled text, include your operating system, the shell name shown on the terminal tab and the output of this example when asking for help.
