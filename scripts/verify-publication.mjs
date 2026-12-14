import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const origin = "https://retrogateway.com";
export const indexNowKeyFile = "indexnow-ba11e09034a14adfb30a8b84a5f7153e.txt";
const wwwRoot = "https://www.retrogateway.com/";
const redirectStatuses = new Set([301, 302, 303, 307, 308]);

export const publicationPaths = [
  [origin + "/", "/index.html", origin + "/"],
  [origin + "/index.html", "/index.html", origin + "/index.html"],
  ...["robots.txt", "sitemap.xml", "og-image.png", "licenses/fonts.txt", "licenses/themes.txt", indexNowKeyFile]
    .map(file => [origin + "/" + file, "/" + file, origin + "/" + file]),
  ["http://retrogateway.com/", "/index.html", origin + "/"],
  ["http://www.retrogateway.com/", "/index.html", origin + "/"],
  [wwwRoot, "/index.html", origin + "/"],
];

// Compare the ordinary served body, not just the status or cache headers.
// Follow only the expected HTTPS destination (including the www root alias).
export async function verifyResponse(url, canonical, expected, request = fetch) {
  if (expected.length === 0) throw new Error("Expected artifact is empty");
  let current = url;
  for (let hop = 0; hop <= 4; hop++) {
    const response = await request(current, {
      redirect: "manual",
      signal: AbortSignal.timeout(10000),
      headers: { "Accept-Encoding": "identity" },
    });
    if (redirectStatuses.has(response.status)) {
      const location = response.headers.get("location");
      await response.body?.cancel();
      if (!location) throw new Error("Redirect lacks Location");
      const target = new URL(location, current).href;
      if (target !== canonical && !(canonical === origin + "/" && target === wwwRoot)) {
        throw new Error("Unexpected redirect: " + target);
      }
      current = target;
      continue;
    }
    if (response.status !== 200 || current !== canonical) {
      await response.body?.cancel();
      throw new Error("Unexpected final response: " + response.status + " " + current);
    }
    if (!response.body) throw new Error("Empty response body");
    const reader = response.body.getReader();
    let received = 0;
    try {
      // Bound the comparison by the size of the trusted artifact.
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        const next = received + value.byteLength;
        if (next > expected.length || !expected.subarray(received, next).equals(Buffer.from(value))) {
          throw new Error("Response bytes differ from reviewed artifact");
        }
        received = next;
      }
      if (received !== expected.length) {
        throw new Error("Response length " + received + "; expected " + expected.length);
      }
    } finally {
      await reader.cancel();
    }
    return { bytes: received, age: response.headers.get("age"), etag: response.headers.get("etag") };
  }
  throw new Error("Too many redirects");
}

async function main() {
  const artifact = process.argv[2];
  if (!artifact) throw new Error("Usage: node scripts/verify-publication.mjs <validated artifact directory>");
  const errors = [];
  for (const [url, file, canonical] of publicationPaths) {
    try {
      const expected = await readFile(resolve(artifact, "." + file));
      const result = await verifyResponse(url, canonical, expected);
      console.log("PASS " + url + " " + JSON.stringify(result));
    } catch (error) {
      errors.push(url + ": " + error.message);
    }
  }
  if (errors.length) throw new Error(errors.join("\n"));
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
