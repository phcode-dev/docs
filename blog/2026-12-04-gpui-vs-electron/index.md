---
slug: gpui-vs-electron
title: "GPUI vs Electron: Which opens faster and uses less RAM?"
description: "Compare GPUI and Electron memory usage, startup time and FPS on macOS, Linux and hosted Windows. Both games hit 60 updates per second on the M2 MacBook Air."
image: /tutorials/media/gpui-vs-electron.jpg
date: 2026-12-04
tags: [Desktop, Performance]
---

import RecordedVideo from '@site/src/components/Video/RecordedVideo';
import video from '@site/src/data/gpui-vs-electron-video.json';

Watch the ball on our M2 MacBook Air. Can you tell which Brick Breaker game was built with GPUI and which with Electron? Both updated **60 times a second**. The giveaway came when we reopened them. GPUI got its first chance to draw **221 milliseconds sooner**.

<!-- truncate -->

## Before the first bounce {#startup-time-cpu-and-memory-during-play}

| M2 MacBook Air · 60 Hz | GPUI | Electron |
| --- | ---: | ---: |
| Warm launch | 90 ms | 311 ms |
| RAM during play | 79 MiB | 374 MiB |
| CPU during play (% of one core) | 6.9% | 21.2% |
| Game updates per second | 60.0 | 60.0 |

A warm launch means opening a fresh copy after the system has already read its files. Once the rally started, GPUI kept the same pace using **295 MiB less RAM**. [Watch the 30-second MacBook Air replay](/benchmarks/gpui-vs-electron/macbook-air-m2.mp4)

## Same bricks. A different rally on Linux. {#why-did-frame-rate-change-on-linux}

Both games broke the same three bricks. On our Radeon laptop, the Electron ball took longer to get there. Each update moves the ball one step, and on this 60 Hz test desktop we saw it move about **40 times a second with Electron** and **60 with GPUI**. Both apps had GPU acceleration on.

<RecordedVideo video={video} showWatchLink />

GPUI plays on the left, Electron on the right. Watch the live FPS counter beside each score, or <a href="/benchmarks/gpui-vs-electron/play/index.html">play the browser version</a> and press **F** to save your own frame timings.

## When is GPUI a lightweight Electron alternative? {#is-gpui-a-lightweight-electron-alternative}

**For a quick-launch utility, I’d start with GPUI**, the Rust GUI framework behind the Zed editor. It opened sooner and used less RAM on both laptops. **For a desktop app built around an existing React dashboard, I’d pick Electron.** It runs Chromium, so your settings screens, CSS and browser-based npm charts can come with you.

For animation, try your busiest screen on the hardware your users own. Electron matched GPUI on the Air and ran ahead on the hosted Windows desktop, where both games used software graphics. [See the cross-platform results](/benchmarks/gpui-vs-electron/measurements.json)

<details id="how-to-read-or-repeat-the-benchmark">
<summary>How we measured startup time, CPU, memory usage and FPS</summary>

We alternated five replays per app with GPUI 0.2.2 and Electron 44.4.5. Launch time ends at the game’s first opportunity to draw. The headline uses the median of launches two through five. The first launches in that session took **1.35 s and 2.08 s** respectively, one observation per app without a reboot or cache reset.

CPU is the share of one core. RAM is resident memory summed across each app’s processes, so shared pages can count twice. The 640 × 480 timed runs were separate from the maximized recordings.

<span id="how-we-measured-frame-rate"></span>

