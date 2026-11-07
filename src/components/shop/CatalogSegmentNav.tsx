"use client";

import { CartBagTrigger } from "@/components/cart/CartBagTrigger";

type SegmentView = {
  id: string;
  label: string;
};

type Props = {
  views: readonly SegmentView[];
  active: string;
  onSelect: (id: string) => void;
  ariaLabel: string;
};

export function CatalogSegmentNav({
  views,
  active,
  onSelect,
  ariaLabel,
}: Props) {
  return (
    <div className="relative left-1/2 mt-12 w-screen -translate-x-1/2 border-y border-ink/8 bg-parchment/40">
      <div className="ds-site-box py-4 min-[850px]:py-[1.125rem]">
        <div className="flex items-center gap-4">
          <nav aria-label={ariaLabel} className="min-w-0 flex-1">
            <ul className="flex flex-wrap items-center justify-start gap-x-5 gap-y-2">
            {views.map((view, index) => {
              const isActive = view.id === active;
              return (
                <li key={view.id} className="contents">
                  {index > 0 ? (
                    <span
                      aria-hidden
                      className="ds-chrome-sep ds-chrome-sep-on-light"
                    >
                      |
                    </span>
                  ) : null}
                  <button
                    type="button"
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => onSelect(view.id)}
                    className={`ds-chrome cursor-pointer border-0 bg-transparent p-0 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink/20 ${
                      isActive
                        ? "text-[var(--ds-type-chrome-paper)] opacity-45"
                        : "text-[var(--ds-type-ink)] hover:text-[var(--ds-type-chrome-paper)] hover:opacity-45"
                    }`}
                  >
                    {view.label.toUpperCase()}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        <CartBagTrigger />
        </div>
      </div>
    </div>
  );
}
