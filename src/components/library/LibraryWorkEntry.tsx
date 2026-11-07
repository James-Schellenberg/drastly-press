import Link from "next/link";
import type { CatalogProduct } from "@/data/catalog";
import { formatPriceUsd, productHref } from "@/data/catalog";
import { ProductPreviewImage } from "@/components/product/ProductPreviewImage";

type Props = {
  product: CatalogProduct;
};

export function LibraryWorkEntry({ product }: Props) {
  return (
    <article>
      <Link
        href={productHref(product)}
        className="group grid gap-6 border-t border-ink/10 py-10 transition-colors min-[850px]:grid-cols-[6.5rem_1fr] min-[850px]:items-start min-[850px]:gap-10"
      >
        <ProductPreviewImage
          src={product.images.full}
          alt={`${product.title} cover`}
          className="aspect-[3/4] w-full max-w-[6.5rem]"
        />
        <div className="min-w-0">
          <h2 className="ds-title-sm transition-opacity group-hover:opacity-70">
            {product.title}
          </h2>
          <p className="ds-deck mt-1">{product.subtitle}</p>
          <p className="ds-paragraph mt-4 line-clamp-2 max-w-lg">
            {product.editorial}
          </p>
          <p className="ds-meta mt-4">{formatPriceUsd(product.priceUsd)}</p>
        </div>
      </Link>
    </article>
  );
}
