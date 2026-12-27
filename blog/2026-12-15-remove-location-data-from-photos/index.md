---
slug: remove-location-data-from-photos
title_meta: How to remove GPS location data from photos before sharing
title: What Your Photos Reveal and How to Remove Location Data Before Sharing
description: "Remove GPS location data from photos on iPhone, Android, Windows or Mac. Check the EXIF metadata in the exact JPG you plan to share."
date: 2026-12-15
authors:
  - key: charly
    name: Charly Abraham
tags: [Tools, Photography]
image: /tutorials/media/jpg-remove-gps.jpg
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import clips from '@site/src/data/document-photo-videos.json';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

A close-up of a worksheet might reveal where you took it even if the picture shows nothing beyond the paper. A camera can write latitude and longitude into the JPEG when it saves the image. To share the picture without those coordinates, make a copy and inspect the file you are about to send.

<!-- truncate -->

## What does EXIF data show? {#what-can-someone-read-from-a-jpg}

EXIF is information a camera stores alongside the pixels. Depending on your camera settings, it can include the capture time, phone or camera model, orientation and GPS coordinates. A map in a photo library can also come from the library’s own estimate. That distinction matters when you export the original file. [How Google Photos handles photo locations](https://support.google.com/photos/answer/6153599)

An email attachment or a link to the original JPEG can give the recipient that same file, including its tags. Check the copy you plan to share, especially for pictures taken at home or at school.

## How to remove GPS from a photo {#remove-the-location-from-a-sharing-copy}

<Tabs groupId="photo-gps-device" queryString="device" defaultValue="iphone">
<TabItem value="iphone" label="iPhone">

<div className="row">
<div className="col col--6">

**Share a copy without the location.** These steps also work on iPad. The original in Photos keeps its location.

1. Open the photo in **Photos**. Tap **Share** (the square with an up arrow).
2. Tap **Options** near the top. Slide **Location** to the left to turn it off, then tap the **checkmark** or **Done**.
3. Look for **Location Not Included** under the photo count.
4. Pick an app to share with. To keep a copy as shown here, swipe up, tap **Save to Files**, choose a folder and tap **Save**.

Check **Location** each time you [share the original](https://support.apple.com/guide/iphone/share-photos-and-videos-iphf28f17237/ios).

To see where a picture was taken, swipe up on it in **Photos**. To remove the location in your library, open **More (···)**, choose **Adjust Info** if shown, then **Adjust Location → No Location**. [Apple’s photo location instructions](https://support.apple.com/guide/personal-safety/ips0d7a5df82/web)

</div>
<div className="col col--6">
<div style={{width: 'min(100%, 21rem, 35svh)', marginInline: 'auto'}}>
  <RecordedVideo video={clips.gpsIphone} showWatchLink />
</div>
</div>
</div>

</TabItem>
<TabItem value="android" label="Android">

<div className="row">
<div className="col col--6">

**Check your gallery’s sharing options.** If there’s a switch to leave the location out of the photo, use it. [Google Photos](https://support.google.com/photos/answer/6153599?hl=en&co=GENIE.Platform%3DAndroid) can remove a location you added or one it estimated. It can’t remove coordinates saved by your camera.

If there’s no location switch and a smaller JPG works for you, make a copy.

1. Open [Image Resizer](https://phcode.dev/tools/image-resizer.html) in Chrome and tap **Choose images**.
2. Select your JPG. To use Files as shown here, tap **More options (⋮) → Browse**, then tap the photo.
3. Keep **Fit whole image** selected and the height on **Auto**. Choose a smaller **Width (px)**. We used 1,200 for a 1,400-pixel photo.
4. Hide the keyboard with the down arrow if needed. Tap **Resize images**, then **Download image**.
5. Tap **Open** to check the small print. Share the copy from **Downloads**. It may have the same name as the original.

</div>
<div className="col col--6">
<div style={{width: 'min(100%, 21rem, 35svh)', marginInline: 'auto'}}>
  <RecordedVideo video={clips.gpsAndroid} showWatchLink />
</div>
</div>
</div>

</TabItem>
</Tabs>

The original workshop photo contained GPS coordinates. We [checked both saved copies with ExifTool](#verify-the-exact-jpeg-you-will-send) and found none in either file. The iPhone copy still had the camera make, author and date taken. You can [remove those details too](#remove-other-metadata-from-a-jpg-before-sharing).

### On a computer

**Mac.** In Photos, select the picture and choose **Image → Location → Hide Location**. When exporting a JPEG through **File → Export → Export Photos**, leave **Location Information** unchecked if offered. Open the exported JPEG in Preview and check **Tools → Show Location Info**. If the command is gray, Preview found no location. [Apple’s photo location guide](https://support.apple.com/guide/personal-safety/ips0d7a5df82/web) · [Check a photo in Preview](https://support.apple.com/guide/preview/prvw19865/mac)

**Windows.** In File Explorer, right-click the JPG and open **Properties → Details → Remove Properties and Personal Information**. Choose **Create a copy with all possible properties removed**. Open the copy’s **Details** tab and check the GPS section. This option can also remove properties you wanted to keep. The command below targets just the EXIF GPS group. [Windows walkthrough with screenshots](https://www.windowscentral.com/software-apps/windows-11/how-to-edit-image-metadata-on-windows-11)

### Stop your camera from saving locations in new photos

- **iPhone or iPad** — Go to **Settings → Privacy & Security → Location Services → Camera** and choose **Never**.
- **Android** — In the Camera app’s settings, turn off **Save location** on Google phones or **Location tags** on Samsung phones. [Find the setting for your phone](https://support.google.com/photos/answer/9921876).

This setting affects new photos. Check older files separately.

## Verify the exact JPEG you will send

On a computer with [ExifTool](https://exiftool.org/) installed, open a terminal in the folder containing your JPG. To check a copy from your phone, run the first command with your filename in place of `workshop.jpg`. If you see coordinates, use the next two commands to make and check a new copy. Choose an unused filename in place of `sharing.jpg`.

```sh
exiftool -n -GPSLatitude -GPSLongitude workshop.jpg
exiftool -gps:all= -o sharing.jpg workshop.jpg
exiftool -n -GPSLatitude -GPSLongitude -FileName sharing.jpg
```

<figure className="margin-horiz--none">
  <a href="/tutorials/media/jpg-exif-location-check.png"><img src="/tutorials/media/jpg-exif-location-check.png" width="1008" height="700" loading="lazy" style={{height: 'auto', maxWidth: '100%'}} alt="ExifTool reports latitude 10 and longitude 20 for workshop.jpg. The same coordinate check on sharing.jpg returns only its filename." /></a>
  <figcaption>The original contains two coordinates. After removing the GPS group, the same check on the sharing copy prints only its filename.</figcaption>
</figure>

The first command shows any coordinates ExifTool finds. The second writes a new file with the EXIF GPS group removed and keeps the original. In the example, the last command prints only the new filename. If coordinates still appear, check for another metadata source, such as XMP, before sharing. Addresses in captions, filenames or the photographed scene also deserve a look.

<RecordedVideo video={clips.gps} showWatchLink />

## Remove other metadata from a JPG before sharing

If you also want to leave out the camera model, date taken, author or comment, make a new JPEG. This method works on a phone or computer and is useful when a smaller copy is suitable.

1. Open the [image resizer](https://phcode.dev/tools/image-resizer.html), select **Choose images**, and pick your JPG.
2. Select **Fit whole image**, enter a smaller **Width (px)** and leave the height on **Auto**. Select **Resize images**, then **Download image**. Keep the original and give the downloaded copy a recognizable name, such as `sharing-copy.jpg`.
3. Open the copy and check that the details you want to share are still readable. In our sample, the new JPEG omitted the GPS coordinates, camera make, capture time, author and comment present in the original.

To inspect the copy on a computer with ExifTool, run the command below in its folder. It lists the fields ExifTool can read, including fields with the same name in different metadata groups. Look for identifying fields such as `GPSLatitude`, `Artist`, `Creator` and `DateTimeOriginal`. File dimensions and filesystem dates can still appear.

```sh
exiftool -a -G1 -s sharing-copy.jpg
```

If the recipient needs a PDF, [phcode.dev's JPG to PDF tool](https://phcode.dev/tools/jpg-to-pdf.html) omits the source camera tags, GPS coordinates and original filename. A PDF reader’s **File → Properties** shows document-level information. An embedded photo can still have its own tags in PDFs made elsewhere. Check the photos before conversion and look at each finished page for visible addresses or landmarks. [Adobe’s guide to document and image metadata](https://helpx.adobe.com/acrobat/using/preflight-reports-acrobat-pro.html)
