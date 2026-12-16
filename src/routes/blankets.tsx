import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/blankets")({
  staticData: { sitemap: true },
  head: () => categoryHead("blankets"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="blankets" />;
}
