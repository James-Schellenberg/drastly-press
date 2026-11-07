import {
  GINGERBREAD_POEM_LINES,
  INTRO_PHRASES,
  LANGUAGE_OF_YOU_POEM_LINES,
} from "@/data/phrases";
import {
  productImagesForSlug,
  type ProductImages,
} from "@/data/productImages";

export type ProductRoom = "collection" | "library";

export type ProductCta = "keep" | "collect" | "take";

export type CardStyle = "clean" | "kraft";

export type ProductShelf = "mainstay" | "collector";

export type ProductAct = 1 | 2 | 3 | 4 | 5;

export type ProductCollection = "first-words";

export type CollectionView = "all" | "mainstays" | "intro" | "act-i" | "collabs";

export type LibrarySeries = "inaugural-work" | "drastly-press" | "essays";

export const ESSAY_SLUG = "searching-for-the-perfect-word" as const;

export type LibraryView =
  | "all"
  | "inaugural-work"
  | "drastly-press"
  | "curator-picks";

export type ProductVariation = {
  id: string;
  label: string;
  materials: string;
  editorial?: string;
  /** Image folder under public/products/ */
  imageSlug: string;
};

export type CatalogProduct = {
  slug: string;
  title: string;
  subtitle: string;
  room: ProductRoom;
  cardStyle: CardStyle;
  shelf: ProductShelf;
  act?: ProductAct;
  collection?: ProductCollection;
  phrase?: string;
  priceUsd: number;
  images: ProductImages;
  editorial: string;
  materials: string;
  size: string;
  format: string;
  cta: ProductCta;
  pencilLines?: string[];
  cardPhrases?: string[];
  notes?: string[];
  variations?: ProductVariation[];
  defaultVariationId?: string;
  /** Shelf grouping on The Library page */
  librarySeries?: LibrarySeries;
  /** Digital edition (ebook, PDF, etc.) — for badges/filtering later */
  digital?: boolean;
  /** Image folder under public/products/ when different from slug */
  imageSlug?: string;
  /** Hidden from shop browse and PDP until un-archived */
  archived?: boolean;
};

export const LIBRARY_BOOK_SLUG = "drastly-paperback" as const;
export const LIBRARY_EBOOK_SLUG = "drastly-ebook" as const;
export const LIBRARY_AUDIOBOOK_SLUG = "drastly-audiobook" as const;

/** Sparse launch preview on the homepage */
export const HOME_COLLECTION_PREVIEW_SLUGS = [
  "journal-perfect-word",
  "pencils-three-set",
  "bookmark-whatever-means",
  "drastly-matchbox",
] as const;

type CatalogProductDraft = Omit<CatalogProduct, "images">;

function withProductImages(product: CatalogProductDraft): CatalogProduct {
  const defaultVariation = product.variations?.find(
    (v) => v.id === product.defaultVariationId,
  );
  const imageSlug =
    product.imageSlug ?? defaultVariation?.imageSlug ?? product.slug;

  return {
    ...product,
    images: productImagesForSlug(imageSlug),
  };
}

