import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/table-mats")({
  staticData: { sitemap: true },
  head: () => categoryHead("table-mats"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="table-mats" />;
}
