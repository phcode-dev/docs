---
title: AI
slug: "/Pro Features/ai-chat"
description: Ask about your code, review AI changes and use Claude Code or Codex in Phoenix Code. Compare the AI options in Phoenix Pro and Community.
---

import React from 'react';
import VideoPlayer from '@site/src/components/Video/player';

In the Phoenix Code **desktop app**, the **AI** panel can explain code or help you find a bug. Select a function and ask “What does this function do? Show me an example without editing my files.”

Already use **Claude Code** or **Codex**? You can use your existing sign-in. Choose [Visual AI with Claude Code](./01-ai-setup.md) for built-in chat or [run Claude Code or Codex from the command line](./06-ai-cli.md).

**[Phoenix Pro](https://phcode.dev/pricing)** lets you run both command-line tools inside the AI panel and removes Phoenix Code’s chat limits. In **Community (free)**, you can run the tools separately in the Terminal and use Visual AI with [daily and monthly chat limits](./08-ai-usage.md#free-account-limits). Your AI provider’s usage limits and charges still apply.

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/ai/ai-hero.mp4"
/>

## Three Ways to Work

Pick an assistant on the start screen or switch with the dropdown in the panel header.

- **Visual AI with Claude Code** shows edits as cards in the chat. Use [Plan Mode](./03-ai-permission-modes.md#plan-mode) to review a proposed fix before allowing edits.
- **Claude Code CLI** and **Codex CLI** use their own sign-ins by default. If you select a custom provider in [AI Settings](./09-ai-models-providers.md#settings), the corresponding tool uses that provider instead. The Claude Code setting also applies to Visual AI.

## What You Can Do

- **[Chat about your project](./02-ai-chatting.md)**: The AI knows which file you are in, what you have selected, and what the Live Preview shows. Attach files, folders, and screenshots for more context.
- **[Ask about an element](./05-ai-ask.md)**: Click **Ask AI** on a selected element, a Markdown selection, or a code selection. A screenshot and the source location go along with your question.
- **[See options, not just text](./02-ai-chatting.md#interactive-replies)**: The AI can reply with mockups, buttons, and controls you can try right in the chat.
- **[Decide how much it can do](./03-ai-permission-modes.md)**: Four permission modes, from a plan you approve first to full autonomy.
- **[Review changes](./04-ai-reviewing-changes.md)** on Visual AI’s edit cards and use **Undo** on the summary card. Changes made by terminal commands or CLI sessions have no Phoenix Code restore point.
- **[Find photos](./07-ai-images.md)**: Ask for pictures and the AI searches Unsplash, shows the results in the chat, and adds the one you pick to the page.
- **[Watch usage and cost](./08-ai-usage.md)**: Tokens and cost for the current chat, plus a usage calendar on the start screen.
- **[Pick a model or provider](./09-ai-models-providers.md)**: Switch models mid-chat, set how hard the model thinks, or bring your own API key and endpoint.

## In This Section

- [Set up Visual AI](./01-ai-setup.md) with your Claude account or a compatible provider’s API key.
- [Chatting](./02-ai-chatting.md): The start screen, sending messages, context, attachments, and session history.
- [Permission Modes](./03-ai-permission-modes.md): Plan Mode, AI Edit Mode, Auto, and Allow Everything.
- [Reviewing and Undoing Changes](./04-ai-reviewing-changes.md): Diffs, restore points, and undo.
- [Live Preview and Editor](./05-ai-ask.md): Ask about elements, Markdown, and code, and answer questions the AI asks in the preview.
- [Claude Code CLI and Codex CLI](./06-ai-cli.md): Run the command-line tools inside the panel.
- [Image Search](./07-ai-images.md): Find and use photos from Unsplash.
- [Usage and Cost](./08-ai-usage.md): Tokens, cost, and the usage calendar.
- [Models and Providers](./09-ai-models-providers.md): Choose a model or add a custom provider.
- [Turning AI Off](./10-ai-disable.md): Remove AI from the editor completely.
