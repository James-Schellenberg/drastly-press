import type { ReactNode } from "react";

type AuthPageShellProps = {
  eyebrow?: string;
  children: ReactNode;
};

/** Sign-up and other auth routes — same left rail as site pages, no card chrome. */
export function AuthPageShell({
  eyebrow = "Drastly Studio",
  children,
}: AuthPageShellProps) {
  return (
    <div className="ds-site-box ds-type-tight-paragraph pb-16 pt-12 min-[850px]:pb-20 min-[850px]:pt-14">
      <p className="ds-chrome ds-chrome-on-paper">{eyebrow.toUpperCase()}</p>
      <div className="ds-auth-clerk ds-auth-no-footer mt-4 max-w-md">{children}</div>
    </div>
  );
}
