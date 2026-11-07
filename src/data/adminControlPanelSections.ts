export type AdminControlSectionId =
  | "overview"
  | "partners"
  | "contacts"
  | "desk"
  | "shoppers"
  | "inventory"
  | "payouts";

export const ADMIN_CONTROL_SECTIONS: {
  id: AdminControlSectionId;
  label: string;
  href: string;
}[] = [
  { id: "overview", label: "overview", href: "?view=admin&section=overview" },
  { id: "partners", label: "partners", href: "?view=admin&section=partners" },
  { id: "contacts", label: "internal contacts", href: "?view=admin&section=contacts" },
  { id: "desk", label: "desk members", href: "?view=admin&section=desk" },
  { id: "shoppers", label: "shoppers", href: "?view=admin&section=shoppers" },
  { id: "inventory", label: "inventory", href: "?view=admin&section=inventory" },
  { id: "payouts", label: "payouts", href: "?view=admin&section=payouts" },
];

export function parseAdminControlSection(
  raw: string | undefined,
): AdminControlSectionId {
  const ids = new Set(ADMIN_CONTROL_SECTIONS.map((s) => s.id));
  if (raw && ids.has(raw as AdminControlSectionId)) {
    return raw as AdminControlSectionId;
  }
  return "overview";
}
