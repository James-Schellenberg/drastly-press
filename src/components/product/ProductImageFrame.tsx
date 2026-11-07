import Image from "next/image";

type ProductImageFrameProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  rounded?: "tile" | "detail";
};

/** Transparent PNG on paper — matches the home rail treatment. */
export function ProductImageFrame({
  src,
  alt,
  className = "",
  imageClassName = "",
  rounded = "tile",
}: ProductImageFrameProps) {
  const radius =
    rounded === "tile" ? "rounded-[10px]" : "rounded-[2px]";

  return (
    <div
      className={`relative overflow-hidden border border-ink/8 ${radius} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        unoptimized
        className={`object-contain ${imageClassName}`}
        sizes="(max-width: 849px) 100vw, 400px"
      />
    </div>
  );
}
