import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { indexNowKeyFile, verifyResponse } from "./verify-publication.mjs";

const homepage = "https://retrogateway.com/";
const keyLocation = homepage + indexNowKeyFile;

// Only the reviewed canonical homepage and its published ownership proof
// are eligible for this single opt-in submission.
export async function notifyHomepage(expectedPage, expectedKey, request = fetch) {
  const key = expectedKey.toString("ascii");
  if (!/^[a-f0-9]{32}$/.test(key) || "indexnow-" + key + ".txt" !== indexNowKeyFile) {
    throw new Error("Invalid IndexNow ownership marker");
  }
  await verifyResponse(homepage, homepage, expectedPage, request);
  await verifyResponse(keyLocation, keyLocation, expectedKey, request);
  const response = await request("https://api.indexnow.org/indexnow", {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(20000),
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: "retrogateway.com",
      key,
      keyLocation,
      urlList: [homepage],
    }),
  });
  await response.body?.cancel();
  if (response.status !== 200 && response.status !== 202) {
    throw new Error("IndexNow HTTP " + response.status + "; not accepted, no automatic retry");
  }
  return response.status;
}

async function main() {
  const artifact = process.argv[2];
  if (!artifact) throw new Error("Usage: node scripts/notify-indexnow.mjs <validated artifact directory>");
  const expectedPage = await readFile(resolve(artifact, "index.html"));
  const expectedKey = await readFile(resolve(artifact, indexNowKeyFile));
  const status = await notifyHomepage(expectedPage, expectedKey);
  console.log("IndexNow HTTP " + status + " for " + homepage + "; receipt, not indexing");
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
