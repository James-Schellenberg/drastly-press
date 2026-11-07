import {
  getProductsForLibraryView,
  type LibraryView,
} from "@/data/catalog";
import {
  getLibraryCuratedEntries,
  libraryViewLeads,
} from "@/data/libraryContent";
import { LibraryCuratedCard } from "@/components/library/LibraryCuratedCard";
import { LibraryViewLead } from "@/components/library/LibraryViewLead";
import { ArtifactProductCard } from "@/components/shop/ArtifactProductCard";

type Props = {
  view: LibraryView;
};

function gridClass(hasLead: boolean): string {
  return `grid grid-cols-1 gap-x-8 gap-y-[calc(3rem-22px)] min-[850px]:grid-cols-3 ${
    hasLead ? "mt-12" : ""
  }`;
}

export function LibraryCatalog({ view }: Props) {
  const hasLead = Boolean(libraryViewLeads[view]);

  if (view === "curator-picks") {
    const entries = getLibraryCuratedEntries();

    return (
      <>
        <LibraryViewLead view={view} />
        {entries.length === 0 ? (
          <p className="ds-paragraph-muted mt-12">Nothing here yet.</p>
        ) : (
          <ul className={gridClass(hasLead)}>
            {entries.map((entry) => (
              <LibraryCuratedCard key={entry.id} entry={entry} />
            ))}
          </ul>
        )}
      </>
    );
  }

  const products = getProductsForLibraryView(view);

  return (
    <>
      <LibraryViewLead view={view} />
      {products.length === 0 ? (
        <p className="ds-paragraph-muted mt-12">Nothing in this view yet.</p>
      ) : (
        <ul className={gridClass(hasLead)}>
          {products.map((product) => (
            <ArtifactProductCard key={product.slug} product={product} />
          ))}
        </ul>
      )}
    </>
  );
}
