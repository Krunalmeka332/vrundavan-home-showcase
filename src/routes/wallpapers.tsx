import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/wallpapers")({
  staticData: { sitemap: true },
  head: () => categoryHead("wallpapers"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="wallpapers" />;
}
