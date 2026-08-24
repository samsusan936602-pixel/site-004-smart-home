import type { PaymentAdapter } from "@/lib/commerce/types";
import type { CommerceMode } from "@/lib/commerce/config";

export function createLocalPaymentAdapter(
  mode: CommerceMode,
): PaymentAdapter {
  return {
    async getCapabilities() {
      return {
        configured: mode === "local",
        methods: [],
      };
    },

    async start() {
      if (mode !== "local") {
        throw new Error("Checkout is temporarily unavailable.");
      }
      return {
        orderStatus: "awaiting_payment",
        paymentReference: null,
      };
    },

    async getStatus() {
      return "awaiting_payment";
    },
  };
}
