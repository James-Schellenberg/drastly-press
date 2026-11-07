import { ProductImageFrame } from "@/components/product/ProductImageFrame";

type ProductPreviewImageProps = {
  src: string;
  alt: string;
  className?: string;
  variant?: "default" | "tile";
};

/** @deprecated Prefer ProductImageFrame, ProductTileImages, or ProductDetailGallery */
export function ProductPreviewImage({
  src,
  alt,
  className = "",
  variant = "default",
}: ProductPreviewImageProps) {
  return (
    <ProductImageFrame
      src={src}
      alt={alt}
      className={className}
      rounded={variant === "tile" ? "tile" : "detail"}
    />
  );
}
