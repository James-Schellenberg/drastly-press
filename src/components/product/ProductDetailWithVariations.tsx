"use client";

import { useEffect, useMemo, useState } from "react";
import { AddCatalogToCartButton } from "@/components/product/AddCatalogToCartButton";
import { ProductDetailGallery } from "@/components/product/ProductDetailGallery";
import {
  type CatalogProduct,
  formatPriceUsd,
  productImagesForVariation,
  productVariationSubtitle,
  resolveProductVariation,
} from "@/data/catalog";

type Props = {
  product: CatalogProduct;
  initialVariationId?: string;
};

export function ProductDetailWithVariations({
  product,
  initialVariationId,
}: Props) {
  const variations = product.variations ?? [];
  const defaultVariation = resolveProductVariation(product, initialVariationId);
  const [selectedId, setSelectedId] = useState(
    defaultVariation?.id ?? variations[0]?.id ?? "",
  );

  const selectedVariation = useMemo(
    () => resolveProductVariation(product, selectedId),
    [product, selectedId],
  );

  useEffect(() => {
    if (!selectedVariation || typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("color", selectedVariation.id);
    window.history.replaceState(null, "", `${url.pathname}?${url.searchParams.toString()}`);
  }, [selectedVariation]);

  if (!selectedVariation) return null;

  const images = productImagesForVariation(selectedVariation);
  const editorial = selectedVariation.editorial ?? product.editorial;
  const subtitle = productVariationSubtitle(product, selectedVariation);

  return (
    <>
      <div className="mt-10">
        <ProductDetailGallery
          key={selectedVariation.id}
          images={images}
          alt={`${product.title} — ${selectedVariation.label}`}
        />
      </div>

      <header className="mt-12">
        <h1 className="ds-title">{product.title}</h1>
        <p className="ds-deck mt-2">{subtitle}</p>
      </header>

      <fieldset className="mt-8 border-0 p-0">
        <legend className="ds-label">Color</legend>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {variations.map((variation) => {
            const isSelected = variation.id === selectedVariation.id;
            return (
              <button
                key={variation.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedId(variation.id)}
                className={`ds-chrome ds-chrome-on-paper transition-colors ${
                  isSelected ? "text-[var(--ds-type-ink)]" : ""
                }`}
              >
                {variation.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <p className="ds-paragraph mt-8">{editorial}</p>

      <dl className="mt-12 space-y-4 border-t border-ink/10 pt-10">
        <div>
          <dt className="ds-label">Material</dt>
          <dd className="ds-paragraph mt-1">{selectedVariation.materials}</dd>
        </div>
        <div>
          <dt className="ds-label">Size</dt>
          <dd className="ds-paragraph mt-1">{product.size}</dd>
        </div>
        <div>
          <dt className="ds-label">Format</dt>
          <dd className="ds-paragraph mt-1">{product.format}</dd>
        </div>
      </dl>

      <p className="ds-meta mt-10">{formatPriceUsd(product.priceUsd)}</p>
      <AddCatalogToCartButton
        slug={product.slug}
        variationId={selectedVariation.id}
      />
    </>
  );
}
