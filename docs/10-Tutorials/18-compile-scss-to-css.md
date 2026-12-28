---
title: Compile SCSS to CSS in Phoenix Code
sidebar_label: Compile SCSS to CSS
slug: /tutorials/compile-scss-to-css
description: Install Sass in a practice project, compile SCSS to CSS and use watch mode to rebuild on save. See a button change color in Phoenix Code Live Preview.
image: /tutorials/media/sass-live.png
toc_max_heading_level: 2
---

import TutorialIcon from '@site/src/components/TutorialIcon';
import OpenNightMarket from './_open-night-market.mdx';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import clips from '@site/src/data/node-sass-videos.json';

Change one word in `styles.scss` and watch the **See the stalls** button turn from coral to gold. **Sass** translates the SCSS you edit into the CSS your browser reads. Run Sass with `--watch` to repeat that translation every time you save.

Use the **Phoenix Code desktop app** with [Node.js and npm installed](/docs/tutorials/install-node-js). **Phoenix Pro** and **Community (free)** use the same commands on Windows, macOS and Linux. If you already have Sass installed in your project, [start with the compiler](#compile).

## 1. Open the Night market project {#practice}

Already opened Night market in the Node.js guide? [Continue with Sass](#install-sass).

<OpenNightMarket />

Check that these four files appear together on the left.

| File | What it does |
| --- | --- |
| `index.html` | Loads `styles.css` and displays the market invitation. |
| `styles.scss` | Holds the color you’ll edit. |
| `styles.css` | Starts with a comment. Sass will replace it with CSS. |
| `package.json` | Keeps track of the tools you install for this project. |

Working on [your own site](#own-project)? Choose a new output file first. **Sass overwrites the CSS file you name.**

## 2. Install Sass in this folder {#install-sass}

Choose **View → Terminal**. If you switched projects with the terminal open, the old tab can still point to the previous folder. Click **+** in the terminal to open a new tab in this project. Check for **night-market** in the prompt or terminal tab.

Run this command once with an internet connection. Wait for the prompt to return.

```sh
npm install --save-dev sass
```

You should see `node_modules` and `package-lock.json` in the file list. npm also adds `sass` to the development tools in `package.json`. If you see [a warning about install scripts](#npm-warning), check the Sass version before continuing.

## 3. Compile once, then watch for changes {#compile}

Run this command to write the first CSS file. The first filename is the input and the second is the output.

```sh
npx sass styles.scss styles.css
```

A successful build can finish quietly. Look for `styles.css.map` beside `styles.css`. The map helps browser developer tools find the original SCSS.

Now start automatic compilation in the same terminal.

```sh
npx sass --watch styles.scss styles.css
```

Wait for **Sass is watching for changes**. Leave the command running. You can minimize the terminal with the **−** button.

[![Both Sass commands in the Phoenix Code terminal. The last line confirms Sass is watching for changes.](/tutorials/media/sass-watch.png)](pathname:///tutorials/media/sass-watch.png)

Clearing earlier output, as shown in the recording, is optional. To clear it on any system, right-click inside the terminal and choose **Clear**. On a Mac you can also Control-click.

<RecordedVideo video={clips.watch} preload="none" showWatchLink />

## 4. Change the button color in Live Preview {#preview}

1. Open `index.html`. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If asked, choose **Trust & Execute Preview** for this practice project.
2. Find the coral **See the stalls** button. Click **styles.scss** in the file list. Leave the page open beside the code.

   [![The first line of styles.scss sets the accent to coral. The same color appears on See the stalls in Live Preview.](/tutorials/media/sass-coral.png)](pathname:///tutorials/media/sass-coral.png)

3. Double-click `coral` on the first line. Type `gold` and keep the semicolon. The complete file should look like this.

   ```scss
   $accent: gold;

   summary {
     background: $accent;
   }
   ```

4. Click the <TutorialIcon name="save" label="floppy-disk icon" /> **Save File** button. The shortcut is `Ctrl+S` on Windows and Linux or `Cmd+S` on macOS. The button in the preview turns gold. Open `styles.css` to see the rule Sass wrote. The browser gets `background: gold;` in place of the variable.

   [![After saving styles.scss, the editor shows a gold swatch and See the stalls has a gold background.](/tutorials/media/sass-live.png)](pathname:///tutorials/media/sass-live.png)

<RecordedVideo video={clips.live} preload="none" showWatchLink />

When you finish, click inside the terminal running Sass and press **Ctrl+C** on Windows, macOS or Linux. Use the **Control** key even on a Mac. The CSS stays on disk. Next time, run the [watch command](#compile) again. You only need to install Sass once in this folder.

## How do I use SCSS on my own site? {#own-project}

For a plain HTML project, create `theme.scss` beside `index.html` and copy the example above. If your page uses a different element, replace `summary` with its CSS selector. Pick an unused output filename such as `theme.css`.

1. Open the project folder. If it has no `package.json`, run `npm init -y` in its terminal. [Install Sass](#install-sass) once.
2. Run `npx sass --watch theme.scss theme.css`. Check that `theme.css` appears.
3. [Link the generated CSS](/docs/tutorials/link-css-to-html) inside `<head>` after your other stylesheets.

```html
<link rel="stylesheet" href="theme.css">
```

Keep editing `theme.scss`. Include `theme.css` when you publish the page. If the project already builds Sass, follow its existing build instructions.

## Frequently asked questions {#help}

### Why is the button still gray or coral?

Check that you saved `styles.scss`. A gray button means the practice color hasn’t loaded. [Run the first compile](#compile) and check `styles.css`. If it still says `coral` after you save `gold`, look in the terminal for a Sass error or a stopped watcher. Fix the line it names and save again. If the CSS says `gold`, open the practice `index.html` again and refresh Live Preview.

### Why can’t Sass find styles.scss?

Open **View → Terminal** and check the folder. Run `dir` on Windows or `ls` on macOS or Linux. You should see `styles.scss` next to `package.json`. If you don’t, [open the folder containing both files](#practice) and start a new terminal tab.

### What if npm prints a warning or npx won’t run? {#npm-warning}

If you see `npm warn install-scripts`, run `npx sass --version` in this project after installation. If it prints a Sass version, try the compile step. If npm reported an error, resolve that first. If PowerShell blocks a script, [switch to Command Prompt](/docs/tutorials/install-node-js#powershell).

### Can I compile without leaving a terminal running?

Yes. Run `npx sass styles.scss styles.css` after each edit. The [Sass command-line guide](https://sass-lang.com/documentation/cli/dart-sass/) also explains how to watch a whole folder.
