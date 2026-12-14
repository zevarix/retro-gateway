import { test } from "node:test";
import assert from "node:assert/strict";
import { indexNowKeyFile, publicationPaths, verifyResponse } from "../scripts/verify-publication.mjs";

const canonical = "https://retrogateway.com/";
const expected = Buffer.from("reviewed bytes");
const respond = (body, options) => async () => new Response(body, options);

test("publication accepts exact nonempty artifact bytes", async () => {
  const result = await verifyResponse(canonical, canonical, expected, respond(expected));
  assert.equal(result.bytes, expected.length);
});

test("publication rejects a successful empty, truncated or incorrect body", async () => {
  for (const body of ["", "reviewed", "rejected bytes", "reviewed bytes plus more"]) {
    await assert.rejects(verifyResponse(canonical, canonical, expected, respond(body)), /Response (length|bytes)/);
  }
  await assert.rejects(verifyResponse(canonical, canonical, Buffer.alloc(0), respond("")), /artifact is empty/);
});

test("publication rejects non-200 responses", async () => {
  await assert.rejects(verifyResponse(canonical, canonical, expected, respond(expected, { status: 503 })), /503/);
});

test("publication follows HTTP entry and HTTPS www redirects only to canonical HTTPS", async () => {
  const visited = [];
  const request = async url => {
    visited.push(url);
    if (url === "http://www.retrogateway.com/") {
      return new Response(null, { status: 301, headers: { location: "https://www.retrogateway.com/" } });
    }
    if (url === "https://www.retrogateway.com/") {
      return new Response(null, { status: 301, headers: { location: canonical } });
    }
    return new Response(expected);
  };
  await verifyResponse("http://www.retrogateway.com/", canonical, expected, request);
  assert.deepEqual(visited, ["http://www.retrogateway.com/", "https://www.retrogateway.com/", canonical]);
  await assert.rejects(verifyResponse("http://retrogateway.com/", canonical, expected, respond(expected)), /Unexpected final response/);
});

test("publication rejects downgrades, foreign hosts, wrong paths and redirect loops", async () => {
  for (const location of ["http://retrogateway.com/", "https://example.com/", canonical + "index.html"]) {
    await assert.rejects(verifyResponse(canonical, canonical, expected, respond(null, { status: 301, headers: { location } })), /Unexpected redirect/);
  }
  await assert.rejects(verifyResponse(canonical, canonical, expected, respond(null, { status: 301, headers: { location: canonical } })), /Too many redirects/);
});

test("publication checks both root representations, crawler files and aliases", () => {
  assert.equal(publicationPaths.length, 11);
  for (const path of ["/index.html", "/robots.txt", "/sitemap.xml", "/og-image.png", "/licenses/fonts.txt", "/licenses/themes.txt", "/" + indexNowKeyFile]) {
    assert.ok(publicationPaths.some(([url, file]) => url === "https://retrogateway.com" + path && file === path));
  }
});
