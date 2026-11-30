import { SectionHeading } from "./SectionHeading";
import bedroom from "@/assets/gal-bedroom.jpg";
import fabric from "@/assets/gal-fabric.jpg";
import corner from "@/assets/gal-corner.jpg";
import pillows from "@/assets/cat-pillows.jpg";
import carpet from "@/assets/cat-carpet.jpg";
import decor from "@/assets/cat-decor.jpg";
import bath from "@/assets/coll-soft.jpg";
import wallpaper from "@/assets/cat-wallpaper.jpg";

const ITEMS = [
  { image: bedroom, label: "Bedroom Edit", alt: "Layered bed linens and pillows in a softly styled bedroom" },
  { image: pillows, label: "Everyday Comfort", alt: "Decorative pillow covers arranged on a home bed" },
  { image: bath, label: "Soft Textures", alt: "Soft bath textiles and home accessories for an inviting bathroom" },
  { image: fabric, label: "Natural Textures", alt: "Close-up of layered home fabrics and textile textures" },
  { image: corner, label: "Quiet Corners", alt: "A calm home corner styled with furnishings and décor" },
  { image: decor, label: "Natural Details", alt: "Decorative flower pot styled as an indoor home accent" },
  { image: carpet, label: "Warm Floors", alt: "Patterned carpet adding texture to a home interior" },
  { image: wallpaper, label: "Statement Walls", alt: "Decorative wallpaper pattern for a statement wall" },
];

export function Gallery() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <SectionHeading
          eyebrow="Home Inspiration"
          title="Find Inspiration for Your Space"
          subtitle="Small details can make a beautiful difference."
          align="center"
        />

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {ITEMS.map((item) => (
            <figure
              key={item.label}
              data-reveal
              className="reveal media-zoom group relative"
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-navy/70 to-transparent p-5 text-[10.5px] font-medium uppercase tracking-[0.2em] text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
