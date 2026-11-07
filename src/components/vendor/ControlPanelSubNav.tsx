import Link from "next/link";
import {
  ADMIN_CONTROL_SECTIONS,
  type AdminControlSectionId,
} from "@/data/adminControlPanelSections";

type Props = {
  activeSection: AdminControlSectionId;
};

export function ControlPanelSubNav({ activeSection }: Props) {
  return (
    <nav aria-label="Control panel sections" className="mt-8 max-w-4xl">
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {ADMIN_CONTROL_SECTIONS.map((section) => {
          const isActive = section.id === activeSection;
          return (
            <li key={section.id}>
              <Link
                href={`/vendor-dashboard${section.href}`}
                aria-current={isActive ? "page" : undefined}
                className={`ds-ui normal-case transition-opacity ${
                  isActive
                    ? "text-[var(--ds-type-paper)] underline decoration-ink/30 underline-offset-4"
                    : "text-[var(--ds-type-muted)] hover:text-[var(--ds-type-paper)] hover:opacity-80"
                }`}
              >
                {section.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
