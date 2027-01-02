---
title: Beautify Code for HTML, CSS and JavaScript
sidebar_label: Beautify Code
slug: "/Features/beautify-code"
description: Format a file or selection in Phoenix Code. Try one CSS rule, see when to save again and learn how to turn off automatic formatting.
image: /tutorials/media/beautify-css-result.png
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import clips from '@site/src/data/format-code-videos.json';
import TutorialIcon from '@site/src/components/TutorialIcon';

To format code in **Phoenix Pro** or **Community (free)**, click once inside the code and choose **Edit → Beautify Code**. Try it with a CSS rule on one line. You’ll see the color and padding on separate lines, ready to edit.

Formatting can change the file’s spaces, line breaks and punctuation. To make a long line fit your screen without editing the file, [turn on Word Wrap](/docs/editing-text#word-wrap).

## Format CSS in a file {#how-to-use}

Try this in a new file so you can see exactly what changes. If you already have an HTML, CSS or JavaScript file open, skip to step 3.

1. [Open a project folder](/docs/quick-start-project#open-folder). Choose **File → New File**. In the **Files** sidebar, type `style.css` and press **Enter**. If that name is taken, use `practice.css`. [See where to type the filename](/docs/file-management#new-file-tab).
2. Copy the rule below. Click line 1 of the blank file and paste with **Ctrl+V** on Windows or Linux, or **Cmd+V** on Mac.

   ```css
   .card{color:navy;padding:16px}
   ```

3. Click once inside the code so nothing is selected. Right-click inside the code and choose **Beautify Code**. On Mac you can Control-click. You can also use **Edit → Beautify Code**.

   [![The right-click menu in style.css with Beautify Code highlighted under Select All.](/tutorials/media/beautify-css-menu.png)](pathname:///tutorials/media/beautify-css-menu.png)

4. Check that `color` and `padding` are on separate lines, both indented by the same amount. Click **Save File** <TutorialIcon name="save" label="Save File icon" /> to the left of the editor. The dot beside the filename should disappear.

   [![The saved style.css file has color and padding on separate indented lines. There’s no dot beside the filename.](/tutorials/media/beautify-css-result.png)](pathname:///tutorials/media/beautify-css-result.png)

### Watch the CSS change {#visual-demonstration}

The video starts with `style.css` open and the one-line rule copied.

<div style={{width: 'min(100%, 76vh)', maxWidth: clips.manual.width, marginInline: 'auto'}}>
  <RecordedVideo video={clips.manual} showWatchLink />
</div>

### Format a selection {#context-menu}

If you use [formatting on save](#automatic-formatting-on-save), turn it off first to keep the rest of the file as it is. Drag from the dot in `.card` through the closing `}`. With the whole rule selected, choose **Edit → Beautify Code**. Check the lines around it before saving.

### Keyboard shortcut {#keyboard-shortcut}

Press **Ctrl+B** on Windows or Linux, or **Cmd+B** on Mac. With no selection, the shortcut formats the whole file. To reverse the change right away, choose **Edit → Undo**.

## Format code on save {#automatic-formatting-on-save}

To automatically format HTML, CSS or JavaScript when you save, turn on **Edit → Beautify Code After Save**. If you still see a dot beside the filename, the formatted code needs another save.

1. In your practice file, replace the rule with this line. Leave it unsaved for now.

   ```css
   .card{color:navy;padding:20px}
   ```

2. Open **Edit**. If **Beautify Code After Save** has no checkmark, click it to turn it on. If it’s already checked, press **Esc** to close the menu.

   [![A checkmark beside Beautify Code After Save in the Edit menu means formatting on save is on.](/tutorials/media/beautify-after-save-menu.png)](pathname:///tutorials/media/beautify-after-save-menu.png)

3. Click **Save File**. Wait until the rule is on four lines and check that the padding is `20px`.
4. **Look for the dot beside the filename.** Formatting can change the code after the first save. If the dot is still there, save again. When the dot disappears, the formatted version is saved.

   [![A dot to the left of style.css shows that the formatted rule with 20px padding still needs to be saved.](/tutorials/media/beautify-unsaved.png)](pathname:///tutorials/media/beautify-unsaved.png)

5. To **turn off formatting on save**, open **Edit** and click the checked **Beautify Code After Save**. This leaves the saved file as it is.

<div style={{width: 'min(100%, 51vh)', maxWidth: clips.afterSave.width, marginInline: 'auto'}}>
  <RecordedVideo video={clips.afterSave} preload="none" showWatchLink />
</div>

To double-check, close the saved tab and double-click the file under **Files**. You should see four lines with `padding: 20px;`. If you see a message about unsaved changes, choose **Cancel** and check the tab again.

Want to save when you switch apps? See [Autosave Files on Window Blur](/docs/popular-extensions#autosave-files-on-window-blur).

## How to indent HTML and CSS {#modifying-indentation-with-beautify-code}

To move just a few lines, [select them and choose **Edit → Indent**](/docs/editing-text#indent-lines). For new HTML, [indent as you type with **Enter**](/docs/editing-text#auto-indent).

To change how far a line moves in, [choose tabs or spaces and set the width](/docs/editing-text#auto-space-detection) in the bottom bar. Choose **Edit → Beautify Code** to apply that spacing to existing lines.

For example, put this line in a new `.html` file and format it.

```html
<main><h1>Trail Club</h1><p>Meet at 9</p></main>
```

The heading and paragraph should each start one step to the right of `<main>`. The closing `</main>` should line up with the opening `<main>`.

### Format JavaScript

Try `function nextWalk(day){return day+1}` in a new `.js` file. Choose **Edit → Beautify Code**. The `return` statement moves to its own indented line, with a space on each side of `+`.

## Change the formatting settings {#customizing-beautify-code}

For HTML, CSS and JavaScript, Phoenix Code includes [Prettier](https://prettier.io/docs/options). You can change its options in the [preferences file](/docs/editing-text#editing-preferences).

Choose **File → Open Preferences File** and edit **phcode.json** on the right. Check the defaults in **defaultPreferences.json** on the left. For example, to prefer single quotes in JavaScript, set `singleQuote` to `true` inside `beautify.options`.

```json
{
    "beautify.options": {
        "singleQuote": true
    }
}
```

The example shows a complete file with one setting. Keep your existing settings. If `beautify.options` is already there, edit it in place. Otherwise add it inside the outer braces, with a comma between settings. Save `phcode.json`, return to your JavaScript file and choose **Edit → Beautify Code**. Try it on `const trail = "Pine";`. You should see `const trail = 'Pine';`.

<details>
<summary>What the formatting options change</summary>

- **`printWidth`** sets a target line length, such as `80`. A long address or string may still extend past it.
- **`singleQuote`** prefers single quotes when `true` and double quotes when `false`. The formatter can choose the other kind to avoid extra backslashes.
- **`semi`** adds semicolons at the ends of JavaScript statements when `true`. With `false`, you can still see a leading semicolon where JavaScript needs it.
- **`quoteProps`** controls quotes around property names. `"as-needed"` quotes only names that need them. With `"consistent"`, if one property name needs quotes, all names in that object get quotes. `"preserve"` keeps the existing choice.
- **`trailingComma`** uses `"none"` to omit trailing commas, `"es5"` to add them in multiline arrays and objects, or `"all"` to include supported function calls and parameters too.
- **`bracketSameLine`** keeps the closing `>` of a multiline HTML opening tag on the last attribute’s line when `true`. Use `false` for a separate line. This setting skips self-closing tags.
- **`singleAttributePerLine`** puts each HTML attribute on its own line when `true`.
- **`proseWrap`** controls Markdown paragraphs. Use `"always"` to wrap at the target width, `"never"` for one line per paragraph or `"preserve"` to keep existing line breaks.

</details>

<details>
<summary>Compare single and double quotes and the layout of HTML attributes</summary>

With `singleQuote` set to `true`, the text uses single quotes.

![JavaScript string Phoenix Code Editor inside single quotes.](../images/beautifyCode/singleQuotes-true.png)

With `singleQuote` set to `false`, the same text uses double quotes.

![JavaScript string Phoenix Code Editor inside double quotes.](../images/beautifyCode/singleQuotes-false.png)

With `singleAttributePerLine` set to `true`, each attribute starts a new line.

![The id, alt and src attributes of the image start on separate lines.](../images/beautifyCode/singleAttributePerLine-true.png)

With `singleAttributePerLine` set to `false`, the attributes can share a line if they fit.

![The same image tag with id, alt and src on one line.](../images/beautifyCode/singleAttributePerLine-false.png)

</details>

## Need help?

- **Beautify Code is gray.** Check the filename on the tab. A plain text file such as `notes.txt` has no formatter. Try the example in a file ending in `.css`.
- **Nothing changes.** The code may already be formatted. If you selected text, include the whole rule, with both braces. Check for a missing quote or closing brace.
- **You’re editing Python.** The desktop app uses [Ruff for formatting](/docs/Features/python-code-intelligence#formatting-with-ruff) once Python support finishes installing. Ruff has its own settings. If you see `TabError`, [fix the mixed tabs and spaces](/docs/editing-text#python-tab-error) first.
