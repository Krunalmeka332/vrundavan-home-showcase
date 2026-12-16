import type { Category, CategorySlug } from "@/lib/categories";
import { PRODUCTS } from "@/components/site/Products";

export interface ListingProduct {
  name: string;
  brand: string;
  /** Short product-type line shown under the brand, e.g. "Double bed sheet set" */
  type: string;
  image: string;
  imagePosition?: string;
  /** Optional. When omitted the card shows an enquiry link instead of a price. */
  price?: number;
  /** Optional original price; with `price` it draws the strike-through and "% OFF" badge. */
  mrp?: number;
}

const BRAND = "Vrundavan Home Decor";

/**
 * Products listed on each category page. Add entries here to grow a category;
 * a category with none shows a single card built from the category itself.
 */
const EXTRA: Partial<Record<CategorySlug, ListingProduct[]>> = {};

export function getListingProducts(category: Category): ListingProduct[] {
  const fromFeatured = PRODUCTS.filter((p) => category.name.startsWith(p.category)).map(
    (p): ListingProduct => ({
      name: p.name,
      brand: BRAND,
      type: p.text,
      image: p.image,
    }),
  );
  const extra = EXTRA[category.slug as CategorySlug] ?? [];
  const items = [...fromFeatured, ...extra];
  if (items.length) return items;
  return [
    {
      name: category.name,
      brand: BRAND,
      type: category.alt,
      image: category.image,
      ...("imagePosition" in category ? { imagePosition: category.imagePosition } : {}),
    },
  ];
}
