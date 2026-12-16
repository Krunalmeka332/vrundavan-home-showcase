import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/pouffes")({
  staticData: { sitemap: true },
  head: () => categoryHead("pouffes"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="pouffes" />;
}
