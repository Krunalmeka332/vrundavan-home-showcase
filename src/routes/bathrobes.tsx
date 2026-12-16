import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/bathrobes")({
  staticData: { sitemap: true },
  head: () => categoryHead("bathrobes"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="bathrobes" />;
}
