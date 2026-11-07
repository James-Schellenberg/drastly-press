import type { ReactNode } from "react";

type AccountSectionProps = {
  title: string;
  description?: string;
  children?: ReactNode;
};

export function AccountSection({
  title,
  description,
  children,
}: AccountSectionProps) {
  return (
    <section className="border-t border-ink/10 pt-10 first:border-t-0 first:pt-0">
      <h2 className="ds-title-sm">{title}</h2>
      {description ? (
        <p className="ds-paragraph-muted mt-3 max-w-xl">{description}</p>
      ) : null}
      {children ? <div className="mt-6">{children}</div> : null}
    </section>
  );
}
