import Link from "next/link";
import {
  formatProductPrice,
  getCatalogProduct,
  productHref,
} from "@/data/catalog";
import { ProductImageFrame } from "@/components/product/ProductImageFrame";
import { ProductTileImages } from "@/components/product/ProductTileImages";
import type { LibraryCuratedEntry } from "@/data/libraryContent";

type Props = {
  entry: LibraryCuratedEntry;
};

function CoverPlaceholder({ title }: { title: string }) {
  const words = title.split(/\s+/).filter(Boolean);
  const initials = words
    .slice(0, 3)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div
      className="flex aspect-square w-full items-center justify-center rounded-[10px] border border-ink/8 bg-[color-mix(in_srgb,var(--color-charcoal)_3%,var(--color-cream)_97%)]"
      aria-hidden
    >
      <span className="ds-chrome ds-chrome-on-paper text-center tracking-[0.2em]">
        {initials}
      </span>
    </div>
  );
}

function CardInner({ entry }: Props) {
  const product = entry.productSlug
    ? getCatalogProduct(entry.productSlug)
    : undefined;

  const title = entry.title || product?.title || "";
  const author =
    entry.author ??
    product?.subtitle.split("·").pop()?.trim() ??
    product?.subtitle;
  const item = title.toLowerCase();
  const byline = author?.toLowerCase();
  const soldHere = Boolean(product);
  const priceLabel = soldHere
    ? formatProductPrice(product!.priceUsd)
    : "elsewhere";

  return (
    <>
      <div className="relative">
        {product ? (
          <ProductTileImages
            splash={product.images.splash}
            hover={product.images.hover}
            alt={`${title} cover`}
            className="aspect-square w-full"
          />
        ) : entry.coverSrc ? (
          <ProductImageFrame
            src={entry.coverSrc}
            alt={`${title} cover`}
            className="aspect-square w-full"
          />
        ) : (
          <CoverPlaceholder title={title} />
        )}
        <span className="ds-badge pointer-events-none absolute left-2.5 top-2.5 z-10 rounded-sm border border-ink/8 bg-parchment/90 px-2 py-0.5">
          Editor Pick
        </span>
      </div>
      <div className="ds-tile-caption ds-tile-caption-grid">
        <p className="ds-paragraph ds-tile-caption-item">{item}</p>
        <div className="ds-tile-phrase-row">
          {byline ? (
            <p className="ds-paragraph line-clamp-2 italic">{byline}</p>
          ) : (
            <span aria-hidden className="block min-h-[1.5em]" />
          )}
        </div>
        <p
          className={`ds-chrome ds-chrome-on-paper ds-tile-caption-price ${
            soldHere ? "" : "opacity-70"
          }`}
        >
          {priceLabel}
        </p>
      </div>
      <p className="ds-paragraph mt-4 line-clamp-4">{entry.note}</p>
      {!soldHere && entry.href ? (
        <p className="ds-mini mt-3">Find elsewhere</p>
      ) : null}
    </>
  );
}

export function LibraryCuratedCard({ entry }: Props) {
  const product = entry.productSlug
    ? getCatalogProduct(entry.productSlug)
    : undefined;

  const href = product
    ? productHref(product)
    : entry.href;

  const inner = <CardInner entry={entry} />;

  if (href) {
    return (
      <li className="h-full w-full">
        <Link
          href={href}
          className="block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink/20"
          {...(href.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {inner}
        </Link>
      </li>
    );
  }

  return <li className="h-full w-full">{inner}</li>;
}
