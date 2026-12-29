---
title: JSON
slug: "/Features/json-code-intelligence"
description: Find npm packages and versions as you edit package.json in Phoenix Code. Check JSON settings and review dependency warnings in the desktop app.
---

**Phoenix Code** has code intelligence for JSON files, with extra features for `package.json`. Hints, hover info, and error checking work as described in [Code Intelligence](./Code%20Intelligence).

## package.json

When you edit the dependencies in `package.json`:

- Typing a package name shows live suggestions from the npm registry.
- Typing a version shows the package's real versions, newest first, with `^` and `~` shortcuts at the top.
- Hovering over a dependency shows the package's description, latest version, license, and links to its homepage and docs.

Your dependencies are also checked against npm's security advisories, the same data `npm audit` uses. If a dependency has a known vulnerability, it is underlined in the editor and listed in the [Problems panel](/docs/Features/Problems%20Panel/ESLint) with its severity.

![Vulnerability warning in package.json](../images/codeIntelligence/json-vulnerability.png "A vulnerable dependency, underlined, with its advisories shown on hover")

:::info Desktop Only
The security check runs in the desktop app. The package name, version, and hover hints work everywhere.
:::

## Can I use JSONPath to find a value? {#jsonpath}

[JSONPath](https://www.rfc-editor.org/rfc/rfc9535.html) is a way to ask for a value inside JSON. For example, suppose your file contains this list of trails.

```json
{
  "trails": [
    { "name": "Pine Loop" },
    { "name": "Lake Walk" }
  ]
}
```

A JSONPath tool can evaluate `$.trails[0].name` and return **Pine Loop**. The `[0]` means the first item. Phoenix Code’s **Find** box searches the text in your file. Pasting that expression into **Find** won’t run a query. To check both names in the editor, [search the open file](/docs/tutorials/find-and-replace) for `"name"` and step through the two matches.

## Config File Intelligence

Phoenix Code knows the valid fields of well-known config files like `package.json`, `tsconfig.json`, `.eslintrc`, `.babelrc`, and `.prettierrc`. It suggests fields as you type, shows what each field means on hover, and flags mistakes in the Problems panel.

:::info Desktop Only
Config file intelligence runs in the desktop app.
:::

To see which settings changed between two versions of a configuration file, follow [Compare two JSON files](/blog/compare-two-json-files).
