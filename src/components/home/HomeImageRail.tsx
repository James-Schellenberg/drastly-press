import Image from "next/image";
import { homeActionTiles } from "@/data/homeContent";

type HomeImageRailProps = {
  className?: string;
};

export function HomeImageRail({ className = "" }: HomeImageRailProps) {
  return (
    <aside aria-label="Actions" className={className}>
      <ul className="grid grid-cols-1 gap-y-8 min-[850px]:grid-cols-3 min-[850px]:gap-x-8">
        {homeActionTiles.map((tile) => (
          <li key={tile.id}>
            <figure>
              <div className="relative aspect-square w-full overflow-hidden rounded-[10px] border border-ink/8">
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
              <figcaption className="ds-chrome ds-chrome-on-paper mt-3 text-center">
                {tile.label}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </aside>
  );
}
