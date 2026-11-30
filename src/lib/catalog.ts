import bedsheets from "@/assets/cat-bedsheets.jpg";
import bedcover from "@/assets/prod-bedcover.jpg";
import pillows from "@/assets/cat-pillows.jpg";
import comforter from "@/assets/prod-comforter.jpg";
import towels from "@/assets/cat-towels.jpg";
import decor from "@/assets/cat-decor.jpg";
import murti from "@/assets/prod-murti.jpg";
import carpet from "@/assets/cat-carpet.jpg";

export const FEATURED_PRODUCTS = [
  {
    image: bedsheets,
    category: "Bed Sheets",
    name: "Luxury Floral Bed Sheet",
    text: "Fine cotton weave with a hand-drawn floral print.",
  },
  {
    image: bedcover,
    category: "Bed Covers",
    name: "Premium Cotton Bed Cover",
    text: "Softly draping cover finished with a woven border.",
  },
  {
    image: pillows,
    category: "Pillow Covers",
    name: "Elegant Pillow Cover Set",
    text: "Embroidered detailing in ivory and indigo.",
  },
  {
    image: comforter,
    category: "Comforter Sets",
    name: "Classic Comforter Set",
    text: "Lightly quilted warmth for every season.",
  },
  {
    image: towels,
    category: "Towels",
    name: "Soft Premium Towels",
    text: "Dense terry cotton with a quick-dry finish.",
  },
  {
    image: decor,
    category: "Flower Pots",
    name: "Decorative Flower Pot",
    text: "Textured ceramic in a quiet, natural glaze.",
  },
  {
    image: murti,
    category: "Artificial Murti",
    name: "Artificial Murti",
    text: "Finely crafted deity figure to bring grace to your space.",
  },
  {
    image: carpet,
    category: "Carpets",
    name: "Elegant Pattern Carpet",
    text: "Traditional motifs woven in a durable pile.",
  },
] as const;

export function productIdFor(category: string): string {
  const slug = category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `product-${slug}`;
}