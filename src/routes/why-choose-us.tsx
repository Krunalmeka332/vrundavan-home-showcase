import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/site/InfoPage";
import { WhyUs } from "@/components/site/WhyUs";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/why-choose-us")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: "/why-choose-us",
      name: "Why Choose Us",
      title: "Why Choose Us | Vrundavan Home Decor, Ahmedabad",
      description:
        "See why Ahmedabad homes choose Vrundavan Home Decor in Navrangpura: carefully selected products, honest guidance and a showroom you can visit.",
    }),
  component: Page,
});

function Page() {
  return (
    <InfoPage title="Why Choose Us" eyebrow="Our Promise">
      <WhyUs />
    </InfoPage>
  );
}
