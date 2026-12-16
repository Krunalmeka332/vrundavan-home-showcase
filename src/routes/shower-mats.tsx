import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/shower-mats")({
  staticData: { sitemap: true },
  head: () => categoryHead("shower-mats"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="shower-mats" />;
}
