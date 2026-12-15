import test from "node:test";
import assert from "node:assert/strict";
import { templateArchivePath } from "./template-archive.mjs";

test("the latest second Deem option is the upload-ready landing page", () => {
  assert.equal(templateArchivePath("deem-2", "index-2.html"), "index.html");
  assert.equal(templateArchivePath("deem-2", "index.html"), null);
  assert.equal(templateArchivePath("deem-2", "style.css"), null);
  assert.equal(templateArchivePath("deem-2", "style-2.css"), "style-2.css");
  assert.equal(templateArchivePath("deem-2", "assets/deem-logo.png"), "assets/deem-logo.png");
});

test("the original Deem download keeps its filenames unchanged", () => {
  assert.equal(templateArchivePath("deem", "index.html"), "index.html");
  assert.equal(templateArchivePath("deem", "index-2.html"), "index-2.html");
});