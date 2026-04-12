# stellar-testkit-core

A TypeScript SDK for testing and debugging on the Stellar testnet.
Use it as a library in your own Stellar projects to fund accounts,
check balances, and inspect transactions — all with simple, clean function calls.

## Installation

```bash
npm install stellar-testkit-core
```

## Usage

### Fund an Account

```typescript
import { fundAccount } from "stellar-testkit-core";

await fundAccount("YOUR_PUBLIC_KEY");
// ✅ Account funded successfully!
```

### Check Balance

```typescript
import { checkBalance } from "stellar-testkit-core";

const balances = await checkBalance("YOUR_PUBLIC_KEY");
console.log(balances);
// [{ asset: "XLM", balance: "10000.0000000" }]
```

### Inspect a Transaction

```typescript
import { inspectTransaction } from "stellar-testkit-core";

const tx = await inspectTransaction("YOUR_TX_HASH");
console.log(tx);
// {
//   id: "...",
//   createdAt: "...",
//   feeCharged: "100",
//   operationCount: 1,
//   successful: true
// }
```

## API Reference

| Function                     | Parameters          | Returns                       |
| ---------------------------- | ------------------- | ----------------------------- |
| `fundAccount(publicKey)`     | `publicKey: string` | `Promise<void>`               |
| `checkBalance(publicKey)`    | `publicKey: string` | `Promise<Balance[]>`          |
| `inspectTransaction(txHash)` | `txHash: string`    | `Promise<TransactionDetails>` |

## Development

```bash
# Clone the repo
git clone https://github.com/stellar-devtools/stellar-testkit-core.git
cd stellar-testkit-core

# Install dependencies
npm install

# Build
npm run build
```

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feat/your-feature`)
3. Make your changes
4. Commit your changes (`git commit -m "feat: add your feature"`)
5. Push to the branch (`git push origin feat/your-feature`)
6. Open a Pull Request

Please make sure your code builds without errors before submitting a PR.

## License

MIT © [stellar-devtools](https://github.com/stellar-devtools)
