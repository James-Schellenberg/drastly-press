import type Stripe from "stripe";
import {
  aggregateComponentDemand,
  cartQualifiesForFreeUsShipping,
  getStorefrontOffer,
  PREORDER_SHIPPING_START,
} from "@/data/storefront";
import { getAppUrl } from "@/lib/env";
import { assertCanFulfill, reserveInventory } from "@/lib/db/storefront-inventory";
import { getStripe } from "@/lib/stripe";

export type CheckoutLineInput = {
  offerSlug: string;
  qty: number;
};

function getCalculatedShippingRateId(): string | null {
  return process.env.STRIPE_SHIPPING_RATE_ID ?? null;
}

export async function createStorefrontCheckoutSession(
  lines: CheckoutLineInput[],
): Promise<
  | { ok: true; url: string }
  | { ok: false; status: number; message: string }
> {
  const stripe = getStripe();
  if (!stripe) {
    return {
      ok: false,
      status: 503,
      message: "Checkout is not configured yet.",
    };
  }

  const normalized = lines.filter((l) => l.qty > 0);
  if (normalized.length === 0) {
    return { ok: false, status: 400, message: "Cart is empty." };
  }

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  for (const line of normalized) {
    const offer = getStorefrontOffer(line.offerSlug);
    if (!offer) {
      return {
        ok: false,
        status: 400,
        message: `Unknown offer: ${line.offerSlug}`,
      };
    }
    lineItems.push({
      quantity: line.qty,
      price_data: {
        currency: "usd",
        unit_amount: Math.round(offer.priceUsd * 100),
        product_data: {
          name: offer.title,
          description: `${offer.subtitle} · Preorder · ships from ${PREORDER_SHIPPING_START}`,
        },
      },
    });
  }

  const demand = aggregateComponentDemand(normalized);
  const stock = await assertCanFulfill(demand);
  if (!stock.ok) {
    return {
      ok: false,
      status: 409,
      message: `Not enough stock for ${stock.sku}. Try a smaller quantity or remove an item.`,
    };
  }

  const freeUsOnly = cartQualifiesForFreeUsShipping(normalized);
  const calculatedRateId = getCalculatedShippingRateId();

  const shippingOptions: Stripe.Checkout.SessionCreateParams.ShippingOption[] =
    [];

  if (freeUsOnly) {
    shippingOptions.push({
      shipping_rate_data: {
        type: "fixed_amount",
        fixed_amount: { amount: 0, currency: "usd" },
        display_name: "Free US shipping (Complete Collection)",
        delivery_estimate: {
          minimum: { unit: "week", value: 1 },
          maximum: { unit: "week", value: 4 },
        },
      },
    });
    if (calculatedRateId) {
      shippingOptions.push({ shipping_rate: calculatedRateId });
    }
  } else if (calculatedRateId) {
    shippingOptions.push({ shipping_rate: calculatedRateId });
  }

  const appUrl = getAppUrl();

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    success_url: `${appUrl}/account/orders?checkout=success`,
    cancel_url: `${appUrl}/collection?checkout=cancelled`,
    shipping_address_collection: {
      allowed_countries: [
        "US",
        "CA",
        "GB",
        "AU",
        "DE",
        "FR",
        "IE",
        "NL",
        "SE",
        "NO",
        "DK",
        "FI",
        "NZ",
        "JP",
      ],
    },
    ...(shippingOptions.length > 0 ? { shipping_options: shippingOptions } : {}),
    metadata: {
      storefront: "1",
      cart: JSON.stringify(normalized),
    },
  });

  if (!session.url) {
    return {
      ok: false,
      status: 500,
      message: "Could not start checkout.",
    };
  }

  const reserve = await reserveInventory(session.id, demand);
  if (!reserve.ok) {
    await stripe.checkout.sessions.expire(session.id);
    return { ok: false, status: 409, message: reserve.message };
  }

  return { ok: true, url: session.url };
}
