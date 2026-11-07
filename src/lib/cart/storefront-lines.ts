import { getStorefrontOffer } from "@/data/storefront";

export type CartLineLike = {
  slug: string;
  qty: number;
  offerSlug?: string;
};

export function cartLinesForStorefront(lines: CartLineLike[]): {
  offerSlug: string;
  qty: number;
}[] {
  return lines
    .map((line) => ({
      offerSlug: line.offerSlug ?? line.slug,
      qty: line.qty,
    }))
    .filter((line) => getStorefrontOffer(line.offerSlug));
}
