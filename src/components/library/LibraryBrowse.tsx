"use client";

import { useCallback, useState } from "react";
import { LibraryCatalog } from "@/components/library/LibraryCatalog";
import { LibraryViewNav } from "@/components/library/LibraryViewNav";
import {
  DEFAULT_LIBRARY_VIEW,
  type LibraryView,
} from "@/data/catalog";

type Props = {
  initialView?: LibraryView;
};

function libraryPathForView(view: LibraryView): string {
  if (view === DEFAULT_LIBRARY_VIEW) return "/library";
  return `/library?view=${view}`;
}

export function LibraryBrowse({ initialView = DEFAULT_LIBRARY_VIEW }: Props) {
  const [view, setView] = useState<LibraryView>(initialView);

  const selectView = useCallback((next: LibraryView) => {
    setView(next);
    window.history.replaceState(null, "", libraryPathForView(next));
  }, []);

  return (
    <>
      <LibraryViewNav active={view} onSelect={selectView} />
      <div className="mt-16">
        <LibraryCatalog key={view} view={view} />
      </div>
    </>
  );
}
