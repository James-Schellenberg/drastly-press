import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookDetail } from "@/components/library/BookDetail";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { getCatalogProduct, LIBRARY_BOOK_SLUG } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Drastly",
  description:
    "The inaugural paperback — over forty poems, meant to be opened and left out.",
};

export default function BookPage() {
  const product = getCatalogProduct(LIBRARY_BOOK_SLUG);
  if (!product) notFound();

  return (
    <SitePageChrome>
      <BookDetail
        product={product}
        breadcrumb={{ href: "/", label: "The Studio" }}
      />
    </SitePageChrome>
  );
}
