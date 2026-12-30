import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { newSignatures } from "../lib/poll.js";

// Fake RPC serving `count` signatures, newest first, honouring
// limit/before/until the way getSignaturesForAddress does.
const fakeRpc = (count, { failOnCall = 0 } = {}) => {
  const all = Array.from({ length: count }, (_, i) => ({ signature: `sig${count - i}` }));
  let calls = 0;
  return async (method, [wallet, options]) => {
    calls++;
    if (calls === failOnCall) throw new Error("page failed");
    let list = all;
    if (options.before) list = list.slice(list.findIndex((s) => s.signature === options.before) + 1);
    if (options.until) {
      const at = list.findIndex((s) => s.signature === options.until);
      if (at >= 0) list = list.slice(0, at);
    }
    return list.slice(0, options.limit);
  };
};

test("60 signatures come back oldest first across pages of 25 (#4)", async () => {
  const { signatures, truncated } = await newSignatures(fakeRpc(60), "W", null);
  assert.equal(truncated, false);
  assert.equal(signatures.length, 60);
  assert.equal(signatures[0].signature, "sig1");
  assert.equal(signatures[59].signature, "sig60");
  assert.equal(new Set(signatures.map((s) => s.signature)).size, 60);
});

test("exactly at the cap is not truncated, one more is (#4)", async () => {
  const exact = await newSignatures(fakeRpc(200), "W", null);
  assert.equal(exact.signatures.length, 200);
  assert.equal(exact.truncated, false);
  const over = await newSignatures(fakeRpc(201), "W", null);
  assert.equal(over.signatures.length, 200);
  assert.equal(over.truncated, true);
  assert.equal(over.signatures[0].signature, "sig2");
});

test("a failed page rejects so the cursor does not advance (#4)", async () => {
  await assert.rejects(newSignatures(fakeRpc(60, { failOnCall: 2 }), "W", null), /page failed/);
});

test("until stops paging at the cursor (#4)", async () => {
  const { signatures, truncated } = await newSignatures(fakeRpc(60), "W", "sig40");
  assert.equal(truncated, false);
  assert.equal(signatures.length, 20);
  assert.equal(signatures[0].signature, "sig41");
});

test("truncation is visible on stderr even with JSON output (#4)", () => {
  const init = `const original = globalThis.setTimeout;
let polls = 0;
globalThis.setTimeout = (fn, ms, ...args) => {
  if (ms >= 10000) {
    if (++polls === 2) process.exit(0);
    return original(fn, 0, ...args);
  }
  return original(fn, ms, ...args);
};
const all = Array.from({ length: 201 }, (_, i) => ({ signature: "sig" + (201 - i), err: true }));
let first = true;
globalThis.fetch = async (url, init = {}) => {
  const { id, method, params } = JSON.parse(init.body);
  if (method !== "getSignaturesForAddress") throw new Error("Unexpected mocked method: " + method);
  const options = params[1];
  let result = all;
  if (first) {
    first = false;
    result = [{ signature: "sig0", err: true }];
  } else {
    if (options.before) result = result.slice(result.findIndex((s) => s.signature === options.before) + 1);
    result = result.slice(0, options.limit);
  }
  return Response.json({ jsonrpc: "2.0", id, result });
};`;
  const bin = fileURLToPath(new URL("../bin/wallet-tracker.js", import.meta.url));
  const r = spawnSync(process.execPath, ["--import", "data:text/javascript," + encodeURIComponent(init), bin, "11111111111111111111111111111111", "--history", "0", "--json"], {
    encoding: "utf8", timeout: 5000, env: { ...process.env, SOLANA_RPC_URL: "http://127.0.0.1:9", SOLANA_RPC_GAP_MS: "0" },
  });
  assert.equal(r.error, undefined);
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.stdout, "");
  assert.match(r.stderr, /partial read/);
});
