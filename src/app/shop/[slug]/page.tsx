import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { StorefrontOfferDetail } from "@/components/storefront/StorefrontOfferDetail";
import {
  getPrimaryStorefrontOffers,
  getStorefrontOffer,
} from "@/data/storefront";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getPrimaryStorefrontOffers().map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const offer = getStorefrontOffer(slug);
  if (!offer) return { title: "Shop" };
  return {
    title: `${offer.title} — ${offer.subtitle}`,
    description: offer.editorial,
  };
}

export default async function ShopOfferPage({ params }: Props) {
  const { slug } = await params;
  const offer = getStorefrontOffer(slug);
  if (!offer || !offer.isPrimary) notFound();

  return (
    <SitePageChrome>
      <div className="ds-type-tight-paragraph">
        <StorefrontOfferDetail
          offer={offer}
          breadcrumb={{ href: "/collection", label: "The Collection" }}
        />
      </div>
    </SitePageChrome>
  );
}
