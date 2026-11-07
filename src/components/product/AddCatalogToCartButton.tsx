"use client";

import { useCart } from "@/context/CartContext";
import { getCatalogProduct, productCtaLabel } from "@/data/catalog";

type Props = {
  slug: string;
  variationId?: string;
  className?: string;
};

export function AddCatalogToCartButton({
  slug,
  variationId,
  className = "ds-button mt-10 inline-flex border border-ink/20 bg-transparent px-6 py-3 transition-all duration-300 hover:border-ink/40 hover:bg-ink/[0.03]",
}: Props) {
  const { addItem } = useCart();
  const product = getCatalogProduct(slug);
  if (!product) return null;

  return (
    <button
      type="button"
      onClick={() => addItem(slug, variationId)}
      className={className}
    >
      {productCtaLabel(product.cta)}
    </button>
  );
}
