import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ProductDetail } from "@/components/product/ProductDetail";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import {
  CORRESPONDENCE_LEGACY_SLUGS,
  getCollectionProducts,
  getLiveCatalogProduct,
  isCorrespondenceLegacySlug,
} from "@/data/catalog";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ color?: string }>;
};

export function generateStaticParams() {
  return getCollectionProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getLiveCatalogProduct(slug);
  if (!product || product.room !== "collection") {
    return { title: "The Collection" };
  }
  return {
    title: `${product.title} — ${product.subtitle}`,
    description: product.editorial,
  };
}

export default async function CollectionProductPage({
  params,
  searchParams,
}: Props) {
  const { slug } = await params;
  const { color } = await searchParams;

  if (isCorrespondenceLegacySlug(slug)) {
    redirect(
      `/collection/correspondence-cards?color=${CORRESPONDENCE_LEGACY_SLUGS[slug]}`,
    );
  }

  const product = getLiveCatalogProduct(slug);
  if (!product || product.room !== "collection") notFound();

  return (
    <SitePageChrome>
      <div className="ds-type-tight-paragraph">
        <ProductDetail
          product={product}
          breadcrumb={{ href: "/collection", label: "The Collection" }}
          initialVariationId={color}
        />
      </div>
    </SitePageChrome>
  );
}
