"use client";

import { useCart } from "@/context/CartContext";
import { getStorefrontOffer } from "@/data/storefront";
import { productCtaLabel, getCatalogProduct } from "@/data/catalog";

type Props = {
  offerSlug: string;
  className?: string;
  label?: string;
};

export function AddStorefrontToCartButton({
  offerSlug,
  className = "ds-button mt-10 inline-flex border border-ink/20 bg-transparent px-6 py-3 transition-all duration-300 hover:border-ink/40 hover:bg-ink/[0.03]",
  label,
}: Props) {
  const { addOffer } = useCart();
  const offer = getStorefrontOffer(offerSlug);
  if (!offer) return null;

  const catalog =
    offer.catalogProductSlug &&
    getCatalogProduct(offer.catalogProductSlug);
  const buttonLabel =
    label ??
    (catalog ? productCtaLabel(catalog.cta) : "Preorder");

  return (
    <button
      type="button"
      onClick={() => addOffer(offerSlug)}
      className={className}
    >
      {buttonLabel}
    </button>
  );
}
