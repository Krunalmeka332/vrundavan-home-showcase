import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/curtains")({
  staticData: { sitemap: true },
  head: () => categoryHead("curtains"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="curtains" />;
}
