import Link from "next/link";
import type { Metadata } from "next";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { WordDefinitionBlock } from "@/components/word/WordDefinitionBlock";

export const metadata: Metadata = {
  title: "The Word",
  description:
    "drastly — defined. A short entry, and the threshold to the book.",
};

export default function WordPage() {
  return (
    <SitePageChrome>
      <article>
        <div className="ds-site-box pb-16 pt-12 min-[850px]:pb-20 min-[850px]:pt-14">
          <p className="ds-chrome ds-chrome-on-paper text-center">The Word</p>

          <WordDefinitionBlock primaryOnly className="mt-14" />

          <div className="mx-auto mt-16 max-w-lg space-y-6 text-center">
            <p className="ds-paragraph">
              A dictionary entry is a kind of promise—that language can be named
              and returned to. Drastly begins where that promise thins, when the
              feeling outgrows the sentence you were given.
            </p>
            <p className="ds-paragraph">
              The thing you can hold is the book.{" "}
              <Link href="/book" className="ds-link">
                See the paperback
              </Link>
              .
            </p>
          </div>
        </div>
      </article>
    </SitePageChrome>
  );
}
