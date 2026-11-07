"use client";

import { CatalogSegmentNav } from "@/components/shop/CatalogSegmentNav";
import { LIBRARY_VIEWS, type LibraryView } from "@/data/catalog";

type Props = {
  active: LibraryView;
  onSelect: (view: LibraryView) => void;
};

export function LibraryViewNav({ active, onSelect }: Props) {
  return (
    <CatalogSegmentNav
      views={LIBRARY_VIEWS}
      active={active}
      onSelect={(id) => onSelect(id as LibraryView)}
      ariaLabel="Library views"
    />
  );
}
