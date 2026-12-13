import { mkdir, readFile, writeFile } from "node:fs/promises";

const families = ["archivo", "barlow-condensed", "exo-2", "silkscreen", "space-mono"];
const output = new URL("../dist/licenses/", import.meta.url);
await mkdir(output, { recursive: true });
const notices = await Promise.all(families.map(async (family) => {
  const source = new URL(`../node_modules/@fontsource/${family}/LICENSE`, import.meta.url);
  const license = await readFile(source, "utf8");
  if (!license.trim()) throw new Error(`Missing font license for ${family}`);
  return `@fontsource/${family}\n\n${license}`;
}));
await writeFile(new URL("fonts.txt", output), notices.join("\n\n---\n\n"), "utf8");
