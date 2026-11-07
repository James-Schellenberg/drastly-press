import Link from "next/link";
import { formatPriceUsd } from "@/data/catalog";
import {
  getPrimaryStorefrontOffers,
  storefrontOfferHref,
} from "@/data/storefront";
import { ProductTileImages } from "@/components/product/ProductTileImages";
import { getImagesForOffer } from "@/lib/storefront/offer-images";

export function StorefrontPrimaryGrid() {
  const offers = getPrimaryStorefrontOffers();

  return (
    <section aria-labelledby="preorder-offers-heading">
      <h2 id="preorder-offers-heading" className="ds-title-sm">
        Preorder
      </h2>
      <p className="ds-paragraph-muted mt-3 max-w-xl text-sm">
        Five editions from the first shipping window—bundles share inventory with
        individual pieces listed below.
      </p>
      <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-[calc(3rem-22px)] min-[850px]:grid-cols-3">
        {offers.map((offer) => {
          const images = getImagesForOffer(offer);
          return (
            <li key={offer.slug} className="h-full w-full">
              <Link
                href={storefrontOfferHref(offer.slug)}
                className="block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink/20"
              >
                <ProductTileImages
                  splash={images.splash}
                  hover={images.hover}
                  alt={`${offer.title} preview`}
                  className="aspect-square w-full"
                />
                <div className="mt-5">
                  <p className="ds-chrome ds-chrome-on-paper">Preorder</p>
                  <p className="ds-title-sm mt-1">{offer.title}</p>
                  <p className="ds-deck mt-1 text-sm">{offer.subtitle}</p>
                  <p className="ds-meta mt-3">{formatPriceUsd(offer.priceUsd)}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
