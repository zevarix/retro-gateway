import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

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
          assert.equal(await page.locator(`.capture-${mode}:visible img`).count(),3);
          assert.equal(await page.locator(`.capture-${mode==="light"?"dark":"light"}:visible img`).count(),0);
          for (const img of await page.locator(`.capture-${mode}:visible img`).all()) {
            await img.scrollIntoViewIfNeeded();
            await img.evaluate(element=>(element as HTMLImageElement).decode());
            assert.ok(await img.evaluate(element=>(element as HTMLImageElement).naturalWidth>0));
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
      assert.equal(await page.locator(".capture-dark:visible img").count(),3);
    } finally { await context.close(); }
  } finally {
    await browser?.close();
    server.kill("SIGTERM");
  }
});
