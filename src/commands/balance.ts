import { server } from "../utils/stellar";

export interface Balance {
  asset: string;
  balance: string;
}

export async function checkBalance(publicKey: string): Promise<Balance[]> {
  try {
    const account = await server.loadAccount(publicKey);
    return account.balances.map((b: any) => ({
      asset: b.asset_type === "native" ? "XLM" : b.asset_code,
      balance: b.balance,
    }));
  } catch (error) {
    throw new Error(`Account not found. Make sure it is funded first.`);
  }
}