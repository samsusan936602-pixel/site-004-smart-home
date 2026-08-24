import {
  existsSync,
  readFileSync,
  readdirSync,
  statSync,
} from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const projectRoot = process.cwd();

function source(path: string) {
  const absolutePath = resolve(projectRoot, path);
  expect(existsSync(absolutePath), `${path} should exist`).toBe(true);
  return readFileSync(absolutePath, "utf8");
}

function customerFacingSources(directory: string): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const path = resolve(directory, entry);
    if (statSync(path).isDirectory()) {
      return entry === "__tests__" ? [] : customerFacingSources(path);
    }
    return /\.(ts|tsx)$/.test(entry) && !/\.test\./.test(entry)
      ? [readFileSync(path, "utf8")]
      : [];
  });
}

describe("customer policy coverage", () => {
  it("publishes complete privacy disclosures", () => {
    const privacy = source("app/privacy/page.tsx");

    expect(privacy).toMatch(/identifiers/i);
    expect(privacy).toMatch(/commercial information/i);
    expect(privacy).toMatch(/technical (request )?data/i);
    expect(privacy).toMatch(/Shopify CDN/i);
    expect(privacy).toMatch(/retention/i);
    expect(privacy).toMatch(/do not track/i);
    expect(privacy).toMatch(/do not sell or share/i);
    expect(privacy).toMatch(/children/i);
  });

  it("publishes shipping, warranty, contact, and accessibility pages", () => {
    const shipping = source("app/shipping/page.tsx");
    const warranty = source("app/warranty/page.tsx");
    const contact = source("app/contact/page.tsx");
    const accessibility = source("app/accessibility/page.tsx");

    expect(shipping).toMatch(/United States/i);
    expect(shipping).toMatch(/payment confirmation/i);
    expect(shipping).toMatch(/consent to the delay/i);
    expect(shipping).toMatch(/full refund/i);
    expect(warranty).toMatch(/manufacturer/i);
    expect(warranty).toMatch(/before purchase/i);
    expect(contact).toMatch(/siteConfig\.email/);
    expect(contact).toMatch(/siteConfig\.legal\.businessAddress/i);
    expect(source("config/site.ts")).toMatch(/support@abbasotrade\.com/i);
    expect(source("config/site.ts")).toMatch(/ABBASO TRADE LLC/i);
    expect(source("config/site.ts")).toMatch(/5272 College Dr/i);
    expect(accessibility).toMatch(/accommodation/i);
  });

  it("does not publish placeholder merchant identity or unverified blanket claims", () => {
    const customerFacing = [
      "app",
      "components",
      "config",
    ].flatMap((directory) =>
      customerFacingSources(resolve(projectRoot, directory))
    ).join("\n");

    expect(customerFacing).not.toMatch(/555-0188/i);
    expect(customerFacing).not.toMatch(/3400 Mission St/i);
    expect(customerFacing).not.toMatch(/manufacturer warranty on all devices/i);
    expect(customerFacing).not.toMatch(/we test every product/i);
    expect(customerFacing).not.toMatch(/every product we list is tested/i);
    expect(customerFacing).not.toMatch(/\/images\/placeholder/i);
  });

  it("keeps source-store promotions and unsupported shipping promises out of catalog data", () => {
    const catalog = source("lib/data/products.ts");

    expect(catalog).not.toMatch(/Exclusively at jackery\.com/i);
    expect(catalog).not.toMatch(/"shippingInfo": "Ships in 1-2 business days"/i);
    expect(catalog).not.toMatch(/hassle-free returns/i);
  });
});
