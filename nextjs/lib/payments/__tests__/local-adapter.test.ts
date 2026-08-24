import { describe, expect, it } from "vitest";
import { createLocalPaymentAdapter } from "@/lib/payments/local-adapter";

describe("LocalPaymentAdapter", () => {
  it("allows awaiting-payment creation in local mode", async () => {
    const adapter = createLocalPaymentAdapter("local");
    expect(await adapter.getCapabilities()).toEqual({
      configured: true,
      methods: [],
    });
  });

  it("blocks checkout in disabled mode", async () => {
    const adapter = createLocalPaymentAdapter("disabled");
    expect(await adapter.getCapabilities()).toEqual({
      configured: false,
      methods: [],
    });
  });
});
