import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/bed-covers")({
  staticData: { sitemap: true },
  head: () => categoryHead("bed-covers"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="bed-covers" />;
}
