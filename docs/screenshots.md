# Genuine application captures

All six files were copied byte-for-byte from the documented product repositories; destination Git blob IDs were checked against the source IDs. No recoloring or generated application imagery is used. These are historical documented candidate captures, not evidence that the latest builds have passed acceptance.

| Asset | Source | Git blob |
|---|---|---|
| fetcher-light.png | [Fetcher selected review, Light](https://github.com/zevarix/retro-fetcher/blob/2df29481fea12cc3d4934f46988aac49d6b1174e/docs/design/2026-12-05-catalog-desktop-redesign/native-final-qualification/transfer-65-selected-details-light.png) | `47600572e377ea2dc6c1f99f2006736cb8a2a3d0` |
| fetcher-dark.png | [Fetcher selected review, Dark](https://github.com/zevarix/retro-fetcher/blob/2df29481fea12cc3d4934f46988aac49d6b1174e/docs/design/2026-12-05-catalog-desktop-redesign/native-final-qualification/transfer-64b-selected-details-dark.png) | `df581613725caf01a84c5a066438791cde4618e3` |
| distro-light.jpeg | [Distro walkthrough, Library](https://retrodistro.com/screenshots/walkthrough-959ef2f/06-game-details.jpeg) | `aaaf1ed69e8d4775a5e0c24f0fdafa333508abf4` |
| distro-dark.jpeg | [Distro walkthrough, verified Archive](https://retrodistro.com/screenshots/walkthrough-959ef2f/09-verified-archive.jpeg) | `06e3670077e6c0bb9ab2dc97220207efbfc63a92` |
| arcade-light.webp | [Arcade studio](https://github.com/zevarix/arcade-builders/blob/main/docs/screenshots/studio-light.webp) | `b5ffc9f75cd10e70e7c4449a0ed33c0f415a9c80` |
| arcade-dark.webp | [Arcade studio](https://github.com/zevarix/arcade-builders/blob/main/docs/screenshots/studio-dark.webp) | `9a12be031dc59205307b4985f49a73dae9c059b9` |

## Matched Fetcher captures

The Linux/X11 pair at application source `5a78b43967c3209acbc6d1dedfb1ea63bf910754` shows the same 1000 × 680 Plan & review view, three-catalog plan, selected Game Boy Color record (Tobu Tobu Girl Deluxe), selected-source state, and inspector position. Both original pixels were inspected for publication safety. The upstream [manifest](https://github.com/zevarix/retro-fetcher/blob/2df29481fea12cc3d4934f46988aac49d6b1174e/docs/design/2026-12-05-catalog-desktop-redesign/native-final-qualification/manifest.json) identifies the original files, build and SHA-256 digests. The real record and controlled sample run are documented in the upstream qualification, not a fabricated application view.

- Light SHA-256: `869e52757fa346f2d2850d0e8325e1be82f8ea4a35b74c2cf14dc5cc83e23e56`.
- Dark SHA-256: `9f95de84275bfce671c1a1b33bbd99ff5309ddff8bb72d5783523f637c83089e`.

## Remaining work

Fetcher now has a matching-screen historical native pair; Arcade Builders already has a matched pair. Distro still uses different documented screens. Capture current qualified native pairs for Distro and refresh Fetcher to a current candidate when available, using the same privacy-safe sample collection, identical screen, viewport and selected rows. Confirm every capture is publication-safe, document exact build identity and update the assets and captions together. Do not access personal collections, interrupt another active worker, or manufacture screenshots.
