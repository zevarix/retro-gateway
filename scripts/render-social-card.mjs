import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root));
const font = async (family, file, weight) => {
  const bytes = await read(`node_modules/@fontsource/${family}/files/${file}.woff2`);
  return `@font-face{font-family:${family};src:url(data:font/woff2;base64,${bytes.toString("base64")}) format("woff2");font-weight:${weight};font-style:normal;font-display:block}`;
};
const fonts = await Promise.all([
  font("silkscreen", "silkscreen-latin-700-normal", 700),
  font("archivo", "archivo-latin-400-normal", 400),
  font("archivo", "archivo-latin-600-normal", 600),
  font("space-mono", "space-mono-latin-400-normal", 400),
]);
const icon = (await read("public/favicon.svg")).toString("base64");
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Retro Gateway social preview</title><style>
  ${fonts.join("\n")}
  *{box-sizing:border-box}html,body{margin:0;width:1280px;height:640px;overflow:hidden}
  body{background:#171719;color:#f4f2ec;font:24px archivo,sans-serif}
  .stripe{height:12px;display:grid;grid-template-columns:repeat(4,1fr)}
  .stripe i:nth-child(1){background:#d63a2f}.stripe i:nth-child(2){background:#f0b429}.stripe i:nth-child(3){background:#2f9e57}.stripe i:nth-child(4){background:#2b5fc7}
  main{padding:48px 64px 34px;height:628px;display:flex;flex-direction:column}
  header{display:flex;align-items:center;gap:22px;padding-bottom:26px;border-bottom:1px solid #414146}
  header img{width:84px;height:84px;image-rendering:pixelated}
  .brand{font:700 43px silkscreen,monospace;letter-spacing:-1px;line-height:1}
  .brand strong{color:#ef625c}.eyebrow{font:400 17px space-mono,monospace;letter-spacing:2px;color:#b8b7b5;text-transform:uppercase;margin-top:12px}
  h1{font:700 64px/1.18 silkscreen,monospace;letter-spacing:-2px;margin:31px 0 9px}
  p{font:400 29px/1.32 archivo,sans-serif;color:#d9d8d5;margin:0}
  .projects{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:31px}
  article{padding:20px 22px 18px;background:#242427;border:1px solid #414146;border-radius:8px;min-height:114px}
  article b{display:block;font:600 25px archivo,sans-serif;margin-bottom:8px}
  article span{font:400 19px archivo,sans-serif;color:#c9c8c5}
  footer{display:flex;justify-content:space-between;align-items:center;font:400 18px space-mono,monospace;color:#b8b7b5;margin-top:auto;padding-top:20px}
  footer strong{color:#f4f2ec;font-weight:400}
  </style></head><body><div class="stripe"><i></i><i></i><i></i><i></i></div><main>
  <header><img src="data:image/svg+xml;base64,${icon}" alt=""><div><div class="brand">Retro<strong>Gateway</strong></div><div class="eyebrow">The Retro Gateway Collection</div></div></header>
  <h1>The collection.</h1><p>Discover, preserve, and build.<br>Focused tools for the retro gaming hobby.</p>
  <div class="projects"><article><b>Retro Fetcher</b><span>Complete your collection.</span></article><article><b>Retro Distro</b><span>Manage your collection.</span></article><article><b>Arcade Builders</b><span>Design first. Drill second.</span></article></div>
  <footer><span>Powered by Zevarix Themes</span><strong>retrogateway.com</strong></footer>
  </main></body></html>`);
  await page.evaluate(() => document.fonts.ready);
  if (!(await page.evaluate(() => document.fonts.check("700 43px silkscreen") && document.fonts.check("600 25px archivo")))) {
    throw new Error("Required local fonts did not load");
  }
  if (!(await page.evaluate(() => document.documentElement.scrollWidth === 1280 && document.documentElement.scrollHeight === 640))) {
    throw new Error("Social card overflows its canvas");
  }
  await page.screenshot({ path: fileURLToPath(new URL("public/og-image.png", root)), animations: "disabled" });
} finally {
  await browser.close();
}
