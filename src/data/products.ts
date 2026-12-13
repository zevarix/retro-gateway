export type Mode = "light" | "dark";
export interface Capture { file: string; alt: string; label: string }
export interface Product { id: string; number: string; role: string; page: string; name: string; tagline: string; status: string; statusClass: string; note: string; keywords: string; copy: string; features: readonly (readonly [string,string])[]; spec: readonly (readonly [string,string])[]; links: readonly (readonly [string,string])[]; captures: Record<Mode,Capture>; provenance: string; captureLink: string }
export const products = [
  {
    "id": "rg001",
    "number": "RG-001",
    "role": "Acquisition",
    "page": "02",
    "name": "Retro Fetcher",
    "tagline": "Complete your collection.",
    "status": "In qualification",
    "statusClass": "blue",
    "note": "First public release pending",
    "keywords": "Catalog · Search · Verify",
    "copy": "Find missing files from DAT or FixDAT metadata. Review source candidates, approve the selected downloads and destination, and verify acquired bytes against the catalog. Use the desktop app or CLI, on its own or with Retro Distro.",
    "features": [
      [
        "Catalog-based plans.",
        "Browse catalogs or open a DAT or FixDAT; review the files and sources before downloading."
      ],
      [
        "Verification and recovery.",
        "Check downloaded files against expected identities; review mismatches and resume incomplete work."
      ],
      [
        "Verified handoff.",
        "Bring currently verified files back to Distro for a separate reviewed import."
      ]
    ],
    "spec": [
      [
        "Role",
        "Find, download and verify missing files"
      ],
      [
        "Stack",
        "Rust · native desktop and CLI"
      ],
      [
        "License",
        "Apache-2.0"
      ],
      [
        "Status",
        "Development candidates; first public release pending"
      ]
    ],
    "links": [
      [
        "Explore Fetcher ↗",
        "https://retrofetcher.com/"
      ],
      [
        "Read the guides",
        "https://retrofetcher.com/docs/"
      ]
    ],
    "captures": {
      "light": {
        "file": "fetcher-light.png",
        "alt": "Retro Fetcher Plan and review with a selected source for Tobu Tobu Girl Deluxe in the Game Boy Color catalog, light mode",
        "label": "Plan & review · Linux 5a78b43 · Light"
      },
      "dark": {
        "file": "fetcher-dark.png",
        "alt": "Retro Fetcher Plan and review with the same selected Game Boy Color catalog row, dark mode",
        "label": "Plan & review · Linux 5a78b43 · Dark"
      }
    },
    "provenance": "Matched native qualification captures of the same real catalog record; historical build 5a78b43.",
    "captureLink": "https://github.com/zevarix/retro-fetcher/blob/2df29481fea12cc3d4934f46988aac49d6b1174e/docs/design/2026-12-05-catalog-desktop-redesign/native-final-qualification/README.md"
  },
  {
    "id": "rg002",
    "number": "RG-002",
    "role": "Management",
    "page": "03",
    "name": "Retro Distro",
    "tagline": "Manage your collection.",
    "status": "In development",
    "statusClass": "amber",
    "note": "Development previews",
    "keywords": "Identify · Organize · Export",
    "copy": "Identify files you already have, review catalog matches, and build a verified managed archive without moving your original sources. Create libraries and export a separate, organized copy for your chosen frontend.",
    "features": [
      [
        "Identify and verify.",
        "Hash and match source files against preservation catalogs; surface unknown or ambiguous matches."
      ],
      [
        "Preserve original sources.",
        "Archive selected files under an inspectable plan, with verification evidence."
      ],
      [
        "Find missing files.",
        "Export FixDAT metadata for Fetcher and review the returned files."
      ],
      [
        "Prepare for play.",
        "Build libraries and verified exports in supported frontend layouts."
      ]
    ],
    "spec": [
      [
        "Role",
        "Local collection management and preservation"
      ],
      [
        "Stack",
        "Rust · native desktop and CLI"
      ],
      [
        "Exports",
        "Standard folders · ES-DE · RomM · Batocera"
      ],
      [
        "Status",
        "Development previews"
      ]
    ],
    "links": [
      [
        "Explore Distro ↗",
        "https://retrodistro.com/"
      ],
      [
        "Read the guides",
        "https://retrodistro.com/docs/"
      ]
    ],
    "captures": {
      "light": {
        "file": "distro-light.png",
        "alt": "Retro Distro Library showing Black Castle (World), a matched and hashed Game Boy file, with file details open in light mode",
        "label": "Library · Linux e155e40 · Light"
      },
      "dark": {
        "file": "distro-dark.png",
        "alt": "Retro Distro Library showing the same matched and hashed Black Castle (World) record with file details open in dark mode",
        "label": "Library · Linux e155e40 · Dark"
      }
    },
    "provenance": "Matched native captures from the qualified Linux e155e40 candidate; real homebrew sample.",
    "captureLink": "https://github.com/zevarix/retro-gateway/issues/2"
  },
  {
    "id": "arcade",
    "number": "RG-003",
    "role": "Hardware",
    "page": "04",
    "name": "Arcade Builders",
    "tagline": "Design first. Drill second.",
    "status": "Early development",
    "statusClass": "blue",
    "note": "Open-source web project",
    "keywords": "Plan · Measure · Build",
    "copy": "Plan a fight stick or arcade control panel in real dimensions. Try button arrangements and component colors, check spacing, and export a measured design before you cut the panel. Practical building guides sit beside the controller studio.",
    "features": [
      [
        "Measured workspace.",
        "Work in inches or millimeters with grid, snapping and precise position fields."
      ],
      [
        "Flexible layouts.",
        "Arrange joysticks and buttons, move groups and try layout presets."
      ],
      [
        "Keep your designs.",
        "Save local projects, export editable JSON or measured drawings. No account required."
      ]
    ],
    "spec": [
      [
        "Role",
        "Arcade controller planning and handbook"
      ],
      [
        "Stack",
        "Strict TypeScript · web"
      ],
      [
        "License",
        "MIT"
      ],
      [
        "Status",
        "Early development"
      ]
    ],
    "links": [
      [
        "Explore Arcade Builders ↗",
        "https://arcade.builders/"
      ],
      [
        "View the repository",
        "https://github.com/zevarix/arcade-builders"
      ]
    ],
    "captures": {
      "light": {
        "file": "arcade-light.webp",
        "alt": "Arcade Builders measured controller studio in the NES light palette",
        "label": "Controller studio · NES · Light"
      },
      "dark": {
        "file": "arcade-dark.webp",
        "alt": "Arcade Builders measured controller studio in the NES dark palette",
        "label": "Controller studio · NES · Dark"
      }
    },
    "provenance": "Matched light/dark screenshots from the project README.",
    "captureLink": "https://github.com/zevarix/arcade-builders"
  }
] as const satisfies readonly Product[];
