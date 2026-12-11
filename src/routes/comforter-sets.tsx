import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/comforter-sets")({
  staticData: { sitemap: true },
  head: () => categoryHead("comforter-sets"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="comforter-sets" />;
}
