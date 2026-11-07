import type { ProductImages } from "@/data/productImages";
import { productImagesForSlug } from "@/data/productImages";
import type { StorefrontOffer } from "@/data/storefront";

export function getImagesForOffer(offer: StorefrontOffer): ProductImages {
  const slug =
    offer.catalogProductSlug ?? offer.imageSlug ?? offer.slug;
  return productImagesForSlug(slug);
}
