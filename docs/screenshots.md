# Genuine application captures

All six assets are genuine application captures. Fetcher and Distro images were captured directly from current source-equivalent development or qualified desktop builds; Arcade Builders images were copied byte-for-byte from its documented product repository. Git blob IDs were checked against their source bytes. No recoloring or generated application imagery is used. A screenshot demonstrates the named build and screen, not general release acceptance.

| Asset | Source | Git blob |
|---|---|---|
| fetcher-light.png | Native Linux 2df2948 Plan & review, Light (see below) | `c9b84bcd32851eb6ed56d0a7d3218c84cdc8020a` |
| fetcher-dark.png | Native Linux 2df2948 Plan & review, Dark (see below) | `8876d6b1639a28e56cb1479dfadb7ca74b8dacd7` |
| distro-light.png | Native Linux e155e40 Library, Light (see below) | `00e78effdb2ec9525eb88c7eb5dfe15ae29144af` |
| distro-dark.png | Native Linux e155e40 Library, Dark (see below) | `62378d58c8f6a9145a5676b4664bc2dde5d8de26` |
| arcade-light.webp | [Arcade studio](https://github.com/zevarix/arcade-builders/blob/main/docs/screenshots/studio-light.webp) | `b5ffc9f75cd10e70e7c4449a0ed33c0f415a9c80` |
| arcade-dark.webp | [Arcade studio](https://github.com/zevarix/arcade-builders/blob/main/docs/screenshots/studio-dark.webp) | `9a12be031dc59205307b4985f49a73dae9c059b9` |
| media-light.png | Orbit Retro Media interactive gallery, Light (`retro-media/docs/index.html`) | `5baa7edf9d802bbd085607e26c2817c346d098d5` |
| media-dark.png | Orbit Retro Media interactive gallery, Dark (`retro-media/docs/index.html`) | `cf32dd535443941df48070852080c10b5cb0a7dc` |

## Matched Fetcher captures

Captured December 13, 2026 UTC, from an unmodified Linux development build of integrated application source `2df29481fea12cc3d4934f46988aac49d6b1174e`, tree `e4ad8464320b5a7fa5d8708eb5eba566ed5b93ce`. The tree matches the reviewed native Windows/Mac candidate `6d18591c36958fae361b4f5909c457871fd4fce7` from [Fetcher #260](https://github.com/zevarix/retro-fetcher/pull/260). At capture time, current Fetcher main `d93a2d1b8f6c98db02fedb1dcac04876f840c32c` differed only in website copy. The executable was built with the locked dependencies on Rust 1.100.1; SHA-256 `2541eba6042cce681a554871fa6d5d4fd4788c9697367236ee53722ebcba50cb`. This is a fresh native preview of the current application source, not a claim that the Linux package or entire workflow has passed release qualification.

The actual desktop ran in a disposable Ubuntu 24.04 container, a fresh profile and a private X11 display with software rendering. Browse loaded 6,014 real catalog listings. The ordinary UI admitted the complete Game Boy No-Intro catalog version 20261210-113935 (823,343 bytes of metadata, 2,006 entries); the catalog inspector reported verified admission. The USA region filter showed 680 entries: 679 unchecked and one needing review, zero selected sources. The first visible row, 10-Pin Bowling (USA) (Proto), was selected. The two unedited 1600 × 960 Plan & review window captures preserve the same selected row, region, state counts, scroll position and build; only the appearance changes. Both were visually inspected for publication safety. No game payloads, private collections, source discovery, transfers or external credentials were used. The original capture files were transferred byte-exactly and independently rehashed. The disposable container was removed.

- Light SHA-256: `a842e6355c08981e863d441358b7d063f9248061d8dbc6d4f244cba7ce507381`.
- Dark SHA-256: `37fddce250ac2be9714884f725791e17854cc4007bcbd9b5a873441cb5c42188`.

The previous historical matched pair is retained in Git history. The earlier failed blank-window and incompatible local DAT attempts are not publication assets.

## Matched Distro captures

Captured December 13, 2026 (UTC), from the actual packaged Linux desktop candidate at application source `e155e40816a0d36a904e98e7f9d64f8aca3aa3fc`, executable SHA-256 `7694f7721eee3dade23cbd9c2a033d6a0b15cbaec52da92027d0b9882e083a80`. Candidate identity was checked against the existing [qualification](https://github.com/zevarix/retro-gateway/issues/2); the private application repository and release assets were not changed.

An isolated sample Archive and application profile were created on Ubuntu 26.04 with a private Xvfb display, using the previously documented 65,536-byte Black Castle homebrew sample and an unchanged Game Boy No-Intro DAT (version 2026.11.14, 2,144 entries). The qualified CLI prepared the Archive, bound only the new intake, completed a scan and imported the DAT. The result recorded one hashed available file, one matched content, no pending reviews and no source modification. The native desktop was then opened normally, with the matched Library row selected and Details opened. Both original 1600 × 960 PNG window captures were visually inspected: the same game, row, viewport, details and status are visible, and the appearance control was the only changed setting. Neither image includes the private collection, absolute filesystem paths, credentials or game artwork. The desktop closed normally (exit 0), and original and copied sample hashes were unchanged. No archive materialization or export was performed in this screenshot-only exercise.

- Sample SHA-256: `1f84ee8b1f65775bf9f50a130a49531aa825345ad1fee955bf35a532f7d24cf1`.
- DAT SHA-256: `521bba4ab57c5beeb0f4d836c95235163d0651b1483dfd9e1814f19e2ea44118`.
- Light SHA-256: `5219e4a124c4585e0e3ed9ced5bde262494fc7ae2a503829f292906734a8ea33`.
- Dark SHA-256: `783b3713bd643d0fdc7c3fa6fbab37f088e6e73ccc4c2f3034bfb2ebcf6caaa8`.

## Matched Retro Media gallery captures

Captured directly from `retro-media/docs/index.html` at 1440 × 900 with the same viewport, icon selection (`32x`) and Split preview mode; only the Light/Dark surface toggle changed between captures.

- Light SHA-256: `e133e9280f948b6eccbbc9a6704a3a41c2519cc4738a09fddb012f3af7c7a806`.
- Dark SHA-256: `0a50ba48db7356e836042ac6d221f3a3614ae5c165eddeeb752d98f49f115096`.

## Review status

All three featured applications now have genuine matching-screen light/dark pairs, with their actual build and capture provenance recorded. Fetcher's new pair is a native development capture of the same application source tree qualified on Windows and Mac. Distro retains the qualified e155e40 candidate walkthrough; Arcade Builders retains its documented pair. Refresh assets when material application UI changes warrant it. The images demonstrate the pictured states, not release readiness.
