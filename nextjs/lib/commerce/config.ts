export type CommerceMode = "local" | "live" | "disabled";

export function getCommerceMode(): CommerceMode {
  if (process.env.NODE_ENV !== "production") return "local";
  return process.env.NEXT_PUBLIC_COMMERCE_MODE === "live"
    ? "live"
    : "disabled";
}
