---
title: Preview Angular, Astro or another local server
sidebar_label: Custom Live Preview Server
slug: "/Features/Live Preview/live-preview-settings"
description: Run an Angular or Astro project in Phoenix Code, connect Live Preview to its local server and see your changes when you save a file.
image: /tutorials/media/server-result.png
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import angular from '@site/src/data/preview-angular-video.json';
import astro from '@site/src/data/connect-dev-server-video.json';
import TutorialIcon from '@site/src/components/TutorialIcon';

If your site already opens at an address like `http://localhost:4200/`, [connect Live Preview to that address](#configuring-your-server). You can then edit the code and see the running site side by side.

For a plain [HTML page](/docs/Features/Live%20Preview), you can leave the built-in preview on. For PHP, see [PHP Live Preview setup](/docs/Features/Live%20Preview/php-live-preview).

## Start your project {#start-your-project}

Use the **Phoenix Pro** or **Community (free)** desktop app on Windows, macOS or Linux. The examples use an existing project that you trust and that uses npm. Check that you have [Node.js and npm](/docs/tutorials/install-node-js#check).

1. Choose **File → Open Folder…**. [Open the folder](/docs/quick-start-project#open-folder) that contains `package.json`. You should see that file in the sidebar.
2. Choose **View → Terminal**. If you just downloaded the project, follow its setup instructions first. For an npm project this often means typing `npm install`, pressing **Enter** (**Return** on Mac) and waiting for the terminal to accept another command.
3. Look under `scripts` in `package.json`. Find the matching row below, type the command in the **Run** column and press **Enter**. If yours differs, use the start command in your project’s instructions.

   | Project | Look under `scripts` in `package.json` | Run | Example address |
   | --- | --- | --- | --- |
   | [Angular](https://angular.dev/tools/cli/serve) | `"start": "ng serve"` | `npm start` | `http://localhost:4200/` |
   | [Astro](https://docs.astro.build/en/develop-and-build/) | `"dev": "astro dev"` | `npm run dev` | `http://localhost:4321/` |

4. Find the **Local** address in the output. Open it in your browser first. You should see the site. Copy the complete address from the address bar, including the number after the colon. Yours may differ from the examples.
5. Keep the server running. In Phoenix Code, open a file that contains text you recognize on the page, such as `src/app/app.html` in Angular or `src/pages/index.astro` in Astro.

## Open Live Preview Settings {#accessing-live-preview-settings}

Choose **File → Live Preview Settings**. If you already see the preview, you can also move the pointer over the preview toolbar and click the gear.

![Live Preview Settings near the bottom of the File menu](../images/livePreview/settings-menu.png)

## Connect the server to Live Preview {#configuring-your-server}

1. Check **Use Custom Development Server for This Project**. Paste the address you tested into the box just below it.
2. Leave **Serving Folder in Project** at `/` if the project folder is the root of your site. If the server only serves a subfolder, enter that folder’s path, such as `www/`.
3. Leave **Server Framework** at **Custom** for Angular or Astro. For a Docusaurus site, select **Docusaurus**.
4. Check **Server supports hot reload** if the server updates the browser when you save a change. The Angular and Astro examples both do this. If you leave it unchecked, Phoenix Code reloads the whole page on save.
5. Click **Done**. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. Check that the preview matches the browser.

[![Live Preview Settings with the Astro address, a slash for the project root, Custom and hot reload checked.](/tutorials/media/server-settings.png)](pathname:///tutorials/media/server-settings.png)

## Check that saving updates the page {#hot-reloading}

Change a word or number in the open file. Click <TutorialIcon name="save" label="Save File" /> beside the editor and watch for the same change in Live Preview. Each recording starts with the server running and its address copied.

### Preview an Angular component {#angular}

In this Angular project, opening `app.html` alone shows the words without the component’s styles. After connecting to the server, the card has an orange border. Change the meeting time from **8** to **9** and save.

<RecordedVideo video={angular} showWatchLink />

[![The saved Angular template and the styled Trail board card both show a meeting at 9.](/tutorials/media/angular-result.png)](pathname:///tutorials/media/angular-result.png)

### Preview an Astro page {#astro}

In this Astro project, `index.astro` shows **Nothing to preview!** before the server is connected. Once the page appears, change the meeting time from **9** to **10** and save.

<RecordedVideo video={astro} showWatchLink />

[![The custom server banner shows localhost on port 4321. The Astro source and the preview both show the meeting at 10.](/tutorials/media/server-result.png)](pathname:///tutorials/media/server-result.png)

## Need help?

- **Nothing to preview!** Open a source file in the project. Check that you opened the right folder and that **Use Custom Development Server for This Project** is still checked.
- **The address won’t open in the browser.** Check the terminal for an error or a different address. If you stopped the server, start it again. [Check your Node.js installation](/docs/tutorials/install-node-js#help) if the terminal doesn’t recognize npm.
- **The browser updates but the preview stays the same.** Check the address, save the file and click the circular reload arrow in Live Preview. If your server needs a full page refresh, clear **Server supports hot reload** and click **Done**.
- **Back to ordinary HTML?** Clear **Use Custom Development Server for This Project** and click **Done**. Open your HTML file. To stop a server running in the foreground, click its terminal and press **Ctrl+C**.
