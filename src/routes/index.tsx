import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { useReveal } from "@/hooks/use-reveal";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Categories } from "@/components/site/Categories";
import { Products } from "@/components/site/Products";
import { WhyUs } from "@/components/site/WhyUs";
import { Collections } from "@/components/site/Collections";
import { About } from "@/components/site/About";
import { Gallery } from "@/components/site/Gallery";

import { CtaBanner } from "@/components/site/CtaBanner";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { PRODUCTS } from "@/components/site/Products";
import heroImage from "@/assets/hero-murti.jpg";
import { CATEGORIES } from "@/lib/categories";
import { BUSINESS_NAME, EMAIL, PHONES, SITE_URL, SOCIAL_LINKS, localBusinessNode } from "@/lib/site";

const TITLE = "Vrundavan Home Decor Ahmedabad | Home Furnishings & Décor";
const DESCRIPTION =
  "Explore Vrundavan Home Decor in Navrangpura, Ahmedabad, for home furnishings and décor including curtains, bedsheets, sofa covers, carpets, wallpapers, bed covers, comforters and more.";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: BUSINESS_NAME,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Vrundavan Home Decor",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/favicon.png`,
      sameAs: SOCIAL_LINKS,
      contactPoint: PHONES.map((phone) => ({
        "@type": "ContactPoint",
        telephone: phone.e164,
        email: EMAIL,
        contactType: "customer service",
        areaServed: "IN",
      })),
    },
    {
      ...localBusinessNode(),
      knowsAbout: ["Home Furnishing", "Luxury Home Decor", ...CATEGORIES.map((c) => c.name)],
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#categories`,
      name: "Product categories",
      itemListElement: CATEGORIES.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: category.name,
        url: `${SITE_URL}/${category.slug}`,
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#featured-products`,
      name: "Featured home furnishing and décor products",
      numberOfItems: PRODUCTS.length,
      // Plain list items, not schema.org Products: Google requires a price (offers) or
      // reviews for Product markup, and the site lists neither.
      itemListElement: PRODUCTS.map((product, index) => {
        const category = CATEGORIES.find((c) => c.name.startsWith(product.category));
        return {
          "@type": "ListItem",
          position: index + 1,
          name: product.name,
          description: product.text,
          image: new URL(product.image, `${SITE_URL}/`).href,
          url: category ? `${SITE_URL}/${category.slug}` : `${SITE_URL}/#products`,
        };
      }),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
      ],
    },
  ],
};

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:site_name", content: "Vrundavan Home Decor" },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "index,follow,max-image-preview:large" },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      { rel: "preload", as: "image", href: heroImage, fetchpriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(structuredData),
      },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();

  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Header />
      <main>
        <Hero />
        <Categories />
        <Products />
        <WhyUs />
        <Collections />
        <About />
        <Gallery />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
      <Toaster />
      <WhatsAppButton />
    </div>
  );
}
