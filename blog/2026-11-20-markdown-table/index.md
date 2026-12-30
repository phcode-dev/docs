---
slug: make-a-markdown-table
title: Markdown table formatting for left, center and right alignment
description: Copy a Markdown table, align columns left, center or right, and add a row. See how to keep a vertical bar inside a cell and check the result in a preview.
image: /tutorials/media/markdown-table-preview.png
date: 2026-11-20
authors:
  - key: charly
    name: Charly Abraham
tags: [Tools, Markdown]
---

To align a Markdown table column, change the dashes under its heading. Put a colon on the left (`:---`), on both sides (`:---:`) for center, or on the right (`---:`). A vertical bar, also called a pipe (`|`), separates the cells.

Try it with a walking club’s README. The table needs to keep distances in one column and show the meeting point **Gate A | East car park** in a single cell.

<!-- truncate -->

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import video from '@site/src/data/markdown-table-video.json';

## Paste the table into a preview

Open the [Phoenix Code Markdown Viewer](https://phcode.dev/tools/markdown-viewer.html) and paste this example into **Markdown source**. You can also <a href="/tutorials/markdown-table/weekend-walks.md" download="weekend-walks.md">download the example Markdown file</a> and choose **Open file**. On a narrow screen, tap **Preview** to see the result.

```markdown
# Weekend walks

| Walk | Distance (km) | Meeting point |
| :--- | ---: | :--- |
| Woodland loop | 4 | Gate A \| East car park |
| River path | 12 | Footbridge |
```

Look for three columns under **Weekend walks**. The **4** sits directly above the last digit of **12**. The first meeting point shows a vertical bar between **Gate A** and **East car park**. The backslash is gone.

<a href="/tutorials/media/markdown-table-preview.png"><img src="/tutorials/media/markdown-table-preview.png" width="1230" height="492" style={{height: 'auto'}} loading="lazy" alt="Markdown source and its rendered table appear side by side. The distances 4 and 12 line up on the right, and Gate A | East car park stays in one cell." /></a>

## Change the alignment or add a row

In **Markdown source**, click just after the last `|` on the **River path** line and press **Enter**. Paste this new row. The preview should show **Hill climb** with **7** under the other distances.

```markdown
| Hill climb | 7 | West gate |
```

To center the distances, find the row of dashes under the headings. In the middle group, change `---:` to `:---:` by adding a colon before the first dash. The numbers **4**, **12** and **7** should move to the middle of the column.

<RecordedVideo video={video} showWatchLink />

| Distances | Replace line 4 with |
| --- | --- |
| Left | `\| :--- \| :--- \| :--- \|` |
| Center | `\| :--- \| :---: \| :--- \|` |
| Right | `\| :--- \| ---: \| :--- \|` |

If you see plain text instead of a table, leave a blank line above the headings. Check that each heading has its own group of dashes below it. [GitHub’s guide to Markdown tables](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/organizing-information-with-tables) shows the same syntax in a README.

If part of a cell disappears, look for a pipe in its text. In this example, changing `\|` to `|` splits the meeting point and puts **East car park** beyond the table’s three columns. Put the backslash back to keep the whole name together.

## Save the version you need

For a GitHub README, copy the Markdown source into `README.md`, save it, and use GitHub’s **Preview** when you edit the file there. To share a page someone can open directly in a browser, choose **Download HTML** in the viewer. Open the downloaded file and check the meeting point and distances once more. For a printed handout, [turn your Markdown into a PDF](/blog/convert-markdown-to-pdf-with-page-breaks).

If your table is already in a Word document, you can convert the file and check the cells in the same viewer. [Convert a Word document to Markdown](/blog/convert-word-to-markdown).

Working in an `.html` file? [Add a table to an HTML page in Phoenix Code](/docs/tutorials/add-html-table) to edit a cell and see it change in Live Preview.
