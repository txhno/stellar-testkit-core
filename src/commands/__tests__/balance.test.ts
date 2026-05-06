import { checkBalance } from "../balance";
import { server } from "../../utils/stellar";

jest.mock("../../utils/stellar", () => ({
  server: {
    loadAccount: jest.fn(),
  },
}));

const loadAccount = server.loadAccount as jest.Mock;

describe("checkBalance", () => {
  beforeEach(() => {
    loadAccount.mockReset();
  });

  it("maps native balances to XLM", async () => {
    loadAccount.mockResolvedValue({
      balances: [{ asset_type: "native", balance: "10000.0000000" }],
    });

    await expect(checkBalance("GBALANCE")).resolves.toEqual([
      { asset: "XLM", balance: "10000.0000000" },
    ]);
    expect(loadAccount).toHaveBeenCalledWith("GBALANCE");
  });

  it("maps non-native balances to their asset code", async () => {
    loadAccount.mockResolvedValue({
      balances: [
        { asset_type: "credit_alphanum4", asset_code: "USDC", balance: "25.5000000" },
      ],
    });

    await expect(checkBalance("GASSET")).resolves.toEqual([
      { asset: "USDC", balance: "25.5000000" },
    ]);
  });

  it("throws a friendly error when the account cannot be loaded", async () => {
    loadAccount.mockRejectedValue(new Error("not found"));

    await expect(checkBalance("GMISSING")).rejects.toThrow(
      "Account not found. Make sure it is funded first.",
    );
  });
});
