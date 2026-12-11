import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/sofa-covers")({
  staticData: { sitemap: true },
  head: () => categoryHead("sofa-covers"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="sofa-covers" />;
}
