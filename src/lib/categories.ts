import bedsheets from "@/assets/cat-bedsheets.jpg";
import bedcover from "@/assets/prod-bedcover.jpg";
import pillows from "@/assets/cat-pillows.jpg";
import bedroom from "@/assets/gal-bedroom.jpg";
import comforter from "@/assets/prod-comforter.jpg";
import towels from "@/assets/cat-towels.jpg";
import livingRoom from "@/assets/about-interior.jpg";
import lounge from "@/assets/cta-lifestyle.jpg";
import carpet from "@/assets/cat-carpet.jpg";
import corner from "@/assets/gal-corner.jpg";
import wallpaper from "@/assets/cat-wallpaper.jpg";
import plant from "@/assets/prod-plant.jpg";
import murti from "@/assets/prod-murti.jpg";
import decor from "@/assets/cat-decor.jpg";
import bath from "@/assets/coll-soft.jpg";

import img_gal_fabric from "@/assets/gal-fabric.jpg";
import img_cat_bathrobes from "@/assets/cat-bathrobes.jpg";
import img_cat_throws from "@/assets/cat-throws.jpg";
import img_cat_laundry_bags from "@/assets/cat-laundry-bags.jpg";

export interface Category {
  /** URL path segment; each slug has a matching file in src/routes */
  slug: string;
  name: string;
  image: string;
  /** CSS object-position so the product stays in frame when cropped */
  imagePosition?: string;
  alt: string;
  /** Used for the meta description; keep under ~155 characters */
  summary: string;
  intro: string;
  tips: string[];
  group: "Bedroom & Bath" | "Living & Walls" | "Décor" | "Home Essentials";
}

