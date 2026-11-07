import type { LibraryView } from "@/data/catalog";

/**
 * Curated shelf — same card whether sold here or linked elsewhere.
 * - Shop: set `productSlug` to a library catalog product
 * - External: set `href` (and optional `coverSrc`)
 */
export type LibraryCuratedEntry = {
  id: string;
  title: string;
  author?: string;
  /** Curator note — why this belongs on the shelf */
  note: string;
  /** Sold on this site — pulls cover, price, and links to the library PDP */
  productSlug?: string;
  /** Sold or found elsewhere — use when there is no productSlug */
  href?: string;
  coverSrc?: string;
};

export const libraryCuratedEntries: LibraryCuratedEntry[] = [
  {
    id: "dictionary-of-obscure-sorrows",
    title: "The Dictionary of Obscure Sorrows",
    author: "John Koenig",
    note: "A lexicon for feelings language had not yet named—a book we return to when the right word will not arrive.",
    href: "https://www.thedictionaryofobscuresorrows.com/",
  },
  // Shop example — add catalog product first, then reference by slug:
  // {
  //   id: "partners-book",
  //   title: "Title",
  //   author: "Author Name",
  //   note: "A short note on why it is here.",
  //   productSlug: "partners-book-slug",
  // },
];

export const libraryCuratedIntro =
  "Titles we stand behind—sold here or found elsewhere. Not Drastly Press; not the inaugural list.";

export const libraryViewLeads: Partial<Record<LibraryView, string>> = {
  "inaugural-work":
    "The first works published under Drastly—the opening of the library.",
  "drastly-press":
    "Featured titles from Drastly Press—announced here first as the imprint grows.",
  "curator-picks": libraryCuratedIntro,
};

export function getLibraryCuratedEntries(): LibraryCuratedEntry[] {
  return libraryCuratedEntries;
}
