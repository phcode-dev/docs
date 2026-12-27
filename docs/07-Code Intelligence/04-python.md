---
title: Python
slug: "/Features/python-code-intelligence"
description: Set up Python code hints in the Phoenix Code desktop app. Find definitions and usages, check type errors and apply quick fixes in the Problems panel.
---

**Phoenix Code** supports full code intelligence for Python: completions with documentation, parameter hints, hover info, Go to Definition, Find Usages, and type error checking with quick fixes in the Problems panel.

Everything works the same way as described in [Code Intelligence](./Code%20Intelligence).

:::info Desktop Only
Python code intelligence runs in the desktop app.
:::

## Automatic Setup

Python support is powered by [Pyrefly](https://pyrefly.org), a language server built by Meta. Phoenix Code downloads it (~25 MB) the first time you open a Python file. The progress shows in the status bar, with a stop button to cancel.

![Python setup task](../images/codeIntelligence/python-setup.png "The Python setup task in the status bar")

> Updates are automatic, and if you are offline, the download waits for a connection.

To turn Python code intelligence off, set the `codeIntelligence.python` [preference](/docs/editing-text#editing-preferences) to `false`. Setting it back to `true` downloads the server again.

## Formatting with Ruff

In the Phoenix Pro and Community (free) desktop app, open your `.py` file and wait for [Python setup](#automatic-setup) to install Ruff. Right-click in the editor and choose [Beautify Code](/docs/Features/beautify-code). Review the result before saving.

**Why did my tabs turn into spaces?** The status bar controls what the **Tab** key inserts. [Ruff](https://docs.astral.sh/ruff/formatter/) formats Python with four spaces per level by default, even when the editor shows **Tab Size**. If your project has a `pyproject.toml` or `ruff.toml` with Ruff settings, the formatter follows those settings.

If formatting stops with a syntax error, check the line Python reports. For a `TabError`, [fix the mixed tabs and spaces](/docs/editing-text#python-tab-error) before trying again.
