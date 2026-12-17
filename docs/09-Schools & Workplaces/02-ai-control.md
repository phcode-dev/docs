---
title: AI Control For School And Work
slug: "/control-ai"
description: Disable the Phoenix Code AI panel on school or work computers, allow selected users and check which desktop accounts have access.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# AI Control For School And Work

Use **AI Control** to turn off the AI panel in the Phoenix Code desktop app for everyone on a computer or to make exceptions for specific users. The [browser editor](#browser-version-status-check) currently has no AI panel.

## Overview

- To set up a computer, [choose the installation script for its operating system](#installing-configuration-scripts).
- To give only certain accounts access, [set up an allowlist](#enabling-ai-for-specific-users-only).
- To check a computer you've already configured, [verify the status of the signed-in user](#verifying-ai-control-status).

## Installation

### System Requirements

- Windows 10/11, macOS 10.15+, or Ubuntu/Debian-based Linux
- Administrative access for system-wide installation
- Phoenix Code desktop app

### Installing Configuration Scripts

Download the script for your operating system from the [latest Phoenix Code AI Control release](https://github.com/phcode-dev/phoenix-code-ai-control/releases/latest/).

<Tabs
  defaultValue="windows"
  values={[
    { label: 'Windows', value: 'windows' },
    { label: 'macOS', value: 'macos' },
    { label: 'Linux', value: 'linux' },
  ]}>

<TabItem value="windows">

#### Windows Installation

1. Download the Windows Batch script:
   - [setup_phoenix_ai_control_win.bat](https://github.com/phcode-dev/phoenix-code-ai-control/releases/latest/)

2. Open Command Prompt as Administrator:
   - Press Win+X and select "Command Prompt (Admin)"
   - Navigate to the download location using `cd` command

3. Execute with parameters, for example:
   ```batch
   setup_phoenix_ai_control_win.bat --managedByEmail school.admin@example.edu --disableAI
   ```

:::note
The `--managedByEmail` parameter is optional but recommended. It provides an administrative contact for managing access to AI and educational features in the future. This email will be linked to your institution's AI management if given.
:::

</TabItem>

<TabItem value="macos">

#### macOS Installation

1. Download the macOS script:
   - [setup_phoenix_ai_control_mac.sh](https://github.com/phcode-dev/phoenix-code-ai-control/releases/latest/)

2. Open Terminal and navigate to your download location

3. Make the script executable:
   ```bash
   chmod +x setup_phoenix_ai_control_mac.sh
   ```

4. Execute with parameters:
   ```bash
   sudo ./setup_phoenix_ai_control_mac.sh --managedByEmail school.admin@example.edu --disableAI
   ```

:::note
The `--managedByEmail` parameter is optional but recommended. It provides an administrative contact for managing access to AI and educational features in the future. This email will be linked to your institution's AI management if given.
:::

</TabItem>

<TabItem value="linux">

#### Linux Installation

1. Download the Linux script:
   - [setup_phoenix_ai_control_linux.sh](https://github.com/phcode-dev/phoenix-code-ai-control/releases/latest/)

2. Open Terminal and navigate to your download location

3. Make the script executable:
   ```bash
   chmod +x setup_phoenix_ai_control_linux.sh
   ```

4. Execute with parameters:
   ```bash
   sudo ./setup_phoenix_ai_control_linux.sh --managedByEmail school.admin@example.edu --disableAI
   ```

:::note
The `--managedByEmail` parameter is optional but recommended. It provides an administrative contact for managing access to AI and educational features in the future. This email will be linked to your institution's AI management if given.
:::

</TabItem>
</Tabs>

## Script Command-Line Options

All installation scripts support the same command-line options:

| Option | Description |
|--------|-------------|
| `--help` | Display help |
| `--managedByEmail <email>` | Optional but recommended. Admin email who manages AI policy. Can be used in your Phoenix managed AI dashboard to selectively enable features and manage usage quotas in the future.|
| `--allowedUsers "<user1,user2,...>"` | Comma-separated list of usernames allowed to use AI even when disabled for others |
| `--disableAI` | If present, AI will be disabled by default for all users except those specified in `allowedUsers` |

:::important
Always enclose the `--allowedUsers` list in quotes to prevent parsing errors (e.g., `--allowedUsers "alice,bob"`)
:::

## Common Configuration Examples

### Disabling AI for All Users

To disable AI features system-wide:

<Tabs
  defaultValue="windows"
  values={[
    { label: 'Windows', value: 'windows' },
    { label: 'macOS', value: 'macos' },
    { label: 'Linux', value: 'linux' },
  ]}>

<TabItem value="windows">

```batch
setup_phoenix_ai_control_win.bat --disableAI --managedByEmail school.admin@example.edu
```

</TabItem>

<TabItem value="macos">

```bash
sudo ./setup_phoenix_ai_control_mac.sh --disableAI --managedByEmail school.admin@example.edu
```

</TabItem>

<TabItem value="linux">

```bash
sudo ./setup_phoenix_ai_control_linux.sh --disableAI --managedByEmail school.admin@example.edu
```

</TabItem>
</Tabs>

### Enabling AI for All Users

To enable AI features system-wide:

<Tabs
  defaultValue="windows"
  values={[
    { label: 'Windows', value: 'windows' },
    { label: 'macOS', value: 'macos' },
    { label: 'Linux', value: 'linux' },
  ]}>

<TabItem value="windows">

```batch
setup_phoenix_ai_control_win.bat --managedByEmail school.admin@example.edu
```

</TabItem>

<TabItem value="macos">

```bash
sudo ./setup_phoenix_ai_control_mac.sh --managedByEmail school.admin@example.edu
```

</TabItem>

<TabItem value="linux">

```bash
sudo ./setup_phoenix_ai_control_linux.sh --managedByEmail school.admin@example.edu
```

</TabItem>
</Tabs>

### Enabling AI for Specific Users Only

To disable AI globally but allow specific users to access it:

<Tabs
  defaultValue="windows"
  values={[
    { label: 'Windows', value: 'windows' },
    { label: 'macOS', value: 'macos' },
    { label: 'Linux', value: 'linux' },
  ]}>

<TabItem value="windows">

```batch
setup_phoenix_ai_control_win.bat --disableAI --allowedUsers "teacher1,admin2" --managedByEmail school.admin@example.edu
```

</TabItem>

<TabItem value="macos">

```bash
sudo ./setup_phoenix_ai_control_mac.sh --disableAI --allowedUsers "teacher1,admin2" --managedByEmail school.admin@example.edu
```

</TabItem>

<TabItem value="linux">

```bash
sudo ./setup_phoenix_ai_control_linux.sh --disableAI --allowedUsers "teacher1,admin2" --managedByEmail school.admin@example.edu
```

</TabItem>
</Tabs>

:::important
Always enclose the list of users in quotes to prevent parsing errors
:::

## Verifying AI Control Status

Check the account that will use the computer. If you give teachers access and block students, testing only your administrator account can miss a mistake.

### Installing the Extension

1. Open the Phoenix Code desktop app and choose **File → Extension Manager**.
2. In **Available**, search for **Phoenix Code AI Control**.
3. Click **Install** beside the extension. Restart Phoenix Code if prompted.

![The Available tab lists Phoenix Code AI Control with an Install button at the right of its row](https://github.com/user-attachments/assets/ff282d9d-19dc-4fa2-9d39-a81eb2c59a62)

### Checking Status

#### Desktop App Status Check

1. Sign in to the computer as a user you want to check and open Phoenix Code.
2. Choose **View → AI Control Status**. If the command is missing, check that the [extension is installed](#installing-the-extension) for this user.
3. Read **AI Status** and the message below it. If the configuration lists **Allowed Users**, check whether **Current User** is on that list.
4. If you allow exceptions, repeat the check with one account on the list and one off it.

![AI Control Status at the bottom of the View menu](https://github.com/user-attachments/assets/afa63f23-adc1-4f07-bdeb-70883c3abbd9)

##### An account with AI disabled {#example-when-ai-is-disabled}

**Disabled** means the policy blocks the AI panel for this user.

![The status dialog shows Disabled and lists the current user separately from the allowed accounts](https://github.com/user-attachments/assets/6a066f62-a079-4ec9-bb93-9165fbf9bc99)

##### An account with an exception {#example-ai-enabled-for-selected-users-only}

**Enabled** can mean the current user has an exception. Read the message to see whether access is limited to selected accounts or open to everyone.

![The status dialog shows Enabled for the current user, whose name appears in Allowed Users](https://github.com/user-attachments/assets/5f230107-854a-437f-952c-2712188f8ef2)

If the message says **No control configuration found**, check the [configuration file location](#desktop-applications-recommended-method) for that operating system. If the dialog reports a configuration error, resolve the error and check again before relying on the status.

#### Browser Version Status Check

The [browser editor](https://web.phcode.dev) currently has no AI panel. You can skip the desktop setup on a device that only uses the browser editor.

##### What does “Not available” mean? {#example-ai-enablednot-firewalled}

In the browser, [AI Control 1.0.2](https://github.com/phcode-dev/phoenix-code-ai-control#checking-status-in-browser-version) shows **Not available** because the editor lacks this feature. To check the desktop app on the same computer, [open the status dialog in that app](#desktop-app-status-check).

## Configuration Options

### Desktop Applications (Recommended Method)

For desktop installations of Phoenix Code, we strongly recommend using the installation scripts described above. This approach provides:

1. System-wide configuration via protected config files
2. Granular control with user-level permissions
3. Ability to selectively enable AI for specific users

Only administrative users can modify this configuration.

The scripts write a `config.json` file that you can also deploy with your device management tool:

- Windows: `C:\Program Files\Phoenix AI Control\config.json`
- macOS: `/Library/Application Support/Phoenix AI Control/config.json`
- Linux: `/etc/phoenix-ai-control/config.json`

```json
{
  "disableAI": true,
  "allowedUsers": ["teacher1", "admin2"],
  "managedByEmail": "school.admin@example.edu"
}
```

### Can AI Control check a firewall rule? {#network-blocking-for-browser-version}

No. The [browser message](#browser-version-status-check) appears without testing a connection to `ai.phcode.dev`. If your organization filters that domain, ask your network administrator to verify the rule with your network's own tools.

## FAQ

**Which versions have the AI panel?**

The AI panel is available in the Phoenix Code desktop app from version 5.1. [Learn about the AI panel](/docs/Pro%20Features/ai-chat).

**How do I know if AI Control is working?**

Open **View → AI Control Status** on the desktop as the user you want to check. [Compare the result with the status examples](#desktop-app-status-check).

**Can I disable AI for some users but enable it for others?**

Yes. In this Linux example, `--disableAI` turns off the panel by default. The two local usernames in `--allowedUsers` keep access.

```bash
sudo ./setup_phoenix_ai_control_linux.sh --disableAI --allowedUsers "teacher1,admin2"
```

**Do I have to install AI Control?**

No. Without a configuration file, AI Control leaves the desktop panel enabled for all users. Set a policy if your school or workplace needs to restrict access.

**What does disabling AI change?**

The AI tab shows **AI Disabled**. Users can't start Claude Code CLI or Codex CLI from the panel. Separately installed tools can still run in a terminal or another app.

**How can I update the configuration?**

Run the installation script again with all the settings you want to keep. It replaces the existing configuration file.

**How do I re-enable AI for everyone on a computer?**

Run the script again without `--disableAI`. Replace the sample address with your administrative contact.

<Tabs
  defaultValue="windows"
  values={[
    { label: 'Windows', value: 'windows' },
    { label: 'macOS', value: 'macos' },
    { label: 'Linux', value: 'linux' },
  ]}>

<TabItem value="windows">

```batch
setup_phoenix_ai_control_win.bat --managedByEmail school.admin@example.edu
```

</TabItem>

<TabItem value="macos">

```bash
sudo ./setup_phoenix_ai_control_mac.sh --managedByEmail school.admin@example.edu
```

</TabItem>

<TabItem value="linux">

```bash
sudo ./setup_phoenix_ai_control_linux.sh --managedByEmail school.admin@example.edu
```

</TabItem>
</Tabs>

[Check the desktop status](#desktop-app-status-check) again using an account that was previously blocked.

**Does the administrative email track AI usage?**

No. The `--managedByEmail` option identifies the contact shown under **Managed By**. It does not provide a usage report.

## Additional Resources

For any special requests or technical issues, please reach out through our discussions forum at https://github.com/orgs/phcode-dev/discussions/new/choose.
We're committed to supporting a smooth rollout of AI controls for educational or organizational needs.

To control where the desktop app gets its updates, see [Managing App Updates](./03-managed-updates.md).
