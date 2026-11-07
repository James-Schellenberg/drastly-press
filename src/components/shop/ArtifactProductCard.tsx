import Link from "next/link";
import type { CatalogProduct } from "@/data/catalog";
import {
  formatProductPrice,
  getProductRibbons,
  productCardLabelDisplay,
  productCardLines,
  productHref,
} from "@/data/catalog";
import { ProductTileImages } from "@/components/product/ProductTileImages";

type Props = {
  product: CatalogProduct;
};

export function ArtifactProductCard({ product }: Props) {
  const ribbons = getProductRibbons(product);
  const { item, phrase, phraseVariant } = productCardLines(product);

  return (
    <li className="h-full w-full">
      <Link
        href={productHref(product)}
        className="block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink/20"
      >
        <div className="relative">
          <ProductTileImages
            splash={product.images.splash}
            hover={product.images.hover}
            alt={`${product.title} preview`}
            className="aspect-square w-full"
          />
          {ribbons.length ? (
            <div className="pointer-events-none absolute left-2.5 top-2.5 z-10 flex max-w-[calc(100%-1.25rem)] flex-col gap-1">
              {ribbons.map((label) => (
                <span
                  key={label}
                  className="ds-badge w-fit rounded-sm border border-ink/8 bg-parchment/90 px-2 py-0.5"
                >
                  {label}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        <div className="ds-tile-caption ds-tile-caption-grid">
          <p className="ds-paragraph ds-tile-caption-item">{item}</p>
          <div className="ds-tile-phrase-row">
            {phraseVariant === "label" ? (
              <p className="ds-chrome ds-chrome-on-paper ds-product-label ds-tile-phrase-label">
                {productCardLabelDisplay()}
              </p>
            ) : (
              <p className="ds-paragraph line-clamp-2 italic">{phrase}</p>
            )}
          </div>
          <p className="ds-chrome ds-chrome-on-paper ds-tile-caption-price">
            {formatProductPrice(product.priceUsd)}
          </p>
        </div>
      </Link>
    </li>
  );
}
