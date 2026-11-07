import Link from "next/link";
import { AddCatalogToCartButton } from "@/components/product/AddCatalogToCartButton";
import { BookDetailGallery } from "@/components/library/BookDetailGallery";
import { type CatalogProduct, formatProductPrice, LIBRARY_BOOK_SLUG } from "@/data/catalog";
import { PreorderNotice } from "@/components/storefront/PreorderNotice";

type Props = {
  product: CatalogProduct;
  breadcrumb: { href: string; label: string };
};

function bookByline(subtitle: string): { format: string; author: string } {
  const [format, author] = subtitle.split(" · ");
  return {
    format: format ?? subtitle,
    author: author ?? "",
  };
}

export function BookDetail({ product, breadcrumb }: Props) {
  const { format, author } = bookByline(product.subtitle);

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

        <div className="mt-10 min-[850px]:mt-12 min-[850px]:grid min-[850px]:grid-cols-[minmax(0,16rem)_1fr] min-[850px]:gap-16">
          <BookDetailGallery
            images={product.images}
            alt={`${product.title} cover`}
          />

          <div className="mt-12 min-[850px]:mt-0">
            <header>
              <h1 className="ds-title">{product.title}</h1>
              {author ? (
                <p className="ds-quote-sub mt-3 italic">{author}</p>
              ) : null}
              <p className="ds-chrome ds-chrome-on-paper mt-4">{format}</p>
            </header>

            <p className="ds-paragraph mt-10">{product.editorial}</p>

            {product.slug === LIBRARY_BOOK_SLUG ? (
              <PreorderNotice className="mt-8" />
            ) : null}

            <p className="ds-paragraph-muted mt-10 border-l-2 border-burgundy/25 pl-5 italic">
              {product.format} — {product.size.toLowerCase()}. {product.materials}.
            </p>

            <p className="ds-meta mt-12">{formatProductPrice(product.priceUsd)}</p>
            <AddCatalogToCartButton slug={product.slug} />
          </div>
        </div>
      </div>
    </article>
  );
}
