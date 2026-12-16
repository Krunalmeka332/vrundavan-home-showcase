import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/artifacts")({
  staticData: { sitemap: true },
  head: () => categoryHead("artifacts"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="artifacts" />;
}
