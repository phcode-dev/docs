---
slug: are-online-pdf-converters-safe
title: Is It Safe to Upload Documents to Online PDF Converters?
description: "Compare how six JPG to PDF converters handle your photos, when they delete uploads and how to make a PDF on your device without uploading files."
date: 2026-12-15
authors:
  - key: charly
    name: Charly Abraham
tags: [Tools, PDF]
image: /tutorials/media/jpg-private-copy.jpg
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import clips from '@site/src/data/document-photo-videos.json';

For a passport scan or payslip, use a tool that makes the PDF on your device when you can. If a converter uploads the file, the provider receives a copy. Before you select a document, check where the service processes it and how long it keeps both the original and the PDF.

<!-- truncate -->

## Is it safe to use an online PDF converter? {#what-happens-after-you-choose-a-file}

The file picker looks much the same on most sites. Check the tool’s privacy notice to see what happens after you choose a photo.

- **Conversion in your browser.** Your device downloads the software and builds the PDF. Look for a statement that your photos stay on your device while you use this specific tool.
- **Conversion on a server.** The service receives your photo and returns a PDF. Check when it deletes both files and whether creating an account or a share link changes that period.

On [Phoenix Code’s JPG to PDF page](https://phcode.dev/tools/jpg-to-pdf.html), look for the green shield above **Choose JPG files**. It says **Your photos stay in this browser**. You can select **Try an example** to see how it works before choosing a personal photo.

[![The green shield above Choose JPG files and Try an example on Phoenix Code’s JPG to PDF page.](/tutorials/media/jpg-private-copy.jpg)](/tutorials/media/jpg-private-copy.jpg)

If a site says it uses HTTPS, that tells you the connection is encrypted. Uploading a document still gives the service a copy. If you need a private PDF converter and the site doesn’t explain where it processes files, use [the PDF tools built into Windows, Mac, iPhone or Android](/blog/combine-photos-into-one-pdf#use-the-tools-on-your-device). For a work or school document, check which tools your organization allows.

## How long do services keep uploaded files?

We tested Phoenix Code in Chrome with analytics blocked. We checked every network request from choosing a sample JPG to saving the PDF. Chrome downloaded the converter’s software and didn’t upload the photo or the PDF.

For the other five services, we checked their published policies in December 2026. These times apply to ordinary conversions. Saving files to an account or sending them for signatures can change how long the service keeps them.

| Converter | How long does it keep a copy? |
| --- | --- |
| **Phoenix Code** | **No upload.** Your browser makes the PDF on your device. |
| Smallpdf | **1 hour** before automatic deletion for free tools. [Smallpdf’s file policy](https://smallpdf.com/blog/is-smallpdf-safe) |
| PDF24 | **Within 1 hour** after processing on servers in the EU. [PDF24 FAQ](https://tools.pdf24.org/en/faq) |
| JPG2PDF | **Up to 1 hour** for both the photo and the PDF. [JPG2PDF terms, section 9](https://jpg2pdf.com/terms) |
| iLovePDF | **Within 2 hours** for both files. You can select **Delete now** on the download page. [iLovePDF’s file policy](https://www.ilovepdf.com/help/security) |
| FreeConvert | **8 hours** before automatic deletion. You can delete files sooner. [FreeConvert’s privacy policy](https://www.freeconvert.com/privacy) |

<a className="button button--primary margin-bottom--md padding-vert--md" href="https://phcode.dev/tools/jpg-to-pdf.html">
  <span style={{color: 'var(--ifm-color-black)', whiteSpace: 'normal'}}>Convert JPG to PDF privately</span>
</a>

## Convert JPG to PDF without uploading your photos {#make-a-pdf-without-uploading-the-photo}

1. In Phoenix Code’s JPG to PDF converter, select **Try an example** to practice with two sample photos, or **Choose JPG files** to use your own.
2. Check the thumbnails under **Your pages**. Select **Create PDF**, then **Download PDF** when it appears.
3. Open the saved PDF and check each page before sharing it. In our test, the converter left out the JPEG’s camera and GPS tags. A printed address or account number is still visible. If the recipient shouldn’t see it, remove it from the photo you use and make the PDF again.

<RecordedVideo video={clips.privacy} showWatchLink />

Saving the result and submitting it are separate actions. If your Downloads folder syncs to cloud storage, that service may also receive the saved file. When you’re ready to submit, select the PDF directly in the intended recipient’s portal. If you need to share a JPEG instead, check the location information in that copy. [Remove location data from photos](/blog/remove-location-data-from-photos)
