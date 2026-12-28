<p align="center">
  <img src="assets/hero.png" alt="Solana Wallet Tracker" width="100%">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/solana.png" alt="solana" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/pumpfun.png" alt="pumpfun" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/discord.svg" alt="discord" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/blix.png" alt="blix" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/nodejs.svg" alt="nodejs" height="26">
</p>

<p align="center">
  <a href="https://github.com/blixtrade/solana-wallet-tracker/stargazers"><img src="https://img.shields.io/github/stars/blixtrade/solana-wallet-tracker?style=for-the-badge&logo=github&color=38bdf8&labelColor=0b101b" alt="Stars"></a>
  <a href="https://github.com/blixtrade/solana-wallet-tracker/actions"><img src="https://img.shields.io/github/actions/workflow/status/blixtrade/solana-wallet-tracker/test.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=CI&labelColor=0b101b" alt="CI"></a>
  <img src="https://img.shields.io/badge/Dependencies-0-14f195?style=for-the-badge&labelColor=0b101b" alt="0 Dependencies">
  <img src="https://img.shields.io/badge/Node-%E2%89%A518-5FA04E?style=for-the-badge&logo=node.js&logoColor=white&labelColor=0b101b" alt="Node">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-38bdf8?style=for-the-badge&labelColor=0b101b" alt="MIT"></a>
</p>

<p align="center">
  <b><a href="https://blixtrade.github.io">🌐 Live Web Scanner</a></b> ·
  <b><a href="https://github.com/blixtrade">🛠️ All 45+ Blix Trade Tools</a></b> ·  <b><a href="https://memecoinapi.com/?utm_source=github&utm_medium=readme&utm_campaign=solana-wallet-tracker">🔌 Memecoin API</a></b> ·

  <b><a href="https://blixvip.com/?utm_source=github&utm_medium=solana-wallet-tracker">⚡ Open BLIX (0% Fees)</a></b> ·
  <b><a href="https://github.com/blixtrade/solana-wallet-tracker/issues">🤝 Good First Issues</a></b>
</p>

---

Follow any Solana wallets and see every memecoin buy and sell they make: token, size in SOL and USD, and a Solscan link. Optional Discord alerts for copy-trading and smart-money watching.

