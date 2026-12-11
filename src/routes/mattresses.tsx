import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/mattresses")({
  staticData: { sitemap: true },
  head: () => categoryHead("mattresses"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="mattresses" />;
}
