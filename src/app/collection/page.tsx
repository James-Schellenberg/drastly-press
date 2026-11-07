import type { Metadata } from "next";
import { CollectionBrowse } from "@/components/shop/CollectionBrowse";
import { CollectionPageShell } from "@/components/shop/CollectionPageShell";
import { parseCollectionView } from "@/data/catalog";

export const metadata: Metadata = {
  title: "The Collection",
  description:
    "Literary objects and correspondence from Drastly Studio—for the desk and the post.",
};

type Props = {
  searchParams: Promise<{ view?: string }>;
};

export default async function CollectionPage({ searchParams }: Props) {
  const { view: viewParam } = await searchParams;
  const initialView = parseCollectionView(viewParam);

  return (
    <CollectionPageShell>
      <CollectionBrowse initialView={initialView} />
    </CollectionPageShell>
  );
}
