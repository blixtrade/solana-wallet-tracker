import test from "node:test";
import assert from "node:assert/strict";
import { tokenInfo, solUsd } from "../lib/swaps.js";
import { SOL_MINT } from "../lib/core.js";

test("unique mints are fetched in batches of 30 and the deepest pool wins", async t => {
  const ids = Array.from({ length: 31 }, (_, i) => "token" + i);
  const urls = [];
  t.mock.method(globalThis, "fetch", async url => {
    urls.push(url);
    const mint = url.split("/").at(-1).split(",")[0];
    return Response.json([10, 50, 20].map(usd => ({
      baseToken: { address: mint, symbol: "T" + usd }, priceUsd: String(usd / 10), liquidity: { usd },
    })));
  });
  const prices = await tokenInfo([ids[0], ...ids, ids[30]]);
  const prefix = "https://api.dexscreener.com/tokens/v1/solana/";
  assert.deepEqual(urls, [prefix + ids.slice(0, 30).join(","), prefix + ids[30]]);
  assert.equal(prices.size, 31);
  for (const id of [ids[0], ids[30]]) {
    assert.equal(prices.get(id).symbol, "T50");
    assert.equal(prices.get(id).priceUsd, 5);
  }
});

test("failed first lookup caches a miss for every mint in the batch", async t => {
  const request = t.mock.method(globalThis, "fetch", async () => { throw Object.assign(new Error("offline"), { fatal: true }); });
  const ids = ["missingA", "missingB"];
  const prices = await tokenInfo(ids);
  for (const id of ids) {
    assert.equal(prices.get(id).symbol, null);
    assert.equal(prices.get(id).priceUsd, null);
  }
  await tokenInfo(ids);
  assert.equal(request.mock.callCount(), 1);
});

test("SOL price expires after 60 seconds and survives a failed refresh", async t => {
  t.mock.timers.enable({ apis: ["Date"], now: 100000 });
  const urls = [];
  t.mock.method(globalThis, "fetch", async url => {
    urls.push(url);
    if (urls.length === 2) return new Response("", { status: 403 });
    return Response.json({ [SOL_MINT]: { usdPrice: urls.length === 1 ? 120 : 125 } });
  });
  assert.equal(await solUsd(), 120);
  t.mock.timers.tick(59999);
  assert.equal(await solUsd(), 120);
  assert.equal(urls.length, 1);
  t.mock.timers.tick(1);
  assert.equal(await solUsd(), 120);
  assert.equal(urls.length, 2);
  assert.equal(await solUsd(), 125);
  assert.deepEqual(urls, Array(3).fill("https://lite-api.jup.ag/price/v3?ids=" + SOL_MINT));
});
