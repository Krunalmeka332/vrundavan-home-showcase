import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/artificial-flowers-and-plants")({
  staticData: { sitemap: true },
  head: () => categoryHead("artificial-flowers-and-plants"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="artificial-flowers-and-plants" />;
}
