---
title: Build a day and night switch with Visual AI
sidebar_label: Try your first edit
slug: "/Pro Features/visual-ai-first-edit"
description: Try two AI edits on a practice HTML page. Add a day and night switch, review the changed lines and test both buttons in Phoenix Code Live Preview.
image: /tutorials/media/openrouter-edit.png
pagination_prev: AI/OpenRouter/visual-ai
toc_max_heading_level: 2
---

import Head from '@docusaurus/Head';
import TutorialIcon from '@site/src/components/TutorialIcon';
import videos from '@site/src/data/openrouter-videos.json';
import {Walkthrough, Prompt} from './_steps';

<Head>
  <meta name="docsearch:edition" content="pro,community" />
</Head>

[Try the example](pathname:///tutorials/trail-notes/example.html). Click **Evening walk** to see the moon rise and the time change to **6 pm**. You’ll build that switch, then move just the evening walk to **7 pm**.

In **Phoenix Pro** and **Community (free)**, you can use your current Visual AI model. The video replays two edits made by [DeepSeek through OpenRouter](./01-visual-ai.md). Your design may look different.

## 1. Open the Sunday walks example {#practice}

<Walkthrough video={videos.edit}>

Already have the original **Sunday walks** page open? [Skip to the first prompt](#edit).

1. <a href="/tutorials/trail-notes.zip" download>Download the Sunday walks example</a> and extract `trail-notes.zip`.
2. In the [desktop app](/docs/intro), choose **File → Open Folder**. Select the folder containing `index.html`, `ridge.svg` and `example.html`.
3. Open **index.html**. Click the <TutorialIcon name="preview" label="lightning bolt" /> on the right to open **Live Preview**. You should see **Sunday walks** and **Next walk at 9 am**.

</Walkthrough>

## 2. Add the day and night switch {#edit}

Click the <TutorialIcon name="askAI" label="AI tab" /> beside **Files**. Choose **Visual AI with Claude Code**. If you’re already using Codex CLI, stay at the Codex prompt and review the edits there.

<span id="first-prompt">Paste this request and press **Enter**.</span>

<Prompt>Edit only index.html. Turn Sunday walks into a trail card. Show ridge.svg and 9 am in the morning. Add an Evening walk button that changes the picture to ridge.svg#evening and the time to 6 pm. Let me switch back with a Morning walk button. Use a time element with a datetime value. Keep the styles and script in this file.</Prompt>

1. If asked for permission, check that the assistant wants to edit **index.html**. Leave **example.html** unchanged.
2. On the **Edit index.html** card, click **Show diff** to see what changed. Save **index.html** and click **Reload Page** above the preview to run the new script.
3. Click **Evening walk**. Look for the moon and **6 pm**. Click **Morning walk** to return to **9 am**.

If clicking selects the button instead of running it, use the <TutorialIcon name="pen" label="pen" /> above the preview to switch to **Preview Mode**.

## 3. Change just the evening time {#change-time}

Send a second request in the same chat.

<Prompt>In index.html only, change the evening walk from 6 pm to 7 pm, including the time element’s machine-readable value. Keep the morning time at 9 am. Do not change anything else. Use only Read and Edit.</Prompt>

Click **Show diff** on the new edit card. In the example, the two green lines show **7 pm** for readers and `19:00` in the HTML. Check that the morning values still say **9 am** and `09:00`.

[![The Visual AI edit card shows the old evening time in red and 19:00 and 7 pm in green. The morning values are unchanged.](/tutorials/media/openrouter-review-edit.png)](pathname:///tutorials/media/openrouter-review-edit.png)

Save **index.html**, reload the preview and test both buttons again. The morning walk should still start at **9 am** and the evening walk should now start at **7 pm**.

Using OpenRouter? Check which model made the edit in [Visual AI](./01-visual-ai.md#verify) or [Codex CLI](./02-codex.md?edition=pro#verify).

## Troubleshooting FAQ {#troubleshooting}

<details id="wrong-file">
<summary>Why do I see the wrong page or a missing picture?</summary>

Check the folder in **Files**. Keep `index.html`, `ridge.svg` and `example.html` together. Open **index.html**. Before your first edit, it should show **Sunday walks** and **Next walk at 9 am**.

If the files are missing or you’ve already edited the project, [extract a fresh copy](#practice) into a different folder.

</details>

<details id="no-edit">
<summary>Why did the assistant give me a plan or an explanation instead of editing?</summary>

Check which request you sent. The setup question asks the assistant to read the heading and leave the files alone. Send the [first edit request](#edit) to change `index.html`.

In Visual AI, look for a [permission request](../03-ai-permission-modes.md#approving-actions) or a [plan](../03-ai-permission-modes.md#plan-mode). Review it before approving anything. In Codex, check the terminal for a prompt.

</details>

<details id="preview-unchanged">
<summary>Why does Live Preview still show the old page?</summary>

Open **index.html** in **Files**. Check the **Edit index.html** card in Visual AI or review the change in Codex. Save the file and click **Reload Page** in Live Preview. Make sure you’re viewing **index.html**. The finished example in **example.html** stays unchanged.

If the button gets selected when you click it, switch to **Preview Mode** using the <TutorialIcon name="pen" label="pen" /> above the preview.

</details>

<details id="both-times">
<summary>Both walk times changed. How do I undo the last edit?</summary>

In Visual AI, review the latest **files changed** card and use [Undo](../04-ai-reviewing-changes.md#undo-and-restore) before starting a new chat. Save a copy of any edits you made yourself first. Repeat the [second request](#change-time) and check that the morning time stays at **9 am**.

</details>

If the request failed before you got a reply, try the [Visual AI FAQ](./01-visual-ai.md#troubleshooting) or the [Codex CLI FAQ](./02-codex.md?edition=pro#troubleshooting).
