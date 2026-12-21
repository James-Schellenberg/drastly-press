import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/PageIntro";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { ShopCatalog } from "@/components/shop/ShopCatalog";
import {
  getIndividualStorefrontOffers,
  getPrimaryStorefrontOffers,
} from "@/data/storefront";

export const metadata: Metadata = {
  title: "Shop",
  description: "Preorder books and objects from Drastly Press.",
};

export default function ShopPage() {
  return (
    <SitePageChrome>
      <div className="ds-site-box pb-16 pt-12 min-[850px]:pb-20 min-[850px]:pt-14">
        <PageIntro
          pageName="Shop"
          title="the shop"
          description="The first preorder, and the objects that make it."
        />

        <section
          className="mt-16"
          aria-labelledby="preorder-heading"
        >
          <h2 id="preorder-heading" className="ds-h2">
            the preorder
          </h2>
          <p className="ds-paragraph mt-4 max-w-xl">
            Five editions from the first shipping window.
          </p>
          <ShopCatalog offers={getPrimaryStorefrontOffers()} />
        </section>

        <section
          className="mt-16 border-t border-ink/8 pt-16 min-[850px]:mt-20 min-[850px]:pt-20"
          aria-labelledby="pieces-heading"
        >
          <h2 id="pieces-heading" className="ds-h2">
            on their own
          </h2>
          <p className="ds-paragraph mt-4 max-w-xl">
            The same objects, apart from the bundles.
          </p>
          <ShopCatalog offers={getIndividualStorefrontOffers()} />
        </section>
      </div>
    </SitePageChrome>
  );
}
