---
title: Use Claude Code CLI and Codex CLI
sidebar_label: Command-line tools
sidebar_position: 1.5
slug: "/Pro Features/ai-cli"
description: Run Claude Code CLI or Codex CLI in Phoenix Pro. Check the editor connection, manage permissions, switch projects and stop or restart a session.
---

import Head from '@docusaurus/Head';
import VideoPlayer from '@site/src/components/Video/player';

<Head>
  <meta name="docsearch:edition" content="pro,community" />
</Head>

In **Phoenix Pro**, you can use a command-line interface (CLI) in the **AI** panel. Each session runs in a terminal in your project folder. When connected, the CLI can see your active file, unsaved changes and Live Preview.

First time here? [Set up Claude Code](./01-ai-setup.md) or [set up Codex](./01-codex-setup.md). If you’re using **Community (free)**, you can [run a CLI in the bottom Terminal](#open-in-terminal).

Using DeepSeek through OpenRouter? Follow the setup for [Claude Code](./01-OpenRouter/01-visual-ai.md) or [Codex CLI](./01-OpenRouter/02-codex.md).

## Open a terminal in the AI panel {#opening-a-cli}

1. Click **AI** beside **Files** at the top left. If you’re already in a session, click **Back** in the panel header.
2. Look under **Command-line tools**. If the choices are hidden, click **Use a CLI instead**.
3. Choose **Claude Code CLI** or **Codex CLI**. You can also select a session from the dropdown in the panel header.

![Claude Code CLI and Codex CLI on the AI start screen](../images/pro/ai-cli-rows.png)

Check the folder name before you trust a project. Codex may also ask you to review Phoenix Code’s hooks, which pass editor information to Codex. Approve them only if you recognize and trust them. You may see this prompt again after an update.

The panel header shows which CLI is active. Type your request in the terminal and press **Enter**. Each tool uses its own sign-in by default. If you selected a provider in [AI Settings](./09-ai-models-providers.md#settings), it uses that provider’s key and endpoint instead.

![Claude Code CLI running inside the AI panel](../images/pro/ai-cli-terminal.png)

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/ai/ai-cli.mp4"
/>

### If you see Set up {#setting-up-a-cli}

Phoenix Code includes Claude Code. If it can’t find a working copy, [check the Claude Code installation](./01-ai-setup.md#if-claude-code-is-not-found). For Codex, [install it or locate an existing copy](./01-codex-setup.md?edition=pro#set-up-codex-cli).

### Community (free) {#open-in-terminal}

Choose a CLI and click **Open in Terminal** to run an installed copy in the bottom panel. It runs independently of the editor. Name the file you want help with in your prompt. The session controls and connection icon below apply to **Phoenix Pro**.

### Run several sessions {#running-several-sessions}

Both CLIs can keep running while you use Visual AI or another sidebar tab. When a task finishes in the background, click **View chat** in the notification to return to it.

You can run more than one session of the same CLI, for example one per task. Click **+ Add CLI session** above the rows and pick a CLI. The new session gets its own row, named like **Claude Code CLI 2**. Click the row to start it.

![Several CLI sessions](../images/pro/ai-cli-sessions.png "An added Claude Code CLI session, with its row menu open")

Click the **three-dot** button on a row to rename the session, stop it, or remove its row. Removing a running session stops it too. The sessions are also listed by name in the dropdown in the panel header, and the [Ask AI](./05-ai-ask.md#sending-to-a-cli) dialog sends to the one you are looking at.

> Added sessions and their names last until you close Phoenix Code.

## Connected to Phoenix

The **plug** icon in the header shows the connection. Green means the CLI is connected. Click it to see what the CLI can access or to disconnect for this session.

![Phoenix connection](../images/pro/ai-cli-connection.png "The Phoenix connection popover")

Each prompt includes the active file, the names of files with unsaved changes and information about Live Preview when it’s open. You may see the CLI call `phoenix-editor` tools in the terminal.

- **Inspect a page.** The CLI can take screenshots, run JavaScript in the preview and resize it. It can ask you to pick an element in Live Preview or answer a question in the panel.
- **Work with your code.** It can search unsaved text, check lint errors, open files and move the cursor. It can also change editor settings, show notifications and save photos from Unsplash.
- **Save files.** Before the CLI uses its file tools to read or edit a file, Phoenix Code saves any unsaved changes to that file. Shell commands skip this step. After an edit, the open file updates. If you typed in it during the edit, Phoenix Code asks which version to keep.

The connection lasts for this session. Setting it up leaves your project and the CLI’s configuration unchanged.

Click **Disconnect Phoenix** to run the CLI on its own for the rest of the session, and **Reconnect Phoenix** to connect it again. To start CLIs without the connection, turn off **Connect Claude Code to Phoenix** or **Connect Codex to Phoenix** in [AI Settings](./09-ai-models-providers.md#settings).

> The connection shows **Paused** when a different project is open than the one the CLI started in. See [Switching Projects](#switching-projects).

If the plug is red, click it to see why the connection failed. You may need a newer CLI, or Codex may already have a server named `phoenix-editor` in its configuration. After you resolve the issue, start a new session.

## Stopping and Restarting

The header has three controls for the session:

- **Back**: Returns to the start screen. The CLI keeps running, and the row shows a green dot. Click the row to come back.
- **New**: Ends the session and starts a fresh one in the current project.
- **Stop**: Ends the session and returns to the start screen.

![Stop confirmation](../images/pro/ai-cli-stop-dialog.png "Stopping a CLI session")

New and Stop ask you to confirm while the CLI is running, because they also end whatever task it is working on. If the CLI exits on its own, for example after `/exit`, a banner at the bottom of the terminal offers **Restart**.

> CLI sessions are not saved. They end when you close Phoenix Code, and the panel has no history for them.

## Switching Projects

A CLI session stays in the project it started in. When you open another project, a banner over the terminal says so, with two choices:

- **Switch to "NewProject"**: Restarts the CLI in the new project.
- **Stay on "OldProject"**: Keeps the session where it is. The Phoenix connection is paused until you return to that project.

## Sending from Ask AI

When the panel is showing a CLI, the [Ask AI](./05-ai-ask.md) dialog transfers your question into the CLI's prompt instead of the chat. See [Sending to a CLI](./05-ai-ask.md#sending-to-a-cli).

## Permissions and undo {#differences-from-visual-ai}

- Review permission requests in the terminal. The CLI controls its own permissions and model selection. The [Visual AI permission modes](./03-ai-permission-modes.md) apply only to chat.
- Save a copy of your work or [commit it to Git](/docs/Features/git) before asking a CLI to edit files. Phoenix Code’s Visual AI diff cards, **Undo** and restore points are unavailable for CLI edits.
- The [usage card](./08-ai-usage.md#the-usage-card) includes API usage for sessions started with the connection on, unless you set up the CLI’s own usage reporting. Codex costs are estimates.
- Right-click in the terminal for **Copy** and **Paste**. `Ctrl+C` or `Cmd+C` copies selected text. With no selection, it interrupts the CLI. Press `Shift+Esc` to move focus back to the editor and use Phoenix Code shortcuts.
