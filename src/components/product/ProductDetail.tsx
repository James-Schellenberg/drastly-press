import Link from "next/link";
import { AddCatalogToCartButton } from "@/components/product/AddCatalogToCartButton";
import { ProductDetailGallery } from "@/components/product/ProductDetailGallery";
import { ProductDetailWithVariations } from "@/components/product/ProductDetailWithVariations";
import {
  type CatalogProduct,
  formatPriceUsd,
  getProductRibbons,
} from "@/data/catalog";
import { resolveStorefrontOfferSlug } from "@/data/storefront";
import { PreorderNotice } from "@/components/storefront/PreorderNotice";

type Props = {
  product: CatalogProduct;
  breadcrumb: { href: string; label: string };
  initialVariationId?: string;
};

export function ProductDetail({
  product,
  breadcrumb,
  initialVariationId,
}: Props) {
  const ribbons = getProductRibbons(product);
  const hasVariations = Boolean(product.variations?.length);
  const isPreorderSku = Boolean(resolveStorefrontOfferSlug(product.slug));

  return (
    <article>
      <div className="ds-site-box py-12 pt-12 min-[850px]:py-16 min-[850px]:pt-14">
        <p className="ds-chrome ds-chrome-on-paper">
          <Link
            href={breadcrumb.href}
            className="transition-colors hover:text-[var(--ds-type-ink)]"
          >
            {breadcrumb.label}
          </Link>
          <span aria-hidden className="mx-2 text-ink/25">
            /
          </span>
          {product.title}
        </p>

        {hasVariations ? (
          <ProductDetailWithVariations
            product={product}
            initialVariationId={initialVariationId}
          />
        ) : (
          <>
            <div className="mt-10">
              <ProductDetailGallery
                images={product.images}
                alt={`${product.title} product`}
              />
            </div>

            <header className="mt-12">
              {ribbons.length ? (
                <p className="ds-chrome ds-chrome-on-paper">
                  {ribbons.join(" · ")}
                </p>
              ) : null}
              <h1 className={`ds-title${ribbons.length ? " mt-2" : ""}`}>
                {product.title}
              </h1>
              <p className="ds-deck mt-2">{product.subtitle}</p>
              {product.phrase ? (
                <p className="ds-paragraph-muted mt-3 italic">{product.phrase}</p>
              ) : null}
            </header>

            <p className="ds-paragraph mt-8">{product.editorial}</p>

            {isPreorderSku ? <PreorderNotice className="mt-8" /> : null}

            {product.pencilLines?.length ? (
              <div className="mt-10 border-l-2 border-burgundy/30 pl-5">
                <p className="ds-label">Five lines</p>
                <ol className="ds-paragraph mt-4 list-decimal space-y-2 pl-5">
                  {product.pencilLines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ol>
              </div>
            ) : null}

            {product.cardPhrases?.length ? (
              <div className="mt-10 border-l-2 border-burgundy/30 pl-5">
                <p className="ds-label">Five cards</p>
                <ol className="ds-paragraph mt-4 list-decimal space-y-2 pl-5">
                  {product.cardPhrases.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ol>
              </div>
            ) : null}

            {product.notes?.length ? (
              <ul className="ds-paragraph-muted mt-10 space-y-2">
                {product.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            ) : null}

            <dl className="mt-12 space-y-4 border-t border-ink/10 pt-10">
              <div>
                <dt className="ds-label">Material</dt>
                <dd className="ds-paragraph mt-1">{product.materials}</dd>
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
            <AddCatalogToCartButton slug={product.slug} />
          </>
        )}
      </div>
    </article>
  );
}
