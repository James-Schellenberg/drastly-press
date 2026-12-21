import Image from "next/image";
import { EmailSignupSection } from "@/components/home/EmailSignupSection";
import { TeaserBackgroundVideo } from "@/components/home/TeaserBackgroundVideo";
import { TeaserHero } from "@/components/home/TeaserHero";

export default function HomePage() {
  return (
    <div className="relative flex min-h-dvh flex-col bg-charcoal">
      <div className="ds-teaser-bg pointer-events-none" aria-hidden>
        <TeaserBackgroundVideo />
        <div className="ds-teaser-wash absolute inset-0" />
      </div>
      <main
        id="main"
        className="relative z-10 flex flex-1 -translate-y-4 flex-col items-center justify-center px-[var(--site-gutter)] py-16 text-center"
      >
        <TeaserHero />
        <div className="mt-12 w-full max-w-md translate-y-[3vh]">
          <EmailSignupSection />
        </div>
      </main>

      <footer
        className="relative z-10 flex flex-col items-center px-[var(--site-gutter)] pb-[calc(3.5rem+env(safe-area-inset-bottom,0px))] pt-4 min-[850px]:pb-12"
        style={{ transform: "translateY(-4px)" }}
      >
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
