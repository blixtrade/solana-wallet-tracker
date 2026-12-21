export interface WalletSwap {
  time?: number | null;
  type: string;
  mint: string;
  tokenAmount: number;
  quote: string;
  quoteAmount: number;
  signature: string;
  [key: string]: unknown;
}

export declare function parseWalletTx(tx: unknown, wallet: string): WalletSwap | null;
export declare function tokenInfo(mints: string[]): Promise<Map<string, Record<string, unknown>>>;
export declare function solUsd(): Promise<number | null>;
export declare function isAddress(value: string): boolean;
export declare function short(address: string): string;
export declare function usd(value: number | null | undefined): string;
