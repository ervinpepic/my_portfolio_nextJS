import { MetadataRoute } from "next";

/**
 * Generates a sitemap for the website.
 *
 * @returns {MetadataRoute.Sitemap} An array of sitemap entries.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ervinpepic.com";
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/cv`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cover-letter`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/certificates`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
