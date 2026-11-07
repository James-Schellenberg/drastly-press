import type { ReactNode } from "react";

type Props = {
  roleLabel: string;
  heading: string;
  children: ReactNode;
  className?: string;
};

export function VendorPanel({
  roleLabel,
  heading,
  children,
  className = "",
}: Props) {
  return (
    <div
      className={`rounded-[var(--ds-tile-radius)] border border-ink/8 px-6 py-8 min-[850px]:px-10 min-[850px]:py-10 ${className}`}
    >
      <header className="max-w-xl">
        <p className="ds-chrome ds-chrome-on-paper">{roleLabel}</p>
        <h2 className="ds-title-sm mt-4 normal-case">{heading}</h2>
      </header>
      {children}
    </div>
  );
}
