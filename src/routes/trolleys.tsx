import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/trolleys")({
  staticData: { sitemap: true },
  head: () => categoryHead("trolleys"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="trolleys" />;
}
