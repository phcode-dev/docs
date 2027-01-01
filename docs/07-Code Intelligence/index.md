---
title: Code Intelligence
slug: "/Features/Code Intelligence"
description: Use HTML and CSS code hints in Phoenix Code to add and style a button. Find the autocomplete shortcut, turn off hints or restore missing suggestions.
image: /tutorials/media/css-color-hint.png
---

import VideoPlayer from '@site/src/components/Video/player';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import TutorialIcon from '@site/src/components/TutorialIcon';
import autocomplete from '@site/src/data/html-css-autocomplete-video.json';
import codeHints from '@site/src/data/code-hints-video.json';

**Phoenix Pro** and **Community (free)** suggest code as you type. Try [HTML and CSS autocomplete](#code-hints), [turn off the suggestions](#turn-off-autocomplete) or [bring back missing code hints](#q-why-dont-i-see-any-code-hints).

For help with a specific language, see [JavaScript & TypeScript](./js-ts-code-intelligence), [PHP](./php-code-intelligence), [JSON](./json-code-intelligence) or [Python](./python-code-intelligence).

<details>
<summary>Watch the Code Intelligence overview</summary>

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/code-intelligence/code-intelligence.mp4"
/>

</details>

## Autocomplete (code hints) {#code-hints}

Start typing an HTML tag, a CSS property name or a file path. Phoenix Code shows a list of suggestions called **code hints**. Pick one to finish typing for you. This is called **code completion**.

Try it in the desktop app or the browser. [Set up a practice page](#button-practice), add a **Join** button with [HTML](#html-code-hints) and turn it gold with [CSS](#css-code-hints).

<div style={{maxWidth: '28rem', marginInline: 'auto'}}>
  <RecordedVideo video={autocomplete} showWatchLink />
</div>

### Show code hints {#show-code-hints}

Type a few letters in the code editor. A list of suggestions appears beside your cursor. Click a suggestion to insert it, or use the arrow keys and press **Enter** (**Return** on Mac). By default, **Tab** also accepts the selected suggestion.

Press **Esc** to close the list. To bring it back, leave the cursor after the letters you typed and press `Ctrl+Space` on Windows, Linux or Mac. On Mac, use the **Control** key for this shortcut.

If your computer uses that shortcut for something else, try **Edit → Show Code Hints**. If the list stays closed in the [HTML example](#html-code-hints), delete all three characters of `<bu` and type them again, starting with `<`.

### Set up the practice page {#button-practice}

1. [Open a project folder](/docs/quick-start-project#open-folder) and choose [**File → New File**](/docs/file-management#new-file-tab). Under **Files**, replace the suggested name with `button.html` and press **Enter** (**Return** on Mac). If that name is taken, choose another ending in `.html`.
2. Copy the example below. Click inside the code editor in your **new file**. If you see only the preview, click the <TutorialIcon name="restore" label="inward arrows" /> beside **Reload** to [leave Design Mode](/docs/design-mode).
3. Replace any starter code with the example. On Windows or Linux, press `Ctrl+A`, then `Ctrl+V`. On Mac, press `Cmd+A`, then `Cmd+V`. Choose **File → Save File**.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Button practice</title>
  <style>
    button {
      font-size: 24px;
      padding: 8px 24px;

    }
  </style>
</head>
<body>

</body>
</html>
```

If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. The page is blank because you haven’t added the button yet. If Phoenix Pro offers to add an element, keep working in the code editor.

### HTML code hints to autocomplete a tag {#html-code-hints}

1. In [`button.html`](#button-practice), click the blank line between `<body>` and `</body>`. Type `<bu` one character at a time. Look just below the letters for **button**.

   [![Phoenix Code suggests button on the blank line under the opening body tag.](/tutorials/media/html-tag-hint.png)](pathname:///tutorials/media/html-tag-hint.png)

2. Click **button** in the list. You should now see `<button`. Type `>` to finish the opening tag. Phoenix Code normally adds `</button>` and leaves the cursor between the tags.
3. Type `Join` between the tags. Check that the line reads `<button>Join</button>`. If the closing tag is missing, type it at the end of the line.

A **Join** button should appear in Live Preview. A red mark can appear while you’re still typing. If it stays after you save, check that the closing tag includes the slash in `</button>`.

### CSS code hints for properties and values {#css-code-hints}

CSS code completion offers different choices on each side of the colon. In `background-color: gold;`, the **property** (`background-color`) tells the browser what to change. The **value** (`gold`) tells it which color to use.

#### CSS property suggestions

1. In the [practice file](#button-practice), find `button {` near the top. Click the blank line below `padding: 8px 24px;`, just above the closing brace.
2. Type `backg` to see matching CSS property names. Click **background-color** in the list.

   [![Phoenix Code highlights background-color above background and background-attachment after you type backg.](/tutorials/media/css-property-hint.png)](pathname:///tutorials/media/css-property-hint.png)

Phoenix Code adds a colon and a space. Leave the cursor there for the next step.

#### CSS value suggestions for a background color {#css-value-suggestions}

1. After [`background-color:`](#css-property-suggestions), type `go`. Each square previews a color. Click **gold** beside the bright yellow square.

   [![The CSS suggestions show gold and goldenrod with different color samples after typing go.](/tutorials/media/css-color-hint.png)](pathname:///tutorials/media/css-color-hint.png)

2. Type a semicolon (`;`) to finish the line. It should read `background-color: gold;`. Save with `Ctrl+S` on Windows or Linux, or `Cmd+S` on Mac.

The [Join button](#html-code-hints) should turn gold in Live Preview. If it stays gray, check that the new line is inside the braces and the line above ends with a semicolon.

### Turn off autocomplete (code hints) {#turn-off-autocomplete}

To dismiss the suggestion list once, press `Esc`. To disable code hints in **Phoenix Pro** or **Community (free)**, set `showCodeHints` to `false`. This stops automatic suggestions and also prevents **Edit → Show Code Hints** and `Ctrl + Space` from opening the list.

1. Choose **File → Open Preferences File**. Edit **phcode.json** on the right. The file on the left, **defaultPreferences.json**, is read-only.
2. Find `showCodeHints` in **phcode.json** and change its value to `false`. If it’s missing, keep your existing settings, add a comma after the last one and put `"showCodeHints": false` on the next line before the closing brace.

   If the file is empty or contains only `{}`, use this complete example.

   ```json
   {
     "showCodeHints": false
   }
   ```

   This example keeps an existing font size. A comma after `"16px"` separates the two settings. Leave the last setting without a comma.

   [![The editable phcode.json has a comma after the font size on line 2 and showCodeHints set to false on line 3.](/tutorials/media/code-hints-preferences.png)](pathname:///tutorials/media/code-hints-preferences.png)

3. Save **phcode.json** with **File → Save File** or press `Ctrl + S` (`Cmd + S` on Mac).
4. Return to an HTML file and type `<` on a blank line inside `<body>`. The list should stay closed. Delete the test character.

<RecordedVideo video={codeHints} showWatchLink />

If you still see a box showing a function’s arguments, that’s a [parameter hint](#parameter-hints). Its setting is `showParameterHints`.

### Enable autocomplete in the editor {#enable-autocomplete}

Code hints are on by default. If you turned them off, choose **File → Open Preferences File**. In **phcode.json** on the right, change `"showCodeHints": false` to `"showCodeHints": true` and save the file.

Return to your HTML file and type `<bu` on a blank line inside `<body>`. Look for **button** in the list. Press **Esc** and delete the three test characters. If the list stayed closed, [check the file type and project settings](#q-why-dont-i-see-any-code-hints).

### Documentation Beside Hints

For languages with full code intelligence, the selected hint shows a documentation popup next to the list, with a short description of the function, property, or symbol. This lets you confirm it is the right one before you insert it.

![Documentation beside hints](../images/codeIntelligence/hint-docs.png "Documentation popup beside the hint list")

To explain your own function, type `/**` on the line above it. In a C++ file, choose [Add Doxygen comment](/docs/Features/doc-comments#cpp-doxygen) to fill in the input names.

## Parameter Hints

When you type inside a function call, right after `(` or `,`, a popup shows the function's parameters and highlights the one you are on. It follows your cursor as you move between arguments.

With parameter hints enabled, choose **Edit → Show Parameter Hint** or press `Ctrl + Shift + Space`.

To see how each argument matches a parameter, [pass two numbers to a JavaScript function](/docs/tutorials/javascript-functions).

![Parameter hints](../images/codeIntelligence/parameter-hints.png "Parameter hints highlight the argument you are on")

## Hover Info

Hold your cursor over any symbol to see its type signature and documentation. The popup also has two buttons, **Go to Definition** and **Find Usages**.

![Hover info](../images/codeIntelligence/hover-info.png "Hover info with Go to Definition and Find Usages")

## Jump to Definition and Find Usages

Place your cursor on a symbol and press `Ctrl/Cmd + J` to go to where it is defined, even in another file. This is also in **Navigate > Go to Definition**.

When a symbol has more than one definition, a **Select a definition** list opens at the cursor. Each row shows the file, line, and folder, and implementations are marked with a badge. Use the arrow keys and `Enter`, or click a row, to jump to it. Hover a row to see the code around it. Press `Esc` to close the list.

![Definition picker](../images/codeIntelligence/definition-picker.png "Choosing between several definitions")

Press `Shift + F12` to list every place the symbol is used across the project. This is also in **Find > Find Usages**.

![Find usages](../images/codeIntelligence/find-usages.png "The References panel lists every usage across the project")

Both are in the right-click menu too.

## Error Checking

Phoenix Code checks your code as you type and shows problems in two places:

- **Squiggly underlines** in the editor, under the exact code with the problem. Hover over the underline to read the message.
- The **Problems panel** at the bottom of the window, listing every problem in the file with its line number. Click a row to jump to it.

Problems come in three levels: **Error** (red), **Warning** (yellow), and **Info** (blue).

Two kinds of problems also change how the code looks, so you can spot them at a glance:

- **Unused code**, like a variable that is never read or an import that is never used, is drawn faded.
- **Deprecated code**, like calling a function marked `@deprecated`, is drawn with a strikethrough.

These still get their underline and their row in the Problems panel. The styling is an extra hint on top.

![Error checking](../images/codeIntelligence/error-checking.png "Squiggly underlines in the editor and the Problems panel with Fix buttons")

### Quick Fixes

When a problem can be fixed automatically, a **Fix** button appears next to it in the Problems panel. Use **Fix All** to apply every fix in the file at once.

## Language Support

### Works Everywhere

These hints work in the desktop app and in the browser:

| Language or context | What you get |
| --- | --- |
| HTML | Tag names, attribute names and values |
| HTML entities | Type `&cop` and choose `&copy;` to [add © to a web page](/docs/tutorials/html-special-characters?edition=community#community-copyright). Other examples include `&amp;` and `&nbsp;`. |
| CSS, LESS, SCSS | Property names and property values |
| SVG | Tag and attribute hints |
| JavaScript | Symbol completion |
| URLs | File path completion inside `href`, `src`, and `url()` |
| Preferences files | Hints for every setting name and value while editing Phoenix Code's own settings files |

### Desktop App

The desktop app also runs **language servers**. These programs read your project so the editor can suggest names from other files, show a function’s parameters and point out errors.

**What is LSP?** The [Language Server Protocol](https://code.visualstudio.com/api/language-extensions/language-server-extension-guide) is how an editor and a language server exchange questions and answers. For example, when you ask where a function is defined, the server can send back a filename and line number. In Phoenix Code, look for [the setting for your language](#language-servers).

| Language server | Languages | What you get |
| --- | --- | --- |
| TypeScript | JavaScript, TypeScript, JSX, TSX | Type-aware completion, parameter hints, docs on hover, jump to definition, type errors, unused and deprecated detection. Respects your `jsconfig.json` or `tsconfig.json`. See [JavaScript & TypeScript](./js-ts-code-intelligence). |
| JSON | JSON | Schema-based key and value completion and validation for well-known config files. In `package.json`, dependencies with known security problems are flagged. See [JSON](./json-code-intelligence). |
| Intelephense | PHP | Completion, docs on hover, parameter hints, jump to definition, error checking. See [PHP](./php-code-intelligence). |
| Pyrefly and Ruff | Python | Type-aware completion, docs on hover, parameter hints, jump to definition, type checking with Pyrefly, and formatting with Ruff. See [Python](./python-code-intelligence). |

The PHP and Python language servers download and set themselves up the first time you open a PHP or Python file. There is nothing to install by hand.

Language servers run on your own machine as background processes, so your code is not sent anywhere. Because they need those processes, they run in the desktop app only. In the browser, the hints in the table above still work.

Extensions can add language servers for more languages. Each one gets its own on and off setting automatically, see [Language Servers](#language-servers) below.

:::note JavaScript type checking
By default, JavaScript files get completion, docs, and navigation, but not full type checking. This matches what other editors do. To also get type errors and unused variable warnings in plain `.js` files, add `"checkJs": true` to your project's `jsconfig.json`, or put a `// @ts-check` comment at the top of the file.
:::

## Settings

Use [Editing Preferences](/docs/editing-text#editing-preferences) to open and edit **phcode.json**. With code hints enabled, `Ctrl + Space` lists available settings as you edit the file.

### General

| Setting | Default | What it does |
| --- | --- | --- |
| `showCodeHints` | `true` | The master switch. Set it to `false` to turn off all code hint popups. |
| `showCodeHintDocs` | `true` | Set to `false` to hide the documentation popup shown beside code hints. |
| `showParameterHints` | `true` | Set to `false` to turn off the parameter hint popup, including `Ctrl + Shift + Space`. |
| `insertHintOnTab` | `true` | Set to `false` if you don't want `Tab` to insert the selected hint. `Enter` still works. |
| `maxCodeHints` | `50` | How many suggestions the popup shows at once. |

### Per-Language Hints

Turn hints off for one language and keep the rest:

| Setting | Default | What it controls |
| --- | --- | --- |
| `codehint.TagHints` | `true` | HTML tag hints |
| `codehint.AttrHints` | `true` | HTML attribute hints |
| `codehint.SpecialCharHints` | `true` | HTML entity hints |
| `codehint.CssPropHints` | `true` | CSS, LESS, and SCSS property and value hints |
| `codehint.SVGHints` | `true` | SVG hints |
| `codehint.JSHints` | `true` | JavaScript hints |
| `codehint.UrlCodeHints` | `true` | File path and URL hints |
| `codehint.PrefHints` | `true` | Hints in Phoenix Code settings files |

### Language Servers

Each language server has its own switch. Turning one off stops it right away, so completion, docs, parameter hints, jump to definition, and error checking for that language all stop, and any simpler built-in checker takes over. Turning it back on restarts the server. You don't need to restart the app.

| Setting | Default | What it controls |
| --- | --- | --- |
| `codeIntelligence.typescript` | `true` | JavaScript and TypeScript code intelligence |
| `codeIntelligence.json` | `true` | JSON code intelligence |
| `codeIntelligence.php` | `true` | PHP code intelligence. Set to `false` before you open a PHP file and the server is never downloaded. |
| `codeIntelligence.python` | `true` | Python code intelligence. Set to `false` before you open a Python file and the server is never downloaded. |
| `codeIntelligence.<id>` | `true` | Any language server added by an extension gets its own setting. Look for the `codeIntelligence.` prefix in the default preferences file to see what is available. |

### Examples

Turn off the popups but keep error checking:

```json
{
    "showCodeHints": false,
    "showParameterHints": false
}
```

Keep the hints, but make them quieter:

```json
{
    "showCodeHintDocs": false,
    "maxCodeHints": 20
}
```

### Settings for One Project

To change a setting for a single project only, create a `.phcode.json` file in the project folder and put the same settings in it. Project settings win over your global ones.

For example, to turn off JavaScript and TypeScript code intelligence in one project:

```json
{
    "codeIntelligence.typescript": false
}
```

## Troubleshooting

### Q. Why is autocomplete (code hints) not working? {#q-why-dont-i-see-any-code-hints}

1. **Check the file.** In the [button example](#button-practice), look for **HTML** in the bottom bar. If you see **Text**, check that the file ends in `.html` and [fix the file type](/docs/Features/Problems%20Panel/html-lint#no-linter-for-text).
2. **Check where you’re typing.** Try typing `<bu` inside `<body>`. In CSS, type [`backg` inside the braces](#css-property-suggestions) or [`go` after `background-color:`](#css-value-suggestions). If you dismissed the list, leave the cursor at the end of the letters and press `Ctrl+Space`.
3. **Check your [settings](#settings).** If `showCodeHints` is `false`, [turn autocomplete back on](#enable-autocomplete). If only HTML tags are missing, look for `codehint.TagHints`. For CSS properties and colors, look for `codehint.CssPropHints`. Change `false` to `true` and save. If a setting is missing, it’s already on by default.

If hints work in other projects, check [the project's **.phcode.json**](#settings-for-one-project). Its settings override **phcode.json**.

### Q. Why do HTML and CSS hints work, but JavaScript feels basic or JSON validation is missing?

Those come from language servers, so they need the desktop app. If you are already on the desktop app, check that `codeIntelligence.typescript` and `codeIntelligence.json` are not set to `false`.

### Q. Why don't I see parameter hints inside a function call?

Check `showParameterHints`. Parameter hints come from a language server, so they also need the desktop app and that language's `codeIntelligence.*` setting turned on.

### Q. Why are unused variables in my `.js` file not flagged?

Plain JavaScript is not type-checked by default. Add `"checkJs": true` to `jsconfig.json`, or put a `// @ts-check` comment at the top of the file.

### Q. How do I stop `Tab` from inserting a hint?

Set `insertHintOnTab` to `false`. `Enter` still inserts the selected hint.
