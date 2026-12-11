import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/doormats")({
  staticData: { sitemap: true },
  head: () => categoryHead("doormats"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="doormats" />;
}
