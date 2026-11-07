import Image from "next/image";
import Link from "next/link";
import { homeBundleSection, homeFeaturedBundles } from "@/data/homeContent";
import { HomeChapterHeading } from "@/components/home/HomeChapterHeading";

type HomeBundleRailProps = {
  className?: string;
};

function BundleFrame({
  title,
  imageSrc,
}: {
  title: string;
  imageSrc?: string | null;
}) {
  return (
    <div
      className="relative aspect-[2/1] w-full overflow-hidden rounded-[var(--ds-tile-radius)] border border-ink/8"
      aria-label={title}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt=""
          fill
          unoptimized
          className="object-contain"
          sizes="(max-width: 849px) 50vw, 28rem"
        />
      ) : null}
    </div>
  );
}

export function HomeBundleRail({ className = "" }: HomeBundleRailProps) {
  const bundles = homeFeaturedBundles;
  if (bundles.length === 0) return null;

  const pairFillsSite = bundles.length === 2;
  const itemWidth =
    "w-[calc((100%-0.75rem)/2)] min-w-[calc((100%-0.75rem)/2)] shrink-0";

  return (
    <section
      aria-labelledby="home-bundles-heading"
      className={`border-t border-ink/10 pt-8 min-[850px]:pt-9 ${className}`}
    >
      <div id="home-bundles-heading">
        <HomeChapterHeading
          index={homeBundleSection.chapterIndex}
          title={homeBundleSection.title}
        />
        <p className="ds-paragraph mt-2 block max-w-[20.25rem]">
          {homeBundleSection.description}
        </p>
      </div>

      <ul
        className={`mt-8 min-[850px]:mt-9 ${
          pairFillsSite
            ? "flex gap-3"
            : "flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        }`}
      >
        {bundles.map((bundle) => {
          const card = (
            <BundleFrame title={bundle.title} imageSrc={bundle.imageSrc} />
          );

          return (
            <li
              key={bundle.id}
              className={`${itemWidth}${pairFillsSite ? "" : " snap-start"}`}
            >
              {bundle.href ? (
                <Link
                  href={bundle.href}
                  className="block transition-opacity hover:opacity-85"
                >
                  {card}
                </Link>
              ) : (
                card
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
