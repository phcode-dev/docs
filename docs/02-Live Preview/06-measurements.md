---
title: Measurements
slug: "/Pro Features/measurements"
description: Turn on Show Measurements in Phoenix Pro to see the pixel positions of a selected element’s edges in Live Preview.
---

:::info Pro Feature
[Upgrade to Phoenix Code Pro](https://phcode.dev/pricing) to access this feature.
:::

The **Measurements** feature displays ruler lines extending from the edges of a selected element to the edges of the Live Preview document, with labels showing exact pixel positions. This helps you position elements more accurately.

![Measurements](../images/pro/measurements.png "Measurements")

> Ruler lines appear in blue for editable elements and gray for non-editable (dynamically created) elements.

## Enabling Measurements

While in [Edit Mode](./live-preview-edit), click the dropdown arrow next to the pen icon in the Live Preview toolbar. This opens a menu where you can toggle **Show Measurements** on or off.
> By default, measurements are disabled.

![Enable Show Measurements](../images/pro/enable-show-measurements.png "Enable Show Measurements")

Alternatively, you can enable measurements from the **More Options** menu *(three-dots icon)* in the Control Box. Select **Show Measurements** to toggle it on or off.

You can also change this setting by updating the `livePreviewShowMeasurements` preference in the preferences file. Set it to `true` or `false` (default).
See [Editing Preferences](../editing-text#editing-preferences) to learn how to edit the preferences file.
