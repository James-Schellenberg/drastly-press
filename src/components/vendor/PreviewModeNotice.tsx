export function PreviewModeNotice({ label }: { label: string }) {
  return (
    <p className="ds-paragraph-muted mb-8 max-w-xl italic">
      Preview mode — showing the {label} layout with your studio admin access.
      Role-specific data appears when a partner account is linked.
    </p>
  );
}
