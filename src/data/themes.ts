import type { Mode } from "./products";
export interface Tokens { ground:string; card:string; panel:string; ink:string; ink2:string; ink3:string; line:string; sidebar:string; detail:string }
export interface Palette { id:string; name:string; proposal:boolean; source:string; upstream:{repository:string;commit:string;path:string;blob:string;id:string}|null; pop:readonly string[]; light:Tokens; dark:Tokens }
export const palettes = [
  {
    "id": "grey-box",
    "name": "Grey Box",
    "proposal": false,
    "pop": [
      "#d0342c",
      "#f2b705",
      "#2e7d4f",
      "#2456a6"
    ],
    "light": {
      "ground": "#e8e8e6",
      "card": "#fbfbfa",
      "panel": "#d9d9d6",
      "ink": "#1c1c1e",
      "ink2": "#4a4a4e",
      "ink3": "#5c5c60",
      "line": "#c4c4c0",
      "sidebar": "#232326",
      "detail": "#3d4a5c"
    },
    "dark": {
      "ground": "#171719",
      "card": "#212124",
      "panel": "#2a2a2e",
      "ink": "#f2f2f0",
      "ink2": "#c9c9c6",
      "ink3": "#a3a39e",
      "line": "#3a3a3e",
      "sidebar": "#101012",
      "detail": "#9db4cc"
    },
    "source": "Gateway Grey Box adaptation",
    "upstream": null
  },
  {
    "id": "nes",
    "name": "NES",
    "proposal": false,
    "source": "Zevarix Themes",
    "upstream": {
      "repository": "https://github.com/zevarix/themes",
      "commit": "fdd5374ee9d052a859731a2527a211d43b65b006",
      "path": "gaming/consoles/nintendo/themes.json",
      "blob": "cf5b88800916839ec1a4d34091944ac1fd050b83",
      "id": "nessy"
    },
    "pop": [
      "#e60012",
      "#111111",
      "#767676",
      "#c8c8c2"
    ],
    "light": {
      "ground": "#e8e8e6",
      "card": "#f7f7f4",
      "panel": "#dededb",
      "ink": "#191919",
      "ink2": "#4c4c4c",
      "ink3": "#7d7d7d",
      "line": "#cfcfcb",
      "sidebar": "#101010",
      "detail": "#8a8a84"
    },
    "dark": {
      "ground": "#161616",
      "card": "#232323",
      "panel": "#2b2b2b",
      "ink": "#f0f0ec",
      "ink2": "#adadad",
      "ink3": "#7d7d7d",
      "line": "#3a3a3a",
      "sidebar": "#080808",
      "detail": "#6a6a6a"
    }
  },
  {
    "id": "snes",
    "name": "SNES",
    "proposal": false,
    "source": "Zevarix Themes",
    "upstream": {
      "repository": "https://github.com/zevarix/themes",
      "commit": "fdd5374ee9d052a859731a2527a211d43b65b006",
      "path": "gaming/consoles/nintendo/themes.json",
      "blob": "cf5b88800916839ec1a4d34091944ac1fd050b83",
      "id": "snessy"
    },
    "pop": [
      "#e60012",
      "#f7c500",
      "#009944",
      "#0068b7"
    ],
    "light": {
      "ground": "#e7e3f1",
      "card": "#faf9fc",
      "panel": "#dcd5ee",
      "ink": "#2b2442",
      "ink2": "#5a517c",
      "ink3": "#8b82a8",
      "line": "#cec7e4",
      "sidebar": "#382c63",
      "detail": "#8b82a8"
    },
    "dark": {
      "ground": "#1d1831",
      "card": "#282240",
      "panel": "#312a4d",
      "ink": "#ece8f8",
      "ink2": "#b4abd3",
      "ink3": "#877fa8",
      "line": "#413a66",
      "sidebar": "#130e24",
      "detail": "#877fa8"
    }
  },
  {
    "id": "gamecube",
    "name": "GameCube",
    "proposal": false,
    "source": "Zevarix Themes",
    "upstream": {
      "repository": "https://github.com/zevarix/themes",
      "commit": "fdd5374ee9d052a859731a2527a211d43b65b006",
      "path": "gaming/consoles/nintendo/themes.json",
      "blob": "cf5b88800916839ec1a4d34091944ac1fd050b83",
      "id": "cubed"
    },
    "pop": [
      "#009944",
      "#e60012",
      "#f7c500",
      "#5f4bb6"
    ],
    "light": {
      "ground": "#e5e2f6",
      "card": "#faf9ff",
      "panel": "#d7d1f3",
      "ink": "#251d4e",
      "ink2": "#554a8c",
      "ink3": "#8a7fb8",
      "line": "#c7bff1",
      "sidebar": "#2d2370",
      "detail": "#2b2b30"
    },
    "dark": {
      "ground": "#161130",
      "card": "#221a47",
      "panel": "#2a2157",
      "ink": "#eae6ff",
      "ink2": "#b3a9dd",
      "ink3": "#857bb5",
      "line": "#3d3273",
      "sidebar": "#0e0926",
      "detail": "#8a8a92"
    }
  },
  {
    "id": "game-boy",
    "name": "Game Boy",
    "proposal": false,
    "source": "Zevarix Themes",
    "upstream": {
      "repository": "https://github.com/zevarix/themes",
      "commit": "fdd5374ee9d052a859731a2527a211d43b65b006",
      "path": "gaming/consoles/nintendo/themes.json",
      "blob": "cf5b88800916839ec1a4d34091944ac1fd050b83",
      "id": "dotty"
    },
    "pop": [
      "#0f380f",
      "#306230",
      "#8bac0f",
      "#9bbc0f"
    ],
    "light": {
      "ground": "#e6e6df",
      "card": "#f4f4ed",
      "panel": "#dbdbcf",
      "ink": "#1e1e22",
      "ink2": "#4f4f4a",
      "ink3": "#80807a",
      "line": "#cdcdc2",
      "sidebar": "#2b2b30",
      "detail": "#8a8a80"
    },
    "dark": {
      "ground": "#18181d",
      "card": "#232329",
      "panel": "#2b2b33",
      "ink": "#eeeee7",
      "ink2": "#adada6",
      "ink3": "#7e7e78",
      "line": "#38383f",
      "sidebar": "#0f0f12",
      "detail": "#6a6a64"
    }
  },
  {
    "id": "genesis",
    "name": "Genesis / Mega Drive",
    "proposal": false,
    "source": "Zevarix Themes",
    "upstream": {
      "repository": "https://github.com/zevarix/themes",
      "commit": "fdd5374ee9d052a859731a2527a211d43b65b006",
      "path": "gaming/consoles/sega/themes.json",
      "blob": "33dab35d9ca2e7cdb3ffc47a43b63e9e299fc4ae",
      "id": "genny"
    },
    "pop": [
      "#0068b7",
      "#e60012",
      "#111111",
      "#c9a227"
    ],
    "light": {
      "ground": "#e7e7e9",
      "card": "#f7f7f8",
      "panel": "#d7d7da",
      "ink": "#141416",
      "ink2": "#4c4c50",
      "ink3": "#7e7e84",
      "line": "#cfcfd3",
      "sidebar": "#0a0a0c",
      "detail": "#8a8a90"
    },
    "dark": {
      "ground": "#111113",
      "card": "#1e1e21",
      "panel": "#26262a",
      "ink": "#eeeef0",
      "ink2": "#ababaf",
      "ink3": "#7c7c82",
      "line": "#343439",
      "sidebar": "#040405",
      "detail": "#6a6a70"
    }
  },
  {
    "id": "dreamcast",
    "name": "Dreamcast",
    "proposal": false,
    "source": "Zevarix Themes",
    "upstream": {
      "repository": "https://github.com/zevarix/themes",
      "commit": "fdd5374ee9d052a859731a2527a211d43b65b006",
      "path": "gaming/consoles/sega/themes.json",
      "blob": "33dab35d9ca2e7cdb3ffc47a43b63e9e299fc4ae",
      "id": "dreamy"
    },
    "pop": [
      "#ff6a13",
      "#0068b7",
      "#009944",
      "#f7c500"
    ],
    "light": {
      "ground": "#f2f0eb",
      "card": "#ffffff",
      "panel": "#e7e2d6",
      "ink": "#262019",
      "ink2": "#6b5d4a",
      "ink3": "#9a8a72",
      "line": "#ddd5c4",
      "sidebar": "#2b2622",
      "detail": "#a89a80"
    },
    "dark": {
      "ground": "#161210",
      "card": "#221d18",
      "panel": "#2b241d",
      "ink": "#f4ede3",
      "ink2": "#c9bba6",
      "ink3": "#9a8a72",
      "line": "#3a3227",
      "sidebar": "#0c0908",
      "detail": "#77694f"
    }
  },
  {
    "id": "cps2",
    "name": "Capcom CPS-2",
    "proposal": false,
    "source": "Zevarix Themes",
    "upstream": {
      "repository": "https://github.com/zevarix/themes",
      "commit": "fdd5374ee9d052a859731a2527a211d43b65b006",
      "path": "gaming/arcade/themes.json",
      "blob": "1beccfc6b3476327b5c71ea130a3d1176344828b",
      "id": "cps2"
    },
    "pop": [
      "#2456a6",
      "#1f8a4c",
      "#e8722a",
      "#8a8d91"
    ],
    "light": {
      "ground": "#dfe4ee",
      "card": "#f2f4f8",
      "panel": "#c9d2e2",
      "ink": "#101418",
      "ink2": "#484e58",
      "ink3": "#787f8c",
      "line": "#c2cad8",
      "sidebar": "#12325e",
      "detail": "#6a7a90"
    },
    "dark": {
      "ground": "#10151d",
      "card": "#1b2230",
      "panel": "#232c3d",
      "ink": "#eef2f8",
      "ink2": "#a9b2c2",
      "ink3": "#7b8494",
      "line": "#333d4e",
      "sidebar": "#0a1220",
      "detail": "#4d5a6c"
    }
  },
  {
    "id": "arcade-afterglow",
    "name": "Arcade Afterglow",
    "proposal": true,
    "pop": [
      "#38cfe1",
      "#f45c9e",
      "#f6bb4a",
      "#426de3"
    ],
    "light": {
      "ground": "#e5ebf3",
      "card": "#fbfcff",
      "panel": "#d3dfee",
      "ink": "#151e35",
      "ink2": "#465674",
      "ink3": "#536684",
      "line": "#b6c5db",
      "sidebar": "#15203d",
      "detail": "#3266ac"
    },
    "dark": {
      "ground": "#0c1224",
      "card": "#162139",
      "panel": "#1e2c4a",
      "ink": "#edf5ff",
      "ink2": "#b6c7e5",
      "ink3": "#8ea7cc",
      "line": "#35496d",
      "sidebar": "#070c1a",
      "detail": "#70cfea"
    },
    "source": "Gateway design proposal",
    "upstream": null
  },
  {
    "id": "phosphor-terminal",
    "name": "Phosphor Terminal",
    "proposal": true,
    "pop": [
      "#b5e36d",
      "#245c39",
      "#f0bc5b",
      "#7fca9d"
    ],
    "light": {
      "ground": "#e5ebd6",
      "card": "#f8fbed",
      "panel": "#d4dfbf",
      "ink": "#1d3024",
      "ink2": "#405b46",
      "ink3": "#4d6c51",
      "line": "#bdcba9",
      "sidebar": "#152b1d",
      "detail": "#416f39"
    },
    "dark": {
      "ground": "#111d15",
      "card": "#1b2b20",
      "panel": "#25392a",
      "ink": "#e7f5cf",
      "ink2": "#b9cda5",
      "ink3": "#98b78b",
      "line": "#3b5940",
      "sidebar": "#09130b",
      "detail": "#a7dc69"
    },
    "source": "Gateway design proposal",
    "upstream": null
  }
] as const satisfies readonly Palette[];
export const defaultPalette:Palette = palettes[0];
export function getPalette(id:string):Palette { return palettes.find(p => p.id===id) ?? defaultPalette; }
export function isMode(value:unknown):value is Mode { return value==="light" || value==="dark"; }
