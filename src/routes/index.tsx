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

const SITE_URL = "https://vrundavan-home-showcase.lovable.app";
const TITLE = "Vrundavan Home Decor Ahmedabad | Home Furnishings & Décor";
const DESCRIPTION =
  "Explore Vrundavan Home Decor in Navrangpura, Ahmedabad, for home furnishings and décor including curtains, bedsheets, sofa covers, carpets, wallpapers, bed covers, comforters and more.";
const SOCIAL_LINKS = [
  "https://www.instagram.com/vrundavan_homedecor_cg/?utm_source=ig_web_button_share_sheet",
  "https://www.facebook.com/VrundavanHomeDecor",
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Vrundavan Home Decor",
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
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-95587-25537",
        email: "hello@vrundavanhomedecor.com",
        contactType: "customer service",
        areaServed: "IN",
      },
    },
    {
      "@type": ["LocalBusiness", "HomeGoodsStore"],
      "@id": `${SITE_URL}/#localbusiness`,
      name: "Vrundavan Home Decor",
      url: `${SITE_URL}/`,
      telephone: "+91-95587-25537",
      email: "hello@vrundavanhomedecor.com",
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      sameAs: SOCIAL_LINKS,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Arodrape House, Commerce Six Rd, Swastik Society, Navrangpura",
        addressLocality: "Ahmedabad",
        addressRegion: "Gujarat",
        postalCode: "380009",
        addressCountry: "IN",
      },
      areaServed: { "@type": "City", name: "Ahmedabad" },
      knowsAbout: [
        "Best Home Decor",
        "Home Furnishing",
        "Curtains",
        "Bedsheets",
        "Sofa Covers",
        "Carpets",
        "Wallpapers",
        "Luxury Home Decor",
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#featured-products`,
      name: "Featured home furnishing and décor products",
      numberOfItems: PRODUCTS.length,
      itemListElement: PRODUCTS.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          "@id": `${SITE_URL}/#product-${product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
          name: product.name,
          description: product.text,
          category: product.category,
          image: new URL(product.image, `${SITE_URL}/`).href,
          brand: { "@type": "Brand", name: "Vrundavan Home Decor" },
        },
      })),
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
