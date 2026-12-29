---
title: Syntax Highlighting
slug: "/Features/syntax-highlighting"
description: Choose a language when a file opens as plain text in Phoenix Code. Highlight HTML in a Jinja2 template and check which setting controls the colors.
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import template from '@site/src/data/template-language-video.json';

If all the code in a file is the same color, look at the bottom right of **Phoenix Pro** or **Community (free)**. If it says **Text**, [choose a language for this file](#add-syntax-highlighting-for-a-particular-file-type). If the language is right but you want different colors, [change the editor theme](#theme-dependency).

## How It Works

Syntax highlighting works by analyzing the code and applying color schemes to various elements:

 * `Keywords`: Special words with predefined meanings (e.g., if, else).
 * `Strings`: Text literals enclosed in quotes.
 * `Comments`: Non-executable text, used for annotations.
 * `Variables`: Names assigned to data values.
 * `Functions`: Defined operations or methods.

Phoenix uses predefined rules for different programming languages to apply the appropriate colors.


![Syntax Highlighting Default Image](../images/syntaxHighlighting/syntax-highlighting.png "Syntax Highlighting in Phoenix Dark default theme") 
Syntax Highlighting Example in a JavaScript File


## Theme Dependency

The colors used for syntax highlighting depend on the theme you are using. Themes define the color schemes for various syntax elements, allowing you to choose a style that suits your preference or needs.


Syntax Highlighting Example [Theme : `Monokai Dark Soda`]
![Syntax Highlighting Monokai Dark Soda Theme Image](../images/syntaxHighlighting/syntax-highlighting-monokai-dark-soda-theme.png "Syntax Highlighting by Monokai Dark Soda Theme") 

Syntax Highlighting Example [Theme : `Material Color Light`]
![Syntax Highlighting Material Color Light Theme Image](../images/syntaxHighlighting/syntax-highlighting-material-color-light-theme.png "Syntax Highlighting by Material Color Light Theme") 

[Change the editor theme](/docs/customizing-editor#themes) to change the colors across your files.

## Add syntax highlighting for a particular file type

1. Open the file. At the bottom right of the editor, click **Text** or the name of the current language, beside the small down arrow.
2. Select the language that matches the contents. For a long list, start typing the language name.
3. Check the name at the bottom and the colors in the editor. The filename stays the same.

### Highlight HTML in a Jinja2 template {#jinja}

Suppose `card.j2` contains `<h2>{{ title }}</h2>`. Choose **HTML**. In the light theme shown here, the two heading tags turn blue. You can still see `{{ title }}` between them.

<RecordedVideo video={template} showWatchLink />

[![The file card.j2 is open. The language list above Text has HTML highlighted.](/tutorials/media/template-menu.png)](pathname:///tutorials/media/template-menu.png)

Your app supplies the actual title when it renders the [Jinja template](https://jinja.palletsprojects.com/en/stable/templates/). To see that result, run your project and [connect Live Preview to its server](/docs/Features/Live%20Preview/live-preview-settings#configuring-your-server).

### Change syntax highlighting for a particular file type

Click the language name again to choose a different one. Choose **Text** to return to plain text. If all your files with this ending use the same language, [set a default for the file type](/docs/file-management#file-type-associations).

## Troubleshooting

* **The language is missing.** You can edit plain text without a matching language. Check [Extension Manager](/docs/extensions) for additional language support.
* **The bottom bar says there’s no linter for Text.** A linter checks code for mistakes. If this is a web page, check that the name ends in `.html`, then [check HTML linting](/docs/Features/Problems%20Panel/html-lint#no-linter-for-text).
