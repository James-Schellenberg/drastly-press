import type { Metadata } from "next";
import { LibraryBrowse } from "@/components/library/LibraryBrowse";
import { LibraryPageShell } from "@/components/library/LibraryPageShell";
import { parseLibraryView } from "@/data/catalog";

export const metadata: Metadata = {
  title: "The Library",
  description: "Words Behind the World—a small personal library from Drastly Studio.",
};

type Props = {
  searchParams: Promise<{ view?: string }>;
};

export default async function LibraryPage({ searchParams }: Props) {
  const { view: viewParam } = await searchParams;
  const initialView = parseLibraryView(viewParam);

  return (
    <LibraryPageShell>
      <LibraryBrowse initialView={initialView} />
    </LibraryPageShell>
  );
}
