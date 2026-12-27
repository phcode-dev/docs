---
title: Phoenix Pro for Education (Free)
slug: "/phoenix-pro-school"
description: Get free Phoenix Pro access with a school email or request a volume license. Find activation steps for classrooms and shared computers.
---

import Tabs from '@site/src/components/OperatingSystemTabs';
import TabItem from '@theme/TabItem';

import windowsActivationUrl from '!!file-loader?name=assets/files/[name]-[contenthash].[ext]!./phcode-licence-activate-win.ps1';
import macActivationUrl from '!!file-loader?name=assets/files/[name]-[contenthash].[ext]!./phcode-licence-activate-mac.sh';
import linuxActivationUrl from '!!file-loader?name=assets/files/[name]-[contenthash].[ext]!./phcode-licence-activate-linux.sh';

# Phoenix Pro for Schools & Universities (Free)
A large portion of the Phoenix Code community comes from schools and universities, where students and teachers value ease of use and a low learning curve. Education has always been central to our mission, and we want every student to have access to the full Phoenix Pro feature set without barriers.

For this reason, we provide **Phoenix Pro for free to the entire education ecosystem**, along with deployment tools tailored to classrooms, labs, and student devices.

Schools can deploy Phoenix Pro in two ways:

1. **Email-based automatic activation** (recommended)
2. **Educational Volume License Keys** (for labs, shared devices, and student/teacher-owned devices)

This page explains how schools and universities can obtain free Phoenix Pro access and deploy it across **any devices used within the institution**.

## Who Is Eligible?

Phoenix Pro is free for:

* Students and teachers with **.edu** or **.ac.*** email addresses
* Institutions we already recognize and verify
* Schools requesting **Educational Volume Licenses**
* Both **commercial and non-commercial** educational use

Volume licenses may be applied to:

* School-owned lab computers
* Shared classroom devices
* **Student/teacher-owned laptops/home computers** (per administrator distribution)

## Option 1: Email-Based Student & Teacher Activation (Instant)

Phoenix Pro is automatically activated for users who log in with:

* A **.edu** email
* A **.ac.*** email
* Any **recognized school domain** already onboarded to Phoenix Code

### **How It Works**

1. Open Phoenix Code
2. Sign in using your school email
3. Phoenix Pro activates instantly
4. No approval or license key required

## Schools Without a `.edu` or `.ac.*` Domain

Some schools, especially K-12 institutions, use custom domains.
We support these too.

Students, teachers, and administrators with a school-provided email can request that we add their school's domain if it is not already recognized.

### To onboard your school domain:

Email **[support@core.ai](mailto:support@core.ai)** from your school-provided email address with:

* Subject:
  **`[education support] Request to onboard <School Name>`**
* School website URL
* School email domain (the part after `@` in your school email address)

Once your domain is approved, all users with that email domain automatically receive Phoenix Pro upon login.

## Option 2: Educational Volume License (For Labs + Student/Teacher Devices)

Educational Volume Licenses allow schools to activate Phoenix Pro on devices **without requiring login**.
This is suitable for:

* Classrooms & computer labs
* Devices shared across many students
* **Student/teacher-owned laptops**, when a school wants simple bulk activation
* Younger students without email accounts

### ✔ Cost

**Free** for all educational usage.

## Requesting a Volume License Key

Email **[support@core.ai](mailto:support@core.ai)** with:

* Subject:
  **`[educational license request for <School Name>]`**
* School name
* School website
* Your role/title
* Administrator email for license management

We will approve the school and assign management access to that admin account in:

