import Image from "next/image";
import { AnchorOrLink } from "@/components/ui/AnchorOrLink";

type BrandLogoProps = {
  size?: "lockupBand" | "lockupFooter";
  variant?: "light" | "dark";
  linked?: boolean;
  className?: string;
};

const box = {
  lockupBand: "h-[var(--ds-band-logo-h)] w-auto",
  lockupFooter: "h-8 w-auto",
} as const;

const LOGO_LIGHT = "/brand/ds-lockup-light.png";
const LOGO_DARK = "/brand/ds-lockup-dark.png";

function LogoMark({
  size,
  variant = "dark",
  className = "",
  priority,
}: {
  size: keyof typeof box;
  variant?: "light" | "dark";
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className={`relative block aspect-[1024/819] ${box[size]} ${className}`}>
      <Image
        src={variant === "light" ? LOGO_LIGHT : LOGO_DARK}
        alt=""
        fill
        unoptimized
        className="object-contain object-center"
        priority={priority}
        sizes="(max-width: 640px) 180px, 220px"
      />
    </span>
  );
}

export function BrandLogo({
  size = "lockupBand",
  variant = "dark",
  linked = true,
  className = "",
}: BrandLogoProps) {
  if (!linked) {
    return (
      <div className={`inline-flex shrink-0 ${className}`} aria-hidden>
        <LogoMark size={size} variant={variant} />
      </div>
    );
  }

  return (
    <AnchorOrLink
      href="/"
      className={`inline-flex shrink-0 justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream/35 ${className}`}
      aria-label="Drastly Studio — home"
    >
      <LogoMark size={size} variant={variant} priority={size === "lockupBand"} />
    </AnchorOrLink>
  );
}
