import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/certificates/new"],
    },
    sitemap: "https://ervinpepic.com/sitemap.xml",
  };
}
