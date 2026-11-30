import { createFileRoute } from "@tanstack/react-router";
import { FEATURED_PRODUCTS, productIdFor } from "@/lib/catalog";
import { BUSINESS_INFO, PUBLIC_SITE_URL, SITE_NAME } from "@/lib/site-info";
import heroImage from "@/assets/hero-murti.jpg";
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

const CANONICAL_URL = `${PUBLIC_SITE_URL}/`;
const TITLE = "Vrundavan Home Decor | Luxury Home Furnishings in Ahmedabad";
const DESCRIPTION =
  "Explore home furnishings in Ahmedabad: bedsheets, curtains, sofa covers, carpets and wallpapers. Visit Vrundavan Home Decor in Navrangpura.";

function absoluteAssetUrl(path: string): string {
  return new URL(path, CANONICAL_URL).href;
}

function createStructuredData() {
  const products = FEATURED_PRODUCTS.map((product) => {
    const productUrl = `${CANONICAL_URL}#${productIdFor(product.category)}`;
    return {
      "@type": "Product",
      "@id": productUrl,
      url: productUrl,
      name: product.name,
      description: product.text,
      category: product.category,
      image: absoluteAssetUrl(product.image),
      brand: { "@id": `${PUBLIC_SITE_URL}/#organization` },
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${PUBLIC_SITE_URL}/#organization`,
        name: SITE_NAME,
        url: PUBLIC_SITE_URL,
        email: BUSINESS_INFO.email,
        telephone: BUSINESS_INFO.telephone,
        sameAs: BUSINESS_INFO.socialProfiles,
      },
      {
        "@type": ["LocalBusiness", "HomeGoodsStore"],
        "@id": `${PUBLIC_SITE_URL}/#local-business`,
        name: SITE_NAME,
        url: PUBLIC_SITE_URL,
        telephone: BUSINESS_INFO.telephone,
        email: BUSINESS_INFO.email,
        address: {
          "@type": "PostalAddress",
          ...BUSINESS_INFO.address,
        },
        geo: {
          "@type": "GeoCoordinates",
          ...BUSINESS_INFO.geo,
        },
        parentOrganization: { "@id": `${PUBLIC_SITE_URL}/#organization` },
        sameAs: BUSINESS_INFO.socialProfiles,
        knowsAbout: [
          "Best Home Decor",
          "Home Furnishing",
          "Curtains",
          "Bedsheets",
          "Sofa Covers",
          "Carpets",
          "Wallpapers",
          "Luxury Home Decor",
          "Bed Covers",
          "Pillow Covers",
          "Mattresses",
          "Comforter Sets",
          "Towels",
          "Doormats",
          "Bath Accessories",
          "Artificial Murtis",
          "Flower Pots",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${PUBLIC_SITE_URL}/#website`,
        url: PUBLIC_SITE_URL,
        name: SITE_NAME,
        publisher: { "@id": `${PUBLIC_SITE_URL}/#organization` },
        inLanguage: "en-IN",
      },
      {
        "@type": "WebPage",
        "@id": `${PUBLIC_SITE_URL}/#webpage`,
        url: CANONICAL_URL,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": `${PUBLIC_SITE_URL}/#website` },
        about: { "@id": `${PUBLIC_SITE_URL}/#local-business` },
        mainEntity: { "@id": `${PUBLIC_SITE_URL}/#featured-products` },
        inLanguage: "en-IN",
      },
      {
        "@type": "ItemList",
        "@id": `${PUBLIC_SITE_URL}/#featured-products`,
        name: "Featured home furnishing and décor products",
        itemListElement: products.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: product,
        })),
      },
    ],
  };
}

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CANONICAL_URL },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [
      { rel: "canonical", href: CANONICAL_URL },
      { rel: "preload", as: "image", href: heroImage, fetchpriority: "high" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(createStructuredData()),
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
