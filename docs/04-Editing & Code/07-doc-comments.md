---
title: Generate doc comments for functions
sidebar_label: Doc Comments
slug: "/Features/doc-comments"
description: Type /** above a function in Phoenix Code to generate JSDoc or a C++ Doxygen comment. Describe the input and result, or add a Python docstring.
---

import VideoPlayer from '@site/src/components/Video/player';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import TutorialIcon from '@site/src/components/TutorialIcon';
import doxygen from '@site/src/data/cpp-doxygen-video.json';

A documentation comment explains what a function does, what you give it and what you get back. In **Phoenix Pro** and **Community (free)**, type `/**` above a JavaScript or C++ function to generate a comment with the input names filled in.

Jump to the [C++ example](#cpp-doxygen) or [Python docstrings](#python-docstrings). To temporarily stop a line of code from running, see [Toggle Line Comment](/docs/editing-text#comment-out-code).

## Generate a JavaScript doc comment {#generating-a-doc-comment}

1. In a `.js` file, click just before the word `function`. Press **Enter** (**Return** on Mac), then click the new blank line above the function.
2. Type `/**` (a slash and two asterisks). Choose **Add JSDoc comment**.
3. Type a short summary over the selected **Description**. Press **Tab** to move to the first type, if there is one. Replace `*` with the kind of value you expect, such as `number`.

![Add JSDoc comment hint](../images/docComments/jsdoc-hint.png "The Add JSDoc comment hint")

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/doc-comments/jsdoc-generation.mp4"
/>

## Document a C++ function with Doxygen {#cpp-doxygen}

In a `.cpp` file, choose **Add Doxygen comment** after typing `/**`. Phoenix Code adds `@param` for each input and `@return` for the result of a function like the one below. You can try this without running the code or installing Doxygen.

1. [Open a project folder](/docs/quick-start-project#open-folder). Under **Files** on the left, right-click the empty space below the filenames and choose **New File**. On a Mac, you can hold **Control** while you click.
2. Type `score.cpp` and press **Enter** (**Return** on Mac). Paste this function into the empty file and choose **File → Save File**.

   ```cpp
   int doubleScore(int points) {
       return points * 2;
   }
   ```

3. Click just before `int` on the first line. Press **Enter**, then click the blank line you just made.
4. Type `/**` and click **Add Doxygen comment**. You can also press **Enter** while the hint is highlighted.

   [![Phoenix Code selects Description above the C++ function and adds @param points and @return.](/tutorials/media/cpp-doxygen-comment.png)](pathname:///tutorials/media/cpp-doxygen-comment.png)

5. Type `Double the score.` over **Description**. Click after `points` on the `@param` line, press **Space** and type `Starting score.`
6. Click after `@return`, press **Space** and type `Twice the score.` Leave the closing `*/` on its own line.
7. Click the <TutorialIcon name="save" label="Save File button" /> on the left. The dot beside **score.cpp** disappears.

<div style={{width: 'min(100%, 65vh)', maxWidth: doxygen.width, marginInline: 'auto'}}>
  <RecordedVideo video={doxygen} preload="none" showWatchLink />
</div>

Your saved file should look like this.

```cpp
/**
 * Double the score.
 * @param points Starting score.
 * @return Twice the score.
 */
int doubleScore(int points) {
    return points * 2;
}
```

**Did Tab add spaces?** In C++, only **Description** is selected for you. Choose **Edit → Undo** once to remove the spaces you just added, then click at the end of the line you want to fill in.

**No Doxygen hint?** Check that the bottom bar says **C++** and the filename ends in `.cpp`. On a fresh line directly above the function, type `/**` with both asterisks. If you turned off autocomplete, [turn code hints back on](/docs/Features/Code%20Intelligence#turn-off-autocomplete).

## Supported languages {#supported-languages}

| Language | Comment style | Example tags |
| --- | --- | --- |
| JavaScript, JSX | JSDoc | `@param {*} points`, `@returns {*}` |
| TypeScript, TSX | JSDoc | `@param points`, `@returns` |
| PHP | PHPDoc | `@param mixed $points`, `@return mixed` |
| Java | Javadoc | `@param points`, `@return` |
| C, C++ | Doxygen | `@param points`, `@return` |
| Python | Docstring | `Args:`, `Returns:` |

## What gets filled in {#what-gets-filled-in}

Phoenix Code reads the function to find its inputs and result. In JavaScript it puts optional names in brackets, such as `[points]`, and uses `*` for an unknown type. Constructors and functions with no return value can have a description without a return tag.

### Python docstrings {#python-docstrings}

In a `.py` file, type `"""` (three double quotes) on the first indented line **inside** a `def` or `class`. Click **Add docstring** and type your description. Phoenix Code skips `self` and `cls` and adds a `Returns:` section only when the function declares a return type, such as `-> int`.

<VideoPlayer
  src="https://docs-images.phcode.dev/videos/doc-comments/python-docstring.mp4"
/>
