import type { MetadataRoute } from "next";
import { PUBLIC_ROUTES, SITE_URL } from "../lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map(({ path, lastModified }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
  }));
}
