import Link from "next/link";
import { HomeChapterHeading } from "@/components/home/HomeChapterHeading";

export function HomePersonalChapter() {
  return (
    <li>
      <Link
        href="/account"
        className="group block py-8 transition-colors min-[850px]:py-9"
      >
        <HomeChapterHeading
          index={4}
          title="The Language of You"
          className="transition-colors group-hover:text-ink/75"
        />
        <span className="ds-paragraph mt-2 block max-w-[20.25rem]">
          manage and keep your held selections and review the items that come
          across your desk
        </span>
      </Link>
    </li>
  );
}
