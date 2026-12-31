import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, readFile } from "node:fs/promises";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { palettes } from "../src/data/themes.ts";

const url = "http://127.0.0.1:4321";
const captureDir = "artifacts/browser";

test("catalogue: appearance, authentic captures, navigation and responsive layouts", async () => {
  const server = spawn(process.execPath, ["node_modules/astro/bin/astro.mjs", "preview", "--host", "127.0.0.1", "--port", "4321"], {
    stdio: ["ignore", "ignore", "inherit"],
  });
  let browser: Awaited<ReturnType<typeof chromium.launch>> | undefined;
  try {
    let ready = false;
    for (let attempt = 0; attempt < 80; attempt += 1) {
      try { ready = (await fetch(url)).ok; if (ready) break; } catch { /* Wait for preview startup. */ }
      await new Promise(resolve => setTimeout(resolve, 250));
    }
    assert.ok(ready, "The built Astro preview must respond");
    browser = await chromium.launch({headless:true});
    await mkdir(captureDir,{recursive:true});
    for (const viewport of [{width:1440,height:900},{width:390,height:844},{width:3840,height:2160}]) {
      const context = await browser.newContext({viewport,colorScheme:"light",reducedMotion:"reduce"});
      try {
        const page = await context.newPage();
        const errors:string[] = [];
        const externalRequests:string[]=[];
        page.on("request",request=>{if(!request.url().startsWith(url)&&!request.url().startsWith("data:"))externalRequests.push(request.url());});
        page.on("pageerror",error=>errors.push(error.message));
        await page.goto(url);
        await page.waitForFunction(()=>document.documentElement.dataset["mode"]==="light");
        for (const mode of ["light","dark"] as const) {
          await page.locator(`header.masthead [data-appearance="${mode}"]`).click();
          await page.waitForFunction(expected=>document.documentElement.dataset["mode"]===expected,mode);
          assert.equal(await page.locator(`[data-appearance="${mode}"][aria-pressed="true"]`).count(),2);
          assert.equal(await page.locator(".swatch-card[aria-pressed='true']").count(),1);
          assert.equal(await page.locator(`.capture-${mode}:visible img`).count(),4);
          assert.equal(await page.locator(`.capture-${mode==="light"?"dark":"light"}:visible img`).count(),0);
          for (const img of await page.locator(`.capture-${mode}:visible img`).all()) {
            await img.scrollIntoViewIfNeeded();
            await img.evaluate(element=>(element as HTMLImageElement).decode());
            assert.ok(await img.evaluate(element=>(element as HTMLImageElement).naturalWidth>0));
          }
          const themeGallery = page.locator("#themes");
          assert.equal(await themeGallery.getByRole("link",{name:"Explore Zevarix Themes ↗",exact:true}).getAttribute("href"),"https://themes.zevarix.com/");
          assert.equal(await themeGallery.getByRole("link",{name:"GitHub repository",exact:true}).getAttribute("href"),"https://github.com/zevarix/themes");
          const mediaGallery = page.locator("#media");
          assert.equal(await mediaGallery.getByRole("link",{name:"Explore Retro Media Gallery ↗",exact:true}).getAttribute("href"),"https://zevarix.github.io/retro-media/");
          assert.equal(await mediaGallery.getByRole("link",{name:"GitHub repository",exact:true}).getAttribute("href"),"https://github.com/zevarix/retro-media");
          const footer = page.locator("footer.colophon");
          assert.equal(await footer.getByRole("link",{name:"Zevarix Themes ↗",exact:true}).getAttribute("href"),"https://themes.zevarix.com/");
          assert.equal(await footer.getByRole("link",{name:"Retro Media ↗",exact:true}).getAttribute("href"),"https://zevarix.github.io/retro-media/");
          for (const [name,href] of [
            ["Maintained by Peder Klockmann","https://www.pederklockmann.com/"],
            ["Zevarix Studios","https://zevarix.com/"],
          ] as const) {
            const link = footer.getByRole("link",{name,exact:true});
            assert.equal(await link.count(),1);
            assert.ok(await link.isVisible());
            assert.equal(await link.getAttribute("href"),href);
          }
          assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"Horizontal overflow at "+viewport.width);
          await page.evaluate(()=>document.fonts.ready);
          await page.evaluate(()=>scrollTo(0,0));
          await page.screenshot({path:`${captureDir}/${viewport.width}-${mode}.png`,fullPage:viewport.width!==3840,animations:"disabled"});
        }
        await page.locator(".swatch-card[data-palette='nes']").click();
        assert.equal(await page.locator("html").getAttribute("data-palette"),"nes");
        assert.equal(await page.locator("html").getAttribute("data-mode"),"dark");
        await page.reload();
        await page.waitForFunction(()=>document.documentElement.dataset["palette"]==="nes");
        assert.equal(await page.locator("html").getAttribute("data-mode"),"dark");
        await page.keyboard.press("Control+k");
        await page.locator("#jumpInput").fill("Arcade Builders");
        await page.locator("#jumpInput").press("Enter");
        assert.equal(new URL(page.url()).hash,"#arcade");
        await page.keyboard.press("Control+k");
        await page.keyboard.press("Escape");
        assert.equal(await page.locator("#jumpDialog").evaluate(element=>(element as HTMLDialogElement).open),false);
        assert.deepEqual(errors,[]);
        assert.deepEqual(externalRequests,[],"Site resources must be self-contained");
        if(viewport.width===3840) {
          const frame=await page.locator("#frame").boundingBox();
          assert.ok(frame && frame.width>=viewport.width*.65,"4K frame must use the available space");
        }
      } finally { await context.close(); }
    }
    const auditContext = await browser.newContext({viewport:{width:1440,height:900},colorScheme:"light",reducedMotion:"reduce"});
    try {
      const page=await auditContext.newPage();
      await page.goto(url);
      await page.waitForFunction(()=>document.documentElement.dataset["mode"]==="light");
      const canonical = "https://retrogateway.com/";
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), canonical);
      assert.equal(await page.locator('meta[property="og:url"]').getAttribute("content"), canonical);
      assert.equal(await page.locator('meta[property="og:type"]').getAttribute("content"), "website");
      const socialUrl = canonical + "og-image.png";
      assert.equal(await page.locator('meta[property="og:image"]').getAttribute("content"), socialUrl);
      assert.equal(await page.locator('meta[name="twitter:image"]').getAttribute("content"), socialUrl);
      assert.equal(await page.locator('meta[name="twitter:card"]').getAttribute("content"), "summary_large_image");
      assert.equal(await page.locator('meta[property="og:image:width"]').getAttribute("content"), "1280");
      assert.equal(await page.locator('meta[property="og:image:height"]').getAttribute("content"), "640");
      const social = await page.request.get(url + "/og-image.png");
      assert.ok(social.ok());
      assert.match(social.headers()["content-type"] ?? "", /^image\/png/);
      const socialBytes = await social.body();
      assert.equal(socialBytes.subarray(0,8).toString("hex"), "89504e470d0a1a0a");
      assert.equal(socialBytes.readUInt32BE(16), 1280);
      assert.equal(socialBytes.readUInt32BE(20), 640);
      assert.ok(socialBytes.length < 1_000_000, "Social image must be below 1 MB");
      const integrity = await page.evaluate(() => {
        const ids = [...document.querySelectorAll<HTMLElement>("[id]")].map(element => element.id);
        return {
          duplicateIds: ids.filter((id, index) => ids.indexOf(id) !== index),
          brokenAnchors: [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
            .map(link => link.getAttribute("href") ?? "")
            .filter(href => !document.getElementById(href.slice(1))),
          localLinks: [...new Set([...document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')]
            .map(link => link.getAttribute("href") ?? ""))],
        };
      });
      assert.deepEqual(integrity.duplicateIds, []);
      assert.deepEqual(integrity.brokenAnchors, []);
      for (const path of integrity.localLinks) {
        assert.ok((await page.request.get(new URL(path, url).href)).ok(), `Broken local link: ${path}`);
      }
      const robots = await page.request.get(url + "/robots.txt");
      assert.ok(robots.ok());
      assert.ok((await robots.text()).includes("Sitemap: " + canonical + "sitemap.xml"));
      const sitemap = await page.request.get(url + "/sitemap.xml");
      assert.ok(sitemap.ok());
      assert.ok((await sitemap.text()).includes("<loc>" + canonical + "</loc>"));
      const notices = await page.request.get(url + "/licenses/fonts.txt");
      assert.ok(notices.ok());
      const noticeText = await notices.text();
      for (const family of ["archivo", "barlow-condensed", "exo-2", "silkscreen", "space-mono"]) {
        const license = await readFile(new URL(`../node_modules/@fontsource/${family}/LICENSE`, import.meta.url), "utf8");
        assert.ok(noticeText.includes(license), `Incomplete font license: ${family}`);
      }
      const themesLicense = await page.request.get(url + "/licenses/themes.txt");
      assert.ok(themesLicense.ok());
      assert.equal(await themesLicense.text(), await readFile(new URL("../public/licenses/themes.txt", import.meta.url), "utf8"));
      const exportPromise = page.waitForEvent("download");
      await page.getByRole("button",{name:"Export gallery palettes (JSON)"}).click();
      const galleryDownload = await exportPromise;
      assert.equal(galleryDownload.suggestedFilename(),"retro-gateway-palettes.json");
      const galleryExport: unknown = JSON.parse(await readFile(await galleryDownload.path(),"utf8"));
      assert.deepEqual(galleryExport,{pack:"retro-gateway-gallery",palettes});
      const ids=await page.locator(".swatch-card").evaluateAll(cards=>cards.map(card=>card.getAttribute("data-palette")).filter((id):id is string=>id!==null));
      const violations:string[]=[];
      for(const id of ids) {
        await page.locator(`.swatch-card[data-palette="${id}"]`).click();
        for(const mode of ["light","dark"] as const) {
          await page.locator(`header.masthead [data-appearance="${mode}"]`).click();
          await page.waitForFunction(expected=>document.documentElement.dataset["mode"]===expected,mode);
          const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa","best-practice"]).analyze();
          for(const v of result.violations) violations.push(`${id}/${mode}: ${v.id} ${v.nodes.map(node=>node.target.join(" ")+" "+node.failureSummary).join("; ")}`);
        }
      }
      assert.deepEqual(violations,[],"Accessibility violations across theme gallery");
    } finally { await auditContext.close(); }
    const context = await browser.newContext({colorScheme:"dark"});
    try {
      const page = await context.newPage();
      await page.goto(url);
      await page.waitForFunction(()=>document.documentElement.dataset["mode"]==="dark");
      assert.equal(await page.locator(".capture-dark:visible img").count(),4);
    } finally { await context.close(); }
  } finally {
    await browser?.close();
    server.kill("SIGTERM");
  }
});
