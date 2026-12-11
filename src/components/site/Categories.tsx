import { Link } from "@tanstack/react-router";
import { SectionHeading } from "./SectionHeading";
import { getCategory, type CategorySlug } from "@/lib/categories";

function Tile({
  slug,
  className = "",
  height,
  large = false,
}: {
  slug: CategorySlug;
  className?: string;
  height: string;
  large?: boolean;
}) {
  const { image, name, alt, imagePosition } = getCategory(slug);
  return (
    <Link
      to={`/${slug}`}
      data-reveal
      className={`reveal media-zoom group relative block ${className}`}
    >
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className={`w-full object-cover ${height}`}
        style={imagePosition ? { objectPosition: imagePosition } : undefined}
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/60 via-navy/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
        <span
          className={`font-[family-name:var(--font-display)] text-white ${
            large ? "text-2xl md:text-3xl" : "text-lg"
          }`}
        >
          {name}
        </span>
        <span className="link-arrow text-white/90">
          Explore <span data-arrow>→</span>
        </span>
      </span>
    </Link>
  );
}

export function Categories() {
  return (
    <section id="collections" className="bg-[var(--sand)] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <SectionHeading
          eyebrow="Shop by Category"
          title="Everything Your Home Needs"
          subtitle="From everyday comfort to the finishing touches, explore our carefully selected home collection."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          <Tile slug="bed-sheets" height="h-[420px] md:h-[560px]" className="md:col-span-2" large />
          <div className="grid gap-4">
            <Tile slug="comforter-sets" height="h-[260px] md:h-[272px]" />
            <Tile slug="pillow-covers" height="h-[260px] md:h-[272px]" />
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Tile slug="curtains" height="h-[300px] md:h-[380px]" large />
          <Tile slug="sofa-covers" height="h-[300px] md:h-[380px]" large />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <Tile slug="bed-covers" height="h-[300px]" />
          <Tile slug="mattresses" height="h-[300px]" />
          <Tile slug="towels" height="h-[300px]" />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-4">
          <Tile slug="carpets" height="h-[240px]" />
          <Tile slug="doormats" height="h-[240px]" />
          <Tile slug="wallpapers" height="h-[240px]" />
          <Tile slug="artificial-murtis-and-idols" height="h-[240px]" />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <Tile slug="artificial-flowers-and-plants" height="h-[280px]" />
          <Tile slug="flower-pots" height="h-[280px]" />
          <Tile slug="bath-accessories" height="h-[280px]" />
        </div>
      </div>
    </section>
  );
}
