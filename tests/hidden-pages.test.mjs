// Unlisted pages stay unlisted: noindex, and absent from the sitemap, llms.txt, and robots.txt
// (robots.txt is public, so listing a path there would advertise it).
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFileSync(resolve(ROOT, file), "utf8");

for (const slug of ["japan"]) {
  test(`/${slug}/ is noindex and not listed anywhere public`, () => {
    assert.match(read(`${slug}/index.html`), /<meta name="robots" content="noindex,nofollow">/);
    for (const file of ["sitemap.xml", "llms.txt", "robots.txt", "index.html", "about/index.html", "projects/index.html"]) {
      assert.doesNotMatch(read(file), new RegExp(`/${slug}(/|\\b)`), `${file} must not mention /${slug}/`);
    }
  });
}
