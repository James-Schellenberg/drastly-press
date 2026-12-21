import Image from "next/image";
import { EmailSignupSection } from "@/components/home/EmailSignupSection";
import { TeaserBackgroundVideo } from "@/components/home/TeaserBackgroundVideo";
import { TeaserHero } from "@/components/home/TeaserHero";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-charcoal" aria-hidden>
        <TeaserBackgroundVideo />
        <div className="absolute inset-0 bg-charcoal/60 mix-blend-multiply" />
      </div>
      <main
        id="main"
        className="flex flex-1 -translate-y-4 flex-col items-center justify-center px-[var(--site-gutter)] py-16 text-center"
      >
        <TeaserHero />
        <p
          className="ds-paragraph-muted mt-12"
          style={{ color: "var(--ds-type-chrome-dark)" }}
        >
          New chapters to unfold
        </p>
        <div className="w-full max-w-md">
          <EmailSignupSection />
        </div>
      </main>

      <footer className="flex flex-col items-center px-[var(--site-gutter)] pb-10 pt-4 min-[850px]:pb-12">
        <Image
          src="/brand/drastly-press-logo.png"
          alt="Drastly Press"
          width={1024}
          height={628}
          className="h-[calc(var(--ds-band-logo-h)*0.8)] w-auto invert"
        />
        <p
          className="ds-mini-on-dark mt-3 text-center"
          style={{ color: "color-mix(in srgb, var(--color-cream) 30%, transparent)" }}
        >
          © 2026 James A. Schellenberg
        </p>
      </footer>
    </div>
  );
}
