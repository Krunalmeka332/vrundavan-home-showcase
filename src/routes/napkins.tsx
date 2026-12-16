import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/napkins")({
  staticData: { sitemap: true },
  head: () => categoryHead("napkins"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="napkins" />;
}
