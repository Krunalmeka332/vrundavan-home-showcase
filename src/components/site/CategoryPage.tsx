import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { useReveal } from "@/hooks/use-reveal";
import { Header } from "./Header";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";
import { CATEGORIES, getCategory, type CategorySlug } from "@/lib/categories";
import { BUSINESS_NAME, WHATSAPP_NUMBER } from "@/lib/site";

export function CategoryPage({ slug }: { slug: CategorySlug }) {
  useReveal();
  const category = getCategory(slug);
  const others = CATEGORIES.filter((c) => c.slug !== slug);
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi ${BUSINESS_NAME}, I'd like to know more about your ${category.name.toLowerCase()}.`,
  )}`;

  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Header home={false} />
      <main>
        <section className="bg-[var(--sand)]">
          <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
            <div>
              <nav aria-label="Breadcrumb">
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
              <p className="eyebrow mt-8">{category.group}</p>
              <h1 className="mt-4 font-[family-name:var(--font-serif)] text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.1] tracking-[-0.015em] text-navy">
                {category.name}
              </h1>
              <p className="mt-6 max-w-xl text-[15px] font-light leading-[1.9] text-muted-foreground">
                {category.intro}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2.5 bg-primary px-8 py-4 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-navy"
                >
                  Enquire Now
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 border border-navy/30 px-8 py-4 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-navy transition-colors hover:border-navy"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
            <div className="overflow-hidden">
              <img
                src={category.image}
                alt={category.alt}
                loading="eager"
                fetchPriority="high"
                className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[520px]"
                style={
                  category.imagePosition ? { objectPosition: category.imagePosition } : undefined
                }
              />
            </div>
          </div>
        </section>

        <section className="bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-6">
            <div data-reveal className="reveal max-w-2xl">
              <p className="eyebrow">Before You Visit</p>
              <h2 className="mt-4 text-[clamp(1.6rem,2.8vw,2.2rem)] leading-[1.2] text-navy">
                Choosing {category.name.toLowerCase()}
              </h2>
            </div>
            <ol className="mt-10 grid gap-8 md:grid-cols-3">
              {category.tips.map((tip, i) => (
                <li key={tip} data-reveal className="reveal border-t border-border pt-6">
                  <span className="font-[family-name:var(--font-serif)] text-2xl text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-3 text-[14px] font-light leading-[1.85] text-navy">{tip}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-[var(--sand)] py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-6">
            <div data-reveal className="reveal max-w-2xl">
              <p className="eyebrow">Also at Our Showroom</p>
              <h2 className="mt-4 text-[clamp(1.6rem,2.8vw,2.2rem)] leading-[1.2] text-navy">
                Explore other categories
              </h2>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
              {others.map((c) => (
                <li key={c.slug}>
                  <Link to={`/${c.slug}`} className="media-zoom group relative block">
                    <img
                      src={c.image}
                      alt=""
                      loading="lazy"
                      className="h-[160px] w-full object-cover md:h-[190px]"
                      style={"imagePosition" in c ? { objectPosition: c.imagePosition } : undefined}
                    />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 p-4 font-[family-name:var(--font-display)] text-[15px] leading-snug text-white">
                      {c.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Contact defaultCategory={category.name} />
      </main>
      <Footer />
      <Toaster />
      <WhatsAppButton />
    </div>
  );
}
