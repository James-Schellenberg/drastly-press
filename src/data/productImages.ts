/**
 * Product images — transparent PNGs on paper (same treatment as the home rail).
 *
 * Default layout per product folder (`public/products/{slug}/`):
 *   1.png  — grid default (splash)
 *   2.png  — grid hover
 *   3.png  — product detail hero (full)
 *   4.png  — supporting shot (detail)
 *
 * Custom filenames (e.g. `notebook 1.png` as cover) — set in PRODUCT_IMAGE_FILE_OVERRIDES.
 * The `* 1` file is treated as the cover; `* 2` as the second angle.
 */

export type ProductImageSlot = "splash" | "hover" | "full" | "detail";

/** File numbers 1–4 map to site slots when no override is set */
export const PRODUCT_IMAGE_NUMBERS = [1, 2, 3, 4] as const;

export type ProductImages = {
  splash: string;
  hover: string;
  full: string;
  detail: string;
};

export const PRODUCT_IMAGE_DIR = "/products";

const SLOT_TO_NUMBER: Record<ProductImageSlot, (typeof PRODUCT_IMAGE_NUMBERS)[number]> =
  {
    splash: 1,
    hover: 2,
    full: 3,
    detail: 4,
  };

/** Cover + alternate angle — `* 1` is cover, `* 2` is hover/detail support */
const PRODUCT_IMAGE_FILE_OVERRIDES: Record<
  string,
  Partial<Record<ProductImageSlot, string>>
> = {
  "journal-perfect-word": {
    splash: "notebook 1.png",
    hover: "notebook 2.png",
    full: "notebook 1.png",
    detail: "notebook 2.png",
  },
  "journal-leather-burgundy": {
    splash: "leather 1.png",
    hover: "leather 2.png",
    full: "leather 1.png",
    detail: "leather 2.png",
  },
  "eraser-unsaid": {
    splash: "eraser 1.png",
    hover: "eraser 2.png",
    full: "eraser 1.png",
    detail: "eraser 2.png",
  },
  "bookmark-whatever-means": {
    splash: "bookmark 1.png",
    hover: "bookmark 2.png",
    full: "bookmark 1.png",
    detail: "bookmark 2.png",
  },
};

function productImageFilename(slug: string, slot: ProductImageSlot): string {
  return (
    PRODUCT_IMAGE_FILE_OVERRIDES[slug]?.[slot] ??
    `${SLOT_TO_NUMBER[slot]}.png`
  );
}

export function productImagePath(slug: string, slot: ProductImageSlot): string {
  const file = productImageFilename(slug, slot);
  return `${PRODUCT_IMAGE_DIR}/${slug}/${encodeURIComponent(file)}`;
}

export function productImagesForSlug(slug: string): ProductImages {
  return {
    splash: productImagePath(slug, "splash"),
    hover: productImagePath(slug, "hover"),
    full: productImagePath(slug, "full"),
    detail: productImagePath(slug, "detail"),
  };
}

export const DEFAULT_PRODUCT_IMAGES = productImagesForSlug("_default");

export function allProductGalleryImages(images: ProductImages): {
  src: string;
  label: string;
}[] {
  const ordered = [
    { src: images.full, label: "cover" },
    { src: images.splash, label: "1" },
    { src: images.hover, label: "2" },
    { src: images.detail, label: "detail" },
  ];
  const seen = new Set<string>();
  return ordered.filter(({ src }) => {
    if (seen.has(src)) return false;
    seen.add(src);
    return true;
  });
}
