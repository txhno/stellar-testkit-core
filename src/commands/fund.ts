import axios from "axios";

export async function fundAccount(publicKey: string): Promise<void> {
  try {
    const response = await axios.get(
      `https://friendbot.stellar.org?addr=${publicKey}`
    );
    if (response.status === 200) {
      console.log(`✅ Account ${publicKey} funded successfully!`);
    }
  } catch (error) {
    throw new Error(`Failed to fund account. It may already be funded.`);
  }
}