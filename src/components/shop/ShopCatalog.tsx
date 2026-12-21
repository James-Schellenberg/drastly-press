import Link from "next/link";
import { formatProductPrice } from "@/data/catalog";
import {
  storefrontOfferHref,
  type StorefrontOffer,
} from "@/data/storefront";
import { ProductTileImages } from "@/components/product/ProductTileImages";
import { getImagesForOffer } from "@/lib/storefront/offer-images";

type Props = {
  offers: readonly StorefrontOffer[];
};

export function ShopCatalog({ offers }: Props) {
  return (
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
              <div className="ds-tile-caption ds-tile-caption-grid">
                <p className="ds-paragraph ds-tile-caption-item">{offer.title}</p>
                <div className="ds-tile-phrase-row">
                  <p className="ds-paragraph line-clamp-2 italic">
                    {offer.subtitle}
                  </p>
                </div>
                <p className="ds-chrome ds-chrome-on-paper ds-tile-caption-price">
                  {formatProductPrice(offer.priceUsd)}
                </p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
