"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type AnchorProps = ComponentPropsWithoutRef<"a">;

/**
 * Hash links and `href="#"` should use a real anchor so the App Router
 * does not run client navigation (avoids fragile Link + fragment behavior).
 */
export function AnchorOrLink({
  href,
  onClick,
  ...rest
}: AnchorProps & { href: string }) {
  if (href.startsWith("#")) {
    const handleClick: AnchorProps["onClick"] = (e) => {
      if (href === "#") {
        e.preventDefault();
      }
      onClick?.(e);
    };
    return <a href={href} onClick={handleClick} {...rest} />;
  }

  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:")
  ) {
    return <a href={href} onClick={onClick} {...rest} />;
  }

  return <Link href={href} onClick={onClick} {...rest} />;
}
