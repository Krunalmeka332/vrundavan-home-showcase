import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/pillow-covers")({
  staticData: { sitemap: true },
  head: () => categoryHead("pillow-covers"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="pillow-covers" />;
}
