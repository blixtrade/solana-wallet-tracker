/**
 * Every signature for a wallet since `until`, oldest first.
 *
 * Pages backwards with `before` so a busy wallet cannot outrun one page:
 * a single limit-25 call would return only the newest 25 and the rest
 * would never be read. When the safety cap is hit, one extra 1-item probe
 * tells "exactly at the cap" apart from "more were skipped"; the result
 * is then marked truncated instead of inventing a skipped count.
 */
export async function newSignatures(rpcCall, wallet, until, { pageSize = 25, maxPages = 8 } = {}) {
  const seen = new Set();
  const collected = [];
  let before = null;
  for (let page = 0; page < maxPages; page++) {
    const options = { limit: pageSize };
    if (until) options.until = until;
    if (before) options.before = before;
    const sigs = await rpcCall("getSignaturesForAddress", [wallet, options]);
    for (const s of sigs) {
      if (seen.has(s.signature)) continue;
      seen.add(s.signature);
      collected.push(s);
    }
    if (sigs.length < pageSize) return { signatures: collected.reverse(), truncated: false };
    before = sigs[sigs.length - 1].signature;
  }
  const options = { limit: 1, before };
  if (until) options.until = until;
  const probe = await rpcCall("getSignaturesForAddress", [wallet, options]);
  return { signatures: collected.reverse(), truncated: probe.length > 0 };
}
