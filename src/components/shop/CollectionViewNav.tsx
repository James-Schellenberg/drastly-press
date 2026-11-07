"use client";

import { CatalogSegmentNav } from "@/components/shop/CatalogSegmentNav";
import { COLLECTION_VIEWS, type CollectionView } from "@/data/catalog";

type Props = {
  active: CollectionView;
  onSelect: (view: CollectionView) => void;
};

export function CollectionViewNav({ active, onSelect }: Props) {
  return (
    <CatalogSegmentNav
      views={COLLECTION_VIEWS}
      active={active}
      onSelect={(id) => onSelect(id as CollectionView)}
      ariaLabel="Collection views"
    />
  );
}
