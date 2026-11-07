import { contactHref } from "@/data/contactInquiries";
import Link from "next/link";

export function CollectionCollabsSpot() {
  return (
    <div className="max-w-xl">
      <h2 className="ds-title-sm">Collabs</h2>
      <p className="ds-paragraph mt-4">
        Partnership editions, artist objects, and house collaborations—announced
        here as they land.
      </p>
      <p className="ds-paragraph-muted mt-3">
        Nothing on the shelf yet. If you have an object, a poem, or a small
        press in mind:
      </p>
      <Link
        href={contactHref("collaborations")}
        className="ds-button-filled mt-8 inline-block border border-navy/25 bg-navy px-6 py-3 transition-opacity hover:opacity-90"
      >
        Propose a collaboration
      </Link>
    </div>
  );
}
