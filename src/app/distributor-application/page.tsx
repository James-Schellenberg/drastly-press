import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { contactHref } from "@/data/contactInquiries";
import { pageIntros } from "@/data/pageIntros";

export const metadata: Metadata = {
  title: "Become a Distributor",
  description:
    "Apply to connect local bookstores and boutiques to Drastly Studio as a house distributor.",
};

export default function DistributorApplicationPage() {
  const intro = pageIntros.distributorApplication;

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
            This is not a public affiliate program. We invite a small circle of
            friends and connectors who know local bookstores and boutiques—and
            want to open doors the studio would not find alone.
          </p>

          <section className="mt-16 max-w-xl border-t border-ink/10 pt-12">
            <p className="ds-chrome ds-chrome-on-paper">Application</p>
            <p className="ds-paragraph mt-6">
              Tell us your city, the kinds of shops you know, and why Drastly
              might fit their shelves. If there is a fit, we will invite you to
              the vendor dashboard with tools to send shops our way—and share in
              commission when they carry us.
            </p>
          </section>

          <Link
            href={contactHref("distributor")}
            className="ds-button mt-12 inline-block rounded-md border border-ink/20 bg-cream/80 px-6 py-3 transition-colors hover:border-ink/35"
          >
            Apply to become a distributor
          </Link>
        </div>
      </article>
    </SitePageChrome>
  );
}
