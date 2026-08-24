import { describe, expect, it } from "vitest";
import {
  checkoutContactSchema,
  shippingAddressSchema,
  storedAuthSchema,
} from "@/lib/commerce/schemas";

describe("commerce schemas", () => {
  it("rejects invalid checkout contact data", () => {
    const result = checkoutContactSchema.safeParse({
      email: "not-an-email",
      fullName: "",
      phone: "12",
    });
    expect(result.success).toBe(false);
  });

  it("rejects delivery addresses outside the United States", () => {
    const result = shippingAddressSchema.safeParse({
      line1: "100 King St",
      line2: "",
      city: "Toronto",
      region: "ON",
      postalCode: "M5X 1A9",
      country: "CA",
    });

    expect(result.success).toBe(false);
  });

  it("accepts a complete shipping address", () => {
    const result = shippingAddressSchema.safeParse({
      line1: "3400 Mission St",
      line2: "Suite 400",
      city: "San Francisco",
      region: "CA",
      postalCode: "94110",
      country: "US",
    });
    expect(result.success).toBe(true);
  });

  it("rejects stored auth with the wrong schema version", () => {
    expect(storedAuthSchema.safeParse({
      version: 99,
      accounts: [],
      session: null,
    }).success).toBe(false);
  });
});