const catalogBase: CatalogProductDraft[] = [
  {
    slug: LIBRARY_BOOK_SLUG,
    title: "Drastly",
    subtitle: "Paperback · James A. Schellenberg",
    room: "library",
    cardStyle: "clean",
    shelf: "mainstay",
    librarySeries: "inaugural-work",
    priceUsd: 22,
    editorial:
      "Over forty poems in a practical paperback—8.5 × 11, sixty-four pages including the cover. Not a gallery object; a book meant to be opened, dog-eared, and left where someone might find it.",
    materials: "Paperback, warm white interior",
    size: "8.5 × 11″ · 64 pages including cover",
    format: "Poetry collection",
    cta: "collect",
  },
  {
    slug: LIBRARY_EBOOK_SLUG,
    title: "Drastly",
    subtitle: "Ebook · James A. Schellenberg",
    room: "library",
    cardStyle: "clean",
    shelf: "mainstay",
    librarySeries: "inaugural-work",
    digital: true,
    imageSlug: LIBRARY_BOOK_SLUG,
    priceUsd: 12,
    editorial:
      "The same forty-plus poems in a digital edition—meant for night reading, travel, and the copy you always have within reach.",
    materials: "EPUB and PDF",
    size: "—",
    format: "Ebook",
    cta: "collect",
  },
  {
    slug: LIBRARY_AUDIOBOOK_SLUG,
    title: "Drastly",
    subtitle: "Audiobook · James A. Schellenberg",
    room: "library",
    cardStyle: "clean",
    shelf: "mainstay",
    librarySeries: "inaugural-work",
    digital: true,
    imageSlug: LIBRARY_BOOK_SLUG,
    priceUsd: 18,
    editorial:
      "The inaugural collection read aloud—poems in the author’s voice, for listening in order or by fragment.",
    materials: "Digital download · MP3",
    size: "—",
    format: "Audiobook",
    cta: "collect",
  },
  {
    slug: ESSAY_SLUG,
    title: "Searching for the Perfect Word",
    subtitle: "Essay · James A. Schellenberg",
    room: "library",
    cardStyle: "clean",
    shelf: "mainstay",
    librarySeries: "essays",
    digital: true,
    priceUsd: 0,
    editorial:
      "The opening essay of the house—on language, patience, and the word you have not found yet. Always free on The Desk.",
    materials: "Digital",
    size: "—",
    format: "Essay",
    cta: "collect",
  },

  // —— First Words (intro phrase line) ——
  {
    slug: "journal-perfect-word",
    title: "Notebook",
    subtitle: "Searching for the perfect word...",
    room: "collection",
    cardStyle: "kraft",
    shelf: "mainstay",
    collection: "first-words",
    phrase: INTRO_PHRASES[0],
    priceUsd: 18,
    editorial:
      "Warm kraft, hand-sized, and stamped with the studio’s opening line—a place to chase the word that hasn’t arrived yet.",
    materials: "Kraft cover, sewn binding",
    size: "Hand-sized",
    format: "Blank / lined mix (as produced)",
    cta: "take",
  },
  {
    slug: "eraser-unsaid",
    title: "Eraser",
    subtitle: "Some things are better left unsaid",
    room: "collection",
    cardStyle: "kraft",
    shelf: "mainstay",
    collection: "first-words",
    phrase: INTRO_PHRASES[2],
    priceUsd: 6,
    editorial:
      "A small eraser for the line you almost sent—the quiet correction every draft deserves.",
    materials: "Rubber eraser, paper sleeve",
    size: "Desk-sized",
    format: "Single piece",
    cta: "keep",
  },
  {
    slug: "sticker-love-drastly",
    title: "Sticker",
    subtitle: "I love you drastly",
    room: "collection",
    cardStyle: "clean",
    shelf: "mainstay",
    collection: "first-words",
    phrase: INTRO_PHRASES[4],
    priceUsd: 3,
    editorial:
      "The softest line in the vocabulary—matte, durable, and meant for laptops, envelopes, and other small declarations.",
    materials: "Matte vinyl",
    size: "Approx. 3″",
    format: "Single sticker",
    cta: "keep",
  },
  {
    slug: "greeting-cards-first-words",
    title: "Greeting cards",
    subtitle: "First words set",
    room: "collection",
    cardStyle: "clean",
    shelf: "mainstay",
    collection: "first-words",
    priceUsd: 22,
    editorial:
      "Five folded A2 cards—each bearing one intro phrase, alternating burgundy and natural kraft stock. Colored envelopes included. Small studio mark on the back.",
    materials: "Heavy stock, colored envelopes",
    size: "A2 folded · set of 5",
    format: "Greeting card set",
    cta: "take",
    cardPhrases: [...INTRO_PHRASES],
    notes: [
      "Cards alternate burgundy and natural kraft.",
      "One phrase per card · blank inside.",
    ],
  },
  {
    slug: "pencils-first-words",
    title: "Poetry pencils",
    subtitle: "First words set",
    room: "collection",
    cardStyle: "kraft",
    shelf: "mainstay",
    collection: "first-words",
    archived: true,
    priceUsd: 14,
    editorial:
      "Five cedar pencils—one phrase each from the intro vocabulary. Matte, bare, and meant to be used down to the nub.",
    materials: "Natural cedar, graphite core",
    size: "Standard pencil length · set of 5",
    format: "Paper band, studio mark",
    cta: "take",
    pencilLines: [...INTRO_PHRASES],
  },
  {
    slug: "pencils-three-set",
    title: "Poetry pencils",
    subtitle: "Three from the first words vocabulary",
    room: "collection",
    cardStyle: "kraft",
    shelf: "mainstay",
    collection: "first-words",
    imageSlug: "pencils-first-words",
    priceUsd: 12,
    editorial:
      "Three cedar pencils—one phrase each. Matte, bare, and meant to be used down to the nub.",
    materials: "Natural cedar, graphite core",
    size: "Standard pencil length · set of 3",
    format: "Paper band, studio mark",
    cta: "take",
    pencilLines: INTRO_PHRASES.slice(0, 3),
  },

  // —— Correspondence (blank, color-led) ——
  {
    slug: "correspondence-cards",
    title: "Correspondence cards",
    subtitle: "Drastly Label",
    room: "collection",
    cardStyle: "kraft",
    shelf: "mainstay",
    priceUsd: 16,
    editorial:
      "Five beautifully cut flat cards and five matching envelopes—minimal branding, paper quality and color doing the work. Blank inside, for notes that deserve better than an email.",
    materials: "Natural kraft stock, kraft envelopes",
    size: "Flat correspondence · set of 5",
    format: "Correspondence set",
    cta: "take",
    defaultVariationId: "natural",
    variations: [
      {
        id: "natural",
        label: "Natural kraft",
        materials: "Natural kraft stock, kraft envelopes",
        editorial:
          "Five flat cards and five matching envelopes in natural kraft—minimal mark, maximum paper.",
        imageSlug: "correspondence-natural",
      },
      {
        id: "burgundy",
        label: "Burgundy",
        materials: "Burgundy stock, matching envelopes",
        editorial:
          "Five flat cards and five matching envelopes in deep burgundy—minimal mark, maximum paper. For notes that deserve better than an email.",
        imageSlug: "correspondence-burgundy",
      },
      {
        id: "navy",
        label: "Navy",
        materials: "Navy stock, matching envelopes",
        editorial:
          "Five flat cards and five navy envelopes—quiet, useful, and deliberately untied to any poem or act. Handwritten correspondence, full stop.",
        imageSlug: "correspondence-navy",
      },
    ],
  },
  {
    slug: "drastly-matchbox",
    title: "Matches",
    subtitle: "Drastly Label",
    room: "collection",
    cardStyle: "clean",
    shelf: "mainstay",
    phrase: "drastly",
    priceUsd: 8,
    editorial:
      "A white matchbox stamped with the house name—atmospheric, pocket-sized, and meant for the desk. Future matches will be their own series; this one is drastly-named.",
    materials: "Cardboard, wood matches",
    size: "Pocket matchbox",
    format: "Single box",
    cta: "take",
    notes: [
      "Front: drastly · / drast-lē / · adverb",
      "Back: drastly.studio",
    ],
  },

  // —— Collectors ——
  {
    slug: "compass-do-not-fear",
    title: "The Path",
    subtitle: "Brass sundial compass",
    room: "collection",
    cardStyle: "clean",
    shelf: "collector",
    collection: "first-words",
    phrase: INTRO_PHRASES[1],
    priceUsd: 99,
    editorial:
      "An engraved, individually numbered brass sundial compass in a presentation case. Engraving: “do not fear the path on which you tread.”",
    materials: "Brass sundial compass, presentation case",
    size: "Pocket-sized",
    format: "Individually numbered",
    cta: "collect",
    notes: [
      "Engraving: do not fear the path on which you tread.",
      "Individually numbered.",
    ],
  },
  {
    slug: "bookmark-whatever-means",
    title: "Bookmark",
    subtitle: "Whatever that means",
    room: "collection",
    cardStyle: "clean",
    shelf: "collector",
    collection: "first-words",
    phrase: INTRO_PHRASES[3],
    priceUsd: 5,
    editorial:
      "Front: whatever that means. Back: a dictionary-style read on drastly—a launch artifact, not a category the studio is building toward.",
    materials: "Cotton paper, letterpress",
    size: "Standard bookmark",
    format: "Single piece",
    cta: "keep",
    notes: [
      "Front: whatever that means.",
      "Back: drastly / drast-lē / adverb (dictionary-style treatment).",
    ],
  },
  {
    slug: "journal-leather-burgundy",
    title: "Premium leather journal",
    subtitle: "Drastly Label",
    room: "collection",
    cardStyle: "clean",
    shelf: "collector",
    phrase: "drastly",
    priceUsd: 99,
    editorial:
      "Premium burgundy leather, hand-sized, stamped with the house name only—a quiet heirloom from the opening collection.",
    materials: "Burgundy leather cover, archival pages",
    size: "Hand-sized",
    format: "Small batch",
    cta: "collect",
  },
  {
    slug: "gingerbread-cookie-cutters",
    title: "Gingerbread cookie cutters",
    subtitle: "I just need to savor this one",
    room: "collection",
    cardStyle: "clean",
    shelf: "collector",
    act: 1,
    archived: true,
    phrase: GINGERBREAD_POEM_LINES[16],
    priceUsd: 34,
    editorial:
      "A small set of gingerbread cutters tied with twine—the poem’s turn from recipe to surrender, made tactile. You can list the ingredients; you cannot copy what made the first bite matter.",
    materials: "Metal cutters, cotton twine",
    size: "Assorted shapes · set of 5",
    format: "Collector set",
    cta: "collect",
    notes: [
      "Featured line from the gingerbread poem.",
      "Full poem available in the collection.",
    ],
  },

  // —— Act I · Language of You ——
  {
    slug: "pencils-language-of-you",
    title: "Poetry pencils",
    subtitle: "To speak the language of you",
    room: "collection",
    cardStyle: "kraft",
    shelf: "mainstay",
    act: 1,
    archived: true,
    priceUsd: 14,
    editorial:
      "The Act I poem split across five cedar pencils—each line a small confession, matte and bare enough to feel like a found object.",
    materials: "Natural cedar, graphite core",
    size: "Standard pencil length · set of 5",
    format: "Paper band, studio mark",
    cta: "take",
    pencilLines: [...LANGUAGE_OF_YOU_POEM_LINES],
  },
];

