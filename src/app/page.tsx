import Link from "next/link";
import { EmailSignupSection } from "@/components/home/EmailSignupSection";
import { HomeChapterNav } from "@/components/home/HomeChapterNav";
import { HomeImageRail } from "@/components/home/HomeImageRail";
import { HomeOpening } from "@/components/home/HomeOpening";
import { ShopCatalog } from "@/components/shop/ShopCatalog";
import { WordDefinitionBlock } from "@/components/word/WordDefinitionBlock";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { getPrimaryStorefrontOffers } from "@/data/storefront";

export default function HomePage() {
  return (
    <SitePageChrome>
      <div className="ds-site-box pb-16 pt-8 min-[850px]:pb-20 min-[850px]:pt-10">
        <HomeOpening />
        <HomeImageRail />
        <div className="mt-14 min-[850px]:mt-16">
          <HomeChapterNav embedded />
        </div>

        <section
          id="definition"
          className="mt-16 scroll-mt-24 border-t border-ink/8 pt-16 min-[850px]:mt-20 min-[850px]:pt-20"
          aria-labelledby="definition-heading"
        >
          <p id="definition-heading" className="ds-chrome ds-chrome-on-paper text-center">
            The Word
          </p>
          <WordDefinitionBlock className="mt-14" />
          <p className="ds-paragraph mx-auto mt-16 max-w-lg text-center">
            The thing you can hold is in the shop.{" "}
            <Link href="/shop" className="ds-link">
              See the preorder
            </Link>
            .
          </p>
        </section>

        <section
          className="mt-16 border-t border-ink/8 pt-16 min-[850px]:mt-20 min-[850px]:pt-20"
          aria-labelledby="preorder-heading"
        >
          <h2 id="preorder-heading" className="ds-h2">
            the preorder
          </h2>
          <p className="ds-paragraph mt-4 max-w-xl">
            Five editions from the first shipping window. The rest of the shelf
            is in the shop.
          </p>
          <ShopCatalog offers={getPrimaryStorefrontOffers()} />
        </section>
      </div>
      <EmailSignupSection />
    </SitePageChrome>
  );
}
