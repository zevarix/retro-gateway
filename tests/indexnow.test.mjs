import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { indexNowKeyFile } from "../scripts/verify-publication.mjs";
import { notifyHomepage } from "../scripts/notify-indexnow.mjs";

const homepage = "https://retrogateway.com/";
const page = Buffer.from("reviewed homepage");
const key = await readFile(new URL("../public/" + indexNowKeyFile, import.meta.url));
const marker = homepage + indexNowKeyFile;
const endpoint = "https://api.indexnow.org/indexnow";

test("public marker name and bytes agree", () => {
  assert.match(key.toString("ascii"), /^[a-f0-9]{32}$/);
  assert.equal(indexNowKeyFile, "indexnow-" + key.toString("ascii") + ".txt");
});

test("notifies only one canonical URL after live body and marker match", async () => {
  for (const status of [200, 202]) {
    const calls = [];
    const request = async (url, options) => {
      calls.push(url);
      if (url === homepage) return new Response(page);
      if (url === marker) return new Response(key);
      assert.equal(url, endpoint);
      assert.equal(options.method, "POST");
      assert.equal(options.redirect, "error");
      assert.deepEqual(JSON.parse(options.body), {
        host: "retrogateway.com", key: key.toString("ascii"), keyLocation: marker, urlList: [homepage],
      });
      return new Response(null, { status });
    };
    assert.equal(await notifyHomepage(page, key, request), status);
    assert.deepEqual(calls, [homepage, marker, endpoint]);
  }
});

test("never submits when marker or homepage is absent, changed or invalid", async () => {
  for (const broken of [homepage, marker]) {
    await assert.rejects(notifyHomepage(page, key, async url => {
      assert.notEqual(url, endpoint);
      return new Response(url === broken ? "" : url === homepage ? page : key);
    }), /Response length/);
  }
  await assert.rejects(notifyHomepage(page, Buffer.from("bad"), async () => {
    assert.fail("must validate local marker before network requests");
  }), /Invalid IndexNow/);
});

test("rejected or uncertain POST is never retried", async () => {
  for (const failure of [429, 403, 500, "network"]) {
    let posts = 0;
    await assert.rejects(notifyHomepage(page, key, async url => {
      if (url === homepage) return new Response(page);
      if (url === marker) return new Response(key);
      assert.equal(url, endpoint);
      posts++;
      if (failure === "network") throw new Error("connection lost");
      return new Response(null, { status: failure });
    }));
    assert.equal(posts, 1);
  }
});
