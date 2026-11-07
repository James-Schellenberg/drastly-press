import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { contactHref } from "@/data/contactInquiries";
import { pageIntros } from "@/data/pageIntros";

export const metadata: Metadata = {
  title: "The Press",
  description: "Drastly Press—publishing, collaboration, and future work.",
};

export default function PressPage() {
  const intro = pageIntros.press;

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
            Submissions, catalogs, and formal programs are not built yet. For
            now: a door left ajar.
          </p>
          <Link
            href={contactHref("press")}
            className="ds-button mt-12 inline-block rounded-md border border-ink/20 bg-cream/80 px-6 py-3 transition-colors hover:border-ink/35"
          >
            Contact the Press
          </Link>
        </div>
      </article>
    </SitePageChrome>
  );
}
