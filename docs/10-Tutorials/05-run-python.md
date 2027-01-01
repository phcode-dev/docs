---
title: How to run a Python file in Phoenix Code
sidebar_label: Run a Python file
slug: /tutorials/run-python
description: Install Python 3 and run a Python file in Phoenix Code on Windows, macOS or Linux. Learn to read a traceback, find the failing line and fix a NameError.
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import runPython from '@site/src/data/run-python-video.json';
import pythonTraceback from '@site/src/data/python-traceback-video.json';

Use the [Phoenix Code desktop app](/docs/intro) to run Python in the integrated terminal. Phoenix Pro and Community (free) use the same steps.

**Already have Python 3 and a saved file?**

1. Choose **File → Open Files** and select your `.py` file.
2. Right-click its name under **Working Files** and choose **Open In → Integrated Terminal**. The terminal opens in the file's folder.
3. Type `py hello.py` on Windows or `python3 hello.py` on macOS or Linux. Replace `hello.py` with your filename. Put quotes around names with spaces, as in `python3 "my program.py"`.
4. Press **Enter**. Any text your program prints appears in the terminal.

**Did Python stop with an error?** [Read the traceback and find the line to check](#debug-a-python-traceback).

**Writing your first program?** Follow the steps below to print **Hello from Phoenix Code!** If Python is already installed, [start with the project folder](#1-open-a-folder-for-your-program).

## Install Python

Choose your operating system. If you already have Python 3, skip the installation steps and run the version check for your system.

<Tabs groupId="python-system" queryString="system" defaultValue="windows">
<TabItem value="windows" label="Windows">

1. Open [Python's Windows downloads page](https://www.python.org/downloads/windows/) and choose **Latest Python install manager**.
2. On its release page, click **Download Installer (MSIX)**.
3. Open the downloaded file, click **Install**, and finish the setup.
4. Open the Windows **Start** menu, search for **PowerShell**, and open it.
5. Type the following command and press **Enter** to install Python 3.

   ```shell
   py install 3
   ```

6. Wait for the installation to finish, then check the version.

   ```shell
   py --version
   ```

For setup problems, see [Python's Windows installation guide](https://docs.python.org/3/using/windows.html#installation).

</TabItem>
<TabItem value="macos" label="macOS">

1. Open [Python's macOS downloads page](https://www.python.org/downloads/macos/). Choose **Latest Python 3 Release**, then **Download macOS installer** on its release page.
2. Open the downloaded `.pkg` file. Click **Continue**, accept the license, and click **Install** with the default options. Enter your Mac administrator credentials if asked.
3. In Finder, open **Applications**, then the **Python 3.x** folder for the version you installed. Double-click **Install Certificates.command** and wait for it to finish. This completes the setup for secure downloads.
4. Open a new Terminal window: press **Cmd+Space**, type `Terminal`, and press **Enter**.
5. Type this command and press **Enter** to check the version:

```shell
python3 --version
```

For the installer screens and more help, see [Python's macOS installation guide](https://docs.python.org/3/using/mac.html#installation-steps).

</TabItem>
<TabItem value="linux" label="Linux">

Open your distribution's Terminal app and check whether Python 3 is installed:

```shell
python3 --version
```

If the command is missing, install `python3` using your distribution's package manager, then run the check again.

</TabItem>
</Tabs>

**You should see a version beginning with Python 3.** After installing Python, close and reopen Phoenix Code so its terminal can find the new installation. You're ready to create your program.

## 1. Open a folder for your program

1. Create a folder on your computer named `python-practice`.
2. In Phoenix Code, choose **File → Open Folder**.
3. Choose `python-practice`.

## 2. Create your Python file

1. Choose **File → New File**.
2. In the file list on the left, type `hello.py` and press **Enter**.
3. Click in the empty editor and type this line.

   ```python
   print("Hello from Phoenix Code!")
   ```

4. Choose **File → Save File**.

**Check the file list.** You should see `hello.py` under `python-practice`. If the name ends in `.py.txt`, rename the file to `hello.py`.

## 3. Open the terminal

This example runs the saved `hello.py` on Linux. On macOS, use the same commands. On Windows, use `py` in place of `python3`.

<RecordedVideo video={runPython} showWatchLink />

1. Right-click `hello.py` in the file list.
2. Choose **Open In → Integrated Terminal**.

![The Open In menu with Integrated Terminal selected](../images/terminal/integrated-terminal-context-menu.png)

A terminal opens in the same folder as your file. Click inside it so you're ready to type a command.

## 4. Run your program

Choose your operating system below. Type each command in the terminal and press **Enter**.

<Tabs groupId="python-system" queryString="system" defaultValue="windows">
<TabItem value="windows" label="Windows">

First, check that Python is available:

```shell
py --version
```

You should see a version beginning with **Python 3**. Then run your file:

```shell
py hello.py
```

</TabItem>
<TabItem value="macos" label="macOS">

First, check that Python is available:

```shell
python3 --version
```

You should see a version beginning with **Python 3**. Then run your file:

```shell
python3 hello.py
```

</TabItem>
<TabItem value="linux" label="Linux">

First, check that Python is available:

```shell
python3 --version
```

You should see a version beginning with **Python 3**. Then run your file:

```shell
python3 hello.py
```

</TabItem>
</Tabs>

**You should see this in the terminal:**

```text
Hello from Phoenix Code!
```

If your terminal can't find the version command, [check your Python installation](#install-python).

## 5. Make it say something else

1. In `hello.py`, replace the first line with the following code.

   ```python
   print("I ran my first Python program!")
   ```

2. Save the file.
3. Click in the terminal and run the same command again.

**You should see your new message.** Python runs the saved file, so remember to save each change before running it.

## Debug a Python error using the traceback {#debug-a-python-traceback}

When Python stops with a **traceback**, read the last line first. It tells you what went wrong. Read upward until you find a `File` line that points to your own code. It shows which file to open in Phoenix Code and which line to check.

### Try a NameError in hello.py

Use the practice file from this guide. Replace its contents with these two lines and choose **File → Save File**. The different names are intentional.

```python
name = "Sam"
print("Hello", student)
```

The video starts with `hello.py` saved and the [integrated terminal open](#3-open-the-terminal) on Linux. The steps work in Phoenix Pro and Community (free).

<RecordedVideo video={pythonTraceback} showWatchLink />

1. Click in the terminal. Type `py hello.py` on Windows or `python3 hello.py` on macOS or Linux. Press **Enter**.

   Your file path may differ. Look for the filename, line number and error message.

   ```text
   Traceback (most recent call last):
     File "/tmp/python-practice/hello.py", line 2, in <module>
       print("Hello", student)
                      ^^^^^^^
   NameError: name 'student' is not defined
   ```

2. Read the last line. **NameError** means Python couldn't find a name you used. Line 1 stores `"Sam"` in `name`. Line 2 asks for `student`, which you haven't defined.
3. Look for `hello.py` and `line 2` in the traceback. With `hello.py` open, choose **Navigate → Go to Line**. Type `2` after the colon so the field reads `:2`, then press **Enter**. The cursor moves to the start of line 2. [See the keyboard shortcut and how to jump to a column](/docs/editing-text#go-to-line).
4. On line 2, double-click `student` and type `name`. The line should now read `print("Hello", name)`. Click <TutorialIcon name="save" label="Save File" /> beside the file list.
5. Click in the terminal and run the same command again. Look just below the new command for `Hello Sam`. The earlier error stays in the terminal history.

**Still seeing a NameError?** Compare the spelling and capital letters where you define the variable and where you use it. Python treats `Name` and `name` as different names. Check that you saved the file named in the traceback.

## Need help?

<details>
<summary>Python reports TabError or inconsistent use of tabs and spaces</summary>

Even if the lines look aligned, one may start with a tab. Choose **Find → Find**, turn on `.*` and type `\t` to [find the hidden tab and fix the indentation](/docs/editing-text#python-tab-error). Save the file and run it again. To use spaces on new lines, [set Tab to insert four spaces](/docs/editing-text#toggle-between-auto-mode--fixed-mode).

</details>

<details>
<summary>My computer says py or python3 was not found</summary>

Follow [Install Python](#install-python) for your operating system, then close and reopen Phoenix Code so it can pick up the installation. Open a new integrated terminal and try the version command again.

Some installations use the command `python`. Try `python --version`. If it reports Python 3, use `python hello.py` to run your file.

See Python's [interpreter guide](https://docs.python.org/3/tutorial/interpreter.html) for installation-specific command names.

</details>

<details>
<summary>I get “can't open file” or “No such file or directory”</summary>

Check that the file is saved as `hello.py`. Right-click that file in Phoenix Code and open a new **Integrated Terminal** from its **Open In** menu. Then run the command again.

This puts the terminal in the correct folder, including if you switched projects earlier.

</details>

<details>
<summary>The terminal shows &gt;&gt;&gt;</summary>

You're inside Python's interactive prompt. Type `exit()` and press Enter. Then run the command with the filename, such as `py hello.py` or `python3 hello.py`.

</details>

<details>
<summary>Code hints work, but I can't run the program</summary>

[Python code intelligence](/docs/Features/python-code-intelligence) provides editing help. Running your program also needs a Python interpreter installed on your computer.

Read your program's output in the terminal. Live Preview doesn't run a Python script.

</details>

<details>
<summary>I'm using Phoenix Code in a browser</summary>

The integrated terminal is a desktop feature. You can still save `hello.py` to a local folder and run it from your computer's terminal with the same Python commands. Or open that folder in the desktop app to follow this guide.

</details>

Next, try the [Terminal guide](/docs/Features/terminal) to learn about terminal tabs and project switching.
