import { NextResponse } from "next/server";
import { z } from "zod";
import { cartInputSchema } from "@/lib/commerce/schemas";
import {
  buildCheckoutQuote,
  QuoteError,
} from "@/lib/commerce/quote";

const requestSchema = z.object({
  items: z.array(cartInputSchema).min(1).max(50),
  shippingMethod: z.enum(["standard", "expedited", "overnight"]),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({
      error: {
        code: "INVALID_REQUEST",
        message: "The checkout request is invalid.",
      },
    }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({
      error: {
        code: "INVALID_REQUEST",
        message: parsed.error.issues[0]?.message ||
          "The checkout request is invalid.",
      },
    }, { status: 400 });
  }

  try {
    return NextResponse.json({
      quote: buildCheckoutQuote(parsed.data),
    });
  } catch (error) {
    if (error instanceof QuoteError) {
      const staleCodes = new Set([
        "UNKNOWN_PRODUCT",
        "UNKNOWN_VARIANT",
        "UNAVAILABLE_VARIANT",
      ]);
      return NextResponse.json({
        error: {
          code: error.code,
          message: error.message,
          productId: error.productId || null,
        },
      }, { status: staleCodes.has(error.code) ? 409 : 400 });
    }
    return NextResponse.json({
      error: {
        code: "QUOTE_FAILED",
        message: "We couldn’t refresh your order total.",
      },
    }, { status: 500 });
  }
}
