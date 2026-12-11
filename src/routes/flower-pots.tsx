import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/flower-pots")({
  staticData: { sitemap: true },
  head: () => categoryHead("flower-pots"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="flower-pots" />;
}