export const CATEGORIES = [
  {
    slug: "bed-sheets",
    name: "Bed Sheets",
    image: bedsheets,
    alt: "Bed dressed in printed bed sheets",
    summary:
      "Bed sheets in prints and plain colours at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro:
      "Everyday and occasion bed sheets in a range of prints, colours and weaves. See and feel the fabric at our Navrangpura showroom before you choose.",
    tips: [
      "Note your mattress size and thickness so the sheet tucks in properly.",
      "Bring a photo of your bedroom to match colours with walls and curtains.",
      "Ask us about matching pillow covers and bed covers for a complete set.",
    ],
    group: "Bedroom & Bath",
  },
  {
    slug: "bed-covers",
    name: "Bed Covers",
    image: bedcover,
    alt: "Bed cover draped over a made bed",
    summary:
      "Bed covers to finish your bedroom, available at Vrundavan Home Decor in Navrangpura, Ahmedabad. Visit the showroom or enquire today.",
    intro:
      "Bed covers that pull a bedroom together and protect your bedding through the day, in finishes from simple to richly detailed.",
    tips: [
      "Measure the bed's width and length, plus how far you want the cover to drop.",
      "Pair a patterned cover with plain sheets, or the other way round.",
      "Ask about coordinating pillow covers.",
    ],
    group: "Bedroom & Bath",
  },
  {
    slug: "pillow-covers",
    name: "Pillow Covers",
    image: pillows,
    alt: "Decorative pillow covers on a bed",
    summary:
      "Pillow and cushion covers in many colours and designs at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit or enquire on WhatsApp.",
    intro:
      "Pillow and cushion covers are the quickest way to refresh a bed or sofa. Choose from plain, printed and embroidered designs.",
    tips: [
      "Measure your pillows and cushions; covers are sized by inches.",
      "Mix two or three colours from the same palette for a layered look.",
      "Check whether you need zip or envelope closures.",
    ],
    group: "Bedroom & Bath",
  },
  {
    slug: "mattresses",
    name: "Mattresses",
    image: bedroom,
    alt: "Neatly made bed in a calm bedroom",
    summary:
      "Mattresses for every bed size at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom to compare options or enquire on WhatsApp.",
    intro:
      "A good mattress is worth trying in person. Visit our showroom to compare options and find the comfort level that suits you.",
    tips: [
      "Measure your bed frame's inner length and width before you visit.",
      "Think about firmness: firmer for back support, softer for side sleepers.",
      "Ask about matching mattress protectors and bed sheets.",
    ],
    group: "Bedroom & Bath",
  },
  {
    slug: "comforter-sets",
    name: "Comforter Sets",
    image: comforter,
    alt: "Quilted comforter set on a bed",
    summary:
      "Comforter sets for every season at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or send an enquiry on WhatsApp.",
    intro:
      "Comforter sets that bring warmth and a finished look to the bed, from light quilted layers to cosier options for winter.",
    tips: [
      "Choose a size slightly larger than your bed for a generous drape.",
      "Lighter fills suit Ahmedabad's warmer months; keep a heavier one for winter.",
      "Ask whether the set includes pillow covers or shams.",
    ],
    group: "Bedroom & Bath",
  },
  {
    slug: "towels",
    name: "Towels",
    image: towels,
    alt: "Stack of soft folded towels",
    summary:
      "Bath, hand and face towels at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro:
      "Bath, hand and face towels for daily use and for guests, in colours that suit any bathroom.",
    tips: [
      "Plan two to three towels per person so one is always dry.",
      "Coordinate towel colours with your bath accessories and doormat.",
      "Ask us about gift sets for housewarmings and weddings.",
    ],
    group: "Bedroom & Bath",
  },
  {
    slug: "curtains",
    name: "Curtains",
    image: livingRoom,
    imagePosition: "left center",
    alt: "Sheer curtains filtering daylight into a living room",
    summary:
      "Curtains for living rooms, bedrooms and offices at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom to see fabrics.",
    intro:
      "Curtains change how a room feels, from soft sheers that let light in to heavier fabrics that keep it out. See fabrics and colours in person at our Navrangpura showroom.",
    tips: [
      "Measure the window or rod width and the drop from rod to floor.",
      "Sheers soften daylight; heavier fabrics give privacy and shade.",
      "Bring a photo of the room so we can suggest colours that work.",
    ],
    group: "Living & Walls",
  },
  {
    slug: "sofa-covers",
    name: "Sofa Covers",
    image: lounge,
    imagePosition: "right center",
    alt: "Living room sofa with cushions and a throw",
    summary:
      "Sofa covers to protect and refresh your sofa at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro:
      "Sofa covers protect your furniture from daily wear and give a living room a fresh look without replacing the sofa.",
    tips: [
      "Note the number of seats and whether your sofa is straight or L-shaped.",
      "Measure arm-to-arm width, depth and back height.",
      "Pick darker or patterned fabrics for homes with children or pets.",
    ],
    group: "Living & Walls",
  },
  {
    slug: "carpets",
    name: "Carpets",
    image: carpet,
    alt: "Patterned carpet in a living space",
    summary:
      "Carpets and rugs in traditional and modern designs at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire.",
    intro:
      "Carpets and rugs that anchor a room, from traditional motifs to quieter modern patterns.",
    tips: [
      "Measure the floor area; in a living room, the front legs of the sofa should rest on the rug.",
      "Lower piles are easier to clean in busy areas.",
      "Bring photos of your flooring and furniture to compare colours.",
    ],
    group: "Living & Walls",
  },
  {
    slug: "doormats",
    name: "Doormats",
    image: corner,
    imagePosition: "center bottom",
    alt: "Woven mat in an entrance corner",
    summary:
      "Doormats for entrances, kitchens and bathrooms at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire.",
    intro:
      "Doormats for the main entrance, balcony, kitchen and bathroom, in sizes and textures for each spot.",
    tips: [
      "Measure the door width; a mat about 80% of it looks balanced.",
      "Choose a coarse texture for outdoor entrances and a soft one for bathrooms.",
      "Check that the mat clears the door when it opens.",
    ],
    group: "Living & Walls",
  },
  {
    slug: "wallpapers",
    name: "Wallpapers",
    image: wallpaper,
    alt: "Patterned wallpaper on a feature wall",
    summary:
      "Wallpapers for feature walls and full rooms at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom to see designs.",
    intro:
      "Wallpaper can turn a plain wall into the centre of a room. Browse patterns and textures at our showroom.",
    tips: [
      "Measure the wall's width and height, and note any windows or doors.",
      "A single feature wall often works better than papering a whole room.",
      "Ask us about installation when you choose your design.",
    ],
    group: "Living & Walls",
  },
  {
    slug: "artificial-flowers-and-plants",
    name: "Artificial Flowers & Plants",
    image: plant,
    alt: "Artificial plant in a decorative pot",
    summary:
      "Artificial flowers and plants that stay fresh all year, at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit or enquire on WhatsApp.",
    intro:
      "Greenery and flowers that stay fresh all year with no watering, for homes, offices and spots without much sunlight.",
    tips: [
      "Choose taller plants for floor corners and smaller stems for tables.",
      "Pair them with one of our flower pots for a finished look.",
      "Dust them now and then to keep the colours bright.",
    ],
    group: "Décor",
  },
  {
    slug: "artificial-murtis-and-idols",
    name: "Artificial Murtis & Idols",
    image: murti,
    alt: "Decorative deity murti",
    summary:
      "Decorative murtis and idols for home mandirs and décor at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit or enquire on WhatsApp.",
    intro: "Finely crafted murtis and idols for your home mandir, entrance or living room.",
    tips: [
      "Measure the shelf or mandir space, including the height.",
      "Consider where light falls so the details are visible.",
      "Ask us about sizes for gifting on festivals and housewarmings.",
    ],
    group: "Décor",
  },
  {
    slug: "flower-pots",
    name: "Flower Pots",
    image: decor,
    alt: "Decorative flower pot with greenery",
    summary:
      "Decorative flower pots for indoor and balcony styling at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit or enquire today.",
    intro:
      "Decorative pots and planters in a range of finishes, for real or artificial plants, indoors or on the balcony.",
    tips: [
      "Pick a pot a little wider than the plant's base or root ball.",
      "Group pots of different heights for a relaxed arrangement.",
      "Check for drainage holes if you are planting live greenery.",
    ],
    group: "Décor",
  },
  {
    slug: "bath-accessories",
    name: "Bath Accessories",
    image: bath,
    alt: "Coordinated bathroom accessories",
    summary:
      "Bath accessories to complete your bathroom at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Bath accessories that bring order and a coordinated look to the bathroom.",
    tips: [
      "Stick to one or two finishes so the bathroom feels calm.",
      "Match accessories with your towels and bath mat.",
      "Measure counter and wall space before choosing larger pieces.",
    ],
    group: "Bedroom & Bath",
  },
  {
    slug: "pillows",
    name: "Pillows",
    image: pillows,
    alt: "Pillows arranged on a made bed",
    summary: "Pillows at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Pillows for comfortable sleep and a well-dressed bed. Visit the showroom to feel the fill and firmness before you choose.",
    tips: ["Think about how you sleep: softer for stomach sleepers, firmer for side sleepers.", "Buy pillows in pairs so the bed looks even.", "Ask about matching pillow covers."],
    group: "Bedroom & Bath",
  },
  {
    slug: "blankets",
    name: "Blankets",
    image: comforter,
    alt: "Soft blanket folded on a bed",
    summary: "Blankets at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Blankets in light and warm weights for every season, in colours that sit well with your bedding.",
    tips: ["Choose a size that covers the bed with a little drape.", "Lighter blankets suit Ahmedabad's warmer months.", "Ask about colours that match your bed sheets."],
    group: "Bedroom & Bath",
  },
  {
    slug: "napkins",
    name: "Napkins",
    image: img_gal_fabric,
    alt: "Folded fabric napkins",
    summary: "Napkins at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Napkins for everyday meals and for guests, in fabrics and colours that suit your table and bath.",
    tips: ["Buy in sets of six or twelve for the dining table.", "Match napkins with your table mats and covers.", "Ask us about gift sets."],
    group: "Bedroom & Bath",
  },
  {
    slug: "bathrobes",
    name: "Bathrobes",
    image: img_cat_bathrobes,
    alt: "Bathrobes folded on a bed",
    summary: "Bathrobes at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Soft bathrobes for home and for guests, in sizes and finishes that feel good after every bath.",
    tips: ["Check the size chart or try the robe in the showroom.", "Terry feels plush; lighter weaves dry quickly.", "Pair with matching towels."],
    group: "Bedroom & Bath",
  },
  {
    slug: "shower-mats",
    name: "Shower Mats",
    image: bath,
    alt: "Soft bath mat beside coordinated bathroom accessories",
    summary: "Shower Mats at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Shower mats that give a safe, soft step out of the bath, in colours that match your towels.",
    tips: ["Measure the space beside the shower or tub.", "Pick a quick-drying, non-slip option for wet floors.", "Match colours with towels and accessories."],
    group: "Bedroom & Bath",
  },
  {
    slug: "shower-curtains",
    name: "Shower Curtains",
    image: bath,
    imagePosition: "center top",
    alt: "Bathroom styled with a coordinated shower curtain",
    summary: "Shower Curtains at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Shower curtains that keep water in and add colour and pattern to the bathroom.",
    tips: ["Measure the rod width and the drop to the floor.", "Check that the fabric is water-resistant.", "Coordinate with your bath mat and towels."],
    group: "Bedroom & Bath",
  },
  {
    slug: "throws",
    name: "Throws",
    image: img_cat_throws,
    alt: "Living room sofa dressed with throws and cushions",
    summary: "Throws at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Throws that add warmth and a layer of colour to a sofa, chair or bed.",
    tips: ["Drape over one arm or fold across the back of the sofa.", "Pick a texture that suits the season.", "Match colours with your cushions and curtains."],
    group: "Living & Walls",
  },
  {
    slug: "pouffes",
    name: "Pouffes (Puffy)",
    image: lounge,
    alt: "Living room seating with soft furnishings",
    summary: "Pouffes (Puffy) at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Pouffes for extra seating, a footrest or a soft accent in the living room or bedroom.",
    tips: ["Choose a height close to your sofa's seat.", "Pick a washable or easy-wipe cover.", "Ask about sets for a coordinated look."],
    group: "Living & Walls",
  },
  {
    slug: "asana-sitting-mats",
    name: "Asana (Sitting Mats)",
    image: corner,
    alt: "Woven sitting mat in a calm corner",
    summary: "Asana (Sitting Mats) at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Asana sitting mats for prayer, meditation and floor seating, in soft, comfortable finishes.",
    tips: ["Choose a thickness that is comfortable for longer sittings.", "Pick a size that fits your puja or meditation corner.", "Ask about matching cushions."],
    group: "Living & Walls",
  },
  {
    slug: "artifacts",
    name: "Artifacts",
    image: murti,
    alt: "Decorative artifact on display",
    summary: "Artifacts at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Artifacts and decorative pieces that give a shelf, console or entrance its character.",
    tips: ["Measure the shelf or table before you choose.", "Group pieces of different heights for interest.", "Ask us about festive gifting."],
    group: "Décor",
  },
  {
    slug: "table-mats",
    name: "Table Mats",
    image: img_gal_fabric,
    imagePosition: "center",
    alt: "Table mats laid out for a meal",
    summary: "Table Mats at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Table mats that protect the table and set a neat, welcoming look for everyday meals.",
    tips: ["Buy a set sized to your dining table seats.", "Wipe-clean finishes suit daily use.", "Match with napkins and table covers."],
    group: "Home Essentials",
  },
  {
    slug: "table-covers",
    name: "Table Covers",
    image: img_gal_fabric,
    imagePosition: "left center",
    alt: "Table dressed with a table cover",
    summary: "Table Covers at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Table covers for dining and centre tables, from everyday wipe-clean options to dressier finishes.",
    tips: ["Measure the table and add the drop you want.", "Check whether the cover is round, square or rectangular.", "Match with table mats and napkins."],
    group: "Home Essentials",
  },
  {
    slug: "dustbins",
    name: "Dustbins",
    image: bath,
    imagePosition: "right center",
    alt: "Neat home essentials for kitchen and bath",
    summary: "Dustbins at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Dustbins for kitchens, bathrooms and bedrooms, in sizes and finishes that keep spaces tidy.",
    tips: ["Pick a size that suits the room and how often you empty it.", "Pedal and lidded bins help contain smells.", "Choose a finish that suits your bathroom or kitchen."],
    group: "Home Essentials",
  },
  {
    slug: "trolleys",
    name: "Trolleys",
    image: lounge,
    imagePosition: "left center",
    alt: "Living space with practical home essentials",
    summary: "Trolleys at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Trolleys for the kitchen, bar, bath or bedside: easy storage that moves where you need it.",
    tips: ["Check the width of your doorways and the space to roll through.", "Count the tiers you need.", "Look for smooth wheels with locks."],
    group: "Home Essentials",
  },
  {
    slug: "laundry-bags",
    name: "Laundry Bags",
    image: img_cat_laundry_bags,
    alt: "Laundry basket beside a chair",
    summary: "Laundry Bags at Vrundavan Home Decor, Navrangpura, Ahmedabad. Visit the showroom or enquire on WhatsApp.",
    intro: "Laundry bags and baskets that keep clothes tidy until wash day.",
    tips: ["Choose a size for your household's weekly laundry.", "Breathable fabrics keep clothes fresher.", "Pick a design that suits the room it sits in."],
    group: "Home Essentials",
  },
] as const satisfies readonly Category[];

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];

export function getCategory(slug: CategorySlug): Category {
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) throw new Error(`Unknown category: ${slug}`);
  return category;
}
