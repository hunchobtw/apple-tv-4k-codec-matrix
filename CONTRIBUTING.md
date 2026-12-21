# Contributing & Submitting Corrections

We actively welcome **Pull Requests and Issues** from:
- **App developers & maintainers** (Firecore / Infuse, UHF, iMPlayer, Swiptv, IPTVX, VidHub, SenPlayer, VideoLAN / VLC, Team Kodi, Native IPTV, Snappier, iSTB, Tivimax, Swiftfin, and any other Apple TV 4K player)
- **Home theater & homelab testers** running Apple TV 4K, Plex, Jellyfin, Emby, Synology/QNAP/TrueNAS, or legal M3U/XMLTV setups

## How to Submit an Update

1. **Edit [`data/matrix.json`](./data/matrix.json)** with the updated capability, platform, or App Store pricing.
2. **Mirror the change in [`README.md`](./README.md)** so human-readable tables and machine-readable JSON stay in sync.
3. **Run the automated validation suite** before opening your PR:
   ```bash
   npm test
   ```
4. **Include verifiable evidence** in your PR description:
   - App version & build number
   - tvOS / iOS / macOS version
   - Link to official release notes, App Store listing, or reproducible test stream result (using open CC-BY / Apple HLS streams from [`METHODOLOGY.md`](./METHODOLOGY.md)).

## Editorial Standards

- **Strict Neutrality:** No marketing superlatives, no affiliate links, and no disparaging language. State observable facts and trade-offs objectively.
- **Strict BYOP / Legal Media Only:** PRs referencing or linking to unauthorized IPTV providers, pirated streams, or DRM circumvention tools will be rejected immediately.
- **Adding a New Player:** Players added to the main matrix should support Apple TV 4K (`tvOS`) natively (or document sideload requirements transparently like Kodi) and be actively maintained within the last 12 months.
