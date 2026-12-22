import {test} from "node:test";
import assert from "node:assert/strict";
import {existsSync,readFileSync} from "node:fs";
import {products} from "../src/data/products.ts";
import {palettes,getPalette,isMode} from "../src/data/themes.ts";
test("all featured projects have both genuine mode assets",()=>{
  for(const p of products)for(const mode of ["light","dark"] as const) {
    const path=new URL("../public/screenshots/"+p.captures[mode].file,import.meta.url);
    assert.ok(existsSync(path));assert.ok(readFileSync(path).length>1000);
    assert.ok(p.captures[mode].alt.length>10);
  }
  for(const file of ["media-light.png","media-dark.png"]) {
    const path=new URL("../public/screenshots/"+file,import.meta.url);
    assert.ok(existsSync(path));assert.ok(readFileSync(path).length>1000);
  }
});
test("theme gallery preserves the intended IDs and source attribution",()=>{
  assert.equal(palettes.length,10);assert.equal(new Set(palettes.map(p=>p.id)).size,10);
  assert.equal(palettes.filter(p=>p.upstream!==null).length,7);
  assert.equal(palettes.filter(p=>p.proposal).length,2);
  assert.equal(getPalette("unknown").id,"grey-box");
  assert.equal(isMode("system"),false);
  for(const p of palettes){assert.equal(p.pop.length,4);for(const mode of ["light","dark"] as const)for(const value of Object.values(p[mode]))assert.match(value,/^#[\da-f]{3}([\da-f]{3})?$/i);}
});
