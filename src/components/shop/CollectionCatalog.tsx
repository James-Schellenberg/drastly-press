import {
  getProductsForView,
  type CollectionView,
} from "@/data/catalog";
import { ArtifactProductCard } from "@/components/shop/ArtifactProductCard";

type Props = {
  view: CollectionView;
};

export function CollectionCatalog({ view }: Props) {
  const products = getProductsForView(view);

  if (products.length === 0) {
    return (
      <p className="ds-paragraph-muted mt-12">Nothing in this view yet.</p>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-[calc(3rem-22px)] min-[850px]:grid-cols-3">
      {products.map((product) => (
        <ArtifactProductCard key={product.slug} product={product} />
      ))}
    </ul>
  );
}
