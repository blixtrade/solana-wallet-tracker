import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

test("--version prints the package name and version, then exits successfully", () => {
  const result = spawnSync("node", ["bin/wallet-tracker.js", "--version"], { encoding: "utf8" });

  assert.equal(result.status, 0);
  assert.equal(result.stdout.trim(), `${pkg.name} ${pkg.version}`);
});

test("invalid --type is rejected before RPC calls", () => {
  const result = spawnSync(process.execPath, ["bin/wallet-tracker.js", "So11111111111111111111111111111111111111112", "--type", "invalid"], { encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /--type must be buy, sell, or swap/i);
});