**How is FPS calculated?** Divide completed frame intervals by elapsed seconds. The live counter looks back half a second, so it changes during play. Each baseline result pools 1,800 intervals. These count opportunities to draw. The video plays at 30 FPS. [MacBook Air data](/benchmarks/gpui-vs-electron/macbook-air-m2.zip) · [Game source and timing code](https://github.com/charlypa/zedui-electron/tree/everyday/brick-breaker)

</details>

<details id="what-happened-on-hosted-windows-macos-and-ubuntu">
<summary>Linux and hosted results, GPU acceleration and the 120 Hz test</summary>

| Machine | GPUI updates/s | Electron updates/s | GPUI / Electron RAM |
| --- | ---: | ---: | ---: |
| Radeon Linux laptop · 60 Hz test desktop | 60.0 | 39.7 | 82 / 644 MiB |
| Hosted Mac · virtual Metal GPU, repeat run | 59.8 | 59.9 | 41 / 312 MiB |
| Hosted Windows · software graphics | 38.5 | 64.0 | 28 / 247 MiB |
| Hosted Ubuntu · software graphics | 62.5 | 60.0 | 122 / 670 MiB |

On the Radeon laptop, GPUI launched in **111 ms** and used **3.1%** of one CPU core. Electron took **472 ms** and used **10.8%**. The hosted Windows result leaves performance on a physical Windows GPU open.

<span id="did-electron-use-hardware-acceleration"></span>

**Did Electron use hardware acceleration?** Yes on both laptops. On the Air it reported the Apple M2 through ANGLE Metal with 2D canvas and compositing enabled. GPUI reported Metal on the same GPU. [Electron GPU diagnostics](https://www.electronjs.org/docs/latest/api/app#appgetgpufeaturestatus)

<span id="what-changed-at-120-hz-on-linux"></span>

**How fast was Electron on Wayland?** On the same Radeon with a GPU-backed virtual desktop set to 120 Hz, Electron reached **108.6 updates/s** on direct Wayland and **56.1** through XWayland. GPUI’s X11-only build stayed near **60**. We collected 1,080 frame intervals per app and setting. [Refresh-rate measurements](/benchmarks/gpui-vs-electron/refresh-test.json)

<span id="try-it-on-your-mac-or-windows-pc"></span>

Check your own screen under **System Settings → Displays** on macOS or **Settings → System → Display → Advanced display** on Windows 11. [Runner display logs](/benchmarks/gpui-vs-electron/runner-logs.zip) · [Original hosted run](https://github.com/charlypa/zedui-electron/actions/runs/47309955606)

Recordings by platform — Radeon [GPUI](/benchmarks/gpui-vs-electron/radeon-gpui.mp4) / [Electron](/benchmarks/gpui-vs-electron/radeon-electron.mp4), hosted Mac [GPUI](/benchmarks/gpui-vs-electron/macos-gpui.mp4) / [Electron](/benchmarks/gpui-vs-electron/macos-electron.mp4), Windows [GPUI](/benchmarks/gpui-vs-electron/windows-gpui.mp4) / [Electron](/benchmarks/gpui-vs-electron/windows-electron.mp4), Ubuntu [GPUI](/benchmarks/gpui-vs-electron/ubuntu-gpui.mp4) / [Electron](/benchmarks/gpui-vs-electron/ubuntu-electron.mp4).

</details>

<details id="can-i-reuse-a-javascript-ui-with-gpui-or-electron">
<summary>Can I use React and npm in an Electron app or GPUI?</summary>

<span id="what-is-an-electron-app-and-how-is-gpui-different"></span>

An Electron app is a desktop app built with HTML, CSS and JavaScript. Its Chromium renderer can run your React UI and browser packages. Native Node modules may need rebuilding. Native GPUI uses Rust and Cargo. A third-party option, GPUI Shell, supports JavaScript and offers ready-made controls, but an existing React screen needs adapting. Our benchmark used native Rust. [Electron native modules](https://www.electronjs.org/docs/latest/tutorial/using-native-node-modules) · [GPUI Shell](https://github.com/longbridge/gpui-kit/tree/main/crates/shell)

<span id="which-is-easier-with-npm-and-an-ai-coding-assistant"></span>

An AI coding assistant can work from your existing React components or Rust views. Our timing runs measured the games, so we have no score for assistant accuracy or development speed.

</details>
