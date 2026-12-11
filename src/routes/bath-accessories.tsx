import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/bath-accessories")({
  staticData: { sitemap: true },
  head: () => categoryHead("bath-accessories"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="bath-accessories" />;
}
