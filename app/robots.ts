import { MetadataRoute } from "next";
/** * Generates a robots.txt file for the website.
 *
 * @returns {MetadataRoute.Robots} An object representing the robots.txt configuration.
 */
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
