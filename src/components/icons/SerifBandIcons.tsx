type IconProps = {
  className?: string;
};

/**
 * Person — serif cap I with square head.
 * ViewBox baseline at y=20 matches drastly.studio word baseline.
 */
export function SerifPersonIcon({ className = "" }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 20"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M3.65 0.95h4.7v3.05H3.65V0.95z" />
      <path d="M4.25 5.35h3.5v9.55H5.45v1.1H6.55v-1.1H4.25V5.35z" />
    </svg>
  );
}