export const catalog: CatalogProduct[] = catalogBase.map(withProductImages);

export function getCatalogProduct(slug: string): CatalogProduct | undefined {
  return catalog.find((p) => p.slug === slug);
}

export function isCatalogProductLive(product: CatalogProduct): boolean {
  return !product.archived;
}

export function getLiveCatalogProduct(
  slug: string,
): CatalogProduct | undefined {
  const product = getCatalogProduct(slug);
  if (!product || product.archived) return undefined;
  return product;
}

export const CORRESPONDENCE_LEGACY_SLUGS = {
  "correspondence-natural": "natural",
  "correspondence-burgundy": "burgundy",
  "correspondence-navy": "navy",
} as const;

export type CorrespondenceLegacySlug = keyof typeof CORRESPONDENCE_LEGACY_SLUGS;

export function isCorrespondenceLegacySlug(
  slug: string,
): slug is CorrespondenceLegacySlug {
  return slug in CORRESPONDENCE_LEGACY_SLUGS;
}

export function getProductVariation(
  product: CatalogProduct,
  variationId: string,
): ProductVariation | undefined {
  return product.variations?.find((variation) => variation.id === variationId);
}

export function getDefaultProductVariation(
  product: CatalogProduct,
): ProductVariation | undefined {
  if (!product.variations?.length) return undefined;
  return (
    getProductVariation(product, product.defaultVariationId ?? "") ??
    product.variations[0]
  );
}

