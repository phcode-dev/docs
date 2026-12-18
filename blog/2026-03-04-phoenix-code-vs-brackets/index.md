---
slug: brackets-editor-phoenix-code
title: "Brackets Editor in 2026: Phoenix Code Picks Up Where It Left Off"
description: "Switch from Brackets to Phoenix Code. Open your existing website folder, check it in Live Preview, and find the tools and extensions you use."
authors: [charly]
tags: [Brackets, Comparison, Migration, Code Editor, Live Preview, Open Source]
keywords: [brackets editor, adobe brackets, brackets code editor, brackets extensions, phoenix code, live preview editor]
---

Already have a website you built in Brackets? You can [open the same project folder in Phoenix Code](/docs/quick-start-project#open-folder) and keep working on your HTML, CSS, and JavaScript files.

<!-- truncate -->

The team behind Brackets built Phoenix Code around the same Live Preview workflow. See [what’s changed](#brackets-vs-phoenix-code-whats-new) or [check which tools you’ll need when you switch](#how-to-switch-from-brackets).

---

## Brackets vs Phoenix Code: What's New

| Feature | Brackets | Phoenix Code |
|---------|----------|-------------|
| Live Preview | Basic (view only) | Full live preview (editing in preview with [Pro](/docs/Pro%20Features/live-preview-edit)) |
| Visual Editing | Limited | Color pickers, number dials, gradient editors, drag-and-drop |
| Git Integration | Required third-party extension | Built into the desktop app. Requires Git on your computer. |
| Browser Version | No | [Open the web editor](https://web.phcode.dev/) |
| Chromebook / Tablet Support | No | Yes |
| Extension Marketplace | No longer maintained | Active and growing |
| Active Development | In maintenance mode since 2021 | Regular releases, active team |
| Open Source | Yes | Yes (AGPL-3.0) |
| Built-in Image Library | No | [Image Gallery](/docs/Pro%20Features/image-gallery) in Phoenix Pro |
| Price | Free | [Phoenix Pro](https://phcode.dev/pricing.html) or Community (free) |

With [Phoenix Pro](/docs/Pro%20Features/live-preview-edit), you can edit text and rearrange elements directly in Live Preview. In both Phoenix Pro and Community (free), you can edit the source code and watch the page update as you type.

---

## What Happened to the Brackets Editor?

Brackets was created at Adobe and built on CEF (Chromium Embedded Framework) — a technology choice that made sense in 2014 but became increasingly difficult to maintain. Security patches, OS compatibility, performance work — it all got harder every year. In 2021, we took over Brackets from Adobe, continuing its development under the community we founded and now lead.

We rebuilt the editor to run [in a browser](https://web.phcode.dev/) and on Windows, macOS, and Linux.

The architecture changed. The team didn't. The design philosophy didn't. We named it Phoenix Code — Brackets, reborn.

---

## What Carried Over from Brackets

If you're wondering whether Phoenix Code will feel familiar — it will.

**Live Preview** is still the core of the experience. Edit HTML or CSS and watch the browser update in real time, no manual refresh. This is the feature that defined Brackets, and it's still front and center.

**The folder view** lets you browse the files in your project and open them in the editor.

**Web-first focus.** HTML, CSS, JavaScript — that's the sweet spot. Phoenix Code is purpose-built for front-end work, not trying to be a general-purpose IDE.

**Keyboard shortcuts and UI layout** are familiar. If you had muscle memory in Brackets, most of it still applies.

---

## What's New in Phoenix Code

These are the features the Brackets community asked for — and we finally built them.

### Edit Directly in the Live Preview (Pro)

With [Phoenix Pro](/docs/Pro%20Features/live-preview-edit), you can change text, swap images, and rearrange elements directly in the preview. Phoenix Code updates the HTML for you. Elements that JavaScript creates when the page loads have [limited editing controls](/docs/Pro%20Features/live-preview-edit#script-generated-elements).

![Phoenix Code live preview modes for editing HTML and CSS visually](../../docs/images/livePreview/lp-mode.png)

### Visual CSS Editing

Brackets had inline color pickers — Phoenix Code keeps those and adds number dials you can scrub to adjust CSS values like margins, padding, font sizes, and more. Hover over a number, drag to adjust, and see the result update in live preview instantly.

![Phoenix Code CSS number dial for adjusting margins and padding](../../docs/images/number-dial.gif)

### Built-in Git

The desktop app includes a [Git panel](/docs/Features/git) for reviewing changes, committing, pushing, pulling, and managing branches. You need Git installed on your computer.

![Built-in Git integration in Phoenix Code — commit and push](../../docs/images/git-images/git-commit.png)

### Runs in Your Browser

[Open Phoenix Code in your browser](https://web.phcode.dev/) without installing anything. To work with a folder on your computer, use Chrome or Edge. If you need Git, [download the desktop app](https://phcode.dev/downloads.html).

### Measurement and Inspection Tools

In Phoenix Pro, the [Measurements tool](/docs/Pro%20Features/measurements) shows the distance in pixels from a selected element to the edges of the page. Use the ruler lines to check alignment in Live Preview.

![Phoenix Code measurement and inspection tools in live preview](../../docs/images/pro/measurements.png)

---

## How to Switch from Brackets

**Your website files.** In Phoenix Pro and Community (free), [open the project folder](/docs/quick-start-project#open-folder) that holds your HTML, stylesheets, and images. You can use the original files without converting them.

[Watch how to open a folder and save an edit on your computer](/docs/quick-start-project#open-folder). The example uses a practice site so you can try the steps before changing your own files.

**Your first check.** Open your home page, often `index.html`, and [check it in Live Preview](/docs/Features/Live%20Preview#showing-or-hiding-live-preview). If the text appears but the styling or pictures are missing, [check the file paths](/blog/html-preview-missing-css-images-javascript#keep-local-files-in-the-expected-folders).

**Your extensions.** Phoenix Code includes [Emmet](/docs/Features/emmet) for abbreviations and [Beautify Code](/docs/Features/beautify-code) for formatting. If you relied on another Brackets extension, check the [Extension Manager](/docs/extensions) for a compatible version or an alternative.

---

## Frequently Asked Questions

### What happened to the Brackets code editor?

Brackets was created at Adobe and actively developed until 2021. The Phoenix Code project took over the development of Brackets, and rather than keep patching an aging foundation, we rebuilt it to run in browsers and as a desktop app. Brackets, reborn.

### Is Phoenix Code the same as Brackets?

Phoenix Code is built by the same team and carries forward the same design philosophy — Live Preview, lightweight workflow, and a focus on HTML, CSS, and JavaScript. The codebase was rewritten on modern web technologies, but the experience is familiar. If you used Brackets, you'll feel at home.

### Is Phoenix Code free?

Yes. You can open your Brackets project, edit the code, and use Live Preview in Community (free). [Phoenix Pro](/docs/Pro%20Features/live-preview-edit) adds visual editing directly in the preview.

### Is Brackets still safe to use?

Brackets runs on an outdated version of Chromium that no longer receives security patches. For active web development, Phoenix Code is the maintained alternative with regular updates and security fixes.

### Does Phoenix Code work on Chromebook?

Yes. [Open the web editor](https://web.phcode.dev/) in Chrome on your Chromebook. You can use it without installing an app.

---

## Try Phoenix Code

- **[Open Phoenix Code in your browser](https://web.phcode.dev/)**
- [Download the desktop app](https://phcode.dev/downloads.html)
- [Live Preview documentation](/docs/Features/Live%20Preview)
- [Edit Mode (Pro)](/docs/Pro%20Features/live-preview-edit)
- [Read more about the Brackets legacy](/blog/Blog-Legacy)
