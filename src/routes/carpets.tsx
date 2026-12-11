import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/carpets")({
  staticData: { sitemap: true },
  head: () => categoryHead("carpets"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="carpets" />;
}
