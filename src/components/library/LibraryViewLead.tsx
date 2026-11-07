import type { LibraryView } from "@/data/catalog";
import { libraryViewLeads } from "@/data/libraryContent";

type Props = {
  view: LibraryView;
};

export function LibraryViewLead({ view }: Props) {
  const lead = libraryViewLeads[view];
  if (!lead) return null;

  return (
    <p className="ds-paragraph mt-12 max-w-xl text-[var(--ds-type-paper)]">
      {lead}
    </p>
  );
}
