---
title: Set up Codex in Phoenix Code
sidebar_label: Set up Codex
slug: "/Pro Features/set-up-codex"
description: Install Codex CLI in Phoenix Pro, sign in with ChatGPT and check the editor connection. In Community, run Codex in the Terminal.
image: /tutorials/media/set-up-codex-cli.jpg
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import OpenAIPanel from './_open-ai-panel.mdx';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import videos from '@site/src/data/ai-setup-videos.json';

Use your **ChatGPT account** to run Codex in the Phoenix Code desktop app. In **Phoenix Pro**, Codex can see which file you’re editing. In **Community (free)**, it runs separately in the Terminal. You can skip Claude setup.

Using an OpenRouter API key instead of ChatGPT? [Set up Codex CLI with DeepSeek](./01-OpenRouter/02-codex.md).

## 1. Find Codex in the AI panel {#find-codex}

<OpenAIPanel />

Look below **Visual AI with Claude Code**. If **Command-line tools** is hidden, click **Use a CLI instead**. Find **Codex CLI** on the right. CLI stands for *command-line interface*. You type requests in a terminal.

![Codex CLI on the right, beside Claude Code CLI, before installation](../images/pro/ai-cli-row-setup.png)

## 2. Start Codex {#start-codex}

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Connect Codex to the editor {#set-up-codex-cli}

<RecordedVideo video={videos.codex} preload="none" showWatchLink />

If Codex is already installed, click **Codex CLI** and [continue to sign-in](#sign-in-to-codex).

1. Click **Set up** on the **Codex CLI** row.
2. Under **Install it for me**, click **Install Codex**. Phoenix Code runs the command for your system in the built-in terminal. You don’t need to copy it.
3. Wait for installation to finish. Return to **AI** and click **Codex CLI** again. A terminal opens inside the AI panel.

![The Set up Codex CLI dialog with Install Codex beside the installer command and a separate field for an existing copy](../images/pro/ai-cli-setup-dialog.png)

<details>
<summary>Already installed, but still seeing Set up?</summary>

Under **I already have it**, paste the full path to the Codex executable and click **Use This Path**. Phoenix Code checks it before saving. If an old path stopped working, choose **Detect automatically instead**.

</details>

If Linux says **Needs curl or wget**, install either tool with your distribution’s package manager, then open **Set up** again.

</TabItem>
<TabItem value="community" label="Community (free)">

### Open Codex in the Terminal {#codex-in-terminal}

Start with [Codex CLI installed on your computer](https://developers.openai.com/codex/cli/). Click **Codex CLI** in the AI panel and choose **Open in Terminal**. Look at the bottom of the editor for the Codex prompt.

If the terminal says it can’t find `codex`, check the installation first. **Open in Terminal** launches your existing copy. Only Phoenix Pro connects it to the editor.

</TabItem>
</Tabs>

## 3. Sign in with ChatGPT {#sign-in-to-codex}

If the terminal asks how to sign in, use the arrow keys to select **Sign in with ChatGPT** and press **Enter**. [Finish signing in](https://developers.openai.com/codex/auth/) in your browser, then return to Phoenix Code.

Check the project folder before you trust it. In **Phoenix Pro**, Codex may also ask you to review hooks that let Phoenix Code pass editor information to Codex. Continue only if you trust the project and recognize what you’re approving.

## 4. Check that Codex is ready {#check-codex}

In **Phoenix Pro**, a **green plug** at the top right of the AI panel means Codex is connected to your editor. If it’s red or says **Paused**, [check the connection](./06-ai-cli.md#connected-to-phoenix). In **Community**, the Terminal runs independently, so there’s no plug.

In either edition, try this question in the project you opened in step 1. If you used your own site, replace `index.html` with your HTML filename. Type the question at the Codex prompt and press **Enter**.

> What does the main heading (h1) in index.html say? Please don’t edit any files.

Open **index.html** and compare the answer with the text between `<h1>` and `</h1>`. In the practice café menu, the answer is **Breakfast & lunch**.

With a connected session in Pro, you can also [send selected code to Codex](./05-ai-ask.md#sending-to-a-cli).

## Troubleshooting {#if-codex-wont-start}

- **Codex stopped opening after an update.** [Phoenix Code desktop 5.5.13](https://github.com/phcode-dev/phoenix-desktop/releases/tag/prod-app-v5.5.13) fixed a startup issue with newer Codex versions. Update the desktop app if you’re using an earlier version.
- **Codex uses an unexpected account.** In Phoenix Pro, check **AI Settings → Codex → Active Provider**. [Default (Local Codex)](./09-ai-models-providers.md#settings) uses your Codex sign-in. A custom provider uses its own key and endpoint.
