"use client";

import { useCallback, useState } from "react";
import { CollectionCatalog } from "@/components/shop/CollectionCatalog";
import { StorefrontPrimaryGrid } from "@/components/storefront/StorefrontPrimaryGrid";
import { CollectionCollabsSpot } from "@/components/shop/CollectionCollabsSpot";
import { CollectionViewNav } from "@/components/shop/CollectionViewNav";
import {
  DEFAULT_COLLECTION_VIEW,
  type CollectionView,
} from "@/data/catalog";

type Props = {
  initialView?: CollectionView;
};

function collectionPathForView(view: CollectionView): string {
  if (view === DEFAULT_COLLECTION_VIEW) return "/collection";
  return `/collection?view=${view}`;
}

export function CollectionBrowse({ initialView = DEFAULT_COLLECTION_VIEW }: Props) {
  const [view, setView] = useState<CollectionView>(initialView);

  const selectView = useCallback((next: CollectionView) => {
    setView(next);
    window.history.replaceState(null, "", collectionPathForView(next));
  }, []);

  return (
    <>
      <CollectionViewNav active={view} onSelect={selectView} />
      <div className="mt-16">
        {view === "collabs" ? (
          <CollectionCollabsSpot />
        ) : (
          <>
            {view === "all" ? (
              <div className="mb-20">
                <StorefrontPrimaryGrid />
              </div>
            ) : null}
            <CollectionCatalog key={view} view={view} />
          </>
        )}
      </div>
    </>
  );
}
