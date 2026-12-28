---
title: Add video and audio to an HTML page
slug: /tutorials/add-video-and-audio
description: Add an MP4 video and an MP3 player to your website in Phoenix Pro or Community. Try the sample files in Live Preview and fix a player stuck at 0:00.
image: /tutorials/media/lake-html-result.png
toc_max_heading_level: 2
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import TutorialIcon from '@site/src/components/TutorialIcon';
import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import players from '@site/src/data/lake-media-videos.json';

Give visitors two **Play** buttons, one for a sunset video and one for a chime track. In **Phoenix Pro**, add the players visually in Design Mode. In **Community (free)**, paste two lines into `index.html`.

Using your own page? Put your files in a folder named `media` beside `index.html`, then [add the players](#add-players) below any heading. Replace the sample filenames with your own, including the extensions.

## 1. Open the practice page

1. [Download Lake session](pathname:///tutorials/lake-session.zip). On Windows, right-click the ZIP and choose **Extract All**. On macOS, double-click it in Finder. On Linux, open it in your archive manager and choose **Extract**.
2. In Phoenix Code, choose **File → Open Folder…** and select the `lake-session` folder that contains `index.html`, `styles.css` and `media`. If you see another `lake-session` folder inside, open that one. In the web app, use Chrome or Edge to [open a folder on your computer](/docs/quick-start-project#open-folder).
3. Expand **media** on the left. You should see `sunset.mp4` and `chimes.mp3`. Click **index.html** to work on the page.
4. If Live Preview is closed, click the <TutorialIcon name="preview" label="lightning bolt" /> on the right. If asked, choose **Trust & Execute Preview** for this practice project. Only do this for projects you trust.

Look for **Watch the sunset** and **Listen to the chimes**. The players will go directly below these headings.

[![Lake session before editing. The expanded media folder contains chimes.mp3 and sunset.mp4. Live Preview shows the two headings without players.](/tutorials/media/lake-session-start.png)](pathname:///tutorials/media/lake-session-start.png)

## 2. Add the players {#add-players}

<Tabs groupId="tutorial-edition" queryString="edition" defaultValue="pro">
<TabItem value="pro" label="Phoenix Pro">

In Live Preview, click the <TutorialIcon name="expand" label="maximize icon" /> to enter **Design Mode**. If the <TutorialIcon name="pen" label="pen" /> in the preview toolbar is gray, click it. The <TutorialIcon name="pen" active label="orange pen" /> means **Edit Mode** is on.

### Add an MP4 video {#pro-video}

1. Click **Watch the sunset** once. On the blue toolbar, click the <TutorialIcon name="insert" label="plus button" /> and choose **After**.
2. Search for `video` and click **Video**, the row with a play triangle. An empty player appears below the heading.

   [![Insert Element with After selected and the Video result below the Create row.](/tutorials/media/lake-video-pro-insert.png)](pathname:///tutorials/media/lake-video-pro-insert.png)

3. Click **video** on the blue toolbar to open **Element Properties**. Click the <TutorialIcon name="add" label="plus button" /> beside **Attributes**.
4. Type `src` in the new left box, press **Tab**, type `media/sunset.mp4` in the right box and press **Enter**. Leave `controls` in place so visitors can play and pause the video.

   [![The sunset appears above Element Properties. The new src row reads media/sunset.mp4 and the player shows a six-second duration.](/tutorials/media/lake-video-pro-source.png)](pathname:///tutorials/media/lake-video-pro-source.png)

5. Click the <TutorialIcon name="close" label="close button" /> in **Element Properties**, then the <TutorialIcon name="save" label="Save File icon" /> to the left of the preview. Click the orange pen to turn off Edit Mode and press **Play**. The sailboat moves across the lake.

<RecordedVideo video={players.video} preload="none" showWatchLink />

### Add an MP3 audio player {#pro-audio}

1. If the <TutorialIcon name="pen" label="pen" /> is gray, click it to turn on **Edit Mode**. Click **Listen to the chimes**, then click the <TutorialIcon name="insert" label="plus button" /> and choose **After**.
2. Search for `audio` and click **Audio**, the row with a speaker icon.

   [![The Audio result in Insert Element, with After selected for Listen to the chimes.](/tutorials/media/lake-audio-pro-insert.png)](pathname:///tutorials/media/lake-audio-pro-insert.png)

3. Click **audio** on the blue toolbar. Click the <TutorialIcon name="add" label="plus button" /> beside **Attributes**. Type `src`, press **Tab**, type `media/chimes.mp3` and press **Enter**.

   [![Element Properties shows controls and src set to media/chimes.mp3 above the audio player.](/tutorials/media/lake-audio-pro-source.png)](pathname:///tutorials/media/lake-audio-pro-source.png)

4. Close **Element Properties**, click <TutorialIcon name="save" label="Save File" /> and turn off Edit Mode. Press **Play** under **Listen to the chimes**.

<RecordedVideo video={players.audio} preload="none" showWatchLink />

</TabItem>
<TabItem value="community" label="Community (free)">

### Add the video and audio tags in HTML {#community-players}

Keep `index.html` and Live Preview side by side. If the preview fills the editor, click the <TutorialIcon name="restore" label="restore icon" />. In the preview toolbar, click the <TutorialIcon name="modes" label="arrow beside the pen" /> and choose **Preview Mode**.

1. Find `<h2>Watch the sunset</h2>`. Click just after `</h2>`, press **Enter** and paste this line.

   ```html
   <video controls src="media/sunset.mp4"></video>
   ```

2. Find `<h2>Listen to the chimes</h2>`. Click just after its closing `</h2>`, press **Enter** and paste this line.

   ```html
   <audio controls src="media/chimes.mp3"></audio>
   ```

3. Click the <TutorialIcon name="save" label="Save File icon" /> to the left of the editor. Press **Play** on each player in Live Preview.

The `src` value tells the browser where to find the file relative to `index.html`. The `controls` attribute adds the playback buttons.

[![The video line follows the first h2 and the audio line follows the second. Both players in Live Preview show a six-second duration.](/tutorials/media/lake-html-result.png)](pathname:///tutorials/media/lake-html-result.png)

<RecordedVideo video={players.community} preload="none" showWatchLink />

</TabItem>
</Tabs>

## 3. Check playback

Both players should show a duration of **0:06**. The sunset video is silent. Start the second player to hear the chimes while you watch.

When you [share the website](/docs/tutorials/share-website), include the `media` folder alongside `index.html`. For your own clips with speech, [add video captions](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video#accessibility) or [provide a transcript for audio](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/audio#accessibility).

## Need help?

### Why does the player stay at 0:00?

A player at **0:00 / 0:06** is ready. If the duration is missing, check that `src` includes the folder, exact filename and extension. For example, `media/sunset.mp4` looks inside the `media` folder next to `index.html`. [Open the file itself in Phoenix Code](/docs/Features/video-audio-preview) to check that it plays, then return to `index.html`.

### Why does Play select the player?

Choose **Preview Mode** from the <TutorialIcon name="modes" label="arrow beside the pen" /> in Live Preview. In Design Mode, click the orange pen to stop editing.

### How do I link to a video without putting a player on the page?

In `index.html`, put this link where you want visitors to see **Watch the sunset**. Clicking it opens the file directly.

```html
<a href="media/sunset.mp4">Watch the sunset</a>
```
