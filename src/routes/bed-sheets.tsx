import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/bed-sheets")({
  staticData: { sitemap: true },
  head: () => categoryHead("bed-sheets"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="bed-sheets" />;
}
