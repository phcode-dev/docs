---
title: Use Ask AI in Phoenix Code
toc_max_heading_level: 2
sidebar_label: Live Preview and Editor
slug: "/Pro Features/ai-ask"
description: Pick a heading in Phoenix Pro’s Live Preview or select CSS in the code editor. Ask Visual AI for a change, check the result and undo it if needed.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import videos from '@site/src/data/ai-setup-videos.json';

Click a heading in **Phoenix Pro** or select code in **Community (free)** to show the assistant exactly what you want to change. Use a practice project in the desktop app and [set up Visual AI with Claude Code](./01-ai-setup.md) first.

## Try an edit with Visual AI {#asking-about-an-element}

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

### Change a heading in Live Preview {#edit-heading-in-live-preview}

<RecordedVideo video={videos.pro} preload="none" showWatchLink />

1. Open **index.html**. Click the <TutorialIcon name="preview" label="lightning bolt" /> on the right if Live Preview is closed. Find the pen at the top of the preview, above the page itself. Click it if it’s gray. An <TutorialIcon name="pen" label="orange pen" active /> means [Edit Mode](../02-Live%20Preview/02-live-preview-edit.md) is on.
2. Click the heading on the page. In the video it’s **The Pizzeria**. On the blue toolbar that appears beside the heading, click <TutorialIcon name="askAI" label="Ask AI" /> at the far right. In a narrow preview, look for just the sparkles.
3. Check that the attached picture shows your heading. The label under it identifies the element, such as `h1`. Hover over the label to see the file and line. Check the picture for private details before sending it.
4. Type **Make this heading a little smaller and add some letter spacing.** Press **Enter** or click **Send to Visual AI**.

Check the heading in Live Preview. The letters should be farther apart and the words should stay the same.

<details>
<summary>Where is the Ask AI button?</summary>

![Sparkles at the end of the selected element’s toolbar](../images/pro/ai-ask-button.png)

The button in the preview’s top toolbar opens an empty dialog. Use the button beside the selected heading to attach it automatically.

![Ask AI dialog with the selected heading attached](../images/pro/ai-ask-dialog.png)

</details>

</TabItem>
<TabItem value="community" label="Community (free)">

### Edit a CSS rule in the code editor {#edit-a-css-rule}

