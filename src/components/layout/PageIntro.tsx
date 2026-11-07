import type { ReactNode } from "react";

type PageIntroProps = {
  pageName: string;
  title: string;
  deck?: string;
  description?: string;
  descriptionClassName?: string;
  className?: string;
  children?: ReactNode;
};

export function PageIntro({
  pageName,
  title,
  deck,
  description,
  descriptionClassName = "max-w-md",
  className = "",
  children,
}: PageIntroProps) {
  return (
    <header className={className}>
      <p className="ds-chrome ds-chrome-on-paper">{pageName.toUpperCase()}</p>
      <h1 className="ds-hero mt-4 normal-case">{title}</h1>
      {deck ? <p className="ds-deck mt-4 max-w-xl normal-case">{deck}</p> : null}
      {description ? (
        <p
          className={`ds-deck normal-case ${deck ? "mt-4" : "mt-6"} ${descriptionClassName}`}
        >
          {description}
        </p>
      ) : null}
      {children ? <div className="mt-6">{children}</div> : null}
    </header>
  );
}
