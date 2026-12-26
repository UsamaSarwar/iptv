import { getSitemapUrls } from "@/lib/sitemap-urls";
import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return (await getSitemapUrls()).map((url) => ({ url }));
}
