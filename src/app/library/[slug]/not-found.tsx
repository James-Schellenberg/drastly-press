import Link from "next/link";
import { SitePageChrome } from "@/components/layout/SitePageChrome";

export default function LibraryNotFound() {
  return (
    <SitePageChrome>
      <div className="mx-auto max-w-lg px-[var(--site-gutter)] py-24 text-center min-[850px]:px-8">
        <h1 className="ds-h1">Not in the Library</h1>
        <p className="ds-paragraph mt-4">
          That title isn&apos;t here—or hasn&apos;t been released yet.
        </p>
        <Link href="/library" className="ds-link mt-8 inline-block">
          Return to the Library
        </Link>
      </div>
    </SitePageChrome>
  );
}
