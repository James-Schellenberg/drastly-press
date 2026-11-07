import Link from "next/link";
import type { CatalogProduct } from "@/data/catalog";
import { essayBodyPlaceholder, essayExcerpt } from "@/data/essayContent";
import { DeskSignupBlock } from "@/components/desk/DeskSignupBlock";

type Props = {
  product: CatalogProduct;
  breadcrumb: { href: string; label: string };
};

function essayByline(subtitle: string): { format: string; author: string } {
  const [format, author] = subtitle.split(" · ");
  return {
    format: format ?? subtitle,
    author: author ?? "",
  };
}

export function EssayDetail({ product, breadcrumb }: Props) {
  const { format, author } = essayByline(product.subtitle);

  return (
    <article>
      <div className="ds-site-box ds-type-tight-paragraph py-12 pt-12 min-[850px]:max-w-2xl min-[850px]:py-16 min-[850px]:pt-14">
        <p className="ds-chrome ds-chrome-on-paper">
          <Link
            href={breadcrumb.href}
            className="transition-colors hover:text-[var(--ds-type-ink)]"
          >
            {breadcrumb.label}
          </Link>
          <span aria-hidden className="mx-2 text-ink/25">
            /
          </span>
          {product.title}
        </p>

        <header className="mt-10 min-[850px]:mt-12">
          <h1 className="ds-title">{product.title}</h1>
          {author ? (
            <p className="ds-quote-sub mt-4 italic">{author}</p>
          ) : null}
          <p className="ds-chrome ds-chrome-on-paper mt-4">{format}</p>
        </header>

        <p className="ds-paragraph mt-10 text-[1.0625rem] leading-[1.75]">
          {essayExcerpt}
        </p>

        <div className="mt-12 border-t border-ink/10 pt-12">
          <p className="ds-paragraph-muted italic">{essayBodyPlaceholder}</p>
        </div>

        <div className="mt-12">
          <DeskSignupBlock
            idPrefix="essay"
            heading="Read the full essay"
            description="Searching for the Perfect Word is always free on The Desk. Join with your email—we'll send the essay and keep you on selected writing only."
            submitLabel="Join The Desk"
          />
        </div>

        <p className="ds-mini mt-10">
          <Link href="/word" className="ds-link">
            Looking for the definition of drastly?
          </Link>{" "}
          That lives on The Word—not here.
        </p>
      </div>
    </article>
  );
}