export function resolveProductVariation(
  product: CatalogProduct,
  variationId?: string,
): ProductVariation | undefined {
  if (!product.variations?.length) return undefined;
  if (variationId) {
    return getProductVariation(product, variationId) ?? getDefaultProductVariation(product);
  }
  return getDefaultProductVariation(product);
}

export function productVariationSubtitle(
  product: CatalogProduct,
  variation: ProductVariation,
): string {
  return `${product.subtitle} · ${variation.label.toLowerCase()}`;
}

export function productImagesForVariation(
  variation: ProductVariation,
): ProductImages {
  return productImagesForSlug(variation.imageSlug);
}

export function cartLineSlug(productSlug: string, variationId?: string): string {
  return variationId ? `${productSlug}:${variationId}` : productSlug;
}

export function parseCartLineSlug(lineSlug: string): {
  productSlug: string;
  variationId?: string;
} {
  const [productSlug, variationId] = lineSlug.split(":");
  return { productSlug, variationId };
}

export function resolveCartLine(lineSlug: string): {
  product: CatalogProduct;
  variation?: ProductVariation;
} | undefined {
  const { productSlug, variationId } = parseCartLineSlug(lineSlug);
  const product = getCatalogProduct(productSlug);
  if (!product) return undefined;

  const variation = variationId
    ? resolveProductVariation(product, variationId)
    : undefined;

  return { product, variation };
}

