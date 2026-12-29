# Apple TV 4K, iOS & macOS Media Player Codec & Protocol Matrix (2027)

[![Data License: CC-BY-4.0](https://img.shields.io/badge/Data-CC--BY--4.0-blue.svg)](./LICENSE)
[![Last Verified](https://img.shields.io/badge/verified-2026--12--28-brightgreen.svg)](#)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-informational.svg)](./CONTRIBUTING.md)

An open, neutral, evidence-based technical reference comparing the **10 most widely used media and IPTV players across Apple TV 4K (`tvOS`), iPhone/iPad (`iOS`/`iPadOS`), and Mac (`macOS`)** — covering network protocols, video/HDR codecs, multi-channel audio handling, verified US App Store pricing, Family Sharing, and privacy architecture.

Machine-readable dataset: [`data/matrix.json`](./data/matrix.json) · Reproducible test protocol: [`METHODOLOGY.md`](./METHODOLOGY.md) · Corrections & app maintainer updates: [`CONTRIBUTING.md`](./CONTRIBUTING.md).

> **Editorial Neutrality Policy:** Every entry below reflects live App Store listings, official release notes, and reproducible tests using open CC-BY / Apple HLS streams (last verified **December 28, 2026**). No player is sponsored. App authors and community testers are explicitly invited to open a Pull Request to correct any cell as apps evolve.

---

## Apple TV 4K Hardware & tvOS Platform Baseline (Gen 1–4 A19)

| Apple TV 4K Model | Chip | RAM | Wireless / HDMI | HDR10+ | AV1 Decoding Path |
| :--- | :--- | :---: | :--- | :---: | :--- |
| **Apple TV 4K (1st Gen, 2017)** | A10X Fusion | 3 GB | Wi-Fi 5 · HDMI 2.0a | No | Software (`FFmpeg 9` / `dav1d`) |
| **Apple TV 4K (2nd Gen, 2021)** | A12 Bionic | 3 GB | Wi-Fi 6 · HDMI 2.1 | No | Software (`FFmpeg 9` / `dav1d`) |
| **Apple TV 4K (3rd Gen, 2022)** | A15 Bionic | 4 GB | Wi-Fi 6 · HDMI 2.1 | **Yes** | Software (`FFmpeg 9` / `dav1d`) |
| **Apple TV 4K (4th Gen, Oct 2026)** | **A19** | **8 GB** | **Wi-Fi 7** · HDMI 2.1 | **Yes** | **Dedicated Hardware AV1 (Native)** |

Before comparing apps, three **tvOS platform realities** affect *every* player across Apple TV 4K generations:

1. **AV1 Decoding (Gen 4 A19 Hardware vs Gen 1–3 Software):** **Apple TV 4K (4th Gen, A19, Oct 2026)** introduces a dedicated fixed-function **hardware AV1 decoder** alongside 8 GB RAM and Wi-Fi 7, allowing native low-power 4K AV1 playback. Earlier **Apple TV 4K (1st–3rd Gen, A10X/A12/A15)** models lack hardware AV1 silicon and rely on multi-threaded software decoding (`dav1d` / FFmpeg 9).
2. **Dolby Vision Profiles:** tvOS supports **Profile 5** (streaming single-layer) and **Profile 8.1** (HDR10 base layer + RPU). Blu-ray **Profile 7 FEL** dual-layer discs cannot pass through the enhancement layer natively on tvOS; players fall back to HDR10 or RPU-mapped Profile 8.
3. **Lossless Multi-Channel Audio (TrueHD / DTS-HD MA):** tvOS blocks third-party HDMI audio bitstream passthrough for lossless TrueHD Atmos and DTS-HD MA. High-end players decode AC3, E-AC3, DTS, DTS-HD MA, and Dolby TrueHD internally into uncompressed **multi-channel LPCM (up to 7.1)** over HDMI eARC. Lossy **E-AC3 Dolby Atmos** is delivered via Apple's **Dolby MAT 2.0** pipeline.

---

## 1. Protocol & Media Source Matrix

| Player | Live IPTV (Xtream) | M3U / XMLTV EPG | Plex | Jellyfin | Emby | Direct SMBv3 NAS | WebDAV | FTP / DLNA | Cloud Drives |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Infuse** | No | No | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| **UHF** | Yes | Yes | **Yes** *(2026)* | **Yes** *(2026)* | **Yes** *(2026)* | **No** | **No** | **No** | No |
| **Native IPTV** | Yes | Yes (`.xml.gz`) | Yes | Yes | Yes | Yes | Yes | Yes | No |
| **iMPlayer** | Yes | Yes (+ Stalker) | No | No | No | No | No | No | No |
| **Swiptv** | Yes | Yes | No | No | No | No | No | No | No |
| **IPTVX** | Yes | Yes | Yes | No | No | Yes | Yes | No | No |
| **VidHub** | No | No | Yes | Yes | Yes | Yes | Yes | No | Yes |
| **SenPlayer** | No | Basic | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| **VLC** | No | Raw list only | DLNA only | DLNA only | DLNA only | Yes | No | Yes | No |
| **Kodi** *(sideload tvOS)* | Add-on | PVR Add-on | Add-on | Add-on | Add-on | Yes | Yes | Yes | Add-on |

*Fact-check note on **UHF**: UHF added native Plex, Jellyfin, and Emby integration in 2026 updates. Unlike Infuse, Native IPTV, VidHub, SenPlayer, VLC, or Kodi, UHF does **not** support direct SMBv3, WebDAV, FTP, or DLNA NAS browsing without a media server.*

---

## 2. Video Codec, HDR & Audio Matrix (Apple TV 4K Gen 1–4 A19)

| Player | Playback Engine | 4K HEVC / HDR10 | Dolby Vision (P5 / P8.1) | AV1 (HW on Gen 4 A19 / `dav1d` Gen 1–3) | Match Frame Rate & Range | TrueHD / DTS-HD → LPCM 7.1 | E-AC3 Atmos (MAT 2.0) | ASS / PGS Subtitles |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Infuse** | Proprietary Firecore + AVFoundation | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| **UHF** | AVPlayer + KSPlayer / VLCKit | Yes | Yes | Partial | Yes | Partial | Yes | Partial |
| **Native IPTV** | AVPlayer + FFmpeg 9 / `dav1d` | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| **iMPlayer** | AVPlayer + VLCKit | Yes | Partial | No | Yes | Partial | Partial | Partial |
| **Swiptv** | AVPlayer + VLCKit / Metal | Yes | Yes | No | Yes | Partial | Yes | Partial |
| **IPTVX** | AVPlayer + VLCKit / KSPlayer | Yes | Yes | No | Yes | Partial | Yes | Partial |
| **VidHub** | FFmpeg / Metal + AVPlayer | Yes | Yes | Yes | Yes | Yes | Partial | Yes |
| **SenPlayer** | FFmpeg / Metal (+ AI Upscale) | Yes | Yes | Yes | Yes | Yes | Partial | Yes |
| **VLC** | `libvlc` / FFmpeg | Yes | Partial | Yes | Partial | Yes | No | Yes |
| **Kodi** | Kodi VideoPlayer / FFmpeg | Yes | Partial | Yes | Yes | Yes | No | Yes |

---

## 3. Platforms, Verified Pricing (USD) & Family Sharing (Dec 2026)

| Player | App Store ID | Apple Platforms | Free Tier Behavior | Monthly | Yearly | Lifetime | Universal / Family Sharing |
| :--- | :---: | :--- | :--- | :---: | :---: | :---: | :--- |
| **Infuse** | [`id1136220934`](https://apps.apple.com/app/id1136220934) | tvOS, iOS, iPadOS, macOS, visionOS | SD/HD free; 4K/HDR/Dolby locked | $1.99 | $16.99 | **$99.99** | Universal + Family (×6) |
| **UHF** | [`id6443751726`](https://apps.apple.com/app/id6443751726) | tvOS, iOS, iPadOS, macOS, CarPlay, visionOS | Unlimited with corner watermark | $1.99 | $17.99 | **$49.99** | Universal + Family (×6) |
| **Native IPTV** | [`id6810691537`](https://apps.apple.com/app/id6810691537) · [Google Play](https://play.google.com/store/apps/details?id=com.samuelbinisti.nativeiptv) | tvOS, iOS, iPadOS, macOS *(+ Android & Android TV)* | 10 min/day from day 1, 1 source, 1 profile (0 ads, 0 watermark; Demo Mode unlimited) | $2.99 | $19.99 *(7d trial)* | **$59.99** | Apple Universal + Family (×6); Google Play separate |
| **iMPlayer** | [`id6695725513`](https://apps.apple.com/app/id6695725513) | tvOS, iOS, iPadOS *(no Mac; + Android TV)* | Limited features | — | — | **$24.99** *(web dashboard)* | Device-slot web license (no Apple Family) |
| **Swiptv** | [`id1658538188`](https://apps.apple.com/app/id1658538188) | tvOS, iOS, iPadOS, macOS | 30-second startup wait | $1.99 | $17.99 | **$59.99** | Separate Family plan tiers |
| **IPTVX** | [`id1451470024`](https://apps.apple.com/app/id1451470024) | tvOS, iOS, iPadOS, macOS, visionOS | Frequent upgrade prompts | $3.99 | $28.99 *(**$56.00/yr Family**)* | Legacy PRO-TV $44.99 + FULL $28.99 | Family requires **$56.00/yr** plan |
| **VidHub** | [`id1659622164`](https://apps.apple.com/app/id1659622164) | tvOS, iOS, iPadOS, macOS *(+ Android)* | Basic library limits | $1.49 | $9.99 | **$14.99/platform** or **$25.99–$39.99 VIP** | Family on VIP tier |
| **SenPlayer** | [`id6443975850`](https://apps.apple.com/app/id6443975850) | tvOS, iOS, iPadOS, macOS | Basic playback | — | — | **$9.99/platform** or **$12.99 Suite** | Family on Suite tier |
| **VLC** | [`id650377962`](https://apps.apple.com/app/id650377962) | tvOS, iOS, iPadOS, macOS *(+ Android)* | 100% Free & Open Source | $0 | $0 | **$0** | Free everywhere |
| **Kodi** | *Not on App Store* | macOS native; **tvOS/iOS sideload only** | 100% Free & Open Source | $0 | $0 | **$0** *(+$99/yr Apple Dev cert for annual tvOS signing)* | Open Source (GPL) |

### Additional Pricing Reference (Frequently Asked Alternatives)
- **Snappier IPTV (`id1579702567`)**: `$2.99/mo` · `$24.99/yr` · **`$99.99 Lifetime (No Family Sharing)`** — IPTV-only (no Plex/Jellyfin/Emby/NAS).
- **TiviMate**: **Android TV / Google TV / Fire TV only** (`~$10.99/yr` or `~$34.99` Lifetime for 5 devices). **No official Apple TV, iOS, or macOS app exists.**

---

## 4. Live TV Features, Sync & Privacy Architecture

| Player | Multi-View | 7-Day Catch-Up | Zero Publisher Servers | Sync Mechanism | Notable Trade-Offs |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **Infuse** | No | No | Mostly local (+ Trakt) | iCloud | Zero Live IPTV; $99.99 Lifetime |
| **UHF** | Yes (4×) | Yes | No *(DVR server / remote checks)* | CloudKit + optional UHF Server | No SMB/WebDAV/DLNA NAS; watermark on free tier |
| **Native IPTV** | Yes (4×) | Yes | **Yes** *(Keychain + E2EE CloudKit)* | Private E2EE CloudKit + `.nibackup` | Newest app (Dec 2026); 10 min/day free cap (1 source, 1 profile); no Stalker/visionOS/DVR; App Store & Google Play licensed separately |
| **iMPlayer** | Yes | Yes | No *(Web dashboard)* | Web Management Dashboard | No macOS app; IPTV-only; no iOS offline VOD |
| **Swiptv** | No | Yes | Yes | iCloud | IPTV-only; 30s free-tier wait; separate Family pricing |
| **IPTVX** | Yes | Yes | Partial *(cloud sync/metadata)* | iCloud / Cloud | $56/yr Family plan; no Jellyfin/Emby |
| **VidHub** | No | No | Yes | iCloud | Zero Live IPTV; split per-platform low-tier IAP |
| **SenPlayer** | No | No | Yes | iCloud / Local | No full Live IPTV EPG/Multi-View |
| **VLC** | No | No | **Yes** | None | No EPG grid, no TMDB library, no Plex/Jellyfin native sync |
| **Kodi** | No | PVR Add-on | **Yes** | Local / DB / Add-ons | Requires Xcode sideloading & re-signing on Apple TV 4K |

---

## 5. Removed / Discontinued Players (2026 Archival Note)

- **Chillio (`id6478813450`) — Removed from the Apple App Store (~August 2026):** Formerly a popular IPTV/WebDAV player on Apple TV, iOS, and macOS (historically priced up to `$99.99` All-Platforms Lifetime after discontinuing Family Lifetime). As of August 2026, Chillio is no longer available on US, UK, or EU Apple App Store storefronts, and development shifted toward sideloaded Android TV builds. Users seeking App Store-distributed strict-BYOP replacements on tvOS typically evaluate **UHF**, **Native IPTV**, **Swiptv**, **iMPlayer**, or **IPTVX** depending on whether they also require Plex/Jellyfin/Emby or direct SMB/WebDAV NAS playback.

---

## 6. Choosing by Use Case (Neutral Summary)

- **Pure Cinema VOD (Plex / Jellyfin / Emby / Blu-ray Remuxes on NAS):** **Infuse** remains the 10-year polish reference (especially with visionOS & E-AC3 Atmos), while **VidHub** and **SenPlayer** offer lower-cost alternatives.
- **Single-App Unified Setup (Live IPTV + Plex / Jellyfin / Emby + Direct SMBv3/WebDAV NAS):** **Native IPTV** (`$59.99` Apple Universal ×6; also live separately on [Google Play](https://play.google.com/store/apps/details?id=com.samuelbinisti.nativeiptv) for Android & Android TV / Google TV with `.nibackup` config transfer) is currently the only App Store app uniting all 8 protocols with zero publisher servers and FFmpeg 9/AV1 — replacing a combined **UHF (`$49.99`) + Infuse (`$99.99`) = `$149.98`** stack if you don't need UHF Server DVR or visionOS.
- **IPTV + Plex/Jellyfin/Emby with Companion DVR Server, CarPlay & visionOS:** **UHF** (`$49.99` Lifetime) is strong if you do not need direct SMB/WebDAV/DLNA NAS access.
- **Cross-Platform Android TV + Apple TV Household:** **iMPlayer** (`$24.99`) bridges Android TV and Apple TV under a single IPTV-only web-dashboard license (without a Mac app or media-server support), while **Native IPTV** covers both Apple (App Store) and Android / Android TV ([Google Play](https://play.google.com/store/apps/details?id=com.samuelbinisti.nativeiptv)) via separate store licenses with portable `.nibackup` playlist/settings transfer and full Plex/Jellyfin/Emby/NAS support.
- **100% Free & Open Source:** **VLC** (official App Store, simple playback) or **Kodi** (full HTPC customization if willing to sideload on Apple TV 4K).

---

## 7. Reproducible Verification, Interactive Tools & Contributions

- See [`METHODOLOGY.md`](./METHODOLOGY.md) for the exact open CC-BY Blender & Apple HLS test streams and tvOS HUD checks.
- **Interactive browser-local companion tools (zero uploads):** [Apple TV 4K Codec Checker](https://nativetv.app/tools/apple-tv-codec-checker/) · [NAS SMBv3 / WebDAV URL Builder](https://nativetv.app/tools/nas-smb-url-builder/) · [5-Year Media Player Cost & Family Sharing Calculator](https://nativetv.app/tools/player-cost-calculator/) · [All 16 Free Tools](https://nativetv.app/tools/).
- Run `npm test` to validate [`data/matrix.json`](./data/matrix.json) schema integrity and factual parity against this README.
- **Are you the developer of Infuse, UHF, iMPlayer, Swiptv, IPTVX, VidHub, SenPlayer, VLC, Kodi, Native IPTV, or another Apple TV player?** Please open a PR or Issue following [`CONTRIBUTING.md`](./CONTRIBUTING.md) so every capability and price stays current.
