---
slug: combine-photos-into-one-pdf
title: How to Combine Multiple Photos into One PDF on Any Device
description: "Turn several JPG photos into a single PDF on Windows, Mac, iPhone or Android – with built-in tools or a free browser converter. Step-by-step guide."
date: 2026-12-15
authors:
  - key: charly
    name: Charly Abraham
tags: [Tools, PDF]
image: /tutorials/media/jpg-page-order.jpg
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import clips from '@site/src/data/document-photo-videos.json';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

If an upload form asks for one PDF and you have several JPG photos, give each photo its own page. In this example, the workshop registration sheet goes first and the materials list goes second. You can do this on a phone or computer without an account.

<!-- truncate -->

## How to combine multiple JPGs into one PDF {#put-the-photos-in-reading-order}

1. Open the [free JPG to PDF converter](https://phcode.dev/tools/jpg-to-pdf.html). Select **Choose JPG files** and pick your photos. If your picker only lets you choose one, use **Add more photos** for the next one. To practice without personal files, select **Try an example** instead. You’ll see two sample pictures in place of the workshop sheets.

   On Android, you can tap two thumbnails and choose **Add (2)**. If Chrome can’t open a photo from the gallery, use **Files**, as shown in the video. In the photo picker, tap **More options (⋮) → Browse**. Press and hold the first JPG, tap the second, then tap **Select**.

   On iPhone, tap **Photo Library** for JPGs in Photos. For JPGs saved in **Files**, tap **Choose Files → Browse** and open the folder that holds them. Tap each JPG so it has a blue checkmark, then tap **Open**. Check that both filenames appear under **Your pages**. If one is missing, tap **Add more photos** and choose that JPG.

2. Under **Your pages**, wait for **Ready for PDF**. Press and hold the thumbnail you want first on a phone, or click and hold it on a computer. Drag it above the other photo and release. In our example, the registration sheet should now say **Page 1**. If your phone shows a number for the filename, use the thumbnail to identify the photo. You can also use **Move up** or **Move down** beside a photo.

   <figure className="margin-horiz--none">
     <a href="/tutorials/media/jpg-pdf-move-page.png"><img src="/tutorials/media/jpg-pdf-move-page.png" width="1008" height="700" loading="lazy" style={{height: 'auto', maxWidth: '100%'}} alt="After the drop, the JPG to PDF list shows registration.jpg as page 1 and materials.jpg as page 2." /></a>
     <figcaption>After you release the preview, check the page number beside each filename.</figcaption>
   </figure>

3. For a PDF people will read on screen, leave **Page settings** at **Fit to image**. For printing, open **Page settings** and choose **A4** or **US Letter**. **Automatic** orientation gives wide photos a landscape page and tall photos a portrait page. Choose a margin if you want white space around each photo.
4. Select **Create PDF**, then **Download PDF**. Open the PDF and turn to the last page. In this example, page 1 should say “Workshop registration” and page 2 should say “Materials list.”

   On iPhone, Safari may open the PDF in a preview. Swipe up to see the second page. To keep a copy, tap **More (···) → Share** or the **Share** button (a square with an upward arrow). Swipe up on the share sheet if **Save to Files** is below the visible actions. Tap **Save to Files**, choose a folder, then tap **Save**. You can find the PDF in that folder in **Files**. [Apple’s guide to saving a PDF in Safari](https://support.apple.com/guide/iphone/download-a-pdf-ipha9ed5131c/26/ios/26)

If a photo is missing from the picker, check the file type. An iPhone may save a photo as HEIC. Convert it to a JPEG, download that copy and select it along with your other pictures. [HEIC to JPG converter](https://phcode.dev/tools/heic-to-jpg.html)

### Watch the steps on your device {#page-order-video}

<Tabs groupId="jpg-pdf-video-device" queryString="device" defaultValue="android">
<TabItem value="android" label="Android">

Recorded in Chrome on an Android 15 emulator.

<div style={{width: 'min(100%, 22rem, 38svh)', marginInline: 'auto'}}>
  <RecordedVideo video={clips.android} showWatchLink />
</div>

</TabItem>
<TabItem value="iphone" label="iPhone">

Both JPGs are already in **Your pages**. Safari on the iPhone simulator shows a local copy of the converter. On your phone, open [JPG to PDF](https://phcode.dev/tools/jpg-to-pdf.html).

<div style={{width: 'min(100%, 22rem, 38svh)', marginInline: 'auto'}}>
  <RecordedVideo video={clips.iphone} showWatchLink />
</div>

<details>
  <summary>See both photos selected in the iPhone Files picker</summary>
  <a href="/tutorials/media/jpg-to-pdf-iphone-files.png"><img src="/tutorials/media/jpg-to-pdf-iphone-files.png" width="1206" height="2622" loading="lazy" style={{display: 'block', width: 'min(100%, 21rem)', height: 'auto', margin: '1rem auto'}} alt="In the Workshop folder, materials and registration each have a blue checkmark. Open is in the upper right." /></a>
</details>

</TabItem>
<TabItem value="computer" label="Computer">

<RecordedVideo video={clips.order} showWatchLink />

</TabItem>
</Tabs>

## Use the tools on your device

| Device | Steps |
| --- | --- |
| Windows 10 or 11 | In File Explorer, select the JPG files and right-click. Choose **Print** if available, sometimes under **Show more options**. Select **Microsoft Print to PDF**, choose a full-page layout, inspect the preview and print to a file. If a photo is cropped, clear **Fit picture to frame**. |
| Mac | Open the photos together in one Preview window. Choose **View → Thumbnails**, arrange the thumbnails and select all the ones you want. Choose **File → Print**, confirm the preview includes all pages, then choose **PDF → Save as PDF**. For a quick copy, select the photos in Finder and choose **Quick Actions → Create PDF** from the right-click menu. |
| iPhone or iPad | In Photos, select the pictures and tap **Share → Save to Files**. In Files, open the folder you chose, tap **More (···) → Select**, select the pictures, then tap **More → Create PDF**. Open the new PDF in the same folder and check the page order. |
| Android | For one picture in a photo viewer that offers **Print**, open the photo, choose **Print**, select **Save as PDF** from the printer list and choose a folder. Use the browser steps to combine several pictures if the viewer prints one photo at a time. |

## Check the finished PDF

- **Some photos won’t load.** The converter accepts up to 100 JPGs, 50 MB per file and 200 MB in total. Each photo can be up to 24 megapixels, with a total of 240 megapixels. The finished PDF can be up to 128 MB. For a large batch, try fewer photos at a time if the recipient accepts separate PDFs.
- **Two photos share a page.** Choose a one-photo-per-page layout in the print dialog, or use the browser converter.
- **The text is blurry.** Zoom in on the original photo. If a date or signature is already hard to read, retake that page in even light and replace it before rebuilding the PDF.
- **A page is sideways.** The converter follows the rotation recorded by the camera. If the preview is still sideways, rotate a copy in your photo editor and add it again.
- **You can see the words but can’t search them.** The PDF contains pictures of the pages. Use a scanner or tool with optical character recognition (OCR) if the recipient needs searchable text.
- **The file is too large to upload.** [Compress the PDF or resize the largest photo](/blog/prepare-documents-for-online-applications#if-the-pdf-exceeds-the-upload-limit). Check the new file size and zoom in on the smallest text.

For a passport scan or bank statement, [check where the converter processes your files](/blog/are-online-pdf-converters-safe) before choosing a service.
