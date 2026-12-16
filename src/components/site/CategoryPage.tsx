import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { useReveal } from "@/hooks/use-reveal";
import { Header } from "./Header";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";
import { getCategory, type CategorySlug } from "@/lib/categories";
import { getListingProducts, type ListingProduct } from "@/lib/category-products";

type Sort = "default" | "name-asc" | "name-desc" | "price-asc" | "price-desc";

const rupees = (n: number) =>
  `₹${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function CategoryPage({ slug }: { slug: CategorySlug }) {
  useReveal();
  const category = getCategory(slug);
  const products = useMemo(() => getListingProducts(category), [category]);
  const hasPrices = products.some((p) => p.price !== undefined);
  const [sort, setSort] = useState<Sort>("default");

  const sorted = useMemo(() => {
    const list = [...products];
    const price = (p: ListingProduct) => p.price ?? Number.MAX_SAFE_INTEGER;
    if (sort === "name-asc") list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "name-desc") list.sort((a, b) => b.name.localeCompare(a.name));
    if (sort === "price-asc") list.sort((a, b) => price(a) - price(b));
    if (sort === "price-desc") list.sort((a, b) => price(b) - price(a));
    return list;
  }, [products, sort]);

  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Header home={false} />
      <main>
        <section className="mx-auto max-w-[1280px] px-6 pb-20 pt-10 lg:pt-14">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              <li>
                <Link to="/" className="transition-colors hover:text-primary">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-navy">
                {category.name}
              </li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
            <div className="flex items-baseline gap-3">
              <h1 className="font-[family-name:var(--font-display)] text-[clamp(1.8rem,3.4vw,2.6rem)] font-normal capitalize leading-none tracking-[-0.005em] text-navy">
                {category.name}
              </h1>
              <span className="text-[15px] font-semibold text-muted-foreground">
                {sorted.length} {sorted.length === 1 ? "Item" : "Items"}
              </span>
            </div>

            <div className="relative w-full sm:w-[200px]">
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="h-[42px] w-full cursor-pointer appearance-none rounded-sm bg-[var(--sand)] px-3.5 pr-9 text-[13px] font-medium text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <option value="default">Sort By</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
                {hasPrices && <option value="price-asc">Price: Low to High</option>}
                {hasPrices && <option value="price-desc">Price: High to Low</option>}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/70"
                strokeWidth={1.6}
              />
            </div>
          </div>

          <ul className="mt-8 flex flex-wrap justify-start gap-x-6 gap-y-12">
            {sorted.map((p) => (
              <li key={p.name} data-reveal className="reveal w-full max-w-[350px]">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>

        <Contact defaultCategory={category.name} />
      </main>
      <Footer />
      <Toaster />
      <WhatsAppButton />
    </div>
  );
}

function ProductCard({ product: p }: { product: ListingProduct }) {
  const off = p.price && p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  return (
    <article>
      <div className="relative aspect-square w-full max-w-[350px] overflow-hidden rounded-sm bg-[var(--sand)]">
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover"
          style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
        />
        {off > 0 && (
          <span className="absolute left-5 top-0 bg-[#e5252a] px-2 py-0.5 text-[10.5px] font-medium uppercase tracking-wide text-white">
            Off {off}%
          </span>
        )}
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <h2 className="min-w-0 font-[family-name:var(--font-display)] text-[20px] font-normal capitalize leading-[1.3] tracking-[0.01em] text-navy">{p.name}</h2>
        <div className="shrink-0 pt-1 text-right">
          {p.price !== undefined ? (
            <>
              {p.mrp && p.mrp > p.price && (
                <p className="text-[13px] text-muted-foreground line-through">{rupees(p.mrp)}</p>
              )}
              <p className="text-[15px] font-bold text-foreground">{rupees(p.price)}</p>
            </>
          ) : (
            <Link
              to="/contact"
              className="text-[13px] font-semibold text-primary transition-colors hover:text-navy"
            >
              Enquire →
            </Link>
          )}
        </div>
      </div>
      <p className="mt-2.5 text-[12px] uppercase leading-[1.6] tracking-[0.1em] text-muted-foreground">
        {p.type}
      </p>
    </article>
  );
}
