import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookDetail } from "@/components/library/BookDetail";
import { EssayDetail } from "@/components/library/EssayDetail";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import {
  getCatalogProduct,
  getLibraryProducts,
  isLibraryEssay,
} from "@/data/catalog";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getLibraryProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getCatalogProduct(slug);
  if (!product || product.room !== "library") {
    return { title: "The Library" };
  }
  return {
    title: `${product.title} — ${product.subtitle}`,
    description: product.editorial,
  };
}

export default async function LibraryProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getCatalogProduct(slug);
  if (!product || product.room !== "library") notFound();

  const breadcrumb = { href: "/library", label: "The Library" };

  return (
    <SitePageChrome>
      {isLibraryEssay(product) ? (
        <EssayDetail product={product} breadcrumb={breadcrumb} />
      ) : (
        <BookDetail product={product} breadcrumb={breadcrumb} />
      )}
    </SitePageChrome>
  );
}