[![npm version](https://img.shields.io/npm/v/%40blixtrade%2Fsolana-wallet-tracker?color=14f195)](https://www.npmjs.com/package/@blixtrade/solana-wallet-tracker) [![npm downloads](https://img.shields.io/npm/dm/%40blixtrade%2Fsolana-wallet-tracker)](https://www.npmjs.com/package/@blixtrade/solana-wallet-tracker) ![Node 22+](https://img.shields.io/badge/node-%E2%89%A522-5FA04E?logo=node.js&logoColor=white) ![Dependencies: 0](https://img.shields.io/badge/dependencies-0-2ea44f) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![Website](https://img.shields.io/badge/website-blixtrade.github.io-8b5cf6)](https://blixtrade.github.io/solana-wallet-tracker/) [![CI](https://github.com/blixtrade/solana-wallet-tracker/actions/workflows/test.yml/badge.svg)](https://github.com/blixtrade/solana-wallet-tracker/actions/workflows/test.yml) [![Good first issues](https://img.shields.io/github/issues/blixtrade/solana-wallet-tracker/good%20first%20issue?label=good%20first%20issues&color=7c3aed)](https://github.com/blixtrade/solana-wallet-tracker/labels/good%20first%20issue)

<p align="center">
  <img src="assets/demo.svg" alt="solana-wallet-tracker terminal demo" width="820">
</p>

<p align="center">
  <b>Building a bot, scanner, or AI agent?</b> <a href="https://memecoinapi.com/?utm_source=github&utm_medium=readme&utm_campaign=solana-wallet-tracker"><b>memecoinapi.com</b></a> gives you 88 hosted Solana, pump.fun &amp; multi-chain endpoints + live WebSocket + hosted MCP. &nbsp;<a href="https://memecoinapi.com/keys?utm_source=github&utm_medium=readme&utm_campaign=solana-wallet-tracker"><b>Get an API key &rarr;</b></a>
</p>

> Free and open source, part of the [Blix Trade](https://github.com/blixtrade) toolkit. For the live version with AI ratings on every coin, wallet tracking and one-click trading at 0% fees, see **[BLIX, the Solana memecoin terminal](https://blixvip.com/solana-wallet-tracker?utm_source=github&utm_medium=readme&utm_campaign=solana-wallet-tracker)**.

## What it does

- Reads each wallet's transactions and turns them into buys, sells and token-for-token swaps, with the SOL or stablecoin amount and the USD value.
- Works across every DEX and launchpad (pump.fun, PumpSwap, Raydium, Meteora, Jupiter routes), because it reads balance changes rather than one program's instructions.
- Watches for new trades on a timer and can post each one to a Discord webhook.
- Load a list of wallets with labels from a file: one `address label` per line.

## Quick start

You need [Node.js](https://nodejs.org) 22 or newer. There is nothing else to install: no dependencies, no API keys.

Run it with npx (no install):

```bash
npx -y @blixtrade/solana-wallet-tracker <wallet> [<wallet> ...]
```

Or clone it:

```bash
git clone https://github.com/blixtrade/solana-wallet-tracker.git
cd solana-wallet-tracker
node bin/wallet-tracker.js <wallet> [<wallet> ...]
```

To get a `wallet-tracker` command on your PATH, run `npm link` inside the folder.

## Example output

Real output from a run on 18 November 2026:

```text
18 Nov, 17:32:22   BAqd…exx3       SELL       7.2K DCTY              1.377 SOL    $100.38  9hjBLBrc7WZW2H8UQvBAvG5WiTZotXUv2Bdcn4f4pump
18 Nov, 17:34:26   BAqd…exx3       BUY        5.3K DCTY              1.002 SOL     $73.05  9hjBLBrc7WZW2H8UQvBAvG5WiTZotXUv2Bdcn4f4pump
18 Nov, 17:35:05   BAqd…exx3       BUY        2.6K DCTY              0.502 SOL     $36.60  9hjBLBrc7WZW2H8UQvBAvG5WiTZotXUv2Bdcn4f4pump
18 Nov, 17:36:00   BAqd…exx3       BUY        2.6K DCTY              0.502 SOL     $36.60  9hjBLBrc7WZW2H8UQvBAvG5WiTZotXUv2Bdcn4f4pump
18 Nov, 17:36:12   BAqd…exx3       BUY        1.0K DCTY              0.203 SOL     $14.76  9hjBLBrc7WZW2H8UQvBAvG5WiTZotXUv2Bdcn4f4pump
```

## Options

```text
solana-wallet-tracker: watch Solana wallets and see every buy and sell

Usage:
  wallet-tracker <wallet> [<wallet> ...] [options]
  wallet-tracker --file wallets.txt [options]

Options:
  --file <path>       Text file with one wallet per line, optionally followed by a label
  --history <n>       Recent trades to show per wallet at start (default 5, 0 for none)
  --once              Show the history and exit, without watching
  --interval <sec>    Seconds between checks (default 20, minimum 10)
  --min-sol <n>       Hide trades smaller than this many SOL
  --transfers         Also show plain token transfers in and out
  --webhook <url>     Post each new trade to a Discord webhook
  --json              One JSON object per line
  --help              Show this help
  --version           Show the version and exit

Environment:
  SOLANA_RPC_URL      Your own RPC endpoint (recommended for more than 3 wallets)
```

## How it works

- For each transaction, the wallet's SOL change (fee added back) and token balance changes are compared. Token in plus SOL out is a buy; the reverse is a sell. Wrapped SOL counts as SOL; USDC and USDT count as dollars.
- Moves smaller than a token-account rent deposit are treated as transfers, not trades.
- Token names and prices come from DexScreener; the SOL price from Jupiter.

## Limits

- On the free public RPC, about one transaction is read per second. For more than 3 wallets, set `SOLANA_RPC_URL`.
- Transfers are hidden by default (`--transfers` shows them).

## Development

```bash
npm test
```

Tests run offline against fixtures, so they never depend on a live API.

## Contributing

Pull requests are welcome, and first-timers are too. Pick an issue labelled [good first issue](https://github.com/blixtrade/solana-wallet-tracker/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) or [help wanted](https://github.com/blixtrade/solana-wallet-tracker/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22), comment that you are taking it, and read [CONTRIBUTING.md](CONTRIBUTING.md). No API keys needed: the tests run offline.

[![Contributors](https://contrib.rocks/image?repo=blixtrade/solana-wallet-tracker)](https://github.com/blixtrade/solana-wallet-tracker/graphs/contributors)

## More free Solana tools from Blix Trade

| Tool | What it does |
|---|---|
| [solana-bubble-map](https://github.com/blixtrade/solana-bubble-map) | Holder bubble map for any Solana or pump.fun token. |
| [pump-fun-tracker](https://github.com/blixtrade/pump-fun-tracker) | Every new pump.fun launch on Solana, live in your terminal, the moment it is created. |
| [solana-rug-checker](https://github.com/blixtrade/solana-rug-checker) | Rug pull scanner for Solana and pump.fun tokens. |
| [solana-memecoin-screener](https://github.com/blixtrade/solana-memecoin-screener) | Screen trending, new and boosted Solana memecoins from the terminal. |
| [solana-pnl-tracker](https://github.com/blixtrade/solana-pnl-tracker) | Profit and loss for any Solana wallet's memecoin trades, worked out from its on-chain transactions. |
| [solana-whale-tracker](https://github.com/blixtrade/solana-whale-tracker) | Big buys and sells on any Solana token: net whale flow, every large trade with a Solscan link, and leaderboards of the wallets buying and dumping the most. |
| [memecoin-paper-trading](https://github.com/blixtrade/memecoin-paper-trading) | Practise Solana memecoin trading with fake SOL at real prices. |
| [memecoin-alert-bot](https://github.com/blixtrade/memecoin-alert-bot) | pump.fun alerts in Telegram and Discord. |
| [pump-fun-mcp](https://github.com/blixtrade/pump-fun-mcp) | An MCP server that gives Claude, Cursor and other AI assistants six Solana memecoin research tools: token info, rug check, top holders, a screener, whale trades and wallet trades. |

Want all of this in one place, live, with AI on every coin? **[Open BLIX](https://blixvip.com/?utm_source=github&utm_medium=readme&utm_campaign=solana-wallet-tracker)**: the Solana memecoin terminal with 0% trading fees.

Need programmatic data for bots, dashboards, or agents? **[memecoinapi.com](https://memecoinapi.com/?utm_source=github&utm_medium=readme-footer&utm_campaign=solana-wallet-tracker)** — 88 Solana, pump.fun & multi-chain endpoints + live WebSocket ([get an API key →](https://memecoinapi.com/keys?utm_source=github&utm_medium=readme-footer&utm_campaign=solana-wallet-tracker)).

## Disclaimer

This is research software, not financial advice. Memecoins are extremely volatile and most go to zero. Never trade more than you can afford to lose. The data comes from free third-party APIs that can be wrong, late or unavailable.

## Programmatic usage

```js
import { parseWalletTx, tokenInfo, solUsd } from "@blixtrade/solana-wallet-tracker";

const price = await solUsd();
console.log("SOL/USD:", price);
```


## Multi-Chain Rug Checkers from Blix Trade

Free, zero-dependency, zero-API-key rug pull & honeypot scanners across major chains:

| Tool | Chains & Checks |
|---|---|
| [**multichain-rug-checker**](https://github.com/blixtrade/multichain-rug-checker) | Universal 15+ chain scanner (ETH, BNB, Base, Arbitrum, Optimism, Polygon, Avalanche, Robinhood Chain, Solana, Sui, TON) |
| [**bnb-rug-checker**](https://github.com/blixtrade/bnb-rug-checker) | BNB Smart Chain (BSC / BEP-20) & Four.meme honeypot simulation, buy/sell taxes, mint, proxy & LP lock |
| [**robinhood-rug-checker**](https://github.com/blixtrade/robinhood-rug-checker) | Robinhood Chain (Mainnet 4663 & Testnet 46630) direct RPC bytecode disassembly, EIP-1967 proxy & holders |
| [**solana-rug-checker**](https://github.com/blixtrade/solana-rug-checker) | Solana & pump.fun authorities, Token-2022 traps, holders, liquidity, `--batch-file` & `--csv` |
| [**base-rug-checker**](https://github.com/blixtrade/base-rug-checker) | Base (Chain ID 8453) Clanker, Virtuals, Aerodrome & Uniswap honeypot & rug scanner |
| [**eth-rug-checker**](https://github.com/blixtrade/eth-rug-checker) | Ethereum Mainnet (ERC-20) & Uniswap honeypot simulation, taxes & LP lock scanner |

## License

[MIT](LICENSE)
