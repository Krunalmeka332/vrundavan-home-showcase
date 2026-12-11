import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { categoryHead } from "@/lib/category-head";

export const Route = createFileRoute("/artificial-murtis-and-idols")({
  staticData: { sitemap: true },
  head: () => categoryHead("artificial-murtis-and-idols"),
  component: Page,
});

function Page() {
  return <CategoryPage slug="artificial-murtis-and-idols" />;
}