🔗 [https://account.phcode.dev/](https://account.phcode.dev/)

The admin will find a new section under:

**Advanced Settings → Phoenix Pro Edu - Volume License Key**

From there, you can obtain the license key.

![Volume License Key section under Advanced Settings in the account dashboard](../images/edu/vol-license.png)

## How Volume License Keys Work

* Each license key is **valid for 2 weeks**
* During these 2 weeks, you may activate **unlimited devices**:
  * School-owned devices
  * Lab computers
  * Shared machines
  * **Student/teacher-owned devices (allowed)**
* Once activated, a device stays Phoenix Pro **permanently**
* After the 2-week window, the key expires
* Admins can generate a **new key at any time** for new devices

This model ensures:

* Easy deployment
* Login is optional, no login required on each machine.
* The device now has Phoenix Pro permanently
* School admin may rotate(reissue) keys as needed

## Activating Phoenix Pro Using a Volume License Key (Desktop App)

On any device—lab or student-owned:

1. Open **Phoenix Code Desktop**
2. Go to:
   **Help → Manage Licenses**
3. Enter the Education Volume License Key
4. Click **Activate**

![Activating Phoenix Pro via Help → Manage Licenses in the desktop app](../images/edu/activate-edu-license.png)

### Bulk/scripted deployments {#bulk-deployment}

IT administrators can use the optional Windows, macOS, and Linux scripts to activate Phoenix Pro across managed computers. Activation applies to **every user on each computer** and can run through your device-management system without opening the app or signing in.

<details>
<summary><strong>Download scripts and view deployment instructions</strong></summary>

#### Before you start

- Obtain a current [Education Volume License Key](#requesting-a-volume-license-key).
- Install [Phoenix Code Desktop](../01-Getting%20Started/01-installation.md). These scripts activate desktop devices.
- Run the script as **Administrator** on Windows or **root** on macOS and Linux.
- Allow HTTPS connections to `https://account.phcode.dev` during activation. Phoenix also needs a connection on its first launch to retrieve the device's entitlement.
- Run activation on each final machine **after imaging or cloning**, once it has its own operating-system machine ID.

#### Prepare the license key

Save the volume license key in a **UTF-8 plain-text file** named `licence-key.txt`, with only the key in the file. Supply it through your deployment system's protected files or secret storage, and allow only the deployment administrator or service account to read it.

Place the script and key file in the same deployment folder. Each download below is a complete, standalone script. Your operating system is selected automatically; choose another tab if you are deploying to a different system.

<Tabs groupId="education-deployment-os" queryString="os">

<TabItem value="windows" label="Windows">

#### Windows deployment

<a className="button button--primary margin-bottom--md" href={windowsActivationUrl} download="phcode-licence-activate-win.ps1">Download Windows script</a>

Requires **Windows PowerShell 5.1 or later**. Open **Windows PowerShell as Administrator**, change to your deployment folder, then run:

```powershell
powershell.exe -NoProfile -File .\phcode-licence-activate-win.ps1 -KeyFile .\licence-key.txt
```

If your organization's execution policy requires signed scripts, have the script reviewed and signed through your normal deployment process before running it.

##### Remove the Windows activation

Run as Administrator; no key or internet connection is needed:

```powershell
powershell.exe -NoProfile -File .\phcode-licence-activate-win.ps1 -Remove
```

</TabItem>

<TabItem value="macos" label="macOS">

#### macOS deployment

<a className="button button--primary margin-bottom--md" href={macActivationUrl} download="phcode-licence-activate-mac.sh">Download macOS script</a>

Uses tools included with macOS. Open **Terminal**, change to your deployment folder, then run:

```bash
sudo bash ./phcode-licence-activate-mac.sh --key-file ./licence-key.txt
```

Enter the Mac administrator password when prompted.

##### Remove the macOS activation

No key or internet connection is needed:

```bash
sudo bash ./phcode-licence-activate-mac.sh --remove
```

</TabItem>

<TabItem value="linux" label="Linux">

#### Linux deployment

<a className="button button--primary margin-bottom--md" href={linuxActivationUrl} download="phcode-licence-activate-linux.sh">Download Linux script</a>

Requires **Bash, curl, Python 3, and coreutils** (`sha256sum`). Open a terminal, change to your deployment folder, then run:

```bash
sudo bash ./phcode-licence-activate-linux.sh --key-file ./licence-key.txt
```

##### Remove the Linux activation

No key or internet connection is needed:

```bash
sudo bash ./phcode-licence-activate-linux.sh --remove
```

</TabItem>

</Tabs>

#### Check activation or removal

After activation, the script prints:

```text
Licence activated for all users. Restart Phoenix Code to apply it.
```

Restart Phoenix Code, then open **Help → Manage Licenses** to check that the device license is active. Other users of the same computer can use Phoenix Pro without entering the key or signing in. Remove the temporary key file after successful deployment; the script does not store the volume key in Phoenix's license marker.

The removal switch deletes the **system-wide activation marker**. Restart Phoenix Code afterward. It does not unregister the device on the license server or revoke a user's separate subscription. If a user previously activated through the app, also use **Help → Manage Licenses → Deactivate** for that user to clear their local activation preference. The server can still show the device as licensed after local removal.

#### Unattended deployment and troubleshooting

- Run the command once on each target computer in an elevated deployment context. When your deployment service already runs as root, omit `sudo`.
- Instead of a key file, inject the key as the **`PHCODE_LICENCE_KEY` environment variable** into the elevated script process and omit `--key-file` / `-KeyFile`. This keeps the key out of command-line arguments.
- Exit code **0** means activation or removal completed. A **nonzero exit code** means deployment failed; retain the error text in your deployment logs.
- For a rejected key, check its expiry and generate a new key in the administrator account if necessary. Contact support for device-limit errors.
- For connection errors, check access to `account.phcode.dev` and rerun. The server may have registered the device before a response was lost. Subsequent runs use the same device identity.
- If the server registered the device but the local write failed, resolve the permissions or disk error and rerun with a valid key.
- Copying a preference file or the local marker alone does **not** activate a new computer. Each computer must be registered with the license service.

</details>

## Limitations

### Students without school email and no school onboarding

If a student does not have a school-provided email **and the school is not onboarded**, we currently cannot issue individual student educational licenses.

If you have a school-provided email but Phoenix Code does not recognize your school's domain, you can [request that we add the domain](#to-onboard-your-school-domain) on behalf of your school. Once approved, everyone using that school email domain receives Phoenix Pro upon login.

### Volume licenses must be requested by authorized school representatives

Students cannot request volume licenses directly without school/teacher approval.

## Summary of Support Email Subjects

| Purpose                        | Subject Format                                         |
| ------------------------------ | ------------------------------------------------------ |
| Onboarding a school domain     | `[education support] Request to onboard <School Name>` |
| Requesting volume license      | `[educational license request for <School Name>]`      |
| Student account/license issues | `[student license] <subject>`                          |
| Other educational support      | `[education support] <subject>`                        |

Use correct subjects for faster handling.

## FAQ

### **Can students use the volume license on their personal laptops?**

Yes. Schools may distribute the Education Volume License Key to activate student-owned devices.

### **Do device activations remain permanent?**

Yes. Even after the license key expires, previously activated devices remain Phoenix Pro.

### **Can we issue new volume license keys whenever needed?**

Yes. The admin can generate new 2-week activation keys anytime.

### **Can teachers use Phoenix Pro for personal/professional work?**

Yes — as long as they use their school email.

### **Is Phoenix Pro free for commercial educational projects?**

Yes. Students and teachers may use Phoenix Pro for any purpose.

### **Can we automate Phoenix Pro activation across managed devices?**

Yes. IT administrators can use the Windows, macOS, and Linux scripts for unattended, system-wide activation. See the [bulk/scripted deployment section](#bulk-deployment) for downloads, requirements, and activation or removal commands.

## Need Help?

Support options:

* Discussions: [https://github.com/orgs/phcode-dev/discussions/new/choose](https://github.com/orgs/phcode-dev/discussions/new/choose)
* Email: **[support@core.ai](mailto:support@core.ai)**

We are committed to supporting educators and institutions worldwide.
