import type { Product } from "@/lib/data/products";

const sourceStoreWarrantyPromotion =
  /3-Year Warranty \+ 2 Extra Years Free\s*[—–-]\s*Exclusively at jackery\.com\s*/gi;
const generatedMerchandisingTags = /\s*Features:\s*[^.]*\.\s*/gi;
const storefrontPolicyBoilerplate =
  /\s*Free shipping on orders over \$50\.\s*7-day (?:hassle-free|eligible) returns\.\s*/gi;
const internalMerchandisingTag =
  /^(?:product feed\b|discountable$|corporate benefits$|all products collection$|fixed_price_discount_|__label_text:|clearance$)/i;

export function sanitizeProductCopy(value: string) {
  return value
    .replace(sourceStoreWarrantyPromotion, "")
    .replace(generatedMerchandisingTags, " ")
    .replace(storefrontPolicyBoilerplate, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

export function presentProduct(product: Product): Product {
  return {
    ...product,
    description: sanitizeProductCopy(product.description),
    longDescription: sanitizeProductCopy(
      product.longDescription || product.description,
    ),
    tags: product.tags.filter((tag) => !internalMerchandisingTag.test(tag)),
  };
}
