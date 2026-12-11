import { getCategory, type CategorySlug } from "@/lib/categories";
import { BUSINESS_NAME, SITE_URL, absoluteUrl, localBusinessNode } from "@/lib/site";

/** Route `head` for a category page: title, description, canonical, social tags and JSON-LD. */
export function categoryHead(slug: CategorySlug) {
  const category = getCategory(slug);
  const url = `${SITE_URL}/${category.slug}`;
  const title = `${category.name} in Ahmedabad | ${BUSINESS_NAME}`;
  const image = absoluteUrl(category.image);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description: category.summary,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#localbusiness` },
        primaryImageOfPage: image,
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: category.name, item: url },
        ],
      },
      localBusinessNode(),
    ],
  };

  return {
    meta: [
      { title },
      { name: "description", content: category.summary },
      { property: "og:title", content: title },
      { property: "og:description", content: category.summary },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:site_name", content: BUSINESS_NAME },
      { property: "og:locale", content: "en_IN" },
      { name: "robots", content: "index,follow,max-image-preview:large" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  };
}
