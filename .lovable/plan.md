# Home Decor SEO and AI Search Improvements

## Scope

Improve crawlability, search metadata, structured information, and image discovery while preserving the existing one-page design, branding, layout, and interactions.

## Work

1. Add a router-derived `/sitemap.xml` endpoint using explicit per-route inclusion. Include the current public homepage and make future public routes appear when their route metadata opts in; do not invent URLs for product cards that have no separate pages.
2. Expand `public/robots.txt` without removing existing crawler rules, allow relevant search and AI crawlers, and point to the known public sitemap URL. Add a root `public/llms.txt` with accurate product, location, contact, and social details, including the requested search topics.
3. Improve the homepage title, description, canonical URL, Open Graph and Twitter metadata. Add JSON-LD for Vrundavan Home Decor as an Organization and local home-goods business, plus Product entries sourced from the visible featured catalog. Do not invent prices, reviews, or opening hours. Breadcrumb markup is not applicable because the website has only one public page.
4. Keep current responsive styles and page structure; preload the existing hero image and make gallery alt text more descriptive without changing visible labels.
5. Verify the sitemap, robots.txt, llms.txt, rendered metadata and JSON-LD, and the project build. Note that sitemap entries represent pages; product cards need their own page URLs before they can become individual sitemap entries.

## Technical decisions

- Generate sitemap URLs from the TanStack router inventory so public page routes can be maintained without a manually duplicated URL list.
- Keep featured product data shared between the visible product cards and Product structured data so additions stay synchronized.