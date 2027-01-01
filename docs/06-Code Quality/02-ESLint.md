---
title: Check JavaScript for errors with ESLint
sidebar_label: ESLint
slug: "/Features/Problems Panel/ESLint"
description: Set up ESLint in Phoenix Code, create eslint.config.js and fix a JavaScript error in the Problems panel. Save the change and check it again.
image: /tutorials/media/eslint-no-var.png
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import TutorialIcon from '@site/src/components/TutorialIcon';
import clips from '@site/src/data/eslint-videos.json';

ESLint checks your JavaScript against rules you choose. Try one rule in a practice folder. You'll see an error on line 1, use **Fix** to change `var` to `let` and save the result.

Use the [Phoenix Code desktop app](/docs/intro) on Windows, macOS or Linux. **Phoenix Pro** and **Community (free)** use the same steps. The browser editor uses JSHint instead.

**Already have ESLint?** Open the folder that contains your project's `package.json`. Keep its existing rules and [check a JavaScript file](#basic-usage). Use a separate folder for the practice example.

## Set up ESLint in a new folder {#advanced-use}

1. [Install Node.js and check that npm works](/docs/tutorials/install-node-js). npm is the tool that installs ESLint.
2. Create an empty folder named `lint-practice` in **Documents**. Use File Explorer on Windows, Finder on Mac or your file manager on Linux.
3. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus sign" /> at the top left and choose **Open Folder…**. Select `lint-practice`. Check that its name appears under **Files**.
4. Choose **View → Terminal**. In the [terminal](/docs/Features/terminal#opening-the-terminal) below the editor, type each command and press **Enter** (**Return** on Mac). Wait for the prompt to return before starting the next one.

```sh
npm init -y
npm install --save-dev eslint
```

The first command creates `package.json`, a list of project settings. The second installs ESLint in this folder and adds its name under `devDependencies` in `package.json`. You should see a `node_modules` folder in **Files**.

## Create eslint.config.js {#configuration-file}

Choose which rules ESLint checks in a file named `eslint.config.js`. In `lint-practice`, put it in the same folder as `package.json`. You may also see `jsconfig.json`. Leave that file alone.

1. Choose **File → New File**. Under **Files**, a [suggested filename](/docs/file-management#new-file-tab) is selected.
2. Type `eslint.config.js`, including both dots. Press **Enter** (**Return** on Mac).
3. Click the first line of the new tab. Copy this code and paste it there.

```js
module.exports = [
  {
    rules: { "no-var": "error" }
  }
];
```

Click **Save File** <TutorialIcon name="save" label="floppy disk icon" /> to the left of the editor. The dot beside the tab name disappears.

[![The lint-practice folder contains eslint.config.js and package.json. The open file sets the no-var rule to error.](/tutorials/media/eslint-config-files.png)](pathname:///tutorials/media/eslint-config-files.png)

The [no-var rule](https://eslint.org/docs/latest/rules/no-var) flags any variable you declare with `var`. We'll use `var` on purpose so you can see the error.

<div style={{width: 'min(100%, 92vh)', maxWidth: clips.config.width, marginInline: 'auto'}}>
  <RecordedVideo video={clips.config} preload="none" showWatchLink />
</div>

## Check a JavaScript file {#basic-usage}

Open **View** and look for a checkmark beside **Lint Files on Save**. If it's missing, click **Lint Files on Save** to turn it on.

In an existing project, open a `.js` or `.jsx` file and save an edit to check it against your project's rules.

To try the `no-var` rule in `lint-practice`, choose **File → New File**, type `score.js` and press **Enter**. Paste these two lines and save the file.

```js
var score = 1;
score += 1;
```

Click the **yellow wrench** in the bottom bar or choose **View → Problems**. Look for **Unexpected var, use let or const instead. ESLint (no-var)** below the editor.

[![The Problems panel flags line 1 of score.js. The Fix button is at the right of the error message.](/tutorials/media/eslint-no-var.png)](pathname:///tutorials/media/eslint-no-var.png)

### Fix an ESLint error in the Problems panel {#features}

1. Click the error message. Phoenix Code takes you to line 1. You can also point at the underline in the editor to read the message.
2. Click **Fix** at the right of the message. The first line becomes `let score = 1;`. We use `let` because the next line adds one to the score.
3. **Save the file again.** The message can disappear before you save. Click <TutorialIcon name="save" label="Save File" /> or press `Ctrl+S` on Windows or Linux, `Cmd+S` on Mac.
4. Check that **Problems** says **No problems found**. Close the tab and double-click `score.js` in **Files**. The first line should still start with `let`.

<div style={{width: 'min(100%, 68vh)', maxWidth: clips.fix.width, marginInline: 'auto'}}>
  <RecordedVideo video={clips.fix} preload="none" showWatchLink />
</div>

Some errors need a manual edit. **Fix All** applies the available fixes to the current file. Review the changes before saving.

## FAQ

### Why is ESLint not working in my project? {#q-why-is-eslint-not-working-in-my-project}

- **The terminal can't find npm.** [Check Node.js and npm](/docs/tutorials/install-node-js#help), then run the setup commands again in the practice folder.
- **ESLint doesn't run.** [Open the project folder](/docs/quick-start-project#open-folder) that contains `package.json`. Look for `eslint` under `dependencies` or `devDependencies`. If it's listed but `node_modules` is missing, run `npm install` in a project you trust. Save your JavaScript file again.
- **ESLint can't find the configuration file.** Check the name and [location of eslint.config.js](#configuration-file). Existing projects may use `eslint.config.mjs`, `eslint.config.cjs` or an older `.eslintrc` file. Keep the project's own configuration.
- **The example reports “module is not defined”.** If `package.json` says `"type": "module"`, replace the first line of the example configuration with `export default [`. Save it and check `score.js` again. See [ESLint configuration files](https://eslint.org/docs/latest/use/configure/configuration-files).

### Which versions of ESLint can I use? {#q-which-version-of-eslint-are-supported}

Phoenix Code supports ESLint 7 and later. The example uses the configuration format that became the default in ESLint 9. We tested it with ESLint 10.

### What if my code passes but still doesn't work?

ESLint checks the rules you enabled. To see what happens when a web page runs your code, open the [JavaScript console in Live Preview](/docs/Features/Live%20Preview#javascript-console). The desktop app can also show [type errors](/docs/Features/js-ts-code-intelligence#type-checking) in **Problems**.
