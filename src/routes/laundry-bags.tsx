import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/laundry-bags")({
  staticData: { sitemap: true },
  head: () => categoryHead("laundry-bags"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="laundry-bags" />;
}
