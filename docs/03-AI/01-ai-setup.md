---
title: Setup
slug: "/Pro Features/ai-setup"
description: Sign in to Visual AI with an existing Claude Code account or an API key. Find the separate setup for Codex in the Phoenix Code desktop app.
---

**Visual AI** is the built-in chat in the Phoenix Code desktop app. It comes with [Claude Code](https://code.claude.com/docs/en/overview). In Phoenix Pro and Community (free), sign in to Phoenix Code, then use your existing Claude account if it includes Claude Code. You can also [use an API key](#with-an-api-key).

**Already use Codex or prefer the command line?** Follow the [Claude Code CLI and Codex CLI guide](./06-ai-cli.md#opening-a-cli). Codex uses its own sign-in or [configured provider](./09-ai-models-providers.md#settings). You can skip the Claude setup below.

[Phoenix Pro](https://phcode.dev/pricing) removes the [daily and monthly Visual AI chat limits](./08-ai-usage.md#free-account-limits) in Community. Your AI provider’s usage limits and charges still apply.

## Step 1: Sign in to Phoenix Code

Click the **AI** tab *(sparkle icon)* in the sidebar. If you are not signed in, the panel asks you to sign in to your Phoenix Code account. Click **Sign In**. Phoenix Code shows a verification code and opens the sign in page in your browser. Use the code there to finish. The panel updates on its own once you are signed in.

![AI sign in screen](../images/pro/ai-signin.png "The sign in screen, with a See a demo button next to Sign In")

> You can watch a demo before signing in. Click **See a demo** to see a recorded build play in the panel.

## Step 2: Set up Claude Code

If **Visual AI with Claude Code** already accepts messages, you can [start chatting](./02-ai-chatting.md#sending-messages). If you have an API key, skip to [With an API key](#with-an-api-key).

If Claude Code needs you to sign in, the **Visual AI with Claude Code** row shows a **Set up** button.

![Set up button](../images/pro/ai-setup-button.png "The Set up button on the Visual AI row")

### With a Claude subscription

Use an account with [access to Claude Code](https://claude.com/pricing).

Click **Set up**. Phoenix Code opens its built-in terminal and the sign-in page in your browser. Sign in there, then return to the AI panel. If it still shows **Set up**, click it again. No restart is needed.

### With an API key

Use an API key from [Anthropic](https://platform.claude.com) or an [Anthropic-compatible provider](./09-ai-models-providers.md#compatible-providers). In [AI Settings](./09-ai-models-providers.md#adding-a-provider), add and select the provider on the **Claude Code** tab. Visual AI then uses that key and skips Claude sign-in. The **Codex** tab applies only to Codex CLI.

## Using Your Own Claude Code

If you already have Claude Code installed, Phoenix Code uses it unless it is older than the bundled copy. The bundled copy is updated with Phoenix Code itself. To use a specific copy, enter its path in [AI Settings](./09-ai-models-providers.md#settings) under **Path to the Claude Code executable**. Leave the field blank to let Phoenix Code pick.

The **Codex CLI** is not bundled. Phoenix Code offers to install it the first time you pick it. See [Claude Code CLI and Codex CLI](./06-ai-cli.md#setting-up-a-cli).

## If Claude Code Is Not Found

In rare cases the bundled Claude Code cannot run on your machine. The panel then shows **Getting started with Claude Code** with an **Install Claude Code** button. Click it: Phoenix Code opens the built-in terminal, runs the official installer from Anthropic, and starts Claude Code so you can log in. The panel continues on its own when the install finishes. If it does not pick it up, restart Phoenix Code.

If you prefer to install the CLI yourself, follow [Anthropic's setup guide](https://code.claude.com/docs/en/setup#install-claude-code), then open the AI tab again.

If you entered a path in AI Settings and it no longer works, clear or correct it under **Path to the Claude Code executable**.

## If Your Login Expires

If your Claude login expires later, the chat shows a **Claude Code is signed out or your login has expired** notice with a **Sign in to Claude** button. Click it, finish signing in on the page that opens in your browser, then send your message again.

![Expired login notice](../images/pro/ai-login-expired.png "The expired login notice in the chat")
