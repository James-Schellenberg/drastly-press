import { homeTagline } from "@/data/homeContent";

export function HomeOpening() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="pb-12 pt-4 text-center min-[850px]:pb-16 min-[850px]:pt-6"
    >
      <h1 id="hero-heading" className="ds-hero">
        searching for the perfect word…
      </h1>
      <p className="ds-paragraph mx-auto mt-6 max-w-md text-center min-[850px]:mt-7">
        {homeTagline}
      </p>
    </section>
  );
}
