import { Heart } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { FEATURED_PRODUCTS, productIdFor } from "@/lib/catalog";

export function Products() {
  return (
    <section id="products" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Best Sellers"
            title="Best of Vrundavan"
            subtitle="Discover pieces chosen to bring comfort, beauty and character into your home."
          />
          <a href="#contact" className="link-arrow pb-2">
            Enquire Now <span data-arrow>→</span>
          </a>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4">
          {FEATURED_PRODUCTS.map((p) => {
            const productId = productIdFor(p.category);
            return (
            <article
              key={p.name}
              id={productId}
              aria-labelledby={`${productId}-title`}
              data-reveal
              className="reveal group"
            >
              <div className="media-zoom relative bg-[var(--sand)]">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-[240px] w-full object-cover md:h-[340px]"
                />
                <button
                  type="button"
                  aria-label={`Add ${p.name} to wishlist`}
                  className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center bg-background/90 text-navy opacity-0 transition-all duration-300 hover:text-primary group-hover:opacity-100"
                >
                  <Heart className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
              <p className="mt-4 text-[10.5px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {p.category}
              </p>
              <h3 id={`${productId}-title`} className="mt-2 text-[17px] leading-snug text-navy">
                {p.name}
              </h3>
              <p className="mt-1.5 text-[13px] font-light leading-relaxed text-muted-foreground">
                {p.text}
              </p>
              <a
                href="#contact"
                className="link-arrow mt-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-lg:opacity-100"
              >
                View Product <span data-arrow>→</span>
              </a>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
