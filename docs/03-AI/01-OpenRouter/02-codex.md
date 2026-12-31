---
title: Use DeepSeek with Codex CLI and OpenRouter
sidebar_label: Set up Codex CLI
slug: "/Pro Features/openrouter-codex"
description: Set up DeepSeek once for all your Codex CLI projects in Phoenix Pro. Open config.toml, connect OpenRouter and check which model answered.
image: /tutorials/media/openrouter-codex-configuration.png
hide_table_of_contents: true
pagination_prev: null
pagination_next: null
---

import OpenRouterErrors from './_openrouter-errors.mdx';
import GetHelp from './_get-help.mdx';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import videos from '@site/src/data/openrouter-videos.json';
import {SettingsFile, UserSettingsPath, Walkthrough, ReadHeading} from './_steps';

Connect **Codex CLI** to OpenRouter in the **Phoenix Pro** AI panel. You’ll type requests in a terminal inside the editor. For the built-in chat, [use Visual AI](./01-visual-ai.md) instead.

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

**You only need to set this up once per Codex profile.** Phoenix Pro remembers the provider. Codex reads the model from one file in your home folder. You can leave your project folders unchanged.

[Set the default model](#config) · [Check a new project](#test) · [Troubleshooting FAQ](#troubleshooting)

## 1. Prepare a test project {#codex}

:::caution[Check your Codex profile first]
Changing `config.toml` affects **every Codex session** that uses that file. If you already use `OPENAI_API_KEY` for another service, a session outside Phoenix Code could send that key to OpenRouter. In that case, [use Visual AI](./01-visual-ai.md) and keep your Codex settings unchanged.
:::

1. <a href="/tutorials/trail-notes.zip" download>Download the Sunday walks example</a> and extract `trail-notes.zip`. In the [desktop app](/docs/intro), choose **File → Open Folder** and select the folder containing `index.html`, `ridge.svg` and `example.html`.
2. Open **index.html** and look for **Sunday walks**. Click the <TutorialIcon name="askAI" label="AI tab" /> beside **Files** at the top left. [Sign in to Phoenix Code](../01-ai-setup.md#step-1-sign-in-to-phoenix-code) if asked.
3. Look under **Command-line tools**. If hidden, click **Use a CLI instead**. If **Codex CLI** says **Set up**, [install Codex CLI](../01-codex-setup.md?edition=pro#set-up-codex-cli) and return here. Stop any running Codex session before changing its settings.
4. If you haven’t added OpenRouter for Codex yet, create a test key in [OpenRouter Keys](https://openrouter.ai/settings/keys). Set a small spending limit. OpenRouter bills these requests separately.

## 2. Set DeepSeek as the default for all projects {#config}

These settings also affect Codex outside Phoenix Code. [Check which key you use](#codex) before you change them.

<Walkthrough video={videos.codexDefault}>

1. Copy the path for your computer. In Phoenix Code, choose **File → Open Files…**. The video shows Linux.

   <UserSettingsPath directory=".codex" filename="config.toml" />

   <details>
   <summary>What if I can’t find config.toml?</summary>

   If you set [`CODEX_HOME`](https://developers.openai.com/codex/config-advanced/), open `config.toml` in that folder.

   If the file doesn’t exist, choose **File → New File** and paste the example below. Choose **File → Save As…** and save it as `config.toml` in your Codex folder (usually `.codex` in your home folder). Create the folder if needed. Continue at step 3.

   </details>

2. Back up the file. If it’s empty or contains only a section like `[history]`, paste the example at the top. Leave a blank line before the original section.

   <details>
   <summary>What if I already have a model or other settings?</summary>

   Keep your existing settings. Add or update `model_provider` and `model` above the first `[section]`. Then add the `[model_providers.openrouter]` section at the end of the file, or update it where it already appears. Each setting should appear only once in its section.

   [![In Phoenix Code, the saved config.toml shows OpenRouter and DeepSeek above the original history section.](/tutorials/media/openrouter-codex-settings.png)](pathname:///tutorials/media/openrouter-codex-settings.png)

   </details>

   <SettingsFile>

   ```toml title="config.toml"
   model_provider = "openrouter"
   model = "deepseek/deepseek-v4.1-flash"

   [model_providers.openrouter]
   name = "OpenRouter"
   base_url = "https://openrouter.ai/api/v1"
   env_key = "OPENAI_API_KEY"
   wire_api = "responses"
   ```

   </SettingsFile>

3. Leave `OPENAI_API_KEY` exactly as written. Phoenix Code uses that name to pass the saved key to Codex. Keep the key itself out of this file.
4. Choose **File → Save File**. Close `config.toml` and return to **index.html**.

</Walkthrough>

## 3. Add OpenRouter in Phoenix Code {#provider}

<Walkthrough video={videos.codex}>

1. Click **AI** beside **Files**, then **AI Settings** below the assistant choices. Choose **Codex** and note the current **Active Provider**. If OpenRouter is already listed, select it, click **Done** and [check your settings](#test).
2. Click **+ Add Provider**. Name it `OpenRouter` and paste your key into **API Key**.
3. Set **Base URL** to `https://openrouter.ai/api/v1`. Include the final `/v1`.
4. Click **Save Provider**. Select **OpenRouter** under **Active Provider** and click **Done**.

</Walkthrough>

<details>
<summary>Check the Codex provider form</summary>

[![The Codex provider form with an example key hidden and the OpenRouter Base URL ending in /api/v1.](/tutorials/media/openrouter-codex-provider.png)](pathname:///tutorials/media/openrouter-codex-provider.png)

</details>

## 4. Check your Codex settings {#test}

Stay in Trail Notes for the first test. **To check another project**, choose **File → Open Folder** and open it. You can check the model without sending a message.

1. In **AI**, choose **Command-line tools → Codex CLI**. Click **Use a CLI instead** if the choices are hidden. Start a fresh session.
2. Type `/status`, press **Enter** and then press the **right arrow** to open **Configuration**.
3. Look for `deepseek/deepseek-v4.1-flash` under **Model** and `openrouter` under **Model provider**.

[![Codex Configuration lists deepseek/deepseek-v4.1-flash under Model and openrouter under Model provider.](/tutorials/media/openrouter-codex-configuration.png)](pathname:///tutorials/media/openrouter-codex-configuration.png)

Press **Esc**. If you’re using your own project, you’re ready to work. If the model is different, [check for a project override](#wrong-model).

**To test with Trail Notes**, note the time. Paste this question at the Codex prompt and press **Enter**.

<ReadHeading />

The reply should say **Sunday walks**. The green plug shows [Codex is connected to Phoenix Pro](../06-ai-cli.md#connected-to-phoenix). Check the request in OpenRouter to see which model answered.

## 5. Confirm that DeepSeek answered {#verify}

<Walkthrough video={videos.codexCheck}>

1. Open [OpenRouter Logs](https://openrouter.ai/logs) and select **Generations** in the workspace where you created the key.
2. Find the time you sent the question under **Date**. Look for **Codex** under **App**. Filter by your test key if needed.
3. Click the latest matching row. Under **Overview**, look for `deepseek/deepseek-v4.1-flash` beside **Model ID**.

[![The OpenRouter log shows DeepSeek V4.1 Flash under Model and Codex under App for the Trail Notes test.](/tutorials/media/openrouter-codex-log.png)](pathname:///tutorials/media/openrouter-codex-log.png)

One question can produce several rows. In our test, **Model** showed **DeepSeek V4.1 Flash**. The **Provider** column names the service that ran the model.

</Walkthrough>

Want to try an edit? [Copy the Trail Notes prompts](./03-trail-card.md#edit) into Codex. Review changes in your CLI session. The **Show diff** button in that walkthrough belongs to Visual AI.

## Troubleshooting FAQ {#troubleshooting}

Save your work before restarting Codex. In the panel header, click [**New**](../06-ai-cli.md#stopping-and-restarting) to end the current session. If Codex has already exited, click **Restart**. [Check `/status`](#test) before sending the test question again.

<details id="sign-in">
<summary>Why does Codex ask me to sign in or say an environment variable is missing?</summary>

1. Check that you saved the [user configuration](#config) in your Codex settings folder. A copy inside the project alone can leave Codex asking you to sign in.
2. In **AI Settings → Codex**, choose **OpenRouter** under **Active Provider** and click **Done**.
3. In `config.toml`, check that `model_provider = "openrouter"` points to `[model_providers.openrouter]`. Inside that section, use `env_key = "OPENAI_API_KEY"` exactly as shown. Keep the actual key in **AI Settings**.
4. Start **Codex CLI** from the **AI** panel in Phoenix Pro so Phoenix Code can pass the saved key to Codex.

</details>

<details id="invalid-config">
<summary>Codex won’t start after I edited config.toml. What should I check?</summary>

If the error mentions a duplicate key or table, look for a repeated setting or a second `[model_providers.openrouter]` section. Update the existing entries. Keep the top-level `model` and `model_provider` lines above the first section heading.

If you’re unsure what changed, [restore your backup](#reset) before trying again. If Codex still won’t open, see [Codex startup help](../01-codex-setup.md#if-codex-wont-start).

</details>

<details id="wrong-model">
<summary>Why does /status show the wrong model or provider?</summary>

Open **Configuration** with the right arrow after typing `/status` and pressing **Enter**. Look for **Model** `deepseek/deepseek-v4.1-flash` and **Model provider** `openrouter`.

Check that you edited the [configuration file for this profile](#config). If only one project behaves differently, look for `model` or `model_provider` in that project's `.codex/config.toml`. In a trusted project, those entries [override your user settings](https://developers.openai.com/codex/config-basic/).

</details>

<details id="missing-request">
<summary>Why is there no request in Logs, or why do I get a 404?</summary>

In [OpenRouter Logs](https://openrouter.ai/logs), check the workspace, time range and filters. Look under **Upstream Requests** for failed attempts. If Codex stopped on a configuration error, it may never have sent a request.

For a **404**, check that both addresses end in `/api/v1`. Codex adds `/responses` itself.

1. Go to **AI Settings → Codex**. Click **Edit** beside OpenRouter. Set **Base URL** to `https://openrouter.ai/api/v1`, click **Save Provider**, then **Done**.
2. Set `base_url` to the same address in [`config.toml`](#config) and save the file.

</details>

<OpenRouterErrors />

<details id="editor-connection">
<summary>DeepSeek replies, but Codex can’t see my editor. Why?</summary>

The [plug in the Codex header](../06-ai-cli.md#connected-to-phoenix) shows the editor connection. Click a red plug to see what failed. If you disconnected the session, click **Reconnect Phoenix**. Check that the session is still in the [right project](../06-ai-cli.md#switching-projects).

</details>

<GetHelp />

## Switch back to your previous provider {#reset}

Close the test session. Restore your backup of `config.toml` or remove only the settings you added. In **AI Settings → Codex**, restore your previous **Active Provider** and click **Done**. Start a new session. Delete the test key in OpenRouter when you’re finished with it.

</TabItem>
<TabItem value="community" label="Community (free)">

### Which setup works in Community?

[Connect DeepSeek to Visual AI](./01-visual-ai.md) to work in the AI panel. Leave your Codex configuration unchanged. If you already tried Visual AI, see the [Visual AI troubleshooting FAQ](./01-visual-ai.md#troubleshooting).

In Community, **Open in Terminal** starts an [independent Codex session](../01-codex-setup.md?edition=community#codex-in-terminal). The connected Codex panel is a Phoenix Pro feature.

</TabItem>
</Tabs>
