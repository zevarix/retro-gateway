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
  const sourceBlobs = new Map([
    ["gaming/consoles/nintendo/themes.json","cf5b88800916839ec1a4d34091944ac1fd050b83"],
    ["gaming/consoles/sega/themes.json","33dab35d9ca2e7cdb3ffc47a43b63e9e299fc4ae"],
    ["gaming/arcade/themes.json","1beccfc6b3476327b5c71ea130a3d1176344828b"],
  ]);
  for (const p of palettes) {
    if (!p.upstream) continue;
    assert.equal(p.upstream.repository,"https://github.com/zevarix/themes");
    assert.equal(p.upstream.commit,"fdd5374ee9d052a859731a2527a211d43b65b006");
    assert.equal(p.upstream.blob,sourceBlobs.get(p.upstream.path));
    assert.ok(p.upstream.id);
    assert.equal(p.proposal,false);
  }
  assert.equal(palettes.filter(p=>p.proposal).length,2);
  assert.equal(getPalette("unknown").id,"grey-box");
  assert.equal(isMode("system"),false);
  for(const p of palettes){assert.equal(p.pop.length,4);for(const mode of ["light","dark"] as const)for(const value of Object.values(p[mode]))assert.match(value,/^#[\da-f]{3}([\da-f]{3})?$/i);}
});
