import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { capabilities } from "@/content/capabilities";
import { industries } from "@/content/industries";
import { capabilityHref, industryHref } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const main = ["", "/what-we-do", "/solutions", "/industries", "/about", "/contact", "/privacy"];
  const detail = [...capabilities.map((c) => capabilityHref(c.id)), ...industries.map((i) => industryHref(i.id))];
  return [...main, ...detail].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/contact" ? 0.9 : main.includes(path) ? 0.8 : 0.7,
  }));
}