This works in both editions. The video uses a `.button` rule in **styles.css**. In the [Tea and Coffee practice project](../10-Tutorials/13-center-text-and-buttons.md#1-open-the-practice-page), select the `button` rule without the dot.

<RecordedVideo video={videos.community} preload="none" showWatchLink />

1. Open **styles.css** from **Files**. In the editor, drag to select the whole button rule, from its selector through the closing brace.
2. Click <TutorialIcon name="askAI" label="Ask AI" /> beside the blue selection. Check that the attached card shows **styles.css** and the lines you selected.
3. Type **Make this button rounder and give it a soft shadow.** Press **Enter** or click **Send to Visual AI**.
4. Check the edited rule. In the example, `border-radius` changes from `8px` to `999px` and a new `box-shadow` line appears. Your values may differ.

Open the HTML page in **Live Preview** and check the button’s corners and shadow.

</TabItem>
</Tabs>

In the chat, click **Show diff** on the edited file to [review the changes](./04-ai-reviewing-changes.md#reviewing-diffs). If you want the old style back, [undo the edit](./04-ai-reviewing-changes.md#undo-and-restore).

If you see **Transfer to Codex CLI** or **Transfer to Claude Code CLI**, [send the question to that terminal](#sending-to-a-cli) or switch back to **Visual AI with Claude Code** in the AI panel.

## Attach another part of the page

- **Select element** (the dashed card) lets you pick another element in the preview. Click the outlined element to attach it or press **Esc** to cancel.
- **Add selected** attaches the element you’ve already selected in the preview.
- **Screenshot** lets you draw a rectangle around part of the window. Check the image for private details before sending it.

![Picking another element to add as context](../images/pro/ai-ask-picker.png)

Up to 10 images can go with one question, including images pasted from the clipboard. Click the **x** on a card to remove it. The dialog keeps your draft when you close it, switch files, or close the Live Preview, so you can come back to it.

> Drag the dialog by its header to move it. Double-click the header to put it back.

The **Ask AI** button *(sparkle icon)* in the Live Preview toolbar opens the same dialog without attaching anything. To hide the Ask AI buttons in the preview, turn off **Show Ask AI** in the Live Preview mode dropdown or in the element's **more** menu *(three dots)*. This also hides the button in the Markdown preview.

Try it on a practice café menu. [Ask AI to make the Opening hours link jump down the page](../10-Tutorials/12-link-to-section.md#desktop-ask-ai).

## Asking About Markdown

In the Markdown Live Preview, select some text. The toolbar that appears above it ends with **Ask AI**:

![Ask AI in the Markdown preview](../images/pro/ai-ask-markdown.png "The Ask AI button on the Markdown selection toolbar")

Click it to attach the selection to the dialog as a card showing the file name, the first lines, and the line range in the source. Click the card later to jump back to that spot.

## Asking About Code

Select some code in the editor with the mouse, or move the pointer over a selection. Click **Ask AI** on the small toolbar beside the selection.

![Ask AI on a code selection](../images/pro/ai-ask-code.png "The Ask AI button on a code selection")

The dialog shows the exact range attached. The AI reads those lines from the editor, so it sees unsaved changes too. To hide this button, right-click in the editor and turn off **Show Ask AI**.

## Sending to a CLI

The dialog sends to whichever assistant the AI panel is showing. When the panel is on **Claude Code CLI** or **Codex CLI**, the send button reads **Transfer to Claude Code CLI** or **Transfer to Codex CLI**. The question is pasted into the CLI's prompt, with a note about what is attached, and the CLI fetches the screenshots and code when it reads the question. Review the prompt and press `Enter` in the terminal to send it. When several CLI sessions are running, the question goes to the one the panel is showing.

> The CLI must be running and connected to Phoenix. If it is not, the dialog keeps your draft and tells you what to do. See [Connected to Phoenix](./06-ai-cli.md#connected-to-phoenix).

## Questions in the Live Preview

Sometimes the AI asks you something that is easier to answer by looking at the page: which of two layouts, which color, which element. It then shows a **Phoenix AI asks** card inside the Live Preview, with options it built for the question. If the preview is closed, it opens for the question. This works on HTML pages in the Live Preview panel, not in a page opened in an external browser.

![A question in the Live Preview](../images/pro/ai-preview-question.png "A Phoenix AI asks card over the page, with an option previewed on the button")

Hover an option to preview it on the page. Click it to keep that preview and put the choice in the reply box, then click **Send** or press `Enter` to answer. You can keep comparing options before you send, or type your own answer in the box instead. The AI can also ask you to pick an element: hover the page to outline one, click it to answer, or press `Esc` to cancel. The card can be dragged and resized, and the **minimize** button tucks it into a pill at the corner of the page until you need it.

When the question is about one element, the page is dimmed around it. Click the **focus** button in the card header to see the page as it is.

Your answer appears in the chat as **You, in the live preview**, and the AI carries on with it. To skip the question, click **Cancel** on its card in the chat, or close the card in the preview. Closing the Live Preview skips it too, and so does leaving it unanswered for five minutes.

When a [CLI](./06-ai-cli.md) asks the question, your answer goes to the CLI, and nothing appears in the chat. To skip it, close the card in the preview.

![The answer in the chat](../images/pro/ai-preview-answered.png "The answer echoed in the chat, and the change that followed")

## Notifications

When the AI finishes something while you are not looking at the chat, it can show a notification in the editor window. Click it to open the panel. Notifications close on their own after a few seconds, except errors, which stay until you close them.
