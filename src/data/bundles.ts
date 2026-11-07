/**
 * Bundle types — live preorder bundles are defined in `storefront.ts`.
 */

export type BundleComponentLine = {
  sku: string;
  qty: number;
};

export type CatalogBundle = {
  slug: string;
  title: string;
  subtitle: string;
  priceUsd: number;
  components: BundleComponentLine[];
  bundleInventorySku?: string;
};

export {
  storefrontOffers as catalogBundles,
  getStorefrontOffer as getCatalogBundle,
  expandOfferComponents as expandBundleComponents,
} from "@/data/storefront";
