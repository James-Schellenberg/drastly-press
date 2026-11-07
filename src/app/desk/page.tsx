import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/PageIntro";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { DeskSignupBlock } from "@/components/desk/DeskSignupBlock";
import { pageIntros } from "@/data/pageIntros";

export const metadata: Metadata = {
  title: "The Desk",
  description:
    "Writing from the house and across the curator's desk—essays, letters, and guests.",
};

export default function DeskPage() {
  const intro = pageIntros.desk;

  return (
    <SitePageChrome>
      <div className="ds-site-box ds-type-tight-paragraph pb-16 pt-12 min-[850px]:pb-20 min-[850px]:pt-14">
        <PageIntro
          pageName={intro.pageName}
          title={intro.title}
          description={intro.description}
          descriptionClassName={intro.descriptionClassName}
        />

        <div className="mt-16 max-w-xl" id="join">
          <DeskSignupBlock />
        </div>

        <section className="mt-20 max-w-xl border-t border-ink/10 pt-12">
          <p className="ds-chrome ds-chrome-on-paper">Across the desk</p>
          <p className="ds-paragraph mt-6">
            The Desk is not only my writing. It is what passes across the
            curator&apos;s desk at Drastly Studio—chosen, read, and sent on when
            it belongs in the conversation. You can be part of that conversation
            here.
          </p>
          <p className="ds-paragraph-muted mt-6 italic">
            {/* Bio placeholder — editor/curator title TBD */}
            James A. Schellenberg · Curator, Drastly Studio
          </p>
        </section>
      </div>
    </SitePageChrome>
  );
}
