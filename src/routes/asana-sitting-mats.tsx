import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/asana-sitting-mats")({
  staticData: { sitemap: true },
  head: () => categoryHead("asana-sitting-mats"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="asana-sitting-mats" />;
}
