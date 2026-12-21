import Image from "next/image";
import { EmailSignupSection } from "@/components/home/EmailSignupSection";

const photoTiles = [
  {
    src: "/images/teaser/journals.jpg",
    alt: "Leather journals on a desk",
    crop: "object-center",
  },
  {
    src: "/images/teaser/rose.jpg",
    alt: "A red rose on dark cloth",
    crop: "object-center",
  },
  {
    src: "/images/teaser/matchbox.jpg",
    alt: "A matchbox labeled drastly",
    crop: "object-[center_62%]",
  },
  {
    src: "/images/teaser/candle.jpg",
    alt: "A match lighting a candle",
    crop: "object-center",
  },
] as const;

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main
        id="main"
        className="flex flex-1 flex-col items-center justify-center px-[var(--site-gutter)] py-16 text-center"
      >
        <h1 className="ds-hero max-w-xl">searching for the perfect word…</h1>
        <p className="ds-paragraph-muted mt-6">New chapters to unfold</p>
        <ul className="mt-12 grid w-full max-w-[60rem] grid-cols-4 gap-2 min-[850px]:mt-14 min-[850px]:gap-3">
          {photoTiles.map((tile) => (
            <li key={tile.src}>
              <div className="relative aspect-square w-full overflow-hidden rounded-[10px] border border-ink/8">
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  className={`object-cover ${tile.crop}`}
                  sizes="(max-width: 849px) 22vw, 230px"
                />
              </div>
            </li>
          ))}
        </ul>
        <div className="w-full max-w-md">
          <EmailSignupSection />
        </div>
      </main>

      <footer className="flex justify-center px-[var(--site-gutter)] pb-10 pt-4 min-[850px]:pb-12">
        <Image
          src="/brand/drastly-press-logo.png"
          alt="Drastly Press"
          width={1024}
          height={628}
          className="h-[calc(var(--ds-band-logo-h)*0.8)] w-auto"
        />
      </footer>
    </div>
  );
}
