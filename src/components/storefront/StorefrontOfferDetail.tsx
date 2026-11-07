import Link from "next/link";
import { formatPriceUsd } from "@/data/catalog";
import type { StorefrontOffer } from "@/data/storefront";
import { AddStorefrontToCartButton } from "@/components/storefront/AddStorefrontToCartButton";
import { PreorderNotice } from "@/components/storefront/PreorderNotice";
import { ProductDetailGallery } from "@/components/product/ProductDetailGallery";
import { getImagesForOffer } from "@/lib/storefront/offer-images";

type Props = {
  offer: StorefrontOffer;
  breadcrumb: { href: string; label: string };
};

function shippingNote(offer: StorefrontOffer): string {
  if (offer.shippingRule === "free_us") {
    return "Free US shipping · international rates calculated at checkout";
  }
  return "Shipping calculated at checkout";
}

export function StorefrontOfferDetail({ offer, breadcrumb }: Props) {
  const images = getImagesForOffer(offer);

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
          {offer.title}
        </p>

        <div className="mt-10">
          <ProductDetailGallery
            images={images}
            alt={`${offer.title} product`}
          />
        </div>

        <header className="mt-12">
          <p className="ds-chrome ds-chrome-on-paper">Preorder</p>
          <h1 className="ds-title mt-2">{offer.title}</h1>
          <p className="ds-deck mt-2">{offer.subtitle}</p>
        </header>

        <PreorderNotice className="mt-8" />

        <p className="ds-paragraph mt-8">{offer.editorial}</p>

        {offer.contents?.length ? (
          <div className="mt-10 border-l-2 border-burgundy/30 pl-5">
            <p className="ds-label">Includes</p>
            <ul className="ds-paragraph mt-4 list-disc space-y-2 pl-5">
              {offer.contents.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <p className="ds-paragraph-muted mt-10 text-sm">{shippingNote(offer)}</p>

        <p className="ds-meta mt-10">{formatPriceUsd(offer.priceUsd)}</p>
        <AddStorefrontToCartButton offerSlug={offer.slug} />
      </div>
    </article>
  );
}
