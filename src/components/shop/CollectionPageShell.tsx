import type { ReactNode } from "react";
import { PageIntro } from "@/components/layout/PageIntro";
import { SitePageChrome } from "@/components/layout/SitePageChrome";
import { pageIntros } from "@/data/pageIntros";

type Props = {
  title?: string;
  description?: string;
  descriptionClassName?: string;
  children: ReactNode;
};

export function CollectionPageShell({
  title,
  description,
  descriptionClassName,
  children,
}: Props) {
  const intro = pageIntros.collection;

  return (
    <SitePageChrome>
      <div className="ds-site-box ds-type-tight-paragraph pb-16 pt-12 min-[850px]:pb-20 min-[850px]:pt-14">
        <PageIntro
          pageName={intro.pageName}
          title={title ?? intro.title}
          description={description ?? intro.description}
          descriptionClassName={descriptionClassName ?? intro.descriptionClassName}
        />
        {children}
      </div>
    </SitePageChrome>
  );
}
