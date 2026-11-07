import type { ReactNode } from "react";

type Props = {
  label: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function VendorSection({
  label,
  description,
  children,
  className = "",
}: Props) {
  return (
    <section className={`border-t border-ink/10 pt-10 mt-10 ${className}`}>
      <p className="ds-chrome ds-chrome-on-paper">{label}</p>
      {description ? (
        <p className="ds-paragraph mt-4 max-w-xl">{description}</p>
      ) : null}
      <div className={description ? "mt-6" : "mt-4"}>{children}</div>
    </section>
  );
}
