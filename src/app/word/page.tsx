import Link from "next/link";
import type { Metadata } from "next";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { DeskSignupBlock } from "@/components/desk/DeskSignupBlock";
import { WordDefinitionBlock } from "@/components/word/WordDefinitionBlock";
import { ESSAY_SLUG } from "@/data/essayContent";

export const metadata: Metadata = {
  title: "The Word",
  description:
    "drastly — defined. Brand lore and the threshold to Searching for the Perfect Word.",
};

export default function WordPage() {
  return (
    <SitePageChrome>
      <article>
        <div className="ds-site-box pb-12 pt-12 min-[850px]:pb-16 min-[850px]:pt-14">
          <p className="ds-chrome ds-chrome-on-paper text-center">The Word</p>

          <WordDefinitionBlock primaryOnly className="mt-14" />

          <div className="mx-auto mt-16 max-w-lg space-y-6 text-center">
            <p className="ds-paragraph">
              A dictionary entry is a kind of promise—that language can be named
              and returned to. Drastly begins where that promise thins, when the
              feeling outgrows the sentence you were given.
            </p>
            <p className="ds-paragraph">
              This page is lore, not the catalog. If you came from the Library
              looking to read,{" "}
              <Link href={`/library/${ESSAY_SLUG}`} className="ds-link">
                go straight to the essay
              </Link>
              .
            </p>
          </div>
        </div>

        <section className="border-t border-ink/8">
          <div className="ds-site-box py-12 min-[850px]:py-16">
            <p className="ds-chrome ds-chrome-on-paper">
              Searching for the perfect word
            </p>
            <p className="ds-paragraph mx-auto mt-6 max-w-lg">
              The opening essay of the house—definition-forward, written before
              the book and the objects. Always free on The Desk; not a product
              page, but a piece you keep.
            </p>
            <div className="mx-auto mt-10 max-w-xl">
              <DeskSignupBlock
                idPrefix="word-essay"
                heading="Get the essay"
                description="Join The Desk with your email. We'll send Searching for the Perfect Word and occasional selected writing—nothing noisy."
                submitLabel="Join The Desk"
              />
            </div>
          </div>
        </section>
      </article>
    </SitePageChrome>
  );
}
