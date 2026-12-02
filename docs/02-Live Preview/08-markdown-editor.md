---
title: Markdown Editor
slug: "/Pro Features/markdown-editor"
description: Preview and print Markdown in Phoenix Code Community or Pro. Phoenix Pro also lets you edit the formatted document directly in Live Preview.
---
import React from 'react';
import Head from '@docusaurus/Head';
import TutorialIcon from '@site/src/components/TutorialIcon';
import VideoPlayer from '@site/src/components/Video/player';

<Head>
  <meta name="docsearch:edition" content="pro,community" />
</Head>

Open a Markdown file (`.md`) in **Community (free)** or **Phoenix Pro** to see the formatted document in **Live Preview**. The preview updates as you type and displays code blocks and Mermaid diagrams. Both editions can [print the formatted document](#theme-search-and-print) on supported platforms. **Phoenix Pro** also lets you [edit the formatted text directly in the preview](#editing-markdown-pro).

![Markdown Live Preview](../images/livePreview/markdown-preview.png "A Markdown file open in the editor with its rendered Live Preview alongside")

## Scroll and Cursor Sync

The editor and preview stay in sync as you work. When you scroll or move your cursor in the editor, the preview follows along to show the same section. Clicking a line in the preview scrolls the editor to the matching line and briefly highlights it, so you can see where you landed. Scrolling in either view keeps the other in step.

You can turn sync on or off using the **cursor sync toggle** *(link icon)* in the preview toolbar.

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/markdown/toggle-cursor-sync.mp4"
/>

## Print a Markdown file {#theme-search-and-print}

1. Open the `.md` file you want to print. In **Community (free)** and **Phoenix Pro**, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right if Live Preview is closed.
2. Click **Print** (the printer icon) in the toolbar above the formatted document. The print dialog shows a light version of the document, even when the preview uses a dark theme.
3. Choose a printer and confirm. To keep a PDF, choose **Save as PDF** if your print dialog offers it.

<a href="/tutorials/media/markdown-reader-print.png"><img src="/tutorials/media/markdown-reader-print.png" width="515" height="159" style={{height: 'auto'}} loading="lazy" alt="Markdown reader toolbar with the Print tooltip above the document. The printer sits between the theme and cursor sync buttons." /></a>

If the printer icon is missing in the Mac desktop app, open the same file in [Phoenix Code in Chrome or Edge](https://web.phcode.dev/). To set paper size, margins, and page breaks for a README in your browser, follow [Convert Markdown to PDF with page breaks](/blog/convert-markdown-to-pdf-with-page-breaks).

### Change the theme or find text

The **sun or moon** in the preview toolbar switches between light and dark themes. To find text in the document, press **Ctrl+F** on Windows or Linux, or **Cmd+F** on macOS.

![Theme toggle button in the markdown toolbar with tooltip](../images/pro/markdown-theme-toggle.png "The theme toggle in the markdown toolbar")

## Viewing Images

Click an image in the preview to see it full size. Press `Esc`, or click anywhere, to go back to the document. While [editing](#editing-markdown-pro), double-click the image instead, or click the **expand** button at its top-right corner.

![An image opened full size](../images/pro/markdown-image-lightbox.png "An image from the document, opened full size over the preview")

## Editing Markdown (Pro)

:::info Pro Feature
[Upgrade to Phoenix Code Pro](https://phcode.dev/pricing) to access this feature.
:::

With **Phoenix Pro**, you can go beyond just viewing. Edit your Markdown directly in the Live Preview with a full rich text editor — format text, build tables, drop in images, add links, use slash commands to insert blocks, and much more. Every change syncs back to your source code instantly.

<VideoPlayer
  src="https://docs-images.phcode.dev/website/videos/markdown-pro-dialog.mp4"
/>

### What you can do

Open any `.md` file and you get a beautiful WYSIWYG editor that stays perfectly in sync with the source.

- **[Type the way you read](#text-formatting)** — bold, headings, lists, blockquotes, and tables work like in any modern document editor.
- **[Slash menu](#slash-menu)** (`/`) inserts blocks, images, tables, and more without remembering syntax.
- **[Tables](#table-editing)** with right-click row/column controls and easy copy/paste.
- **[Drop or paste images](#images)** straight into your document.
- **[Side-by-side sync](#scroll-and-cursor-sync)** — your source view and rich view scroll, select, and edit together.

### Enabling Edit Mode

To start editing, click the **Edit** button on the right side of the markdown toolbar. The toolbar expands to show formatting options, and you can start making changes right away.

To go back to the read-only view, click **Reader** in the same place.

![Edit button in the markdown toolbar](../images/pro/markdown-edit-button.png "The Edit button in the markdown toolbar")

> By default, markdown files open in Edit mode for **Phoenix Code Pro** users.

### Text Formatting

Select the text you want to format and click a formatting button, or use the keyboard shortcut. If no text is selected, the formatting applies to the word at your cursor.

- **Bold** (`Ctrl/Cmd + B`)
- **Italic** (`Ctrl/Cmd + I`)
- **Underline** (`Ctrl/Cmd + U`)
- **Strikethrough** (`Ctrl/Cmd + Shift + X`)
- **Inline Code** (`Ctrl/Cmd + E`)

You can also select text and use the **floating format bar** that appears near your selection.

![Floating format bar above selected text](../images/pro/markdown-format-bar.png "The floating format bar appears near your selection")

### Blocks and Lists

The toolbar lets you change the current block type using a **block type dropdown** (Paragraph, Heading 1 through Heading 5) and insert different types of content:

- **Bullet list**, **Numbered list**, **Task list** (checklist with checkboxes)
- **Blockquote**, **Divider** (horizontal line)
- **Code block** with an optional language picker
- **Table** (see [Table Editing](#table-editing))
- **Mermaid diagram** with a syntax editor and live rendered preview

![Markdown toolbar with block type dropdown and block insertion buttons](../images/pro/markdown-blocks-lists.png "The markdown toolbar in Edit mode")

### Slash Menu

Type `/` at the start of an empty line to open the **Slash Menu**. This gives you a quick way to insert any block type without reaching for the toolbar.

![Slash menu showing block type options](../images/pro/markdown-slash-menu.png "The Slash Menu with block type options")

Start typing to filter the list. Use the arrow keys to navigate and press `Enter` to insert.

> The Slash Menu shows your most-used items first.

#### Markdown Shortcuts

You can also use standard Markdown shortcuts as you type:

- `#` through `#####` for headings
- `-` or `*` for bullet lists
- `1.` for numbered lists
- `- [ ]` for task lists
- `>` for blockquotes
- ` ``` ` for code blocks
- `---` for dividers

### Table Editing

For a table on an HTML web page, follow [Add a table to an HTML page](/docs/tutorials/add-html-table).

When you insert a table, you can edit it directly in the preview. Click any cell to start typing in it. Use `Tab` to move to the next cell.

Right-click a cell to open a context menu with options to:

- Insert or delete rows
- Insert or delete columns
- Copy, cut, and paste rows or columns
- Delete the entire table

You can also click the **+ New row** button below the table to add a row.

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/markdown/markdown-editor-table.mp4"
/>

### Images

Paste images into Markdown like you would in a document editor.

Normally, adding images to Markdown means saving the image, uploading it somewhere, copying the URL, and then pasting that URL into your file. Phoenix Code removes that extra work.

You can add images by pasting from your clipboard, uploading from your computer, or using an existing image URL.

- **Paste from clipboard** — copy an image or screenshot and paste it directly into the editor
- **Upload from your computer** — pick an image file from your device
- **From a URL** — enter the image URL and alt text in a dialog

When you paste an image or upload one from your computer, Phoenix Code can upload it to the Phoenix CDN and insert the Markdown image link automatically. The first time you do this, Phoenix Code will ask for confirmation before using the CDN.

The **Upload from Computer** and **Image URL** options are available from the **Image** button in the toolbar or through the [Slash Menu](#slash-menu). Clipboard images can be pasted directly into the editor using **Ctrl+V** or **Cmd+V**.

![Image button dropdown with Image URL and Upload from Computer options](../images/pro/markdown-image-options.png "The Image button dropdown")

![Paste images](https://user-cdn.phcode.site/images/15f0c966-ed26-4c5c-a26e-886bacb305e7.png)

Click an image in the editor to see a popover with **Edit** and **Delete** buttons.

### Links

To add a link, select some text and click the **Link** button in the toolbar (or press `Ctrl/Cmd + K`). Enter the URL in the floating input that appears and press `Enter`.

Click an existing link to see a popover showing the URL, with options to **Edit** or **Remove** the link.

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/markdown/markdown-editor-links.mp4"
/>

### Keyboard Shortcuts

| Action | Shortcut |
| -------- | ---------- |
| Bold | `Ctrl/Cmd + B` |
| Italic | `Ctrl/Cmd + I` |
| Underline | `Ctrl/Cmd + U` |
| Strikethrough | `Ctrl/Cmd + Shift + X` |
| Inline Code | `Ctrl/Cmd + E` |
| Link | `Ctrl/Cmd + K` |
| Undo | `Ctrl/Cmd + Z` |
| Redo | `Ctrl/Cmd + Y` or `Ctrl/Cmd + Shift + Z` |
| Search | `Ctrl/Cmd + F` |
| Select All | `Ctrl/Cmd + A` |
