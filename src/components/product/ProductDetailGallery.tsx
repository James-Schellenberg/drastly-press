"use client";

import { useState } from "react";
import type { ProductImages } from "@/data/productImages";
import { allProductGalleryImages } from "@/data/productImages";
import { ProductImageFrame } from "@/components/product/ProductImageFrame";

type Props = {
  images: ProductImages;
  alt: string;
};

export function ProductDetailGallery({ images, alt }: Props) {
  const gallery = allProductGalleryImages(images);
  const [activeSrc, setActiveSrc] = useState(images.full);

  return (
    <div>
      <ProductImageFrame
        src={activeSrc}
        alt={alt}
        rounded="detail"
        className="aspect-[4/3] w-full"
      />

      {gallery.length > 1 ? (
        <ul
          className="mt-4 flex flex-wrap gap-3"
          aria-label="Product images"
        >
          {gallery.map(({ src, label }) => {
            const isActive = src === activeSrc;
            return (
              <li key={src}>
                <button
                  type="button"
                  onClick={() => setActiveSrc(src)}
                  aria-label={`Show ${label.toLowerCase()} image`}
                  aria-pressed={isActive}
                  className={`block transition-opacity ${
                    isActive ? "opacity-100" : "opacity-55 hover:opacity-80"
                  }`}
                >
                  <ProductImageFrame
                    src={src}
                    alt=""
                    aria-hidden
                    className="size-16 min-[850px]:size-20"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