export function getLibraryProducts(): CatalogProduct[] {
  return catalog.filter((p) => p.room === "library");
}

export function getInauguralLibraryProducts(): CatalogProduct[] {
  return getLibraryProducts().filter(
    (p) => p.librarySeries === "inaugural-work",
  );
}

export function getDrastlyPressLibraryProducts(): CatalogProduct[] {
  return getLibraryProducts().filter(
    (p) => p.librarySeries === "drastly-press",
  );
}

export function getEssayLibraryProducts(): CatalogProduct[] {
  return getLibraryProducts().filter((p) => p.librarySeries === "essays");
}

export function isLibraryEssay(
  product: Pick<CatalogProduct, "librarySeries">,
): boolean {
  return product.librarySeries === "essays";
}

export function getProductsForLibraryView(view: LibraryView): CatalogProduct[] {
  switch (view) {
    case "inaugural-work":
      return getInauguralLibraryProducts();
    case "drastly-press":
      return getDrastlyPressLibraryProducts();
    case "curator-picks":
      return [];
    default:
      return getLibraryProducts();
  }
}

export function getLibraryBook(): CatalogProduct {
  const book = catalog.find((p) => p.slug === LIBRARY_BOOK_SLUG);
  if (!book) throw new Error("Library book missing from catalog");
  return book;
}

export function getCollectionProducts(): CatalogProduct[] {
  return catalog.filter((p) => p.room === "collection" && !p.archived);
}

export function getCoreMainstayProducts(): CatalogProduct[] {
  return getCollectionProducts().filter((p) => !p.collection && !p.act);
}

export function getIntroProducts(): CatalogProduct[] {
  return getCollectionProducts().filter((p) => p.collection === "first-words");
}

export function getMainstayProducts(): CatalogProduct[] {
  return getCoreMainstayProducts();
}

export function getActProducts(act: ProductAct): CatalogProduct[] {
  return getCollectionProducts().filter((p) => p.act === act);
}

export function getProductsForView(view: CollectionView): CatalogProduct[] {
  switch (view) {
    case "all":
      return getCollectionProducts();
    case "mainstays":
      return getCoreMainstayProducts();
    case "intro":
      return getIntroProducts();
    case "collabs":
      return [];
    case "act-i":
    default:
      return getActProducts(1);
  }
}

export const DRASTLY_LABEL = "Drastly Label" as const;
export const DRASTLY_LABEL_MARK = `${DRASTLY_LABEL}™` as const;

export function productCardLabelDisplay(): string {
  return DRASTLY_LABEL_MARK.toUpperCase();
}

export function formatDrastlyLabel(text: string): string {
  return text.replace(/drastly label™?/gi, DRASTLY_LABEL);
}

export function isDrastlyLabelPhrase(phrase: string): boolean {
  return phrase.toLowerCase().includes("drastly label");
}

