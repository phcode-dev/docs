---
title: How to pass arguments to a JavaScript function
sidebar_label: JavaScript functions
slug: /tutorials/javascript-functions
description: Learn the difference between JavaScript function parameters and arguments. Add two numbers, change a value and check the score in Phoenix Code’s Live Preview.
image: /tutorials/media/javascript-functions.png
---

import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import functionsVideo from '@site/src/data/javascript-functions-video.json';

To pass values to a JavaScript function, put them inside the parentheses after its name and separate them with commas. For example, `add(2, 3)` calls a function named `add` with two **arguments**, `2` and `3`.

You’ll use a function to add two numbers for a team’s score. Change one argument and the score goes from **5** to **10**. The steps are the same in **Phoenix Pro** and **Community (free)**.

## 1. Open the scoreboard

1. [Download the scoreboard project](pathname:///tutorials/scoreboard.zip). Extract the ZIP. On Windows, right-click it and choose **Extract All**. On macOS, double-click it. On Linux, choose **Extract** in your file manager.
2. In Phoenix Code, click the <TutorialIcon name="startProject" label="folder with a plus" /> at the top left. Choose **Open Folder…** and select the `scoreboard` folder that contains `index.html` and `styles.css`.
3. Open `index.html`. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If prompted for this practice project, choose **Trust & Execute Preview**.

You should see **Team score** with **5 points**. You can also [open the starting scoreboard in your browser](pathname:///tutorials/scoreboard/index.html).

[![The scoreboard folder in Phoenix Code with index.html open and Live Preview showing 5 points.](/tutorials/media/scoreboard-start.png)](pathname:///tutorials/media/scoreboard-start.png)

## 2. Match arguments to JavaScript function parameters

Scroll to the `<script>` near the end of `index.html`. This code is already in the file.

```js
function add(a, b) {
  return a + b;
}

const total = add(2, 3);
document.getElementById("score").textContent = total;
```

The **parameters** are the names in the function definition, `a` and `b`. The **arguments** are the values you supply when you call it. JavaScript matches them in order.

| In the call `add(2, 3)` | Inside the function |
| --- | --- |
| First argument, `2` | `a` is `2` |
| Second argument, `3` | `b` is `3` |

`return a + b` sends the sum, `5`, back to the line that called `add`. That line stores the result in `total`. The last line displays it in the HTML element with `id="score"`.

## 3. Change the score from 5 to 10 {#change-the-score}

1. Find `const total = add(2, 3);` on line 21. Double-click the `2` and type `7`. The line should now read `const total = add(7, 3);`. Leave `function add(a, b)` as it is.
2. Click the <TutorialIcon name="save" label="Save File icon" /> beside the editor. You can also press **Ctrl+S** on Windows or Linux, or **Cmd+S** on macOS.
3. Click **↻ Reload Page** at the top left of Live Preview. This runs the script again. The scoreboard should show **10 points**.

<RecordedVideo video={functionsVideo} showWatchLink />

**Try it yourself.** Change the second argument so the call reads `add(7, 8)`. Predict the score, then save and reload.

<details>
<summary>What score should I see?</summary>

**15 points.** The first argument is still `7`. This time `b` gets `8`, so the same function returns `7 + 8`.

</details>

## Why do I see 23 instead of 5?

In `add("2", "3")`, the quotes make the values strings. JavaScript’s `+` joins the two strings to make `"23"`. Remove the quotes from both numbers, save and reload to get `5`.

**Try next.** [Call a function when someone presses an arrow key](/docs/tutorials/javascript-arrow-keys) and watch an icon move inside a button.
