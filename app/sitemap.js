import { jobs } from "@/lib/jobs";
import { getPublishedProperties } from "@/lib/db";
import { site } from "@/lib/site";

export default async function sitemap() {
  const properties = await getPublishedProperties();
  const pages = [
    "",
    "/about",
    "/story",
    "/services",
    "/properties",
    "/properties/investors",
    "/properties/rent",
    "/listings",
    "/careers",
    "/contact",
  ];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p ? 0.7 : 1 })),
    ...properties.map((p) => ({
      url: `${site.url}/listings/${p.id}`,
      changeFrequency: "weekly",
      priority: 0.6,
    })),
    ...jobs.map((j) => ({ url: `${site.url}/careers/${j.slug}`, changeFrequency: "weekly", priority: 0.5 })),
  ];
}
