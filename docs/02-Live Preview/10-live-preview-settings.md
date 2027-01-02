---
title: Live Preview with React, Vite, Angular or Astro
sidebar_label: Custom Live Preview Server
slug: "/Features/Live Preview/live-preview-settings"
description: Run a React app with Vite in Phoenix Code, connect Live Preview to the local server and see your edits on save. Includes Angular and Astro examples.
image: /tutorials/media/react-vite-result.png
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import clips from '@site/src/data/react-vite-videos.json';
import angular from '@site/src/data/preview-angular-video.json';
import astro from '@site/src/data/connect-dev-server-video.json';
import TutorialIcon from '@site/src/components/TutorialIcon';
import OperatingSystemTabs from '@site/src/components/OperatingSystemTabs';
import TabItem from '@theme/TabItem';

To preview a React app that uses Vite, run `npm run dev` in the Phoenix Code terminal. Vite starts the app on your computer. Copy its **Local** address into **File → Live Preview Settings** to see the app beside your code.

Already running a server? [Open Live Preview Settings](#accessing-live-preview-settings). For a plain [HTML page](/docs/Features/Live%20Preview), leave the built-in preview on. For PHP, see [PHP Live Preview setup](/docs/Features/Live%20Preview/php-live-preview).

## Start your project {#start-your-project}

Use the **Phoenix Pro** or **Community (free)** desktop app on Windows, macOS or Linux. [Install Node.js LTS and check npm](/docs/tutorials/install-node-js) first. The examples use npm, the tool that downloads the packages your project needs.

Already have a React, Angular or Astro project? [Skip the practice download](#run-server).

### Try the React and Vite practice project {#react}

[Download Trail Club (ZIP)](pathname:///tutorials/trail-club.zip). Find `trail-club.zip` in **Downloads**. You’ll change the meeting time on a card for a Saturday walk.

<OperatingSystemTabs groupId="tutorial-os" queryString="os">
<TabItem value="windows" label="Windows">

In File Explorer, right-click the ZIP and choose **Extract All… → Extract**. In Phoenix Code, choose **File → Open Folder…**, select `trail-club` and click **Select Folder**.

</TabItem>
<TabItem value="macos" label="macOS">

In Finder, double-click the ZIP. In Phoenix Code, choose **File → Open Folder…**, select the extracted `trail-club` folder and click **Open**.

</TabItem>
<TabItem value="linux" label="Linux">

In your file manager, right-click the ZIP and choose **Extract Here** or **Extract**. In Phoenix Code, choose **File → Open Folder…**, select `trail-club` and click **Select** or **Open**.

</TabItem>
</OperatingSystemTabs>

Under **Files**, you should see `package.json`, `index.html` and the `src` folder together. If you see only another `trail-club` folder, open that one instead. Expand **src** and click **App.jsx**. Look for `<h1>Meet at 9</h1>`.

### Run the development server {#run-server}

1. Open the [project folder](/docs/quick-start-project#open-folder) that contains `package.json` if it isn’t already open. Only run commands in projects you trust.
2. Choose **View → Terminal**. For a new copy of Trail Club, type the command below and press **Enter** (**Return** on Mac). It needs an internet connection. For another project, follow its setup instructions.

   ```sh
   npm install
   ```

3. Wait until you can type at the prompt again. In the video it says `trail-club ---
title: Live Preview with React, Vite, Angular or Astro
sidebar_label: Custom Live Preview Server
slug: "/Features/Live Preview/live-preview-settings"
description: Run a React app with Vite in Phoenix Code, connect Live Preview to the local server and see your edits on save. Includes Angular and Astro examples.
image: /tutorials/media/react-vite-result.png
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import react from '@site/src/data/react-vite-videos.json';
import angular from '@site/src/data/preview-angular-video.json';
import astro from '@site/src/data/connect-dev-server-video.json';
import TutorialIcon from '@site/src/components/TutorialIcon';
import OperatingSystemTabs from '@site/src/components/OperatingSystemTabs';
import TabItem from '@theme/TabItem';

To preview a React app that uses Vite, run `npm run dev` in the Phoenix Code terminal. Vite starts the app on your computer. Copy its **Local** address into **File → Live Preview Settings** to see the app beside your code.

Already running a server? [Open Live Preview Settings](#accessing-live-preview-settings). For a plain [HTML page](/docs/Features/Live%20Preview), leave the built-in preview on. For PHP, see [PHP Live Preview setup](/docs/Features/Live%20Preview/php-live-preview).

## Start your project {#start-your-project}

Use the **Phoenix Pro** or **Community (free)** desktop app on Windows, macOS or Linux. [Install Node.js LTS and check npm](/docs/tutorials/install-node-js) first. The examples use npm, the tool that downloads the packages your project needs.

Already have a React, Angular or Astro project? [Skip the practice download](#run-server).

### Try the React and Vite practice project {#react}

[Download Trail Club (ZIP)](pathname:///tutorials/trail-club.zip). Find `trail-club.zip` in **Downloads**. You’ll change the meeting time on a card for a Saturday walk.

<OperatingSystemTabs groupId="tutorial-os" queryString="os">
<TabItem value="windows" label="Windows">

In File Explorer, right-click the ZIP and choose **Extract All… → Extract**. In Phoenix Code, choose **File → Open Folder…**, select `trail-club` and click **Select Folder**.

</TabItem>
<TabItem value="macos" label="macOS">

In Finder, double-click the ZIP. In Phoenix Code, choose **File → Open Folder…**, select the extracted `trail-club` folder and click **Open**.

</TabItem>
<TabItem value="linux" label="Linux">

In your file manager, right-click the ZIP and choose **Extract Here** or **Extract**. In Phoenix Code, choose **File → Open Folder…**, select `trail-club` and click **Select** or **Open**.

</TabItem>
</OperatingSystemTabs>

Under **Files**, you should see `package.json`, `index.html` and the `src` folder together. If you see only another `trail-club` folder, open that one instead. Expand **src** and click **App.jsx**. Look for `<h1>Meet at 9</h1>`.

### Run the development server {#run-server}

1. Open the [project folder](/docs/quick-start-project#open-folder) that contains `package.json` if it isn’t already open. Only run commands in projects you trust.
2. Choose **View → Terminal**. For a new copy of Trail Club, type the command below and press **Enter** (**Return** on Mac). It needs an internet connection. For another project, follow its setup instructions.

   ```sh
   npm install
   ```

. To start Vite in Trail Club, type this command and press **Enter**.

   ```sh
   npm run dev
   ```

   For another project, check `scripts` in `package.json` and use the matching command. Follow the project’s instructions if they differ.

   | Project | Look for | Run | Example address |
   | --- | --- | --- | --- |
   | [React with Vite](https://vite.dev/guide/) | `"dev": "vite"` | `npm run dev` | `http://localhost:5173/` |
   | [Angular](https://angular.dev/tools/cli/serve) | `"start": "ng serve"` | `npm start` | `http://localhost:4200/` |
   | [Astro](https://docs.astro.build/en/develop-and-build/) | `"dev": "astro dev"` | `npm run dev` | `http://localhost:4321/` |

4. Find **Local** in the terminal. Drag across the whole address starting with `http`, right-click the selection (Control-click on Mac) and choose **Copy**. Use the number you see. If [Vite finds the port busy](https://vite.dev/config/server-options.html#server-port), it tries the next one.
5. Paste the address into your browser’s address bar and press **Enter**. For Trail Club you should see **Meet at 9** above green hills. Return to Phoenix Code and leave Vite running. Click **−** at the top right of the terminal to hide the panel.

[![The Phoenix Code terminal shows the Local address http://localhost:5173/ under Vite. App.jsx and package.json are in the Files panel.](/tutorials/media/react-vite-local.png)](pathname:///tutorials/media/react-vite-local.png)

### Part 1 of 2 · Start Vite and copy the address {#start-vite}

<RecordedVideo video={clips.start} showWatchLink />

[Watch part 2 to connect Live Preview and edit the heading](#react-preview).

## Open Live Preview Settings {#accessing-live-preview-settings}

Open the file you want to edit. In Trail Club, click **src → App.jsx**. For Angular, try `src/app/app.html`. For Astro, try `src/pages/index.astro`.

Choose **File → Live Preview Settings**. If you already see the preview, you can also move the pointer over the preview toolbar and click the gear.

![Live Preview Settings near the bottom of the File menu](../images/livePreview/settings-menu.png)

## Connect the server to Live Preview {#configuring-your-server}

1. Check **Use Custom Development Server for This Project**. Paste the address you tested into the box just below it. Use **Ctrl+V** on Windows or Linux, or **Cmd+V** on Mac.
2. Leave **Serving Folder in Project** at `/` if the project folder is the root of your site. If the server only serves a subfolder, enter that folder’s path, such as `www/`.
3. Leave **Server Framework** at **Custom** for Vite, Angular or Astro. For a Docusaurus site, select **Docusaurus**.
4. Check **Server supports hot reload** if the server updates the browser when you save a change. All three examples do this. If you leave it unchecked, Phoenix Code reloads the whole page on save.
5. Click **Done**. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> at the top right. Check that the preview matches the browser.

[![Live Preview Settings with the Vite address, a slash under Serving Folder in Project, Custom and Server supports hot reload checked.](/tutorials/media/react-vite-settings.png)](pathname:///tutorials/media/react-vite-settings.png)

## Check that saving updates the page {#hot-reloading}

Change a word or number in the open file. Click <TutorialIcon name="save" label="Save File" /> beside the editor and watch for the same change in Live Preview. The examples below start with the server running and its address copied.

### Part 2 of 2 · Preview React and save a change {#react-preview}

With Live Preview connected, find **Meet at 9** above the hills. In `src/App.jsx`, double-click the `9` in `<h1>Meet at 9</h1>`, type `10` and click **Save File**. The card on the right should now say **Meet at 10**.

<RecordedVideo video={clips.preview} preload="none" showWatchLink />

[![App.jsx has Meet at 10 on line 5. The Trail Club card beside the code shows the new time.](/tutorials/media/react-vite-result.png)](pathname:///tutorials/media/react-vite-result.png)

### Preview an Angular component {#angular}

In this Angular project, opening `app.html` alone shows the words without the component’s styles. After connecting to the server, the card has an orange border. Change the meeting time from **8** to **9** and save.

<RecordedVideo video={angular} showWatchLink />

[![The saved Angular template and the styled Trail board card both show a meeting at 9.](/tutorials/media/angular-result.png)](pathname:///tutorials/media/angular-result.png)

### Preview an Astro page {#astro}

[![Live Preview Settings with the Astro address, a slash for the project root, Custom and hot reload checked.](/tutorials/media/server-settings.png)](pathname:///tutorials/media/server-settings.png)

In this Astro project, `index.astro` shows **Nothing to preview!** before the server is connected. Once the page appears, change the meeting time from **9** to **10** and save.

<RecordedVideo video={astro} showWatchLink />

[![The custom server banner shows localhost on port 4321. The Astro source and the preview both show the meeting at 10.](/tutorials/media/server-result.png)](pathname:///tutorials/media/server-result.png)

## Need help?

- **npm can’t find package.json (ENOENT).** Check the open folder under **Files**. In Trail Club, `package.json` and `src` should be side by side. Choose **File → Open Folder…** again, then open a new terminal in that project and retry the command.
- **Windows says npm.ps1 cannot be loaded.** [Switch the terminal to Command Prompt](/docs/tutorials/install-node-js#powershell) and try again.
- **Vite asks for a newer Node.js version.** [Install the current LTS release](/docs/tutorials/install-node-js#install), quit Phoenix Code, reopen it and try the command again.
- **Nothing to preview!** Open a source file in the project. Check that you opened the right folder and that **Use Custom Development Server for This Project** is still checked.
- **The address won’t open in the browser.** Check the terminal for an error or a different address. If you stopped the server, start it again. [Check your Node.js installation](/docs/tutorials/install-node-js#help) if the terminal doesn’t recognize npm.
- **The browser updates but the preview stays the same.** Check the address, save the file and click the circular reload arrow in Live Preview. If your server needs a full page refresh, clear **Server supports hot reload** and click **Done**.
- **Finished for today?** Choose **View → Terminal**, click inside the running terminal and press **Ctrl+C** to stop the server. Next time, run the start command again. If the **Local** address changes, update it in Live Preview Settings.
- **Back to ordinary HTML?** Clear **Use Custom Development Server for This Project** and click **Done**. Open your HTML file.
