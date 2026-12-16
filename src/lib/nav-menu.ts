import type { CategorySlug } from "@/lib/categories";

export interface MenuItem {
  label: string;
  /** The category page this item opens (see src/routes). */
  slug: CategorySlug;
}

export interface MenuGroup {
  title: string;
  items: MenuItem[];
}

/** Products mega-menu: top-level categories and their subcategories. */
export const PRODUCT_MENU: MenuGroup[] = [
  {
    title: "Bedding",
    items: [
      { label: "Bed Sheets", slug: "bed-sheets" },
      { label: "Bed Covers", slug: "bed-covers" },
      { label: "Pillow Covers", slug: "pillow-covers" },
      { label: "Pillows", slug: "pillows" },
      { label: "Mattresses", slug: "mattresses" },
      { label: "Comforter Sets", slug: "comforter-sets" },
      { label: "Blankets", slug: "blankets" },
    ],
  },
  {
    title: "Bath",
    items: [
      { label: "Towel Sets", slug: "towels" },
      { label: "Napkins", slug: "napkins" },
      { label: "Bathrobes", slug: "bathrobes" },
      { label: "Bath Accessories", slug: "bath-accessories" },
      { label: "Shower Mats", slug: "shower-mats" },
      { label: "Shower Curtains", slug: "shower-curtains" },
    ],
  },
  {
    title: "Living & Furnishings",
    items: [
      { label: "Throws", slug: "throws" },
      { label: "Sofa Spreads", slug: "sofa-covers" },
      { label: "Pouffes (Puffy)", slug: "pouffes" },
      { label: "Asana (Sitting Mats)", slug: "asana-sitting-mats" },
    ],
  },
  {
    title: "Floor Coverings",
    items: [
      { label: "Carpets", slug: "carpets" },
      { label: "Doormats", slug: "doormats" },
    ],
  },
  {
    title: "Home Décor",
    items: [{ label: "Flower Pots", slug: "flower-pots" }, { label: "Artifacts", slug: "artifacts" }],
  },
  {
    title: "Home Essentials",
    items: [
      { label: "Table Mats", slug: "table-mats" },
      { label: "Table Covers", slug: "table-covers" },
      { label: "Dustbins", slug: "dustbins" },
      { label: "Trolleys", slug: "trolleys" },
      { label: "Laundry Bags", slug: "laundry-bags" },
    ],
  },
];
