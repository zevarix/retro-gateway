# Genuine application captures

All six assets are genuine application captures. Fetcher and Arcade Builders images were copied byte-for-byte from documented product repositories; Distro images were captured directly from the qualified desktop candidate. Git blob IDs were checked against their source bytes. No recoloring or generated application imagery is used. A screenshot demonstrates the named build and screen, not general release acceptance.

| Asset | Source | Git blob |
|---|---|---|
| fetcher-light.png | [Fetcher selected review, Light](https://github.com/zevarix/retro-fetcher/blob/2df29481fea12cc3d4934f46988aac49d6b1174e/docs/design/2026-12-05-catalog-desktop-redesign/native-final-qualification/transfer-65-selected-details-light.png) | `47600572e377ea2dc6c1f99f2006736cb8a2a3d0` |
| fetcher-dark.png | [Fetcher selected review, Dark](https://github.com/zevarix/retro-fetcher/blob/2df29481fea12cc3d4934f46988aac49d6b1174e/docs/design/2026-12-05-catalog-desktop-redesign/native-final-qualification/transfer-64b-selected-details-dark.png) | `df581613725caf01a84c5a066438791cde4618e3` |
| distro-light.png | Native Linux e155e40 Library, Light (see below) | `00e78effdb2ec9525eb88c7eb5dfe15ae29144af` |
| distro-dark.png | Native Linux e155e40 Library, Dark (see below) | `62378d58c8f6a9145a5676b4664bc2dde5d8de26` |
| arcade-light.webp | [Arcade studio](https://github.com/zevarix/arcade-builders/blob/main/docs/screenshots/studio-light.webp) | `b5ffc9f75cd10e70e7c4449a0ed33c0f415a9c80` |
| arcade-dark.webp | [Arcade studio](https://github.com/zevarix/arcade-builders/blob/main/docs/screenshots/studio-dark.webp) | `9a12be031dc59205307b4985f49a73dae9c059b9` |

## Matched Fetcher captures

The Linux/X11 pair at application source `5a78b43967c3209acbc6d1dedfb1ea63bf910754` shows the same 1000 × 680 Plan & review view, three-catalog plan, selected Game Boy Color record (Tobu Tobu Girl Deluxe), selected-source state, and inspector position. Both original pixels were inspected for publication safety. The upstream [manifest](https://github.com/zevarix/retro-fetcher/blob/2df29481fea12cc3d4934f46988aac49d6b1174e/docs/design/2026-12-05-catalog-desktop-redesign/native-final-qualification/manifest.json) identifies the original files, build and SHA-256 digests. The real record and controlled sample run are documented in the upstream qualification, not a fabricated application view.

- Light SHA-256: `869e52757fa346f2d2850d0e8325e1be82f8ea4a35b74c2cf14dc5cc83e23e56`.
- Dark SHA-256: `9f95de84275bfce671c1a1b33bbd99ff5309ddff8bb72d5783523f637c83089e`.

## Matched Distro captures

Captured December 13, 2026 (UTC), from the actual packaged Linux desktop candidate at application source `e155e40816a0d36a904e98e7f9d64f8aca3aa3fc`, executable SHA-256 `7694f7721eee3dade23cbd9c2a033d6a0b15cbaec52da92027d0b9882e083a80`. Candidate identity was checked against the existing [qualification](https://github.com/zevarix/retro-gateway/issues/2); the private application repository and release assets were not changed.

An isolated sample Archive and application profile were created on Ubuntu 26.04 with a private Xvfb display, using the previously documented 65,536-byte Black Castle homebrew sample and an unchanged Game Boy No-Intro DAT (version 2026.11.14, 2,144 entries). The qualified CLI prepared the Archive, bound only the new intake, completed a scan and imported the DAT. The result recorded one hashed available file, one matched content, no pending reviews and no source modification. The native desktop was then opened normally, with the matched Library row selected and Details opened. Both original 1600 × 960 PNG window captures were visually inspected: the same game, row, viewport, details and status are visible, and the appearance control was the only changed setting. Neither image includes the private collection, absolute filesystem paths, credentials or game artwork. The desktop closed normally (exit 0), and original and copied sample hashes were unchanged. No archive materialization or export was performed in this screenshot-only exercise.

- Sample SHA-256: `1f84ee8b1f65775bf9f50a130a49531aa825345ad1fee955bf35a532f7d24cf1`.
- DAT SHA-256: `521bba4ab57c5beeb0f4d836c95235163d0651b1483dfd9e1814f19e2ea44118`.
- Light SHA-256: `5219e4a124c4585e0e3ed9ced5bde262494fc7ae2a503829f292906734a8ea33`.
- Dark SHA-256: `783b3713bd643d0fdc7c3fa6fbab37f088e6e73ccc4c2f3034bfb2ebcf6caaa8`.

## Remaining work

All three applications now have matching-screen pairs. Refresh Fetcher to a current qualified candidate (the existing matching pair is historical) before final publication. Preserve real, publication-safe data and exact capture provenance; do not access personal collections, interrupt another active worker, or manufacture screenshots.
