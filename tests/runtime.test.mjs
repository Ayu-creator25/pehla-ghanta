import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL("../runtime", import.meta.url));
const skill = fileURLToPath(new URL("../../agentic-web/skills/agentify-website/runtime", import.meta.url));

/** Every file under a folder, as sorted relative paths. */
const files = (root) => readdirSync(root, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => relative(root, join(entry.parentPath || entry.path, entry.name)))
  .sort();

test("runtime/ is an unchanged copy of the skill's runtime", () => {
  assert.deepEqual(files(here), files(skill));
  for (const name of files(skill)) {
    // Line endings may differ between a Windows copy and a git checkout.
    const text = (root) => readFileSync(join(root, name), "utf8").replaceAll("\r\n", "\n");
    assert.equal(text(here), text(skill), name);
  }
});
