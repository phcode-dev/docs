---
title: Getting started with AI
sidebar_label: AI
slug: "/Pro Features/ai-chat"
description: Choose Visual AI with Claude Code or Codex in the Phoenix Code desktop app. Compare the Pro and Community options and try your first request.
---

import Head from '@docusaurus/Head';
import VideoPlayer from '@site/src/components/Video/player';
import TutorialIcon from '@site/src/components/TutorialIcon';

<Head>
  <meta name="docsearch:edition" content="pro,community" />
</Head>

[Open a project](/docs/quick-start-project#open-folder) in the [Phoenix Code desktop app](/docs/intro). At the top left, click the <TutorialIcon name="askAI" label="AI tab" /> beside **Files**. You only need to set up one assistant.

## Which assistant should I choose? {#three-ways-to-work}

- **Want to change a page and see the result?** [Set up Claude Code](./01-ai-setup.md) for **Visual AI**. This built-in chat lets you review and undo edits in the panel.
- **Already use ChatGPT?** [Set up Codex](./01-codex-setup.md) to ask about your project or edit files from a terminal. You can sign in with your ChatGPT account.
- **Already use a command line?** [Open Claude Code CLI or Codex CLI](./06-ai-cli.md#opening-a-cli). Each tool has its own prompts and permissions. You can switch sessions in the panel header.

**[Phoenix Pro](https://phcode.dev/pricing)** connects both command-line tools to the editor and removes Phoenix Code’s Visual AI chat limits. **Community (free)** includes Visual AI with [daily and monthly limits](./08-ai-usage.md#free-account-limits). You can run either command-line tool separately in the bottom Terminal. Your provider’s limits and charges still apply.

## Try a first request {#what-you-can-do}

Open a file and type a question in [Visual AI chat](./02-ai-chatting.md#sending-messages). For example, try **What does this file do? Explain it without editing any files.**

When you’re ready to make a change, [try editing a heading or a CSS rule](./05-ai-ask.md#asking-about-an-element). In the video, Visual AI adds a section for guest reviews to a restaurant website.

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/ai/ai-hero.mp4"
/>

## Where to go next {#in-this-section}

- To share a guide with an AI assistant, open its [Markdown copy](https://docs.phcode.dev/docs/Pro%20Features/ai-chat/llm.txt) by adding `/llm.txt` to the page address. Leave out anything from `?` or `#` onwards. You can also share the [index of all guides](https://docs.phcode.dev/llms.txt).
- [Chat about a project](./02-ai-chatting.md), attach a file or [compare design options in chat](./02-ai-chatting.md#interactive-replies).
- [Choose a permission mode](./03-ai-permission-modes.md) or [review and undo a Visual AI edit](./04-ai-reviewing-changes.md).
- [Find photos for your page](./07-ai-images.md).
- [Manage command-line sessions](./06-ai-cli.md) and check which project is connected.
- Use DeepSeek through OpenRouter in [Visual AI](./01-OpenRouter/01-visual-ai.md) or [Codex CLI](./01-OpenRouter/02-codex.md).
- [Build a day and night switch](./01-OpenRouter/03-trail-card.md) and review your first AI edit.
- [Check usage and cost](./08-ai-usage.md) or [change your model or provider](./09-ai-models-providers.md).
- [Turn AI off or back on](./10-ai-disable.md).
