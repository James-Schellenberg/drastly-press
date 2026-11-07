import styles from "@/components/product/ProductTileImages.module.css";

type ProductTileImagesProps = {
  splash: string;
  hover: string;
  alt: string;
  className?: string;
};

/** Collection grid: 1.png default, 2.png on image hover only. */
export function ProductTileImages({
  splash,
  hover,
  alt,
  className = "aspect-square w-full",
}: ProductTileImagesProps) {
  return (
    <div className={`${styles.frame} ${className}`}>
      <div className={`${styles.layer} ${styles.primary}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={splash} alt={alt} decoding="async" />
      </div>
      <div className={`${styles.layer} ${styles.secondary}`} aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={hover} alt="" decoding="async" />
      </div>
    </div>
  );
}
