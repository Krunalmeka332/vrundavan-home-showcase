import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/towels")({
  staticData: { sitemap: true },
  head: () => categoryHead("towels"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="towels" />;
}
