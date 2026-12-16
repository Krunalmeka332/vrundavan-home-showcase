import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/site/InfoPage";
import { Contact } from "@/components/site/Contact";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: "/contact",
      name: "Contact Us",
      title: "Contact Us | Vrundavan Home Decor, Ahmedabad",
      description:
        "Contact Vrundavan Home Decor in Navrangpura, Ahmedabad. Visit the showroom, call, or send an enquiry on WhatsApp.",
    }),
  component: Page,
});

function Page() {
  return (
    <InfoPage title="Contact Us" eyebrow="Get in Touch">
      <Contact />
    </InfoPage>
  );
}
