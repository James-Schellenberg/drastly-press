/**
 * Storefront — preorder offers, bundle components, shipping, and inventory SKUs.
 */

export const PREORDER_SHIPPING_START = "November 28, 2026" as const;

export const PREORDER_SHIPPING_START_ISO = "2026-11-28" as const;

export const PREORDER_MESSAGE =
  `Preorders — orders begin shipping ${PREORDER_SHIPPING_START}. This is a shipping start date, not a guaranteed delivery date.` as const;

export type InventorySku =
  | "book"
  | "bookmark"
  | "sticker"
  | "matchbox"
  | "pencils_3"
  | "compass";

export type ShippingRule = "calculated" | "free_us";

export type StorefrontComponentLine = {
  inventorySku: InventorySku;
  qty: number;
  /** Same book stock; fulfillment marks signature when true */
  signedBook?: boolean;
};

export type StorefrontOffer = {
  slug: string;
  title: string;
  subtitle: string;
  editorial: string;
  priceUsd: number;
  shippingRule: ShippingRule;
  components: StorefrontComponentLine[];
  /** One of the five headline preorder products */
  isPrimary: boolean;
  /** Product folder for images when no catalogProductSlug */
  imageSlug?: string;
  /** Existing catalog/library slug for PDP imagery and copy */
  catalogProductSlug?: string;
  /** library | collection — where catalogProductSlug lives */
  catalogRoom?: "library" | "collection";
  contentsLabel?: string;
  contents?: string[];
};

export const INVENTORY_SKU_LABELS: Record<InventorySku, string> = {
  book: "Paperback",
  bookmark: "Bookmark",
  sticker: "Sticker",
  matchbox: "Matchbox",
  pencils_3: "Three-pencil set",
  compass: "Brass sundial compass with case",
};

/** Maps legacy cart catalog slugs to storefront offers (single-SKU lines). */
export const CATALOG_SLUG_TO_STOREFRONT_OFFER: Record<string, string> = {
  "drastly-paperback": "drastly-paperback",
  "bookmark-whatever-means": "bookmark",
  "sticker-love-drastly": "sticker",
  "drastly-matchbox": "matchbox",
  "pencils-three-set": "pencils-three-set",
  "compass-do-not-fear": "the-path-brass-compass",
};

export const storefrontOffers: StorefrontOffer[] = [
  {
    slug: "drastly-paperback",
    title: "Drastly",
    subtitle: "Paperback · unsigned",
    editorial:
      "Over forty poems in a practical paperback—unsigned, from shared preorder inventory.",
    priceUsd: 22,
    shippingRule: "calculated",
    isPrimary: true,
    catalogProductSlug: "drastly-paperback",
    catalogRoom: "library",
    components: [{ inventorySku: "book", qty: 1, signedBook: false }],
    contents: ["1 unsigned paperback"],
  },
  {
    slug: "signed-bundle",
    title: "Signed Bundle",
    subtitle: "Book, bookmark, and sticker",
    editorial:
      "A signed paperback with two small desk companions—the preorder bundle for readers who want the author’s mark.",
    priceUsd: 29,
    shippingRule: "calculated",
    isPrimary: true,
    imageSlug: "drastly-paperback",
    components: [
      { inventorySku: "book", qty: 1, signedBook: true },
      { inventorySku: "bookmark", qty: 1 },
      { inventorySku: "sticker", qty: 1 },
    ],
    contents: [
      "1 signed paperback",
      "1 bookmark",
      "1 sticker",
    ],
  },
  {
    slug: "drastly-studio-collection",
    title: "Drastly Studio Collection",
    subtitle: "Signed book and desk objects",
    editorial:
      "The signed paperback with bookmark, sticker, matchbox, and a three-pencil set—objects from the studio shelf in one preorder package.",
    priceUsd: 49,
    shippingRule: "calculated",
    isPrimary: true,
    imageSlug: "drastly-paperback",
    components: [
      { inventorySku: "book", qty: 1, signedBook: true },
      { inventorySku: "bookmark", qty: 1 },
      { inventorySku: "sticker", qty: 1 },
      { inventorySku: "matchbox", qty: 1 },
      { inventorySku: "pencils_3", qty: 1 },
    ],
    contents: [
      "1 signed paperback",
      "1 bookmark",
      "1 sticker",
      "1 matchbox",
      "1 set of three pencils",
    ],
  },
  {
    slug: "the-path-brass-compass",
    title: "The Path",
    subtitle: "Brass sundial compass",
    editorial:
      "An engraved, individually numbered brass sundial compass in a presentation case. Engraving: “do not fear the path on which you tread.”",
    priceUsd: 99,
    shippingRule: "calculated",
    isPrimary: true,
    catalogProductSlug: "compass-do-not-fear",
    catalogRoom: "collection",
    components: [{ inventorySku: "compass", qty: 1 }],
    contents: [
      "1 engraved, individually numbered brass sundial compass",
      "1 presentation case",
      "Engraving: “do not fear the path on which you tread”",
    ],
  },
  {
    slug: "complete-collection",
    title: "Complete Collection",
    subtitle: "Everything in the preorder",
    editorial:
      "The full Drastly preorder—signed book, desk objects, and the numbered brass compass—with complimentary US shipping.",
    priceUsd: 149,
    shippingRule: "free_us",
    isPrimary: true,
    imageSlug: "compass-do-not-fear",
    components: [
      { inventorySku: "book", qty: 1, signedBook: true },
      { inventorySku: "bookmark", qty: 1 },
      { inventorySku: "sticker", qty: 1 },
      { inventorySku: "matchbox", qty: 1 },
      { inventorySku: "pencils_3", qty: 1 },
      { inventorySku: "compass", qty: 1 },
    ],
    contents: [
      "1 signed paperback",
      "1 bookmark",
      "1 sticker",
      "1 matchbox",
      "1 set of three pencils",
      "1 engraved, individually numbered brass sundial compass with presentation case",
    ],
  },
  {
    slug: "bookmark",
    title: "Bookmark",
    subtitle: "Whatever that means",
    editorial: "Letterpress bookmark from the First Words line.",
    priceUsd: 5,
    shippingRule: "calculated",
    isPrimary: false,
    catalogProductSlug: "bookmark-whatever-means",
    catalogRoom: "collection",
    components: [{ inventorySku: "bookmark", qty: 1 }],
  },
  {
    slug: "sticker",
    title: "Sticker",
    subtitle: "I love you drastly",
    editorial: "Matte vinyl sticker from the First Words vocabulary.",
    priceUsd: 3,
    shippingRule: "calculated",
    isPrimary: false,
    catalogProductSlug: "sticker-love-drastly",
    catalogRoom: "collection",
    components: [{ inventorySku: "sticker", qty: 1 }],
  },
  {
    slug: "matchbox",
    title: "Matches",
    subtitle: "Drastly Label",
    editorial: "Pocket matchbox stamped with the house name.",
    priceUsd: 8,
    shippingRule: "calculated",
    isPrimary: false,
    catalogProductSlug: "drastly-matchbox",
    catalogRoom: "collection",
    components: [{ inventorySku: "matchbox", qty: 1 }],
  },
  {
    slug: "pencils-three-set",
    title: "Poetry pencils",
    subtitle: "Three from the first words vocabulary",
    editorial:
      "Three cedar pencils—one phrase each. Matte, bare, and meant to be used down to the nub.",
    priceUsd: 12,
    shippingRule: "calculated",
    isPrimary: false,
    catalogProductSlug: "pencils-three-set",
    catalogRoom: "collection",
    components: [{ inventorySku: "pencils_3", qty: 1 }],
  },
];