export function productCardPhrase(subtitle: string): string {
  return formatDrastlyLabel(subtitle.toLowerCase());
}

export function productCardLines(
  product: Pick<CatalogProduct, "title" | "subtitle">,
): { item: string; phrase: string; phraseVariant: "italic" | "label" } {
  const phrase = productCardPhrase(product.subtitle);
  return {
    item: product.title.toLowerCase(),
    phrase,
    phraseVariant: isDrastlyLabelPhrase(phrase) ? "label" : "italic",
  };
}

export function productHref(product: CatalogProduct): string {
  return product.room === "library"
    ? `/library/${product.slug}`
    : `/collection/${product.slug}`;
}

export function getProductRibbons(product: CatalogProduct): string[] {
  const ribbons: string[] = [];
  if (product.shelf === "collector") ribbons.push("Collector Item");
  if (product.room === "library" && product.priceUsd === 0 && !isLibraryEssay(product)) {
    ribbons.push("Free");
  }
  if (isLibraryEssay(product)) ribbons.push("Essay");
  if (product.digital && product.priceUsd > 0) {
    const format = product.format.toLowerCase();
    if (format.includes("ebook")) ribbons.push("Ebook");
    else if (format.includes("audio")) ribbons.push("Audiobook");
  }
  return ribbons;
}

export function formatPriceUsd(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: n % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(n);
}

export function formatProductPrice(n: number): string {
  if (n === 0) return "Free";
  return formatPriceUsd(n);
}

const ctaLabels: Record<ProductCta, string> = {
  keep: "Keep",
  collect: "Collect",
  take: "Take this",
};

export function productCtaLabel(cta: ProductCta): string {
  return ctaLabels[cta];
}

/** Launch shop: First Words drop + Drastly Label. Set false when multi-shelf index returns. */
export const COLLECTION_LAUNCH_MODE = true;

export const DEFAULT_COLLECTION_VIEW: CollectionView = "all";

const COLLECTION_VIEWS_FULL: {
  id: CollectionView;
  label: string;
}[] = [
  { id: "all", label: "Shop All" },
  { id: "mainstays", label: "Drastly Label™" },
  { id: "intro", label: "First Words Collection" },
  { id: "act-i", label: "Act I" },
  { id: "collabs", label: "Collabs" },
];

const COLLECTION_VIEWS_LAUNCH: {
  id: CollectionView;
  label: string;
}[] = [
  { id: "all", label: "Shop All" },
  { id: "intro", label: "First Words Collection" },
  { id: "mainstays", label: "Drastly Label™" },
];

export const COLLECTION_VIEWS = COLLECTION_LAUNCH_MODE
  ? COLLECTION_VIEWS_LAUNCH
  : COLLECTION_VIEWS_FULL;

export function parseCollectionView(value: string | undefined): CollectionView {
  if (!value) return DEFAULT_COLLECTION_VIEW;
  if (value === "act-i" || value === "collabs") {
    return DEFAULT_COLLECTION_VIEW;
  }
  const match = COLLECTION_VIEWS.find((view) => view.id === value);
  if (match) return match.id;
  return DEFAULT_COLLECTION_VIEW;
}

export const DEFAULT_LIBRARY_VIEW: LibraryView = "all";

export const LIBRARY_VIEWS: {
  id: LibraryView;
  label: string;
}[] = [
  { id: "all", label: "View All" },
  { id: "inaugural-work", label: "Drastly" },
  { id: "drastly-press", label: "Drastly Press: Featured" },
  { id: "curator-picks", label: "Curator Picks" },
];

export function parseLibraryView(value: string | undefined): LibraryView {
  if (!value) return DEFAULT_LIBRARY_VIEW;
  if (value === "editors-picks") return "curator-picks";
  if (value === "letters") return DEFAULT_LIBRARY_VIEW;
  const match = LIBRARY_VIEWS.find((view) => view.id === value);
  if (match) return match.id;
  return DEFAULT_LIBRARY_VIEW;
}

export const cartFootnote =
  "Preorders — shipping is calculated at checkout except on the Complete Collection (free US shipping). Selection is saved on this device until checkout." as const;
