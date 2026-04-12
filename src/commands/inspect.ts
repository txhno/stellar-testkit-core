import { server } from "../utils/stellar";

export interface TransactionDetails {
  id: string;
  createdAt: string;
  feeCharged: string | number;
  operationCount: number;
  successful: boolean;
}

export async function inspectTransaction(
  txHash: string
): Promise<TransactionDetails> {
  try {
    const tx = await server.transactions().transaction(txHash).call();
    return {
      id: tx.id,
      createdAt: tx.created_at,
      feeCharged: tx.fee_charged,
      operationCount: tx.operation_count,
      successful: tx.successful,
    };
  } catch (error) {
    throw new Error(`Transaction not found.`);
  }
}