import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { contactHref } from "@/data/contactInquiries";
import { pageIntros } from "@/data/pageIntros";

export const metadata: Metadata = {
  title: "Retail Inquiries",
  description:
    "Wholesale and trade inquiries for bookstores, boutiques, and shops interested in carrying Drastly.",
};

export default function RetailInquiriesPage() {
  const intro = pageIntros.retailInquiries;

  return (
    <SitePageChrome>
      <div className="ds-site-box pt-12 min-[850px]:pt-14">
        <PageIntro
          pageName={intro.pageName}
          title={intro.title}
          description={intro.description}
          descriptionClassName={intro.descriptionClassName}
        />
      </div>

      <article>
        <div className="ds-site-box pb-16 min-[850px]:pb-20">
          <p className="ds-paragraph-muted mt-6 max-w-xl">
            The studio works with a small circle of shops and boutiques rather
            than broad affiliate programs. If your store fits that circle, write
            with a brief note about your shop, your city, and what you hope to
            carry.
          </p>

          <section className="mt-16 max-w-xl border-t border-ink/10 pt-12">
            <p className="ds-chrome ds-chrome-on-paper">Inquiry</p>
            <p className="ds-paragraph mt-6">
              Catalogs, minimums, and formal ordering are arranged individually.
              We reply when there is a fit—not on a fixed schedule.
            </p>
          </section>

          <Link
            href={contactHref("retail")}
            className="ds-button mt-12 inline-block rounded-md border border-ink/20 bg-cream/80 px-6 py-3 transition-colors hover:border-ink/35"
          >
            Begin an inquiry
          </Link>
        </div>
      </article>
    </SitePageChrome>
  );
}
