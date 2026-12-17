import type { Metadata } from "next";
import { site } from "@/content/site";

/** Full address of a page on the live site, e.g. absoluteUrl("/about"). */
export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();

/** Stable ids, so every page's structured data points at the same organisation and website. */
export const orgId = absoluteUrl("/#organization");
export const websiteId = absoluteUrl("/#website");

/** The social card drawn by app/opengraph-image.tsx. */
export const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: `${site.name} · ${site.positioning}`,
};

const sharedOpenGraph = { type: "website" as const, siteName: site.name, locale: "en_IN", images: [shareImage] };

/**
 * Search and share metadata for one page.
 * Next.js replaces `openGraph` and `twitter` wholesale per page rather than merging them,
 * so each page must carry its own; otherwise every shared link shows the home page's title.
 * The image is set explicitly too: a page that sets `openGraph` without images loses the card.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** Use the title as given, without the " · Techxantra" suffix. */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { ...sharedOpenGraph, title: fullTitle, description, url: path },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [shareImage] },
  };
}

/** Breadcrumb trail for structured data. Home is added first. */
export function breadcrumbs(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
