---
title: Set up Claude Code in Phoenix Code
sidebar_label: Set up Claude Code
slug: "/Pro Features/ai-setup"
description: Sign in to Visual AI with your Claude account or an API key. Try a change on a practice website and check the result in Live Preview.
image: /tutorials/media/set-up-claude-code.jpg
toc_max_heading_level: 2
---

import Head from '@docusaurus/Head';
import OpenAIPanel from './_open-ai-panel.mdx';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import videos from '@site/src/data/ai-setup-videos.json';

<Head>
  <meta name="docsearch:edition" content="pro,community" />
</Head>

The Phoenix Code desktop app includes **Claude Code**. To use it in **Visual AI**, the built-in chat, you’ll need a [Claude account that includes Claude Code](https://claude.com/pricing) or an [API key](#with-an-api-key). The steps are the same in **Phoenix Pro** and **Community (free)**.

<span id="set-up-codex-cli">Using ChatGPT instead?</span> [Set up Codex](./01-codex-setup.md).

<RecordedVideo video={videos.claude} preload="none" showWatchLink />

## 1. Sign in to Phoenix Code {#step-1-sign-in-to-phoenix-code}

<OpenAIPanel />

## 2. Connect Claude Code to Visual AI {#step-2-set-up-claude-code}

If you can already send messages in Visual AI, [try your first edit](#first-request). Otherwise, choose one of the sign-in options below.

### With a Claude subscription

Under **Work with**, find **Visual AI with Claude Code**. Click **Set up** at the right end of that row. If you prefer to type commands in a terminal, [open Claude Code CLI](./06-ai-cli.md#opening-a-cli).

![Set up at the right of the Visual AI with Claude Code row](../images/pro/ai-setup-button.png)

1. If the terminal asks you to choose a text style, use the arrow keys and press **Enter**.
2. Select **Claude account with subscription** and press **Enter**. Finish signing in through your browser.
3. Return to the **AI** tab. If **Set up** is still there, click it again. Choose **Visual AI with Claude Code** and look for the message box at the bottom.

### With an API key

Open **AI Settings** at the bottom of the start screen and choose **Claude Code**. [Add your provider](./09-ai-models-providers.md#adding-a-provider), select it under **Active Provider** and click **Done**. Visual AI will use that key and skip Claude sign-in.

Use a key from [Anthropic](https://platform.claude.com) or an [Anthropic-compatible provider](./09-ai-models-providers.md#compatible-providers). Keep the key in the provider settings and out of your chat.

Using OpenRouter? [Choose DeepSeek for Visual AI](./01-OpenRouter/01-visual-ai.md) and check which model answered before your first edit.

## 3. Try your first edit {#first-request}

The video shows a pizzeria. You can try the same request on the practice café menu from step 1. Work on a copy if you want to keep your original files.

1. Open **index.html**. Click the <TutorialIcon name="preview" label="lightning bolt" /> on the right to open **Live Preview**.
2. In the Visual AI message box, type the request below and press **Enter**. Review any requests for permission before you approve them.

> Add a testimonials section after the menu with three short guest quotes, matching the existing style.

Look just below the menu in Live Preview. You should see three sample quotes. In the video, the new heading is **From our guests**. Use real quotes with permission before publishing a site.

If you see a plan instead of a change, check [Plan Mode](./03-ai-permission-modes.md#plan-mode). You can [review and undo the edit](./04-ai-reviewing-changes.md) or [ask about a specific heading or CSS rule](./05-ai-ask.md#asking-about-an-element).

## Troubleshooting

### Claude Code is missing {#if-claude-code-is-not-found}

If the bundled copy can’t run, click **Install Claude Code** under **Getting started with Claude Code**. The built-in terminal runs Anthropic’s installer. Finish signing in. If the panel still can’t find Claude Code, restart Phoenix Code or follow [Anthropic’s installation steps](https://code.claude.com/docs/en/setup#install-claude-code).

### Choose an installed copy {#using-your-own-claude-code}

Phoenix Code uses your installed copy unless the bundled version is newer. To choose a specific copy, set **Path to the Claude Code executable** in [AI Settings](./09-ai-models-providers.md#settings). Clear the field to restore automatic detection.

### Your Claude sign-in expired {#if-your-login-expires}

Click **Sign in to Claude** in the chat, finish signing in through your browser and send the message again.

![Sign in to Claude button in the expired login notice](../images/pro/ai-login-expired.png)

### You reached a chat limit

[Phoenix Pro](https://phcode.dev/pricing) removes the [daily and monthly Visual AI chat limits](./08-ai-usage.md#free-account-limits) in Community. Your provider’s limits and charges still apply in both editions.
