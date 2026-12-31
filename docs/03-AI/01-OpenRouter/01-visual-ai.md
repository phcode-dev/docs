---
title: Use DeepSeek in Visual AI with OpenRouter
sidebar_label: Set up Visual AI
slug: "/Pro Features/openrouter"
description: Use DeepSeek in Phoenix Code Visual AI through OpenRouter. Set it once for all projects or try it in one folder, then check which model answered.
image: /tutorials/media/openrouter-claude-provider.png
toc_max_heading_level: 2
pagination_next: AI/OpenRouter/trail-card
---

import OpenRouterErrors from './_openrouter-errors.mdx';
import GetHelp from './_get-help.mdx';
import Head from '@docusaurus/Head';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import videos from '@site/src/data/openrouter-videos.json';
import {SettingsFile, UserSettingsPath, Walkthrough, ReadHeading} from './_steps';

<Head>
  <meta name="docsearch:edition" content="pro,community" />
</Head>

Ask DeepSeek about a file in the [Phoenix Code desktop app](/docs/intro). In **Phoenix Pro** and **Community (free)**, <span id="claude-code">**Visual AI with Claude Code**</span> can send file contents to DeepSeek through OpenRouter. Start with the practice files below.

You can [set DeepSeek once for all projects](./01-visual-ai.md?scope=all#all-projects) or try it in one folder. Either way, you only need to add OpenRouter once in **AI Settings**.

Create an [OpenRouter API key](https://openrouter.ai/settings/keys) with a small spending limit. OpenRouter bills requests separately from a Claude subscription. [Community chat limits](../08-ai-usage.md#free-account-limits) still apply.

[Check which model answered](#verify) · [Troubleshooting FAQ](#troubleshooting) · <span id="codex">[Use Codex CLI instead](./02-codex.md)</span>

## 1. Open a practice project {#practice}

1. <a href="/tutorials/trail-notes.zip" download>Download the Sunday walks example</a> and extract `trail-notes.zip`.
2. In Phoenix Code, choose [**File → Open Folder**](/docs/quick-start-project#open-folder). Select the folder containing `index.html`, `ridge.svg` and `example.html`.
3. In **Files**, open **index.html**. Look for the heading **Sunday walks**.

If the preview fills the window, click **Switch to Code Editor** above it.

## 2. Choose where to use DeepSeek {#model}

Choose **one** option. Keep your API key out of both files. You'll enter it in **AI Settings** in step 3.

<Tabs queryString="scope" defaultValue="project">
<TabItem value="project" label="This project">

### Try DeepSeek in Trail Notes {#project-model}

<Walkthrough video={videos.setup}>

This sets the model for you in this folder. The video starts with opening Trail Notes.

1. In **Files**, right-click the space below the files. Choose **New Folder**, type `.claude` with the leading dot and press **Enter**.
2. Right-click **.claude** and choose **New File**. Name it `settings.local.json` and press **Enter**.
3. Paste the JSON below and choose **File → Save File**. If the file already exists, change only the `model` entry.

<SettingsFile>

```json title=".claude/settings.local.json"
{
  "model": "deepseek/deepseek-v4.1-flash"
}
```

</SettingsFile>

If you use Git, add `.claude/settings.local.json` to the project's `.gitignore`.

<details>
<summary>Check where the file belongs</summary>

[![The Files panel shows settings.local.json inside .claude. The editor contains only the model ID.](/tutorials/media/openrouter-model-file.png)](pathname:///tutorials/media/openrouter-model-file.png)

</details>

</Walkthrough>

</TabItem>
<TabItem value="all" label="All projects">

### Set DeepSeek as your default for all projects {#all-projects}

<Walkthrough video={videos.defaultModel}>

Your [Claude Code user settings](https://code.claude.com/docs/en/settings) apply across projects on this computer, **including Claude Code outside Phoenix Code**. The video shows the Linux file picker.

1. Copy the path below, then choose **File → Open Files…** in Phoenix Code.

   <UserSettingsPath directory=".claude" filename="settings.json" />

2. Back up your settings file if you have one. Look for `"model"`.

   <details>
   <summary>What if the file or model entry is missing?</summary>

   If you set [`CLAUDE_CONFIG_DIR`](https://code.claude.com/docs/en/env-vars), use `settings.json` in that folder instead.

   **Missing file?** Choose **File → New File** and paste the JSON below. Use **File → Save As…** to save it as `settings.json` in your home folder’s `.claude` folder. Create that folder if needed.

   <SettingsFile>

   ```json title="settings.json"
   {
     "model": "deepseek/deepseek-v4.1-flash"
   }
   ```

   </SettingsFile>

   **Missing model?** If the file contains just `{}`, replace it with the example. If it already contains other settings, insert only the `"model"` line just after the opening `{` and add a comma at the end of that line.

   [![The saved settings.json in Phoenix Code shows the DeepSeek model ID above the existing theme setting.](/tutorials/media/openrouter-user-settings.png)](pathname:///tutorials/media/openrouter-user-settings.png)

   </details>

3. If you already had a `"model"` entry, replace only the value between the quotes with this ID. Keep your API key in **AI Settings**.

   <SettingsFile>

   ```text title="Model ID"
   deepseek/deepseek-v4.1-flash
   ```

   </SettingsFile>

4. Choose **File → Save File**. Close the settings file and return to **index.html**.

</Walkthrough>

</TabItem>
</Tabs>

## 3. Connect OpenRouter {#open-settings}

Already using OpenRouter in Visual AI? Skip to [the first question](#test).

The **Active Provider** applies to new Visual AI and Claude Code sessions started from the AI panel across projects, even when you set the model for just one folder. Note your current provider so you can [switch back](#reset).

<details>
<summary>Already using an Anthropic API key on this computer?</summary>

If you set `ANTHROPIC_API_KEY`, [check OpenRouter’s instructions](https://openrouter.ai/docs/cookbook/coding-agents/claude-code-integration) before you continue. Start Phoenix Code with that variable empty to avoid sending your Anthropic key to OpenRouter.

</details>

<Walkthrough video={videos.claude}>

1. Open **index.html** again. Click the <TutorialIcon name="askAI" label="AI tab" /> beside **Files** at the top left. [Sign in to Phoenix Code](../01-ai-setup.md#step-1-sign-in-to-phoenix-code) if asked.
2. Click **AI Settings** below the assistant choices, or the **gear** in an open chat.
3. <span id="provider">Choose **Claude Code → + Add Provider**.</span> Enter `OpenRouter` for **Name** and paste your key into **API Key**.
4. Set **Base URL** to `https://openrouter.ai/api`. Leave **API Timeout (ms)** blank.
5. Click **Save Provider**. Scroll up, select **OpenRouter** under **Active Provider** and click **Done**.

</Walkthrough>

<details>
<summary>Check the Claude Code form</summary>

[![The Claude Code form with a masked sample key, a Base URL ending in /api and the Save Provider button.](/tutorials/media/openrouter-claude-provider.png)](pathname:///tutorials/media/openrouter-claude-provider.png)

</details>

## 4. Ask Visual AI to read a file {#test}

<Walkthrough video={videos.check}>

1. Under **Work with**, choose **Visual AI with Claude Code** to start a new chat.
2. Move the pointer over the panel header. Click the [model name](../09-ai-models-providers.md#choosing-a-model) at the top left and choose **Default**. Claude Code uses the project's model if it has one, then falls back to your user setting.
3. Note the time. Paste this question into chat and press **Enter**. If prompted, allow Visual AI to read the file.

<ReadHeading />

Look for **Read index.html** followed by **Sunday walks**. That tells you the assistant read the file. The chat can still say **Claude** when DeepSeek answers.

The video replays our chat and shows the matching OpenRouter log at **0:17**.

</Walkthrough>

## 5. Confirm that DeepSeek answered {#verify}

1. Open [OpenRouter Logs](https://openrouter.ai/logs) and select **Generations** in the workspace where you created the key.
2. Find the time you sent the question under **Date**. Look for **Claude Code** under **App**. Filter by your test key if needed.
3. Click the latest matching row. Under **Overview**, look for `deepseek/deepseek-v4.1-flash` beside **Model ID**.

[![OpenRouter logged DeepSeek V4.1 Flash under Model and Claude Code under App for the Trail Notes reply.](/tutorials/media/openrouter-claude-log.png)](pathname:///tutorials/media/openrouter-claude-log.png)

Our test produced two rows. One was for reading the file and the other was for the reply. Both showed **DeepSeek V4.1 Flash** under **Model**. The **Provider** column names the service that ran the model.

Chose **All projects**? To check your default, extract Trail Notes into a second folder and open it. Repeat the question in a new chat without adding a settings file. The new log entry should show the same model. If it differs, [check for a project override](#project-override).

<span id="edit">Ready to make a change?</span> [Build a page that switches from morning to evening](./03-trail-card.md).

## Troubleshooting FAQ {#troubleshooting}

After a fix, move the pointer over the chat header and click [**New** (plus)](../02-ai-chatting.md#new-back-and-home). Repeat the [read-only test](#test) once. Look for **Sunday walks**, then [check the model in OpenRouter](#verify).

<details id="ai-tab">
<summary>Where are the AI tab and Sign In button?</summary>

Choose **View → Show Sidebar**. If **Files** appears without **AI**, save your work, choose [View → Enable AI](../10-ai-disable.md) and confirm the restart. **Sign In** is beside **See a demo**.

[![Phoenix Code with Trail Notes open. AI is beside Files at the top left and the blue Sign In button is below the demo.](/tutorials/media/openrouter-signin.png)](pathname:///tutorials/media/openrouter-signin.png)

</details>

<details id="missing-request">
<summary>Why is there no request in OpenRouter Logs?</summary>

1. In [Logs](https://openrouter.ai/logs), check the workspace and time range. Clear any filters. **Generations** shows completed requests. **Upstream Requests** can also show failed attempts to reach a provider.
2. In **AI Settings → Claude Code**, select **OpenRouter** under **Active Provider** and click **Done**. Saving a provider alone leaves the previous one selected.
3. If you see a Claude sign-in prompt, check that you made this change on the **Claude Code** tab. The [Phoenix Code sign-in](../01-ai-setup.md#step-1-sign-in-to-phoenix-code) is separate and still required.

</details>

<details id="wrong-model">
<summary>The chat says Claude. Did DeepSeek answer?</summary>

Check **Model ID** in the [matching log entry](#verify). If it says `deepseek/deepseek-v4.1-flash`, the setup worked. **Claude Code** is the app that sent the request.

If another model answered, choose **Default** in the chat’s model menu. Check that you saved the [model setting](#model) in the right folder. A file ending in `.json.txt` won’t work.

</details>

<details id="project-override">
<summary>Why does one project still use a different model?</summary>

A `model` entry in the project's `.claude/settings.local.json` or `.claude/settings.json` takes priority over your [default for all projects](./01-visual-ai.md?scope=all#all-projects). To use your default again, remove just the `model` entry you added to the local file, fix any leftover comma and save. Keep shared team settings intact.

Start a new chat, choose **Default** and [check the next reply](#verify). To keep a different model for one folder, leave its local setting in place.

</details>

<details id="base-url">
<summary>Why do I get a 404 or see /v1/v1/messages?</summary>

In **AI Settings → Claude Code**, click **Edit** beside OpenRouter. Set **Base URL** to `https://openrouter.ai/api`. Claude Code adds `/v1/messages` itself. Click **Save Provider**, check that **OpenRouter** is active and click **Done**.

</details>

<OpenRouterErrors />

<details id="disabled-chat">
<summary>Why can’t I type another message?</summary>

If **New** appears below an error, fix the error first, then click **New**. If the bar above the message box says you reached a [Community chat limit](../08-ai-usage.md#free-account-limits), wait for that limit to reset. Adding OpenRouter credits won’t reset it.

</details>

<details id="claude-cli">
<summary>Can I use the same key with Claude Code CLI?</summary>

Yes. In **Phoenix Pro**, open **AI → Command-line tools → Claude Code CLI**. New sessions use the same provider. Type `/status` to check the session, then [check the request in OpenRouter Logs](#verify).

</details>

<GetHelp />

### Switch back to your previous provider {#reset}

Close the test session. In **AI Settings → Claude Code**, restore your previous **Active Provider** and click **Done**. In the file you changed in [step 2](#model), restore the previous `model` entry or remove the one you added. If you chose **All projects**, this also restores the default for your other projects. Start a new chat. Delete the test key in OpenRouter when you’re finished with it.
