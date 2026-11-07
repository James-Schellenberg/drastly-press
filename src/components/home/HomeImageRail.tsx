import Image from "next/image";
import { homeActionTiles } from "@/data/homeContent";

type HomeImageRailProps = {
  className?: string;
};

export function HomeImageRail({ className = "" }: HomeImageRailProps) {
  return (
    <aside
      aria-label="Actions"
      className={`min-[850px]:pl-3 min-[850px]:pr-1 ${className}`}
    >
      <ul className="mx-auto flex w-4/5 max-w-[16rem] flex-col gap-6 min-[850px]:ml-auto min-[850px]:mr-0 min-[850px]:max-w-none">
        {homeActionTiles.map((tile) => (
          <li key={tile.id}>
            <div
              className="relative aspect-square w-full overflow-hidden rounded-[10px] border border-ink/8"
              aria-label={tile.label}
            >
              {tile.imageSrc ? (
                <Image
                  src={tile.imageSrc}
                  alt=""
                  fill
                  unoptimized
                  className="object-contain"
                  sizes="(max-width: 849px) 80vw, 245px"
                />
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
