import Link from "next/link";
import { HomeChapterHeading } from "@/components/home/HomeChapterHeading";
import { HomePersonalChapter } from "@/components/home/HomePersonalChapter";
import { chapterLinks, homeChapterBrand } from "@/data/homeContent";

type HomeChapterNavProps = {
  embedded?: boolean;
};

export function HomeChapterNav({ embedded = false }: HomeChapterNavProps) {
  const inner = (
    <>
      <h2 id="pillars-heading" className="sr-only">
        Explore the Studio
      </h2>
      <nav aria-label="Site chapters">
        <ul className="divide-y divide-ink/10">
          {chapterLinks.map((chapter, index) => (
            <li key={chapter.href}>
              <Link
                href={chapter.href}
                className={`group block transition-colors ${
                  index === 0
                    ? "pb-8 pt-0 min-[850px]:pb-9"
                    : "py-8 min-[850px]:py-9"
                }`}
              >
                {index === 0 ? (
                  <span className="ds-chrome ds-chrome-on-paper ds-chrome-flush mb-[1.95rem] block !leading-none min-[850px]:mb-[2.6rem]">
                    {homeChapterBrand}
                  </span>
                ) : null}
                <HomeChapterHeading
                  index={index + 1}
                  title={chapter.title}
                  className="transition-colors group-hover:text-ink/75"
                />
                <span className="ds-paragraph mt-2 block max-w-[20.25rem]">
                  {chapter.line}
                </span>
              </Link>
            </li>
          ))}
          <HomePersonalChapter />
        </ul>
      </nav>
    </>
  );

  if (embedded) {
    return (
      <section aria-labelledby="pillars-heading">
        {inner}
      </section>
    );
  }

  return (
    <section aria-labelledby="pillars-heading">
      <div className="ds-site-box pb-16 pt-4 min-[850px]:pb-20 min-[850px]:pt-6">
        {inner}
      </div>
    </section>
  );
}
