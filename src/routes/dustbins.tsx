import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/dustbins")({
  staticData: { sitemap: true },
  head: () => categoryHead("dustbins"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="dustbins" />;
}
