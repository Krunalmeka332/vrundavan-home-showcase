import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/shower-curtains")({
  staticData: { sitemap: true },
  head: () => categoryHead("shower-curtains"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="shower-curtains" />;
}
