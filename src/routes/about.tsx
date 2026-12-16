import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/site/InfoPage";
import { About } from "@/components/site/About";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: "/about",
      name: "About Us",
      title: "About Us | Vrundavan Home Decor, Ahmedabad",
      description:
        "Learn about Vrundavan Home Decor in Navrangpura, Ahmedabad: furnishings, décor and everyday essentials chosen for comfort and character.",
    }),
  component: Page,
});

function Page() {
  return (
    <InfoPage title="About Us" eyebrow="Our Story">
      <About />
    </InfoPage>
  );
}
