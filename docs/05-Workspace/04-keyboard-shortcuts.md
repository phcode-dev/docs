---
title: Change a keyboard shortcut in Phoenix Code
sidebar_label: Keyboard Shortcuts
slug: "/Features/keyboard-shortcuts"
description: Assign a keyboard shortcut in Phoenix Code, check which command already uses a key combination, and remove a shortcut or reset all custom keys.
---

import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import shortcutVideo from '@site/src/data/change-keyboard-shortcut-video.json';

In **Phoenix Pro** and **Community (free)**, you can choose your own keys for a command. Try it with **Line Numbers**. You'll be able to hide the numbers beside your code and bring them back without opening the menu.

Open a file with a few lines of text. If the numbers are hidden, choose **View → Line Numbers** to show them first.

<RecordedVideo video={shortcutVideo} showWatchLink />

## Choose a command {#accessing-change-keyboard-shortcut-feature}

### From a menu {#via-menu-items}

1. Open **View** and point to **Line Numbers**. A small keyboard appears at the right end of the row.
2. Click the <TutorialIcon name="keyboard" label="keyboard icon" /> to open **Change Keyboard Shortcut**. Clicking the command name runs the command.
3. [Choose your keys](#changing-a-keyboard-shortcut).

![View menu with the keyboard icon at the right of the highlighted Line Numbers row](../images/keyboard/menu.png)

### From the Keyboard Shortcuts panel {#via-keyboard-shortcuts-panel}

If you know the command's name but can't find its menu, use the panel.

1. Choose **File → Keyboard Shortcuts…**. The panel opens below the editor.
2. In **Filter**, type the command name. For example, type `Line Numbers`. A blank **Shortcut** cell means no keys are assigned.
3. Double-click the command's row to open **Change Keyboard Shortcut**.

After you assign a shortcut, the **Origin** column shows **User Defined**.

![The panel filtered to Line Numbers after assigning Ctrl+Alt+9. The Origin column reads User Defined.](../images/keyboard/panel.png)

## Assign and test the shortcut {#changing-a-keyboard-shortcut}

1. In **Change Keyboard Shortcut**, check **Current**. Write down the old keys if you might want them back. **None** means the command has no shortcut.
2. Press the keys together. The video uses `Ctrl+Alt+9` on Linux. Choose a combination that's free on your computer.
3. If the keys are available, the dialog closes. Phoenix Code saves your shortcut immediately and remembers it when you restart. If a [conflict warning](#shortcut-in-use) appears, check which command would lose its shortcut before you decide.
4. Click in the editor and press your new shortcut. For **Line Numbers**, the numbers disappear and your text stays in place. Press the same keys again to bring the numbers back.

### What if the keys are already in use? {#shortcut-in-use}

Suppose you press `Ctrl+F` and Phoenix Code says it's assigned to **Find**.

![The warning asks whether to move Ctrl+F from Find to Line Numbers and offers Cancel and Assign](../images/keyboard/assign.png)

- Choose **Cancel** to keep `Ctrl+F` for **Find**. Reopen the dialog and try different keys.
- Choose **Assign** only if you want `Ctrl+F` to run **Line Numbers** instead. You can still open **Find** from the **Find** menu.

## Remove a shortcut or restore the defaults {#resetting-shortcuts}

**For one command**, reopen **Change Keyboard Shortcut**. Check the keys listed under **Current**. Click **Remove** to clear the shortcuts for that command, or press the original keys to put them back. If **Current** says **None**, there's no **Remove** button.

**For every command**, choose **File → Keyboard Shortcuts… → Reset…**. This clears **all** your custom shortcuts, even if the panel is filtered to one command. This reset can't be undone. Choose **OK** to restore the defaults or **Cancel** to keep your changes.

![Reset Keyboard Shortcuts asks whether to reset all custom shortcuts to their defaults](../images/keyboard/reset.png)

## Why doesn't my shortcut work? {#additional-notes}

- **No keyboard icon?** Point to the command itself. Some commands have fixed shortcuts. Try looking up the command in the [Keyboard Shortcuts panel](#via-keyboard-shortcuts-panel).
- **The dialog stays open?** Phoenix Code ignores a letter pressed on its own in this dialog. Try holding `Ctrl` or `Cmd` while you press the letter.
- **Another app or your browser reacts?** Choose the command from the Phoenix Code menu to check that it works, then pick a different key combination.
