# Reproducible Benchmark & Verification Methodology (2026)

This repository evaluates Apple TV 4K (`tvOS`), iOS/iPadOS, and macOS media players strictly through **verifiable, legal, open-licensed media streams** and **official App Store metadata**.

## 1. Hardware & OS Test Rig

- **Primary Device:** Apple TV 4K (3rd Generation, A15 Bionic, 128 GB Ethernet, connected via HDMI 2.1 to a 4K 120 Hz OLED TV supporting HDR10, HLG, Dolby Vision, and HDMI eARC LPCM 7.1).
- **Secondary Devices:** MacBook Pro (Apple Silicon) running macOS 26/27 and iPhone running iOS 26/27 to verify Universal Purchase, Family Sharing, and cross-device sync behavior.
- **tvOS System Settings:**
  - *Settings → Video and Audio → Format*: `4K SDR (60 Hz)`
  - *Match Content*: `Match Dynamic Range: ON`, `Match Frame Rate: ON`
  - *Audio Format*: `Auto (Atmos Available)`

## 2. Legal, Open Test Streams (Zero Copyrighted Material)

Every codec, container, subtitle, and HDR check uses publicly licensed reference media:

| Vector | Source & License | What It Verifies |
| :--- | :--- | :--- |
| **Apple BipBop Advanced fMP4** | `https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8` (Apple Reference) | HLS v7 fMP4/CMAF ABR ladder, multi-audio track switching, WebVTT subtitles |
| **Big Buck Bunny (4K 60fps)** | `https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8` (Blender Foundation, CC-BY 3.0) | 60fps frame pacing, smooth ABR step-up, seek latency |
| **Tears of Steel (24p HLS)** | `https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8` (Blender Foundation, CC-BY 3.0) | 23.976/24p Match Frame Rate trigger, multi-language subtitles |
| **Sintel (Long-form HLS)** | `https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8` (Blender Foundation, CC-BY 3.0) | Long-form buffer health, multi-track audio stability |
| **Netflix Meridian (4K HDR10 59.94p)** | `https://opencontent.netflix.com/` (CC-BY 4.0) | Local SMBv3 / Plex / Jellyfin direct-play HDR10 PQ triggering & high-bitrate throughput |
| **Synthetic FFmpeg AV1 / MKV / LPCM Test Pack** | Locally encoded from Blender CC-BY masters via `ffmpeg` (`libsvtav1` 10-bit, `mkv` with `ac3`/`eac3`/`dts`/`truehd` + `ASS`/`SRT` subtitles) | Verifies AV1 software decoding (`dav1d`/FFmpeg), MKV container direct play without server transcoding, internal audio decode to LPCM 7.1, and styled ASS/PGS subtitle rendering |

## 3. Scoring Definitions

- **`Yes` (`true`)**: Feature works natively out of the box on Apple TV 4K without external transcoding or third-party scripts.
- **`Partial` (`"partial"`)**: Works only on select containers/engines, drops metadata (e.g., falls back to stereo or SDR on certain profiles), or exhibits inconsistent support across Apple platforms.
- **`Add-on` / `Basic`**: Requires manual third-party add-ons (e.g., Kodi PVR) or supports only raw URL playback without a structured EPG grid.
- **`No` (`false`)**: Not supported by the application as of the verification date.

## 4. Pricing & App Store Metadata Verification

- Verified directly via the **US Apple App Store** (`apps.apple.com/us/app/id<ID>` and Apple iTunes Lookup API) in USD on `2026-12-21`.
- Universal Purchase and Family Sharing status verified directly from each app's App Store *Supports* section and IAP list (e.g., noting when a Lifetime IAP explicitly excludes Family Sharing or when Family Sharing requires a separate subscription tier).