const offerBySlug = new Map(storefrontOffers.map((o) => [o.slug, o]));

export function getStorefrontOffer(slug: string): StorefrontOffer | undefined {
  return offerBySlug.get(slug);
}

export function getPrimaryStorefrontOffers(): StorefrontOffer[] {
  return storefrontOffers.filter((o) => o.isPrimary);
}

export function getIndividualStorefrontOffers(): StorefrontOffer[] {
  return storefrontOffers.filter((o) => !o.isPrimary);
}

export function resolveStorefrontOfferSlug(
  catalogOrOfferSlug: string,
): string | undefined {
  if (offerBySlug.has(catalogOrOfferSlug)) return catalogOrOfferSlug;
  return CATALOG_SLUG_TO_STOREFRONT_OFFER[catalogOrOfferSlug];
}

export function expandOfferComponents(
  offer: StorefrontOffer,
  qty = 1,
): StorefrontComponentLine[] {
  return offer.components.map((line) => ({
    ...line,
    qty: line.qty * qty,
  }));
}

export type CartLineForInventory = { offerSlug: string; qty: number };

export function aggregateComponentDemand(
  lines: CartLineForInventory[],
): Map<InventorySku, number> {
  const demand = new Map<InventorySku, number>();
  for (const line of lines) {
    const offer = getStorefrontOffer(line.offerSlug);
    if (!offer) continue;
    for (const component of expandOfferComponents(offer, line.qty)) {
      demand.set(
        component.inventorySku,
        (demand.get(component.inventorySku) ?? 0) + component.qty,
      );
    }
  }
  return demand;
}

export function cartHasFreeUsShippingOffer(
  lines: CartLineForInventory[],
): boolean {
  return lines.some((line) => {
    const offer = getStorefrontOffer(line.offerSlug);
    return offer?.shippingRule === "free_us" && line.qty > 0;
  });
}

/** True when every line qualifies for included US shipping (Complete Collection only). */
export function cartQualifiesForFreeUsShipping(
  lines: CartLineForInventory[],
): boolean {
  const active = lines.filter((l) => l.qty > 0);
  if (active.length === 0) return false;
  return active.every((line) => {
    const offer = getStorefrontOffer(line.offerSlug);
    return offer?.shippingRule === "free_us";
  });
}

export function storefrontOfferHref(slug: string): string {
  return `/shop/${slug}`;
}
