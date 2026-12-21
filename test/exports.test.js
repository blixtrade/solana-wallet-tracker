import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as api from "../index.js";

test("programmatic entrypoint exports public API", () => {
  assert.ok("parseWalletTx" in api, "missing export parseWalletTx");
  assert.ok("tokenInfo" in api, "missing export tokenInfo");
  assert.ok("solUsd" in api, "missing export solUsd");
  assert.ok("isAddress" in api, "missing export isAddress");
});
